# From Physics to Silicon · 八问造芯

**Build intuition, not just vocabulary. 从物理现象重建计算与制造。**

Eight browser-native experiments connect energy, amplification, robustness, state, computation, integration, fabrication and resolution. No installation, API key, or backend required.

## Play / 开始实验
Open index.html locally. To publish: Settings → Pages → Deploy from a branch → main / root. Each lab has a prediction, sliders, a live plot, mechanism, derivation, counterexample and challenge. Progress is self-reported.

| Lab | Model | Transfer |
|---|---|---|
| 01 Energy | Ohm's law and power | power supplies, heat |
| 02 Amplification | clipped small-signal model | audio, sensors |
| 03 Robustness | static negative feedback | control, error sensitivity |
| 04 State | RC dynamics | memory, timing |
| 05 Computation | four-bit accumulator | ALU, register, CPU |
| 06 Integration | CMOS switching power | chip power and thermal budget |
| 07 Fabrication | Gaussian blur + resist threshold | lithography, imaging |
| 08 Resolution | Rayleigh scaling | DUV/EUV, inverse design |

## Evidence / 验证
Run node test.cjs. Numerical checks are not industrial validation or browser certification.

## Scope
Original educational content, not a reproduction of CODE or industrial process simulation. Chinese lessons with English section labels; full English translation is not yet included.

## Study sources
- [CODE interactive companion](https://codehiddenlanguage.com/)
- [MIT OpenCourseWare](https://ocw.mit.edu/)
- [CircuitJS1](https://github.com/sharpie7/circuitjs1)
- [Nand2Tetris](https://www.nand2tetris.org/)
- [SkyWater PDK](https://github.com/google/skywater-pdk)
- [Chris Mack lithography textbook](https://www.lithoguru.com/textbook/)
- [OpenILT](https://github.com/OpenOPC/OpenILT)

## Contribute
Submit reproducible counterexamples, improved models or new experiments with equations, units, assumptions and reference cases.

## Roadmap
SPICE validation, gate-level CPU, PDK-backed layout, Fourier optics and inverse lithography, English translations.

## Deep dive / 深度章节
- [01 Energy: charge, field, circuit and conservation](chapters/01-energy.html) — interactive switch, source resistance, energy balance, maximum power and numeric challenge. Run `node energy.test.cjs`.

### Chapter 01 reading workspace
[Markdown textbook](chapters/01-energy.md) · [Interactive three-pane workspace](chapters/01-energy.html). The embedded Markdown snapshot permits offline reading; parity is checked by `node chapter.test.cjs`. Update the embedded JSON whenever editing the Markdown.

Chapter 01 now includes DC, RC pulse, PDN frequency and RLC step labs. The RLC test independently compares a numerical Fourier integral against the frequency-domain model and checks energy conservation. No measured hardware or browser certification yet.

Chapter 01 also covers ideal transmission-line reflections and propagation delay. Run `node tline.test.cjs` for boundary-condition checks. SPICE comparison is provided separately via `node spice/compare.cjs` (requires ngspice); it is not a hardware measurement.

### Presentation QA
The chapter uses offline native MathML for selected key derivations, with Markdown source parity. Browser regression: `npm install --no-save playwright@1.51.1`, `npx playwright install chromium firefox`, `node browser.test.cjs`. CI uploads viewport screenshots. Automated checks do not replace human visual review.
