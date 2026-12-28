---
name: optimize
description: Improve a measurable performance, latency, resource or CI metric while preserving behavior and quality. Use when asked to optimize or hit a performance target.
---

# Measure, improve, verify

- Specify the target metric, measurement method, representative workload, constraints and baseline. If undefined, propose a measurable target.
- Measure repeatedly under comparable conditions. Record sample size, environment, warm-up/cache state and versions when relevant.
- Profile to find bottlenecks. Prioritize interventions supported by data, not intuition alone.
- Make one coherent improvement at a time; preserve correctness, accessibility, security and compatibility.
- When the target is CI or test time, keep every test on its current trigger unless the user has approved changing it. If the target can't be met that way, report the best result and offer the test change as a separate option.
- Repeat measurements using the same workload and run regression verification.
- Compare before and after with absolute and relative change. Distinguish measured improvement from noisy or inconclusive results. Keep iterating until the target is met or the budget runs out; report remaining bottlenecks.

Do not change production configuration or collect sensitive telemetry without explicit authorization.
