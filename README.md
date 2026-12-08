# From Physics to Silicon

**Don't memorize electronics. Discover it. / 不要背诵电子工程，亲手发现它。**

从零基础到独立发明电子系统，再到可验证的芯片设计。以真实创造任务驱动必要的物理、数学、电路、计算与制造知识，而非复制学科目录。

From zero experience to independent electronic invention and verifiable chip design. Real invention tasks drive the physics, mathematics, circuits, computation and manufacturing you need.

**[Invention-first charter / 创造能力纲领](VISION.md)** — our goal is independent design and transfer, not course completion. The existing labs are foundations; the full invention-to-silicon route and learner advantage are not yet demonstrated.

[Start the labs / 开始实验](index.html) · [Deep dive: power integrity / 深入第一章](chapters/01-energy.html) · [Read the textbook / 阅读教材](chapters/01-energy.md)

> Why can a chip powered at 1 V fail when more computation units switch on? Can a capacitor fix it forever?

Start with this question. Predict the answer, change the circuit, inspect the waveform, then derive the model. No API key or backend required.

**30-second experiment:** Download or clone this repository, open `chapters/01-energy.html` in your browser, and compare 80 mΩ and 20 mΩ supply paths. Then change the capacitance. Observe which change fixes steady-state voltage and which only buys time. The links above point to source files on GitHub, not a verified hosted demo.

**[发明任务 01 · 信号猎手 / Signal hunter](labs/invention.html)** — 下载完整仓库后在浏览器打开；设计并验证因果滤波检测器。 / Open locally after downloading the complete repository; design and validate a causal event detector. GitHub source view is not a live demo.

## Play now / 如何真正打开交互实验

**GitHub source links are not live demos. / GitHub 源码链接不是在线交互页面。**

