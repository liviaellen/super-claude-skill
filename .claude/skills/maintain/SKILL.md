---
name: maintain
description: Perform a bounded, evidence-driven maintenance pass for flaky tests, dead code, fuzzing, experiment cleanup, CI performance, bundle size or stale documentation.
---

# Maintenance

- Select the user-approved maintenance goal; if none is specified, identify candidates and ask before making broad changes.
- Establish scope, budget, baseline and success criterion from CI logs, coverage, dependency graphs, runtime measurements or documentation discrepancies.
- Prioritize root causes. Do not delete code only because static search found no references; check dynamic calls, exports, configuration and operational dependencies.
- Keep changes focused and reversible. Do not weaken tests or security controls to suppress failures. Use small test fixtures and an authorized non-production environment for fuzzing.
- Run relevant verification, compare evidence with baseline, and report remaining issues.
- Prepare a reviewable summary; do not automatically schedule, merge or deploy changes.

Return: baseline, issue evidence, changes, test results, measured improvement (if applicable), risk and follow-ups.
