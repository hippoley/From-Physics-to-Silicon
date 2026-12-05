# First LED — verified headless Ohmlet replay

Source format: [Ohmlet architecture at 02a5a72](https://github.com/JENW1N/ohmlet/blob/02a5a72183d1630ff3d52a122414f44feb47fcce/ARCHITECTURE.md).

Open Ohmlet, choose More → Import, and select first-led.json. The manually authored layout passed upstream validateLayout and headless SimEngine execution on 2026-12-05. GUI import and 3D rendering are not yet verified. The intended circuit is 5 V → 330 Ω → red LED → ground, using connected breadboard columns 10, 15 and 20.

Predict LED polarity, current and resistor voltage before running. Compare the observed current to the fixed 2 V teaching approximation (9.09 mA). Ohmlet documents a nonlinear red LED and 0.01 Ω source resistance, so numerical equality is not expected. Record simulator revision, measured current and pin voltages. Check KVL using measured source terminal voltage rather than assuming exactly 5 V.

This file uses the documented version-1 layout format; no Ohmlet code is copied or bundled. See [upstream](https://github.com/JENW1N/ohmlet).

## Recorded result (2026-12-05)

[Successful Actions run](https://github.com/hippoley/From-Physics-to-Silicon/actions/runs/47467706162), head 22ce590d285f1312f2db8bf20d9228d35bf5827a. [Preserved measurement JSON](evidence/run-47467706162.json) is a transcription of the downloaded artifact 15909488173; archive SHA-256 verified against GitHub: `65c849b5b08dcf764bb299c04ca21f6ae0cf1eba93bd5b548416e6fae030c2b0`.

At 50 ms: resistor-derived current 9.701425 mA, LED telemetry 9.701423 mA, LED drop 1.798433 V, source terminal voltage 4.999903 V. The fixed-drop reference gives 9.090909 mA; the nonlinear result is 6.72% higher relative to that reference. This is a model comparison, not measured hardware, GUI integration, or upstream endorsement. The probe uses voltage/current/brightness/burn-state assertions; the reported difference is not a failure threshold.

## Extended benchmark evidence

- [LED sweep](evidence/sweep-47468817049.json)
- [Resistive divider](evidence/divider-47469543424.json)
- [RC timestep convergence](evidence/rc-47470228607.json)
- [RLC energy balance](evidence/rlc-47470954801.json)

RLC at 20 ms: numerical dissipation is 82.651, 61.120 and 18.907 µJ for 200, 100 and 20 µs steps respectively. Initial shifted energy is 125 µJ; physical resistor loss and remaining shifted energy are recorded separately. See the [four-layer validation draft](../VALIDATION.md). This is a driven series RLC circuit, not an isolated lossless oscillator.
