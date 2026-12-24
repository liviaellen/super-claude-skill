# Weekly maintenance

Identify maintenance opportunities using current CI, test, documentation and dependency evidence. Prioritize the top root cause within the approved repository and budget. Use /maintain and /verify. Inspect dynamic usage before deleting code, preserve tests, avoid unrelated refactors, and report changes with evidence. Prepare a human-reviewable result; do not merge.

## Chores to rotate through

- Delete dead code
- Fuzz for crashes (isolated environment, safe fixtures)
- Inline experiments that have shipped
- Fix flaky tests
- Speed up CI
- Shrink bundle size
- Keep docs up to date
