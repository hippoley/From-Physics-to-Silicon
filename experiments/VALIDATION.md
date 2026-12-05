# Four-layer experiment validation (draft v0.1)

This is a project-local experimental method, not an industry standard or certification. A pass is scoped to the fixture, solver revision, model, initial state, stimulus, observation times and tolerances.

| Layer | Question | Evidence | Failure example |
|---|---|---|---|
| L1 Electrical topology | Are the intended terminals electrically connected? | Net equivalence and component terminal mapping | Open or shorted load |
| L2 Physical placement | Can the declared layout be assembled under platform rules? | Upstream layout validator | Two leads occupy a15 (run 47470892847) |
| L3 Numerical execution | Did the specified discrete model execute correctly? | Finite observations, solver health, timestep, discrete reference and invariant residuals | Nonconvergence or incorrect companion update |
| L4 Model fidelity | How does the simulated behavior compare to a declared reference? | Continuous reference, model-to-model differences, or independently measured hardware with uncertainty | Fixed LED drop differs from nonlinear model |

L1 and L2 are distinct; a layout validator alone does not prove intended connectivity. L3 is not proof of L4. An L4 comparison against another simulator is not hardware validation. If evidence is absent use UNRESOLVED, not PASS; use NOT_APPLICABLE only with a stated reason. Do not aggregate layers into a single unconditional fidelity claim.

## Recorded examples

- [LED sweep](ohmlet/evidence/sweep-47468817049.json): nine operating points, comparison of simplified and nonlinear models.
- [Divider](ohmlet/evidence/divider-47469543424.json): three resistor ratios, branch current and voltage residuals.
- [RC](ohmlet/evidence/rc-47470228607.json): three step sizes, 30 observations, continuous versus backward Euler references.
- [RLC](ohmlet/evidence/rlc-47470954801.json): three step sizes, relative-to-equilibrium energy, physical resistor dissipation and numerical dissipation. The energy reference is shifted by the constant source voltage; this is not an isolated LC experiment.

## Evidence record requirements

Record fixture identity and revision, solver revision, SI units, model assumptions, initial conditions, stimulus, actual sample times, step size, reference method, residuals, declared tolerances and source run. A reported missing observation is UNRESOLVED; a violated applicable assertion is FAIL. Keep raw evidence and derived interpretations distinguishable. Record hardware fidelity separately; all currently listed Ohmlet examples are simulated.

## Reproduction

Run the [pinned Ohmlet probe](../.github/workflows/ohmlet.yml). The test source is [interop.test.ts](ohmlet/interop.test.ts). An upstream headless pass does not establish GUI import, rendering or external adoption.
