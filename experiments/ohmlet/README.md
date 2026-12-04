# First LED — Ohmlet import candidate

Source format: [Ohmlet architecture at 02a5a72](https://github.com/JENW1N/ohmlet/blob/02a5a72183d1630ff3d52a122414f44feb47fcce/ARCHITECTURE.md).

Open Ohmlet, choose More → Import, and select first-led.json. This layout is a manually authored candidate; actual import and simulation are not yet verified. The intended circuit is 5 V → 330 Ω → red LED → ground, using connected breadboard columns 10, 15 and 20.

Predict LED polarity, current and resistor voltage before running. Compare the observed current to the fixed 2 V teaching approximation (9.09 mA). Ohmlet documents a nonlinear red LED and 0.01 Ω source resistance, so numerical equality is not expected. Record simulator revision, measured current and pin voltages. Check KVL using measured source terminal voltage rather than assuming exactly 5 V.

This file uses the documented version-1 layout format; no Ohmlet code is copied or bundled. See [upstream](https://github.com/JENW1N/ohmlet).
