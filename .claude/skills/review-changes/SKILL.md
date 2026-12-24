---
name: review-changes
description: Review a working tree, commit or pull request for actionable correctness, security, reliability, compatibility and test coverage problems before handoff.
---

# Review changes

- If the built-in `/code-review` command is available, suggest it too (`/code-review low` for a quick, cheap pass, `medium` for more depth).
- Establish the diff range and user intent. Check repository principles and relevant test expectations.
- Inspect changed code and surrounding callers, data contracts, failure paths, auth boundaries and concurrent behavior as applicable.
- Prioritize concrete regressions, exploitable flaws, data loss and broken assumptions. Avoid speculative or purely stylistic issues.
- For each finding, identify severity, file and line or symbol, triggering scenario, expected behavior, and a practical fix. Mark uncertainty explicitly.
- Review test adequacy and run targeted checks only when safe and permitted. A review is not evidence that all tests passed.
- If no actionable issue is found, say so and identify unverified areas. Do not approve, merge or dismiss review comments unless explicitly authorized.
