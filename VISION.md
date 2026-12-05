# From Physics to Silicon — 创造能力纲领 / Invention-first charter

## North star

Enable a complete beginner to become an independent inventor of electronic systems, with a credible route from manipulating physical signals to designing, verifying and eventually testing fabricated silicon. The objective is not to finish a textbook, accumulate components or build a simulator for its own sake.

**Compress the detours, not the physics.** No promise of effortless mastery, industrial fabrication at home, or superiority over a degree without comparative learner evidence.

## The curriculum is a graph of capabilities, not a sequence of subjects

| Capability | Real task | Observable exit criterion | Next constraint |
|---|---|---|---|
| C0 Observe | Extract a weak real-world signal from noise | Predict and measure voltage, current, power and loading; explain a failed measurement | Sensitivity |
| C1 Transform | Build a useful signal conditioner | Meet gain, bandwidth, offset, noise and saturation requirements on unseen inputs | Robustness |
| C2 Decide | Make a reliable event detector | Meet false-trigger and missed-event limits under disturbances | State |
| C3 Remember and act | Build a timed autonomous controller | Correct behavior under sequences, reset, power loss and boundary cases | Complexity |
| C4 Compute | Implement a custom streaming computation | Bit-accurate agreement with a reference, timing and resource budget | Integration |
| C5 Integrate | Design a mixed hardware/software instrument | Measured end-to-end accuracy, latency and energy budget | Physical constraints |
| C6 Make silicon | Translate a chosen function to synthesizable RTL and layout | Simulation, synthesis, equivalence, timing, DRC/LVS and documented PDK constraints | Manufacturability |
| C7 Manufacture and test | Submit an eligible design through a real fabrication route | Actual fabricated device, test board and measured behavior; no simulated substitute | Yield and iteration |

Prerequisites are unlocked when a constraint demands them. A learner may move between capabilities; each independent design must still satisfy the necessary prerequisites.

## One evolving invention spine: an event-driven physical intelligence node

The first example is a low-voltage vibration/acoustic event instrument, not an LED or a generic sensor demo. It must turn a weak noisy input into a reliable event, distinguish time patterns, act under a power budget, and ultimately implement a selected digital accelerator or controller in silicon. Analog front end may remain external in the first chip. Learners may choose a different application if it exercises the same capabilities.

The first mission is **Detect what a threshold alone cannot distinguish**. Input: a synthetic weak event mixed with drift, interference and noise. Output: event timestamps under an explicit latency and false-trigger budget. Baselines: raw threshold and a filtered detector. The learner must predict, choose the filter and threshold, test unseen scenarios, explain failure, and invent an improvement. Synthetic traces are a first step, not evidence of real sensor performance.

## The invention loop

Intent → predict → construct → measure → encounter counterexample → derive necessary physics → redesign → transfer → independently defend.

A lesson must provide an actual design decision, constraints, visible causal signals, a failure mode and a transfer task. A reference design is not a required answer. Score behavior on withheld scenarios, not the similarity of the schematic to the reference.

## Required learning environment

- Reveal charge, field, current, voltage, signal, noise, power, timing and layout at the scale relevant to the decision.
- Provide real interactive construction and measurement; do not substitute screenshots for simulation.
- Reuse existing solvers, RTL simulators, synthesis and PDK tooling when they are fit for purpose. Keep our contribution in invention missions, causal explanations, evaluation, and cross-layer evidence.
- Distinguish analytical, numerical, simulated, measured and fabricated evidence. No level of simulation is fabrication.
- Preserve the learner's own design and failure history; an AI hint should reduce friction without taking over the independent design task.

## Acceptance of the educational hypothesis

Evaluate complete beginners on previously unseen design tasks, with pre/post measurements, transfer to a different domain, time-to-first-working-design, debugging success and retention. Compare with a reasonable conventional learning baseline. Do not assert accelerated mastery until this is demonstrated. Passing our own CI verifies software, not learner outcomes.

## Manufacturing boundary

Start with digital design using a supported open PDK and an available fabrication service; verify actual tool and shuttle eligibility before committing money. A layout passing DRC/LVS is not a working chip. A working chip is not evidence of capability to construct a production lithography machine. Lithography experiments should expose optical transfer, resist and process constraints, with safe simulation before any physical process. Industrial fabrication needs professional facilities and process control.

## Current reality

Existing field, Drude, wiring, LC, PDN and evidence labs are reusable foundations. The four external solver experiment families are evidence assets. Three-dimensional UI probe has been submitted but must be verified separately. No learner superiority, physical silicon, complete RTL-to-GDS flow or fabrication is claimed.

## Decision rule

Reject work that makes the repository bigger without helping a beginner make a better independent design decision or removing a demonstrated barrier between intention and tested hardware.
