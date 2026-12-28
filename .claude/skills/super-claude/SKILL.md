---
name: super-claude
description: Deliver a large, outcome-oriented coding task from a problem statement through implementation, review and reproducible verification. Use for substantial features, migrations, bug campaigns or system improvements.
---

# Outcome-driven execution

## Establish the objective
- Identify the user's requested outcome, acceptance criteria, constraints, affected surfaces, and time/cost budget.
- Read relevant repository guidance and project principles. Inspect actual implementation, tests, CI, and tool access. Do not assume unavailable integrations or commands.
- Ask about ambiguity only when deciding incorrectly would materially affect safety, requirements, or architecture. Otherwise state reasonable assumptions.

## Plan and execute
- Divide the objective into independently verifiable slices; identify dependencies and risks.
- If approved agent orchestration is available, delegate independent tasks with clearly scoped files, acceptance criteria, and a shared integration plan. Otherwise implement sequentially.
- For each slice, make the smallest coherent change that satisfies the outcome. Preserve unrelated user edits and existing interfaces unless a change is requested.
- Pause before irreversible or external actions, exposure of protected data, permission changes, destructive migrations, or decisions that exceed delegated scope.

## Prove the work
- Apply the verify skill to test the changed behavior end to end.
- Save the build, start and test commands that worked in `docs/VERIFICATION.md`, unless it already covers them, so the next session can start from there.
- Apply review-changes to inspect correctness, security and regressions; fix evidenced issues and retest.
- For an unfamiliar or complex change, offer a diagram or interactive walkthrough (explain-system) that reviewers can open with the diff.
- Record commands, test outcomes, changed files, and remaining risks. If full verification is unavailable, explain what is missing rather than claiming success.

## Return
Provide the outcome achieved, key decisions, files changed, verification evidence, residual risks, and the next decision if needed. Do not merge, deploy, schedule, or publish without authorization.
