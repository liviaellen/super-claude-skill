---
name: verify
description: Verify a code change or feature against real acceptance criteria using repository-native tests, runtime checks and end-to-end evidence. Use before declaring work done or when asked to verify.
---

# Verify end to end

1. Read docs/VERIFICATION.md and any scoped repository instructions. Inspect manifests, CI workflows, test configuration and documented local services. Confirm which checks are safe and available.
2. Define an acceptance matrix: requirement, expected observation, check to run, result. Include normal use, failure paths and relevant boundaries.
3. Run the smallest relevant static checks and unit/integration tests first. Use repository-supported commands; capture commands, exit codes and meaningful output.
4. Test end to end with whatever the project has: a browser (for example the Claude Chrome extension), a mobile simulator, or the service running in a Docker container. Start the documented local or test service and exercise the affected flow. Check loading, success, error and empty states as applicable. If it is an API, exercise real endpoints with safe fixtures and verify status and payload.
5. For data or ML changes, verify schema, dataset split/leakage boundaries, reproducibility, behavior on representative fixtures and any defined quality metric. Avoid exporting private data.
6. Fix failures caused by the change and rerun the affected checks. Diagnose unrelated or pre-existing failures separately; do not relax assertions simply to pass.
7. Stop owned test processes and remove only temporary resources created during verification. Never run destructive tests against production.
8. If `docs/VERIFICATION.md` didn't already cover how to build, start or test the project, save what worked there so the next session can start from it. Create the file if it's missing, with a section per package in a monorepo. Record only commands that ran successfully, never secrets. Change what people wrote only when it steered this run wrong, and name the file in your report. Leave this edit uncommitted and out of any pull request unless the user asks to include it.

If a subsystem needs its own steps, suggest a scoped `verify` skill in that directory's `.claude/skills/`.

## Report
| Check | Command or method | Outcome | Evidence |
| --- | --- | --- | --- |
| ... | ... | PASS / FAIL / NOT RUN | ... |

Include limitations and required manual checks. A skipped, missing or blocked check is NOT RUN, never PASS.
