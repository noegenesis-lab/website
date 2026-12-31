#!/usr/bin/env node
/**
 * Download self-hosted, precisely subsetted WOFF2 fonts into public/fonts/
 * and emit src/styles/fonts.css from the built HTML pages.
 *
 * Usage:
 *   pnpm build && node scripts/sync-fonts.mjs
 */

import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT_TS = path.join(ROOT, 'src', 'i18n', 'content.ts');
const DIST_EN = path.join(ROOT, 'dist', 'index.html');
const DIST_ZH = path.join(ROOT, 'dist', 'zh', 'index.html');
const FONTS_DIR = path.join(ROOT, 'public', 'fonts');
const FONTS_CSS = path.join(ROOT, 'src', 'styles', 'fonts.css');

// Modern Chrome UA so Google Fonts CSS2 returns WOFF2 binary URLs.
const CHROME_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const ASCII_PRINTABLE = Array.from({ length: 95 }, (_, i) =>
  String.fromCharCode(32 + i),
).join('');

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function uniqueSortedChars(str) {
  return [...new Set([...str])].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
}

function extractCjkChars(text) {
  return uniqueSortedChars(
    [...text]
      .filter((ch) => /[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef“”‘’—–·…]/u.test(ch))
      .join(''),
  );
}

function extractExtraNonCjkSymbols(text) {
  return uniqueSortedChars(
    [...text]
      .filter((ch) => {
        const cp = ch.codePointAt(0);
        if (cp <= 0x7e) return false;
        if (/[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/u.test(ch)) return false;
        if (/\s/u.test(ch)) return false;
        return true;
      })
      .join(''),
  );
}

function toUnicodeRange(chars) {
  const cps = [...new Set(chars.map((ch) => ch.codePointAt(0)))].sort(
    (a, b) => a - b,
  );
  if (cps.length === 0) return '';
  const ranges = [];
  let start = cps[0];
  let end = cps[0];
  for (let i = 1; i < cps.length; i++) {
    if (cps[i] === end + 1) {
      end = cps[i];
    } else {
      ranges.push(
        start === end
          ? `U+${start.toString(16).toUpperCase()}`
          : `U+${start.toString(16).toUpperCase()}-${end.toString(16).toUpperCase()}`,
      );
      start = end = cps[i];
    }
  }
  ranges.push(
    start === end
      ? `U+${start.toString(16).toUpperCase()}`
      : `U+${start.toString(16).toUpperCase()}-${end.toString(16).toUpperCase()}`,
  );
  return ranges.join(', ');
}

async function curlBuffer(url) {
  const { stdout } = await execFileAsync(
    'curl',
    [
      '-fsSL',
      '--http1.1',
      '--retry',
      '3',
      '--retry-all-errors',
      '--retry-delay',
      '1',
      '--connect-timeout',
      '8',
      '--max-time',
      '20',
      '-A',
      CHROME_UA,
      url,
    ],
    { encoding: 'buffer', maxBuffer: 20 * 1024 * 1024 },
  );
  return stdout;
}

const FONT_API_HOSTS = ['fonts.loli.net', 'fonts.googleapis.com'];

async function fetchSubsetWoff2(familySpec, text) {
  let lastError;
  for (const host of FONT_API_HOSTS) {
    try {
      const url = `https://${host}/css2?family=${familySpec}&text=${encodeURIComponent(text)}&display=block`;
      const css = (await curlBuffer(url)).toString('utf8');
      const match = css.match(/src:\s*url\((https:\/\/[^)]+)\)\s*format\(['"]?woff2['"]?\)/);
      if (!match) {
        throw new Error(`No WOFF2 URL found in CSS from ${host} for ${familySpec}`);
      }
      const buf = await curlBuffer(match[1]);
      if (buf.subarray(0, 4).toString('ascii') !== 'wOF2') {
        throw new Error(`Downloaded payload is not a valid WOFF2 binary for ${familySpec}`);
      }
      return buf;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function main() {
  const [contentTs, enHtml, zhHtml] = await Promise.all([
    fs.readFile(CONTENT_TS, 'utf8'),
    fs.readFile(DIST_EN, 'utf8'),
    fs.readFile(DIST_ZH, 'utf8'),
  ]);

  const enText = stripHtml(enHtml);
  const zhText = stripHtml(zhHtml);
  const extraSymbols = extractExtraNonCjkSymbols(`${contentTs}\n${enText}\n${zhText}`).join('');
  const latinText = `${ASCII_PRINTABLE}${extraSymbols}`;

  // Display headings in /zh/ (h1, h2, h3.mask-reveal)
  const zhDisplayMatches = [
    ...zhHtml.matchAll(/<(h1|h2|h3 class="mask-reveal[^"]*")[^>]*>([\s\S]*?)<\/h[1-3]>/g),
  ].map((m) => stripHtml(m[2]));
  const zhDisplayChars = extractCjkChars(zhDisplayMatches.join(''));

  // Hero blockquote in /zh/
  const zhQuoteMatch = zhHtml.match(/<blockquote[\s\S]*?<\/blockquote>/);
  const zhQuoteChars = extractCjkChars(zhQuoteMatch ? stripHtml(zhQuoteMatch[0]) : '');

  // All CJK chars in /zh/ including dynamic interactive labels in content.ts (data-* attributes)
  const zhAllCjkChars = extractCjkChars(`${zhText}\n${contentTs}`);
  // Keep URL well below proxy/server limits (~270 CJK chars ≈ 2.4 KB encoded)
  const zhBodyChunks = chunkArray(zhAllCjkChars, 270);

  console.log(`Latin chars: ${latinText.length} (extra symbols: ${extraSymbols})`);
  console.log(`ZH display chars: ${zhDisplayChars.length}`);
  console.log(`ZH quote chars: ${zhQuoteChars.length}`);
  console.log(`ZH body CJK chars: ${zhAllCjkChars.length} (${zhBodyChunks.length} chunk(s))`);

  await fs.mkdir(FONTS_DIR, { recursive: true });
  const forceRefresh = process.argv.includes('--force');

  const jobs = [
    {
      file: 'ibm-plex-sans-400.woff2',
      cssFamily: 'IBM Plex Sans',
      familySpec: 'IBM+Plex+Sans:wght@400',
      weight: 400,
      style: 'normal',
      text: latinText,
      unicodeRange: null,
    },
    {
      file: 'ibm-plex-sans-500.woff2',
      cssFamily: 'IBM Plex Sans',
      familySpec: 'IBM+Plex+Sans:wght@500',
      weight: 500,
      style: 'normal',
      text: latinText,
      unicodeRange: null,
    },
    {
      file: 'ibm-plex-mono-300.woff2',
      cssFamily: 'IBM Plex Mono',
      familySpec: 'IBM+Plex+Mono:wght@300',
      weight: 300,
      style: 'normal',
      text: '0123456789',
      unicodeRange: 'U+0030-0039',
    },
    {
      file: 'ibm-plex-mono-400.woff2',
      cssFamily: 'IBM Plex Mono',
      familySpec: 'IBM+Plex+Mono:wght@400',
      weight: 400,
      style: 'normal',
      text: latinText,
      unicodeRange: null,
    },
    {
      file: 'ibm-plex-mono-500.woff2',
      cssFamily: 'IBM Plex Mono',
      familySpec: 'IBM+Plex+Mono:wght@500',
      weight: 500,
      style: 'normal',
      text: latinText,
      unicodeRange: null,
    },
    {
      file: 'newsreader-400-italic.woff2',
      cssFamily: 'Newsreader',
      familySpec: 'Newsreader:ital,opsz,wght@1,6..72,400',
      weight: 400,
      style: 'italic',
      text: latinText,
      unicodeRange: null,
    },
    {
      file: 'zcool-xiaowei-400.woff2',
      cssFamily: 'ZCOOL XiaoWei',
      familySpec: 'ZCOOL+XiaoWei',
      weight: 400,
      style: 'normal',
      text: zhDisplayChars.join(''),
      unicodeRange: toUnicodeRange(zhDisplayChars),
    },
    {
      file: 'noto-serif-sc-400.woff2',
      cssFamily: 'Noto Serif SC',
      familySpec: 'Noto+Serif+SC:wght@400',
      weight: 400,
      style: 'normal',
      text: zhQuoteChars.join(''),
      unicodeRange: toUnicodeRange(zhQuoteChars),
    },
    ...zhBodyChunks.flatMap((chunk, idx) => {
      const range = toUnicodeRange(chunk);
      const text = chunk.join('');
      return [400, 500].map((weight) => ({
        file: `noto-sans-sc-${weight}-p${idx}.woff2`,
        cssFamily: 'Noto Sans SC',
        familySpec: `Noto+Sans+SC:wght@${weight}`,
        weight,
        style: 'normal',
        text,
        unicodeRange: range,
      }));
    }),
  ];

  const keepFiles = new Set(jobs.map((j) => j.file));
  const existing = await fs.readdir(FONTS_DIR);
  await Promise.all(
    existing
      .filter((name) => name.endsWith('.woff2') && !keepFiles.has(name))
      .map((name) => fs.unlink(path.join(FONTS_DIR, name))),
  );

  const results = new Array(jobs.length);
  let cursor = 0;
  const concurrency = 4;

  async function worker() {
    while (cursor < jobs.length) {
      const idx = cursor++;
      const job = jobs[idx];
      const outPath = path.join(FONTS_DIR, job.file);
      let buf = null;
      if (!forceRefresh) {
        try {
          const cached = await fs.readFile(outPath);
          if (cached.subarray(0, 4).toString('ascii') === 'wOF2') {
            buf = cached;
            console.log(`  ↺ ${job.file.padEnd(32)} ${(buf.length / 1024).toFixed(1)} KB (cached)`);
          }
        } catch {
          // Not cached yet
        }
      }
      if (!buf) {
        buf = await fetchSubsetWoff2(job.familySpec, job.text);
        await fs.writeFile(outPath, buf);
        console.log(`  ✓ ${job.file.padEnd(32)} ${(buf.length / 1024).toFixed(1)} KB`);
      }

      const lines = [
        '@font-face {',
        `  font-family: "${job.cssFamily}";`,
        `  font-style: ${job.style};`,
        `  font-weight: ${job.weight};`,
        '  font-display: block;',
        `  src: url("/fonts/${job.file}") format("woff2");`,
      ];
      if (job.unicodeRange) {
        lines.push(`  unicode-range: ${job.unicodeRange};`);
      }
      lines.push('}');
      results[idx] = { bytes: buf.length, block: lines.join('\n') };
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  const totalBytes = results.reduce((sum, item) => sum + item.bytes, 0);
  const blocks = results.map((item) => item.block);

  const header = [
    '/* Auto-generated by scripts/sync-fonts.mjs — self-hosted subsetted WOFF2 fonts. */',
    '',
  ].join('\n');
  await fs.writeFile(FONTS_CSS, `${header}${blocks.join('\n\n')}\n`, 'utf8');
  console.log(`\nTotal self-hosted font payload: ${(totalBytes / 1024).toFixed(1)} KB`);
  console.log(`Wrote ${path.relative(ROOT, FONTS_CSS)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