[Download an offline build / 下载离线实验包](https://github.com/hippoley/From-Physics-to-Silicon/actions/runs/47475848210) → sign in if required → download `physics-to-silicon-offline` → extract all files → open `index.html`.

登录后下载构建产物，完整解压，用电脑浏览器打开首页。上述已成功运行的历史构建包含六个实验入口；不保证永久可下载。在线 Pages 部署尚未验证。

| Entry / 入口 | Actual interaction / 实际交互 |
|---|---|
| [Field / 电场](labs/field.html) | Move charges / 拖动电荷 |
| [Copper / 铜线](labs/drude.html) | Change field and scattering / 调节电场与散射 |
| [Wiring / 接线](labs/wire.html) | Connect and repair / 接线及排故 |
| [LC / 储能](labs/lc.html) | Scrub oscillation phase / 调节振荡相位 |
| [Chip rescue / 芯片救援](chapters/01-energy.html#mission-lab) | Change supply constraints / 改变供电约束 |
| [Evidence / 证据](labs/evidence.html) | Replay recorded simulations / 回放实际仿真记录 |

## Start here / 从看不见的力量开始

[Electric Field Sandbox / 电场沙盒](labs/field.html) — open locally after cloning. Drag two source charges and the probe, toggle the potential heatmap, and discover why zero potential does not imply zero electric field. No dependencies. Run `node labs/field.test.cjs` for six invariant checks.

[Inside Copper / 铜线内部](labs/drude.html) — reverse the field, explore electron drift and scattering, and derive Ohm's law from the classical Drude model. The animation is illustrative; quantitative outputs use SI units.

[Energy Exchange / 电磁储能](labs/lc.html) — play or scrub the LC oscillation, inspect capacitor polarity, current and energy conservation. Ideal lossless model with schematic field visualization. Use Generate experiment link to share a versioned snapshot of capacitance, inductance and phase. Hosted links require a working deployment; local file URLs are machine-specific.

[Chip Rescue / 芯片救援](chapters/01-energy.html#mission-lab) — launch a simulated compute workload, change supply resistance and decoupling, and inspect the voltage waveform.

[Wire Lab / 自由接线挑战](labs/wire.html) — connect terminals to light an LED, diagnose reversed polarity, missing current limiting and direct shorts. Restricted educational topology model, not a general breadboard simulator. Run `node labs/wire.test.cjs`. Generate experiment links to preserve supply voltage, resistance and wire topology, including intentional faults. Local file links are machine-specific; hosted sharing requires deployment.

## Open challenge library / 开放挑战库

[CH-001](challenges/short.json) · [CH-002](challenges/reverse.json) · [CH-003](challenges/overcurrent.json). Download or copy the JSON into Wire Lab's custom challenge importer, diagnose, then repair. Run `node challenges/catalog.test.cjs` to replay all three fixtures with the restricted teaching solver. These are not independent hardware or SPICE validation.

## Eight questions, one journey / 八个问题，一条创造路径

| Lab | Question | Model | Transfer |
|---|---|---|---|
| 01 Energy 能量 | Why does a chip lose voltage? 为什么芯片掉压？ | Ohm's law, power 欧姆定律与功率 | Power integrity 电源完整性 |
| 02 Amplification 放大 | How can a small signal control a larger one? 小信号如何控制大信号？ | Clipped small-signal model 限幅小信号模型 | Audio, sensors 音频与传感 |
| 03 Robustness 鲁棒性 | Why does feedback help? 反馈为何有效？ | Static negative feedback 静态负反馈 | Control 控制 |
| 04 State 状态 | Can a circuit remember? 电路能记忆吗？ | RC dynamics RC 动态 | Memory, timing 记忆与时序 |
| 05 Computation 计算 | How does state become computation? 状态如何变成计算？ | Four-bit accumulator 四位累加器 | ALU, CPU 运算单元与处理器 |
| 06 Integration 集成 | Why do chips get hot? 芯片为何发热？ | CMOS switching power CMOS 切换功耗 | Thermal budget 热预算 |
| 07 Fabrication 制造 | How does light become a pattern? 光如何形成图案？ | Gaussian blur + resist threshold 高斯模糊与胶阈值 | Lithography 光刻 |
| 08 Resolution 分辨率 | What limits feature size? 什么限制最小特征尺寸？ | Rayleigh scaling 瑞利尺度关系 | DUV/EUV 深紫外与极紫外 |

## How to learn / 如何学习

**Predict → Play → Derive → Verify → Break → Transfer**

**预测 → 操作 → 推导 → 验证 → 制造反例 → 迁移**

Each lab offers a prediction, parameter controls, live plot, mechanism, derivation, counterexample and challenge. Progress is self-reported. Analytical demonstrations are not substitutes for transistor-level simulation or measured hardware.

## Evidence before claims / 证据先于结论

Run from the repository root:

```sh
node test.cjs
node energy.test.cjs
node chapter.test.cjs
node tline.test.cjs
```

Optional independent simulator comparison: `node spice/compare.cjs` (requires ngspice).

Chapter 01 includes DC, RC pulse, PDN frequency, RLC step and ideal transmission-line labs. RLC checks compare a numerical Fourier integral with the frequency-domain model and check energy conservation. Markdown snapshot parity is checked by the chapter test.

Browser regression: `npm install --no-save playwright@1.51.1`, `npx playwright install chromium firefox`, `node browser.test.cjs`. CI uploads viewport screenshots. Automated checks do not replace human visual review. No measured hardware or browser certification is claimed.

## Reproduce one experiment / 独立复现实验

[PDN-STEP-001 SPICE netlist](experiments/pdn-step.cir) · [Public reproduction challenge #1](https://github.com/hippoley/From-Physics-to-Silicon/issues/1)

```sh
ngspice -b experiments/pdn-step.cir
```

Ideal instantaneous-step reference: 0.958538823 V at 5 µs after the step, 0.920 V at steady state. The netlist uses a 1 ns ramp rather than an instantaneous step, so a small discrepancy is expected. The reference was computed analytically; the new netlist has not yet been independently executed.

The local HTML entry supports `#lab-1` through `#lab-8` for direct lab navigation.

## Simulator interoperability / 跨仿真器实验

[First LED for Ohmlet](experiments/ohmlet/first-led.json) · [Import and measurement guide](experiments/ohmlet/README.md). A version-1 layout accepted by the upstream validator and headless SimEngine at pinned revision 02a5a72. [Successful replay](https://github.com/hippoley/From-Physics-to-Silicon/actions/runs/47467706162): 9.701425 mA vs 9.090909 mA in our fixed-drop model. GUI import and 3D rendering remain unverified.

[PDN-STEP-001 measurement fixture](experiments/pdn-step.json) defines initial conditions, SI quantities, time-indexed observations and absolute tolerances independently of a UI. It is an analytical reference, not a verified third-party simulator import.

[Ohmlet upstream discussion #1](https://github.com/JENW1N/ohmlet/issues/1) — we asked about version-pinned simulation adapters and time-indexed observations. No upstream endorsement or integration is claimed.

### Verify your own measurements / 验证自己的测量结果

Run `node experiments/verify.cjs experiments/pdn-step.json measurements.json`.
A measurement envelope contains `experimentId`, a non-empty `solver` label, and `observations` with `quantity`, `timeSeconds`, and `value`. Use SI units and exactly the fixture observation times. Exit codes: 0 PASS, 1 FAIL, 2 UNRESOLVED or invalid input. The report records the fixture SHA-256. This checks numerical agreement, not solver identity or provenance.

```sh
node test.cjs
```

The unified test entry now includes the field, wiring and measurement-contract regressions.

## Help us break a model / 欢迎寻找反例

Found a wrong prediction, confusing diagram, missing assumption, or a more useful engineering example? [Open an issue](https://github.com/hippoley/From-Physics-to-Silicon/issues/new) with:

- Lab and parameter values
- Your predicted result and why
- Observed result (screenshot, equation, simulator output or measurement)
- A minimal reproduction and proposed correction, if available

You do not need to write code to contribute. A reproducible counterexample is valuable.

## Download and play offline / 下载即玩

The [Offline lab package workflow](https://github.com/hippoley/From-Physics-to-Silicon/actions/workflows/offline.yml) builds a ZIP after numerical and static-site checks. Open a successful run and download the `physics-to-silicon-offline` artifact (GitHub sign-in may be required), extract the entire archive, then follow [OFFLINE.md](OFFLINE.md). Artifacts expire after 30 days. A permanent release and anonymous download are not yet established.

## Run or publish / 运行与发布

Open `index.html` locally. To publish: Settings → Pages → Build and deployment → Source: GitHub Actions. The `Publish lab portal` workflow runs numerical checks and builds an allowlisted static site with `node scripts/build-site.cjs` before deployment. The expected Pages address is `https://hippoley.github.io/From-Physics-to-Silicon/`; availability is not yet verified. For local HTTP preview, run `node scripts/build-site.cjs` then `python -m http.server 8000 --directory _site` and open `http://localhost:8000/`. The chapter workspace embeds a Markdown snapshot for offline use; update its embedded JSON whenever editing the Markdown.

## Scope and roadmap / 范围与路线

Original educational content, not a reproduction of CODE or an industrial process simulator. Bilingual documentation is being migrated incrementally; lesson and interface translation remains incomplete. / 正在逐步迁移至双语文档，教材与界面的完整翻译尚未完成。

Next: invention mission 01 (weak noisy event detection with withheld tests), independent design assessment, RTL implementation of a selected useful function, PDK-backed layout, lithography models and an eligible fabrication/test route. Existing solver validation remains infrastructure rather than the curriculum itself.

## Research frontier / 研究前沿：从硅到可信物理执行

**Research question / 研究问题：** Where should an AI-generated policy execute, and how can its physical effects be independently verified? AI 生成的策略应该在哪一层执行，如何独立验证其物理效果？

The working hypothesis is a separation between an AI control plane (intent, policy generation, exception handling) and a constrained physical execution plane (authorization, fresh state checks, scheduling, actuation and independent observation). This is a research hypothesis, not an established new industry category or a demonstrated product.

| Layer / 层级 | Candidate / 候选 | Decision criterion / 选择依据 |
|---|---|---|
| Semantic planning / 语义规划 | LLM | Ambiguity and policy generation |
| Flexible execution / 灵活执行 | CPU | Complexity and maintainability |
| Packet-path processing / 数据路径处理 | eBPF / XDP | Measured software-path overhead |
| Local control / 本地控制 | MCU / ESP32 | Cost, power and deadlines |
| Parallel deterministic logic / 确定性并行逻辑 | FPGA | Demonstrated timing or throughput gap |

### Three falsifiable experiments / 三个可证伪实验

| Experiment | Baseline and intervention | Evidence and rejection criterion |
|---|---|---|
| Task placement / 计算卸载 | Same workload on CPU, MCU and FPGA where feasible | Compare end-to-end p50/p99 latency, jitter, energy and implementation cost; reject FPGA if it provides no relevant benefit |
| Independent execution verification / 独立执行验证 | Command acknowledgement versus separate physical sensor observation | Inject stale state, duplicate commands, actuator faults and missing feedback; reject the verifier if it reports confirmed success without sufficient evidence |
| Bounded autonomy / 有界自治 | Model-per-decision versus local policy with exception escalation | Measure model calls, deadline misses, control quality and offline operation; reject the local policy if reduced calls compromise agreed constraints |

A ventilation controller is a candidate testbed: CO₂ observations, window position, policy expiry and physical feedback. Use a simulator or isolated bench first; enforce device-specific limits and manual override. A missing or contradictory observation must yield UNKNOWN rather than confirmed success.

### Evidence and adoption / 证据与外部采用

- Publish portable input traces, fault cases, expected outcomes, measurement units and versioned execution contracts before claiming generality.
- Distinguish analytical models, software tests, RTL simulation, synthesis, measured hardware and independent reproduction.
- Treat third-party reproduction, integration and counterexamples as stronger evidence than repository activity or stars.
- Reuse existing infrastructure: [P4](https://p4.org/), [AF_XDP](https://docs.kernel.org/networking/af_xdp.html), [OPC Foundation](https://opcfoundation.org/). These are related technologies, not evidence of novelty or adoption.

**Status / 状态:** proposed research track only. No new hardware benchmark, cross-platform conformance result, or third-party adoption is claimed. The existing invention-first labs remain the foundation. The next deliverable is a reproducible, fault-injected execution trace and independent outcome checker, not another framework.

## Further reading / 延伸阅读

- [CODE interactive companion](https://codehiddenlanguage.com/)
- [MIT OpenCourseWare](https://ocw.mit.edu/)
- [CircuitJS1](https://github.com/sharpie7/circuitjs1)
- [Nand2Tetris](https://www.nand2tetris.org/)
- [SkyWater PDK](https://github.com/google/skywater-pdk)
- [Chris Mack lithography textbook](https://www.lithoguru.com/textbook/)
- [OpenILT](https://github.com/OpenOPC/OpenILT)
