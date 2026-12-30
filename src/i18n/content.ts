export type Locale = 'en' | 'zh';

export interface BenchmarkRow {
  workload: string;
  config: string;
  ours: number;
  baseline: number;
  baselineLabel: string;
  unit: string;
  deltaLabel: string;
}

export interface VerdictInfo {
  id: 'noop' | 'stage' | 'inject' | 'followup' | 'steer';
  desc: string;
}

export interface MemoryProject {
  name: string;
  acronym: string;
  subtitle: string;
  status: string;
  problemLabel: string;
  problem: string;
  approachLabel: string;
  approach: string;
  focus: string[];
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    research: string;
    standards: string;
    trajectory: string;
    index: string;
    github: string;
    switchLabel: string;
    switchHref: string;
  };
  hero: {
    wordmark: string;
    subline: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
    regimeContracting: string;
    regimeCritical: string;
    regimeDivergent: string;
    pauseLabel: string;
    resumeLabel: string;
  };
  pillars: {
    eyebrow: string;
    heading: string;
    lead: string;
    memory: {
      index: string;
      cog: string;
      title: string;
      status: string;
      summary: string;
      privacyNote: string;
      projects: MemoryProject[];
    };
    logic: {
      index: string;
      cog: string;
      title: string;
      status: string;
      repoLabel: string;
      repoHref: string;
      summary: string;
      highlights: { label: string; detail: string }[];
      packagesTitle: string;
      packages: { name: string; target: string }[];
      pipelineTitle: string;
      flowLabels: {
        sources: string;
        gate: string;
        verdict: string;
      };
      verdicts: VerdictInfo[];
    };
    compute: {
      index: string;
      cog: string;
      title: string;
      status: string;
      upstreamLabel: string;
      upstreamHref: string;
      prLabel: string;
      prHref: string;
      summary: string;
      benchTitle: string;
      benchEnv: string;
      rows: BenchmarkRow[];
      note: string;
      capabilities: { label: string; value: string }[];
    };
  };
  standards: {
    eyebrow: string;
    heading: string;
    lead: string;
    rules: { code: string; title: string; body: string }[];
  };
  trajectory: {
    eyebrow: string;
    heading: string;
    lead: string;
    phases: {
      phase: string;
      name: string;
      state: 'active' | 'queued' | 'horizon';
      stateLabel: string;
      summary: string;
      items: string[];
    }[];
  };
  index: {
    label: string;
    entries: {
      name: string;
      area: string;
      role: string;
      kind: 'public' | 'upstream' | 'private';
      lang: string;
      desc: string;
      href?: string;
    }[];
  };
  footer: {
    summary: string;
    parentPrefix: string;
    parentName: string;
    parentHref: string;
    copyright: string;
    github: string;
  };
}

