# From Physics to Silicon

**Don't memorize electronics. Discover it.**

从零基础到独立发明电子系统，再到可验证的芯片设计。以真实创造任务驱动必要的物理、数学、电路、计算与制造知识，而非复制学科目录。

**[Invention-first charter / 创造能力纲领](VISION.md)** — our goal is independent design and transfer, not course completion. The existing labs are foundations; the full invention-to-silicon route and learner advantage are not yet demonstrated.

[Start the labs / 开始实验](index.html) · [Deep dive: power integrity / 深入第一章](chapters/01-energy.html) · [Read the textbook / 阅读教材](chapters/01-energy.md)

> Why can a chip powered at 1 V fail when more computation units switch on? Can a capacitor fix it forever?

Start with this question. Predict the answer, change the circuit, inspect the waveform, then derive the model. No API key or backend required.

**30-second experiment:** Download or clone this repository, open `chapters/01-energy.html` in your browser, and compare 80 mΩ and 20 mΩ supply paths. Then change the capacitance. Observe which change fixes steady-state voltage and which only buys time. The links above point to source files on GitHub, not a verified hosted demo.

## Start here: play with invisible forces

[Electric Field Sandbox / 电场沙盒](labs/field.html) — open locally after cloning. Drag two source charges and the probe, toggle the potential heatmap, and discover why zero potential does not imply zero electric field. No dependencies. Run `node labs/field.test.cjs` for six invariant checks.

[Inside Copper / 铜线内部](labs/drude.html) — reverse the field, explore electron drift and scattering, and derive Ohm's law from the classical Drude model. The animation is illustrative; quantitative outputs use SI units.

[Energy Exchange / 电磁储能](labs/lc.html) — play or scrub the LC oscillation, inspect capacitor polarity, current and energy conservation. Ideal lossless model with schematic field visualization. Use Generate experiment link to share a versioned snapshot of capacitance, inductance and phase. Hosted links require a working deployment; local file URLs are machine-specific.

[Chip Rescue / 芯片救援](chapters/01-energy.html#mission-lab) — launch a simulated compute workload, change supply resistance and decoupling, and inspect the voltage waveform.

[Wire Lab / 自由接线挑战](labs/wire.html) — connect terminals to light an LED, diagnose reversed polarity, missing current limiting and direct shorts. Restricted educational topology model, not a general breadboard simulator. Run `node labs/wire.test.cjs`. Generate experiment links to preserve supply voltage, resistance and wire topology, including intentional faults. Local file links are machine-specific; hosted sharing requires deployment.

## Open challenge library / 开放挑战库

[CH-001](challenges/short.json) · [CH-002](challenges/reverse.json) · [CH-003](challenges/overcurrent.json). Download or copy the JSON into Wire Lab's custom challenge importer, diagnose, then repair. Run `node challenges/catalog.test.cjs` to replay all three fixtures with the restricted teaching solver. These are not independent hardware or SPICE validation.

## Eight questions, one journey

| Lab | Question | Model | Transfer |
|---|---|---|---|
| 01 Energy | Why does a chip lose voltage? | Ohm's law, power | Power integrity |
| 02 Amplification | How can a small signal control a larger one? | Clipped small-signal model | Audio, sensors |
| 03 Robustness | Why does feedback help? | Static negative feedback | Control |
| 04 State | Can a circuit remember? | RC dynamics | Memory, timing |
| 05 Computation | How does state become computation? | Four-bit accumulator | ALU, CPU |
| 06 Integration | Why do chips get hot? | CMOS switching power | Thermal budget |
| 07 Fabrication | How does light become a pattern? | Gaussian blur + resist threshold | Lithography |
| 08 Resolution | What limits feature size? | Rayleigh scaling | DUV/EUV |

## How to learn

**Predict → Play → Derive → Verify → Break → Transfer**

Each lab offers a prediction, parameter controls, live plot, mechanism, derivation, counterexample and challenge. Progress is self-reported. Analytical demonstrations are not substitutes for transistor-level simulation or measured hardware.

## Evidence before claims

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

## Reproduce one experiment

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

### Verify your own measurements

Run `node experiments/verify.cjs experiments/pdn-step.json measurements.json`.
A measurement envelope contains `experimentId`, a non-empty `solver` label, and `observations` with `quantity`, `timeSeconds`, and `value`. Use SI units and exactly the fixture observation times. Exit codes: 0 PASS, 1 FAIL, 2 UNRESOLVED or invalid input. The report records the fixture SHA-256. This checks numerical agreement, not solver identity or provenance.

```sh
node test.cjs
```

The unified test entry now includes the field, wiring and measurement-contract regressions.

## Help us break a model

Found a wrong prediction, confusing diagram, missing assumption, or a more useful engineering example? [Open an issue](https://github.com/hippoley/From-Physics-to-Silicon/issues/new) with:

- Lab and parameter values
- Your predicted result and why
- Observed result (screenshot, equation, simulator output or measurement)
- A minimal reproduction and proposed correction, if available

You do not need to write code to contribute. A reproducible counterexample is valuable.

## Download and play offline / 下载即玩

The [Offline lab package workflow](https://github.com/hippoley/From-Physics-to-Silicon/actions/workflows/offline.yml) builds a ZIP after numerical and static-site checks. Open a successful run and download the `physics-to-silicon-offline` artifact (GitHub sign-in may be required), extract the entire archive, then follow [OFFLINE.md](OFFLINE.md). Artifacts expire after 30 days. A permanent release and anonymous download are not yet established.

## Run or publish

Open `index.html` locally. To publish: Settings → Pages → Build and deployment → Source: GitHub Actions. The `Publish lab portal` workflow runs numerical checks and builds an allowlisted static site with `node scripts/build-site.cjs` before deployment. The expected Pages address is `https://hippoley.github.io/From-Physics-to-Silicon/`; availability is not yet verified. For local HTTP preview, run `node scripts/build-site.cjs` then `python -m http.server 8000 --directory _site` and open `http://localhost:8000/`. The chapter workspace embeds a Markdown snapshot for offline use; update its embedded JSON whenever editing the Markdown.

## Scope and roadmap

Original educational content, not a reproduction of CODE or an industrial process simulator. Chinese lessons with English section labels; full English translation is not yet included.

Next: invention mission 01 (weak noisy event detection with withheld tests), independent design assessment, RTL implementation of a selected useful function, PDK-backed layout, lithography models and an eligible fabrication/test route. Existing solver validation remains infrastructure rather than the curriculum itself.

## Further reading

- [CODE interactive companion](https://codehiddenlanguage.com/)
- [MIT OpenCourseWare](https://ocw.mit.edu/)
- [CircuitJS1](https://github.com/sharpie7/circuitjs1)
- [Nand2Tetris](https://www.nand2tetris.org/)
- [SkyWater PDK](https://github.com/google/skywater-pdk)
- [Chris Mack lithography textbook](https://www.lithoguru.com/textbook/)
- [OpenILT](https://github.com/OpenOPC/OpenILT)
