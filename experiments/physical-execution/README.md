# Physical execution probe 001 / 物理执行探针

A synthetic window-position outcome checker, not a safety controller. An accepted command is not proof of physical movement.

Run from this directory:

```sh
node verify.test.cjs
node verify.cjs jammed.json
```

Expected jammed verdict: FAILED / TARGET_NOT_OBSERVED. The test suite contains 15 synthetic cases; execution of the committed Node suite is not yet verified.

CONFIRMED means the supplied sensor observation matches the target at the exact deadline within tolerance, not that the command caused movement. FAILED means an eligible observation contradicts the target. UNKNOWN means evidence is missing, invalid or conflicting. REJECTED means device acknowledgement explicitly rejected the command.

Assumptions: trusted common monotonic clock, configured independent position sensor, complete trace, 0–70 degree illustrative range, tolerance at most 2 degrees. Exact deadline sampling is intentionally restrictive; real hardware needs a bounded observation interval, calibrated uncertainty, sensor authentication, replay protection and causal attribution. No real device commands are sent. No hardware or cross-platform conformance is claimed.

Next: capture actual bench traces, test sensor uncertainty and compare acknowledgement-only versus independent observation. Keep physical safety interlocks independent of this checker.