export const CONTENT: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: 'NoeGenesis Lab — Memory, Logic, and Compute',
      description:
        'An independent research laboratory dissecting cognition into continuous-time memory dynamics, autonomous control logic, and hardware-native inference.',
    },
    nav: {
      brand: 'NoeGenesis Lab',
      research: 'Research',
      standards: 'Axioms',
      trajectory: 'Trajectory',
      index: 'Index',
      github: 'GitHub',
      switchLabel: '中文',
      switchHref: '/zh/',
    },
    hero: {
      wordmark: 'NoeGenesis Lab',
      subline: 'Independent Research Lab',
      tagline:
        'Memory, logic and compute are the cogs in the clockwork of cognition. If we learn to manipulate them, intelligence and its secrets will be ours.',
      primaryCta: 'Explore Research',
      secondaryCta: 'GitHub',
      regimeContracting: 'Contracting',
      regimeCritical: 'Critical',
      regimeDivergent: 'Oscillatory',
      pauseLabel: 'Pause',
      resumeLabel: 'Resume',
    },
    pillars: {
      eyebrow: 'Research Axes',
      heading: 'Three Coupled Mechanisms',
      lead: 'Intelligence is neither mystery nor magic. It is the coupled output of state dynamics, control logic, and physical computation. We reject black-box mystique and work directly on the underlying laws of each.',
      memory: {
        index: '01',
        cog: 'MEMORY',
        title: 'Continuous-Time Memory Dynamics',
        status: 'In-House · Unpublished',
        summary:
          'Static context windows are a crude prosthetic for memory. We run two distinct experimental projects addressing different fundamental problems in dynamical memory—from provably stable primitives to selective, self-evolving retention.',
        privacyNote:
          'Both projects are unpublished. Equations, proofs, and experimental numbers remain private prior to release.',
        projects: [
          {
            name: 'Exponential Neural Memory ODE',
            acronym: 'enmODE',
            subtitle: 'Stability & Differentiation of Neural Memory ODEs',
            status: 'In-House · Unpublished',
            problemLabel: 'Problem',
            problem:
              'Continuous-time memory neurons suffer from multistable blowups over long horizons and numerically unstable reverse-time adjoint gradients that consume memory or diverge under mixed precision.',
            approachLabel: 'Direction',
            approach:
              'Establishing exact stability and bifurcation boundaries for individual memory dynamics, paired with bounded-memory forward-mode sensitivity, precision safeguards, and structured sequence streaming.',
            focus: [
              'Global stability vs. bifurcation regimes',
              'Bounded-memory forward sensitivity',
              'Mixed-precision numerical safeguards',
              'Irregular-interval streaming dynamics',
            ],
          },
          {
            name: 'Self-Evolving Memory ODE',
            acronym: 'SeMODE',
            subtitle: 'Selective Persistence & Self-Evolving Memory',
            status: 'In-House · Unpublished',
            problemLabel: 'Problem',
            problem:
              'Global strict contraction cannot coexist with long-term memory, since past information decays everywhere at once. Removing stability instead invites representation collapse, noise hijacking, and fast-slow feedback oscillation.',
            approachLabel: 'Direction',
            approach:
              'Building compact, bounded memory geometries with direction-selective updates, strictly causal read-before-write scheduling, and endogenous objectives robust to outliers at streaming and large-model scale.',
            focus: [
              'Selective contraction & protected slots',
              'Rotation-invariant bounded geometries',
              'Causal chunked write/read ordering',
              'Outlier- & collapse-resistant adaptation',
            ],
          },
        ],
      },
      logic: {
        index: '02',
        cog: 'LOGIC',
        title: 'Inverted-Attention Autonomous Control',
        status: 'In-House · Open Source',
        repoLabel: 'noegenesis-lab/harness',
        repoHref: 'https://github.com/noegenesis-lab/harness',
        summary:
          'A system that reacts blindly to every incoming notification is not autonomous—it is merely an interrupt loop. Our open-source framework Harness inverts control of attention: external CLIs emit ContextEvents only, while persistent scripts owned by the agent decide what deserves cognition.',
        highlights: [
          {
            label: 'Unified CLI Ingestion',
            detail:
              'Unifies scheduled pull sources (himalaya, gh, git) and foreground streams (qq-cli, lark-cli, fswatch) with event coalescing.',
          },
          {
            label: 'Script-Gated Routing',
            detail:
              'Routes every incoming ContextEvent through persisted, reusable scripts returning an explicit verdict before any model turn is granted.',
          },
          {
            label: 'Cross-Harness Delegation',
            detail:
              'Coordinates asynchronous multi-turn delegation across distinct agent runtimes over bidirectional stdio with cold-resume recovery.',
          },
        ],
        packagesTitle: 'Host Adapters',
        packages: [
          {
            name: '@noegenesis/harness-core',
            target: 'Host-agnostic engine & delegation service',
          },
          {
            name: '@noegenesis/harness-dsh',
            target: 'DeepSeek Harness native plugin',
          },
          {
            name: '@noegenesis/harness-pi',
            target: 'Pi Coding Agent extension',
          },
          {
            name: '@noegenesis/harness-agy',
            target: 'Google Antigravity sidecar & MCP',
          },
          {
            name: '@noegenesis/harness-codex',
            target: 'Codex CLI socket daemon & MCP',
          },
        ],
        pipelineTitle: 'Attention Routing Pipeline',
        flowLabels: {
          sources: 'External Events',
          gate: 'Agent Gate Script',
          verdict: 'Routing Verdict',
        },
        verdicts: [
          {
            id: 'noop',
            desc: 'Drop the event silently with zero context cost and no turn interruption.',
          },
          {
            id: 'stage',
            desc: 'Persist the event in local state for coalescing or later rule inspection.',
          },
          {
            id: 'inject',
            desc: 'Queue structured context passively for consumption on the next turn.',
          },
          {
            id: 'followup',
            desc: 'Schedule a new autonomous turn after the current execution cycle.',
          },
          {
            id: 'steer',
            desc: 'Interrupt and redirect an active trajectory upon urgent conditions.',
          },
        ],
      },
      compute: {
        index: '03',
        cog: 'COMPUTE',
        title: 'Hardware-Native Inference Execution',
        status: 'Upstream · Merged',
        upstreamLabel: 'RustingStudio/RustingStrata',
        upstreamHref: 'https://github.com/RustingStudio/RustingStrata',
        prLabel: 'PR #537',
        prHref: 'https://github.com/RustingStudio/RustingStrata/pull/537',
        summary:
          'Cognition does not float above silicon. Every architectural ambition is ultimately governed by memory bandwidth and execution latency. As upstream contributors to RustingStrata—a pure-Rust GGUF inference engine created and maintained by RustingStudio—we authored and merged the Apple Silicon Metal backend, delivering Metal compute kernels, zero-copy UMA residency, macOS support, and ARM64 NEON hybrid expert execution.',
        benchTitle: 'Metal Backend Benchmarks · Qwen4-35B-A3B',
        benchEnv: 'Apple M4 Pro · 48 GB Unified Memory · Q8 KV Cache',
        rows: [
          {
            workload: 'Prefill · pp512',
            config: '--mtp 0 · Q8 KV',
            ours: 682.2,
            baseline: 614.6,
            baselineLabel: 'llama-bench',
            unit: 'tok/s',
            deltaLabel: '+11.0%',
          },
          {
            workload: 'Decode · tg64',
            config: '--mtp 0 · Q8 KV',
            ours: 54.0,
            baseline: 45.7,
            baselineLabel: 'llama-bench',
            unit: 'tok/s',
            deltaLabel: '+18.3%',
          },
          {
            workload: 'Long Prefill · 16K',
            config: 'Optimized GQA FlashAttn',
            ours: 579.3,
            baseline: 460.8,
            baselineLabel: 'prior kernel',
            unit: 'tok/s',
            deltaLabel: '+25.7%',
          },
          {
            workload: 'Decode · tg128 (MTP 2)',
            config: '+ Repair-LoRA · Q8 KV',
            ours: 81.9,
            baseline: 40.9,
            baselineLabel: 'llama-server',
            unit: 'tok/s',
            deltaLabel: '2.00×',
          },
        ],
        note: 'Attribution & conditions: RustingStrata is created and maintained by RustingStudio. Measurements collected on Apple M4 Pro at pre-rebase commit 53ed468a.',
        capabilities: [
          { label: 'Quantization', value: '31 GGUF Formats' },
          { label: 'KV Cache', value: '7 Modes incl. Q8 / Turbo' },
          { label: 'Memory Model', value: 'Zero-Copy UMA Mapping' },
          { label: 'Hybrid Experts', value: 'MTLSharedEvent + NEON' },
        ],
      },
    },
    standards: {
      eyebrow: 'Axioms',
      heading: 'Three Governing Axioms',
      lead: 'Grand ambition without rigor collapses into folklore. Every theorem, control loop, and kernel we build submits unconditionally to the same three axioms.',
      rules: [
        {
          code: '01',
          title: 'Mechanism Before Heuristics',
          body: 'Performance without explanation is borrowed luck. Whether studying memory dynamics, autonomous control, or GPU execution, we refuse to stop at empirical tuning—we reduce behavior to inspectable equations, explicit state machines, or concrete memory layouts.',
        },
        {
          code: '02',
          title: 'Falsification Before Extrapolation',
          body: 'Reality is the sole arbiter of elegance. Every hypothesis faces adversarial tests and end-to-end measurement under physical constraints. Anything that survives only in isolated micro-benchmarks or hopeful scaling projections is discarded early.',
        },
        {
          code: '03',
          title: 'Boundaries Before Claims',
          body: 'Unbounded claims are empty rhetoric. Every theorem, control policy, and benchmark carries its exact domain of validity—assumptions, information boundaries, numerical precision, and hardware regime stated in full.',
        },
      ],
    },
    trajectory: {
      eyebrow: 'Trajectory',
      heading: 'From Isolated Cogs to Closed-Loop Cognition',
      lead: 'You cannot assemble a clockwork from unverified gears. We forge and falsify memory, logic, and compute separately before locking them into one inspectable cognitive engine.',
      phases: [
        {
          phase: 'Stage 01',
          name: 'Decoupled Primitives',
          state: 'active',
          stateLabel: 'Active',
          summary:
            'Forge verifiable mechanisms along memory, logic, and compute in isolation—refusing premature integration while foundations are still under scrutiny.',
          items: [
            'Memory: enmODE stability theory and SeMODE selective-memory falsification',
            'Logic: open-source script-gated control and cross-harness delegation',
            'Compute: upstream Apple Silicon Metal backend for local inference',
          ],
        },
        {
          phase: 'Stage 02',
          name: 'Public Calibration',
          state: 'queued',
          stateLabel: 'Next',
          summary:
            'Submit internally falsified theory and systems to open reproduction, locking down standardized baselines and reference implementations.',
          items: [
            'Public release of enmODE and SeMODE manuscripts and reference code',
            'Open long-horizon and streaming adversarial falsification suites',
            'End-to-end evaluations across multi-host control and local runtimes',
          ],
        },
        {
          phase: 'Stage 03',
          name: 'Coupled Execution',
          state: 'horizon',
          stateLabel: 'Planned',
          summary:
            'Lock certified state dynamics, autonomous control, and hardware-native inference into a single inspectable cognitive runtime.',
          items: [
            'Memory-state-aware scheduling on local heterogeneous silicon',
            'Long-horizon autonomous operation combining persistent state and rule gates',
            'Inspectable cognitive execution replacing fragile black-box prompt loops',
          ],
        },
      ],
    },
    index: {
      label: 'Index',
      entries: [
        {
          name: 'Exponential Neural Memory ODE (enmODE)',
          area: 'Memory',
          role: 'In-House · Unpublished',
          kind: 'private',
          lang: 'Python / PyTorch',
          desc: 'Stability boundaries, forward-mode sensitivity, and numerical precision guarantees for neural memory ODEs.',
        },
        {
          name: 'Self-Evolving Memory ODE (SeMODE)',
          area: 'Memory',
          role: 'In-House · Unpublished',
          kind: 'private',
          lang: 'Python / PyTorch',
          desc: 'Selective persistence, bounded geometries, and causal self-evolving memory under streaming constraints.',
        },
        {
          name: 'noegenesis-lab/harness',
          area: 'Logic',
          role: 'In-House · Open Source',
          kind: 'public',
          lang: 'TypeScript',
          desc: 'Script-gated attention routing, persistent wakeup, and bidirectional cross-harness delegation.',
          href: 'https://github.com/noegenesis-lab/harness',
        },
        {
          name: 'RustingStudio/RustingStrata',
          area: 'Compute',
          role: 'Upstream · Merged',
          kind: 'upstream',
          lang: 'Rust / Metal',
          desc: 'Apple Silicon Metal backend, zero-copy UMA residency, macOS support, and NEON hybrid expert execution.',
          href: 'https://github.com/RustingStudio/RustingStrata/pull/537',
        },
      ],
    },
    footer: {
      summary: 'NoeGenesis Lab — Memory, logic, and compute.',
      parentPrefix: 'Under',
      parentName: 'Noctisynth',
      parentHref: 'https://github.com/noctisynth',
      copyright: '© 2026 NoeGenesis Lab',
      github: 'github.com/noegenesis-lab',
    },
  },
  zh: {
    meta: {
      title: '认知创生实验室 · NoeGenesis Lab',
      description:
        '独立研究实验室。将认知拆解为连续时间记忆动力学、自治控制逻辑与硬件原生推理，从底层机制重构智能。',
    },
    nav: {
      brand: '认知创生实验室',
      research: '研究',
      standards: '公理',
      trajectory: '演进',
      index: '索引',
      github: 'GitHub',
      switchLabel: 'EN',
      switchHref: '/',
    },
    hero: {
      wordmark: '认知创生实验室',
      subline: 'NoeGenesis Lab · 独立研究实验室',
      tagline:
        '记忆、逻辑和算力是构成认知的基本零件。如果我们能学会操纵它们，我们就能解密并掌控智能。',
      primaryCta: '浏览研究',
      secondaryCta: 'GitHub',
      regimeContracting: '收敛',
      regimeCritical: '临界',
      regimeDivergent: '振荡',
      pauseLabel: '暂停',
      resumeLabel: '继续',
    },
    pillars: {
      eyebrow: '研究主轴',
      heading: '三项耦合机制',
      lead: '智能既非神迹，也无神秘可言。它只是状态动力学、控制逻辑与物理计算的耦合产物。我们拒绝一切黑箱崇拜，直接深入这三项底层机制，逐一确立其运行规律。',
      memory: {
        index: '01',
        cog: '记忆',
        title: '连续时间记忆动力学',
        status: '自研 · 未发表',
        summary:
          '静态上下文窗口只是记忆的粗糙替代品。在记忆方向上，我们并行推进两个独立的实验项目，分别解决动力学记忆中性质不同的根本问题——一个是基础记忆原语的稳定性与精确微分，另一个是持续自适应下的选择性保持。',
        privacyNote:
          '两个项目目前均未发表，方程、证明与实验数据在发布前保持私有。',
        projects: [
          {
            name: 'Exponential Neural Memory ODE',
            acronym: 'enmODE',
            subtitle: '神经记忆 ODE 的稳定性与精确微分',
            status: '自研 · 未发表',
            problemLabel: '解决的问题',
            problem:
              '连续时间记忆神经元在长积分时域下容易出现多稳态发散，反向伴随求解器则面临梯度数值失稳、内存开销过高以及混合精度漂移问题。',
            approachLabel: '研究方向',
            approach:
              '刻画单个记忆动力学系统的稳定与分岔边界，以有界内存的前向模式敏感度取代脆弱的反向伴随积分，并构建混合精度数值保护与不规则采样序列流。',
            focus: [
              '全局稳定性与分岔相界',
              '有界内存前向敏感度',
              '混合精度数值稳定性保护',
              '不规则时间间隔连续流',
            ],
          },
          {
            name: 'Self-Evolving Memory ODE',
            acronym: 'SeMODE',
            subtitle: '选择性保持与自演化记忆架构',
            status: '自研 · 未发表',
            problemLabel: '解决的问题',
            problem:
              '全局处处严格收缩与长期记忆在数学上不可共存——若所有方向一致收缩，历史信息必然指数消逝。而放弃稳定性又会触发表示坍缩、噪声劫持与快慢闭环振荡。',
            approachLabel: '研究方向',
            approach:
              '面向连续流与大模型尺度，构建具备方向选择性更新、紧致有界状态几何、严格因果读写时序与抗离群内生目标的自演化记忆架构。',
            focus: [
              '选择性收缩与受保护记忆槽',
              '旋转不变的紧致有界几何',
              '严格因果的分块先读后写',
              '抗坍缩与抗离群在线自适应',
            ],
          },
        ],
      },
      logic: {
        index: '02',
        cog: '逻辑',
        title: '注意力反转与自治控制',
        status: '自研 · 开源',
        repoLabel: 'noegenesis-lab/harness',
        repoHref: 'https://github.com/noegenesis-lab/harness',
        summary:
          '被外部事件牵着鼻子走的系统算不上自治，不过是被动响应的中断循环。我们开源的 Harness 彻底反转了注意力控制权：外部 CLI 只负责呈递 ContextEvent，哪些信号配得上消耗推理算力，完全由智能体自身维护的持久化规则脚本裁决。',
        highlights: [
          {
            label: '统一 CLI 事件采集',
            detail:
              '统一接入周期拉取源（himalaya、gh、git）与前台流式工具（qq-cli、lark-cli、fswatch），并支持事件合并。',
          },
          {
            label: '脚本门控裁决',
            detail:
              '所有输入事件先经持久化规则脚本判定，输出明确路由裁决后再决定是否授予模型推理回合。',
          },
          {
            label: '跨宿主多轮委派',
            detail:
              '通过双向 stdio 协议在不同智能体运行时之间发起异步多轮委派，并支持重启后的冷恢复。',
          },
        ],
        packagesTitle: '宿主适配器',
        packages: [
          {
            name: '@noegenesis/harness-core',
            target: '宿主无关核心引擎与委派服务',
          },
          {
            name: '@noegenesis/harness-dsh',
            target: 'DeepSeek Harness 原生插件',
          },
          {
            name: '@noegenesis/harness-pi',
            target: 'Pi Coding Agent 扩展',
          },
          {
            name: '@noegenesis/harness-agy',
            target: 'Google Antigravity Sidecar 与 MCP',
          },
          {
            name: '@noegenesis/harness-codex',
            target: 'Codex CLI Socket 守护进程与 MCP',
          },
        ],
        pipelineTitle: '注意力路由管线',
        flowLabels: {
          sources: '外部事件',
          gate: 'Agent 门控脚本',
          verdict: '路由裁决',
        },
        verdicts: [
          {
            id: 'noop',
            desc: '静默丢弃事件，零上下文开销，不打断当前会话。',
          },
          {
            id: 'stage',
            desc: '写入本地持久状态，供后续事件合并或规则回溯读取。',
          },
          {
            id: 'inject',
            desc: '被动排入结构化上下文队列，待下一自然回合时感知。',
          },
          {
            id: 'followup',
            desc: '调度一次新的自治回合，在当前周期结束后处理该事件。',
          },
          {
            id: 'steer',
            desc: '在紧急条件满足时主动介入，重定向当前执行轨迹。',
          },
        ],
      },
      compute: {
        index: '03',
        cog: '算力',
        title: '硬件原生推理执行',
        status: '上游贡献 · 已合入',
        upstreamLabel: 'RustingStudio/RustingStrata',
        upstreamHref: 'https://github.com/RustingStudio/RustingStrata',
        prLabel: 'PR #537',
        prHref: 'https://github.com/RustingStudio/RustingStrata/pull/537',
        summary:
          '认知从不悬浮于硅片之上。一切架构构想最终都要接受访存带宽与执行延迟的裁决。RustingStrata 是由 RustingStudio 原创并维护的纯 Rust GGUF 推理引擎。作为上游贡献者，我们为其实现并合入了 Apple Silicon Metal 后端，补齐了 Metal 计算核、零拷贝统一内存驻留、macOS 兼容性与 ARM64 NEON 混合专家协同执行。',
        benchTitle: 'Metal 后端实测数据 · Qwen4-35B-A3B',
        benchEnv: 'Apple M4 Pro · 48 GB 统一内存 · Q8 KV 缓存',
        rows: [
          {
            workload: 'Prefill · pp512',
            config: '--mtp 0 · Q8 KV',
            ours: 682.2,
            baseline: 614.6,
            baselineLabel: 'llama-bench',
            unit: 'tok/s',
            deltaLabel: '+11.0%',
          },
          {
            workload: 'Decode · tg64',
            config: '--mtp 0 · Q8 KV',
            ours: 54.0,
            baseline: 45.7,
            baselineLabel: 'llama-bench',
            unit: 'tok/s',
            deltaLabel: '+18.3%',
          },
          {
            workload: '长上下文 Prefill · 16K',
            config: 'GQA FlashAttn 优化后',
            ours: 579.3,
            baseline: 460.8,
            baselineLabel: '优化前核',
            unit: 'tok/s',
            deltaLabel: '+25.7%',
          },
          {
            workload: 'Decode · tg128 (MTP 2)',
            config: '+ Repair-LoRA · Q8 KV',
            ours: 81.9,
            baseline: 40.9,
            baselineLabel: 'llama-server',
            unit: 'tok/s',
            deltaLabel: '2.00×',
          },
        ],
        note: '归属与测试条件：RustingStrata 由 RustingStudio 原创维护。以上实测数据采自 Apple M4 Pro（rebase 前提交 53ed468a）。',
        capabilities: [
          { label: '量化格式', value: '31 种 GGUF 量化' },
          { label: 'KV 缓存', value: '7 种模式（含 Q8 / Turbo）' },
          { label: '内存模型', value: '零拷贝统一内存映射' },
          { label: '混合专家', value: 'MTLSharedEvent + NEON' },
        ],
      },
    },
    standards: {
      eyebrow: '公理',
      heading: '三条方法公理',
      lead: '缺乏严密性的宏大构想不过是自欺欺人的玄学。我们构建的每一条定理、控制律与底层计算核，都无条件服从以下三条公理。',
      rules: [
        {
          code: '01',
          title: '机制先于经验',
          body: '无法解释的有效性只是借来的运气。无论是记忆动力学、自治控制还是底层硬件执行，我们绝不止步于经验调参，而是将其彻底还原为可检查的数学机制、显式状态机或具体的物理内存布局。',
        },
        {
          code: '02',
          title: '证伪先于外推',
          body: '物理现实是优雅与否的唯一裁判。任何设想都必须先经受真实约束下的对抗性证伪与端到端实测。只在孤立微基准或乐观规模外推中成立的方案，当场淘汰。',
        },
        {
          code: '03',
          title: '边界先于结论',
          body: '没有边界约束的宏大断言毫无价值。每一条定理、控制策略与性能基准都必须亮明其成立前提——假设条件、信息边界、数值精度与硬件环境，缺一不可。',
        },
      ],
    },
    trajectory: {
      eyebrow: '演进',
      heading: '从独立零件到闭环认知',
      lead: '未经校准的零件拼不出精密机械。我们先分别锻造并证伪记忆、逻辑与算力，再将三者咬合为可检查的统一认知引擎。',
      phases: [
        {
          phase: '阶段 01',
          name: '独立原语锻造',
          state: 'active',
          stateLabel: '当前阶段',
          summary:
            '在记忆、逻辑与算力三条独立轴线上分别确立可验证的底层原语，拒绝在根基未稳时仓促耦合。',
          items: [
            '记忆：enmODE 稳定性理论与 SeMODE 选择性记忆证伪',
            '逻辑：开源脚本门控控制与跨宿主多轮委派',
            '算力：上游 Apple Silicon Metal 本地推理后端贡献',
          ],
        },
        {
          phase: '阶段 02',
          name: '公开验证与校准',
          state: 'queued',
          stateLabel: '下一阶段',
          summary:
            '将通过内部证伪的理论与系统推向公开复现，固化评测基线与参考实现。',
          items: [
            '公开发布 enmODE 与 SeMODE 论文及参考代码',
            '开源长时域与流式场景的对抗性证伪基准',
            '完善跨宿主控制与本地推理的端到端评测体系',
          ],
        },
        {
          phase: '阶段 03',
          name: '三轴耦合闭环',
          state: 'horizon',
          stateLabel: '后续规划',
          summary:
            '将经证明的状态动力学、自治控制与硬件原生推理咬合为单一运行闭环，以可检查的认知机制取代黑箱堆砌。',
          items: [
            '感知记忆状态的异构本地推理调度',
            '结合持久状态与规则门控的长周期自治执行',
            '以可检查的认知执行闭环取代脆弱的提示词循环',
          ],
        },
      ],
    },
    index: {
      label: '索引',
      entries: [
        {
          name: 'Exponential Neural Memory ODE (enmODE)',
          area: '记忆',
          role: '自研 · 未发表',
          kind: 'private',
          lang: 'Python / PyTorch',
          desc: '神经记忆 ODE 的稳定性边界、前向敏感度与数值精度保障研究。',
        },
        {
          name: 'Self-Evolving Memory ODE (SeMODE)',
          area: '记忆',
          role: '自研 · 未发表',
          kind: 'private',
          lang: 'Python / PyTorch',
          desc: '面向连续流的选择性保持、紧致有界几何与因果自演化记忆架构。',
        },
        {
          name: 'noegenesis-lab/harness',
          area: '逻辑',
          role: '自研 · 开源',
          kind: 'public',
          lang: 'TypeScript',
          desc: '脚本门控注意力路由、持久化唤醒与跨宿主双向委派框架。',
          href: 'https://github.com/noegenesis-lab/harness',
        },
        {
          name: 'RustingStudio/RustingStrata',
          area: '算力',
          role: '上游贡献 · 已合入',
          kind: 'upstream',
          lang: 'Rust / Metal',
          desc: 'Apple Silicon Metal 后端、零拷贝统一内存驻留、macOS 兼容与 NEON 混合专家执行。',
          href: 'https://github.com/RustingStudio/RustingStrata/pull/537',
        },
      ],
    },
    footer: {
      summary: '认知创生实验室 · NoeGenesis Lab',
      parentPrefix: '隶属',
      parentName: 'Noctisynth',
      parentHref: 'https://github.com/noctisynth',
      copyright: '© 2026 认知创生实验室',
      github: 'github.com/noegenesis-lab',
    },
  },
};
