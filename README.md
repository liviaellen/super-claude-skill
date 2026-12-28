<div align="center">

# ⚡ Super Claude Skill

**Use Claude Code like its creator.**

Six Claude Code skills that turn Boris Cherny's 12 tips into a workflow you can install.

[![npm](https://img.shields.io/npm/v/super-claude-skill?color=d97757)](https://www.npmjs.com/package/super-claude-skill)
![node](https://img.shields.io/badge/node-%3E%3D18.17-339933?logo=node.js&logoColor=white)
[![ko-fi](https://img.shields.io/badge/Buy_me_a_coffee-ko--fi-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/liviaellen)

```bash
npx super-claude-skill
```

</div>

> Make the outcome clear. Give the agent context. Verify the result. Repeat.

This is a community implementation inspired by [Boris Cherny's thread on how he uses Claude Code](https://x.com/bcherny/status/2135821781680509089). **It is not affiliated with Anthropic or Claude Code**, and it is not a skill written by Boris Cherny.

```mermaid
flowchart LR
    A([🎯 Outcome]) --> B[/super-claude/]
    B --> C[Build in slices]
    C --> D[/verify/]
    D --> E[/review-changes/]
    E --> F([✅ Evidence])
    D -. fails .-> C
```

## 🚀 Install

| I want | Run |
| --- | --- |
| Skills and project templates | `npx super-claude-skill` |
| A preview first | `npx super-claude-skill --dry-run` |
| Skills for all my projects | `npx super-claude-skill --global` |
| Just the skills, via [skills.sh](https://skills.sh) | `npx skills add liviaellen/super-claude-skill` |

<details>
<summary>Claude Code plugin, or a Python installer</summary>

Inside Claude Code:

```text
/plugin marketplace add liviaellen/super-claude-skill
/plugin install super-claude@super-claude-skill
```

Plugin skills are namespaced, for example `/super-claude:verify`. The plugin installs only the six skills.

From a clone of this repo:

```bash
python3 scripts/install.py /absolute/path/to/your/repo --dry-run
python3 scripts/install.py /absolute/path/to/your/repo
```

</details>

<p align="center">
  <img src="https://raw.githubusercontent.com/liviaellen/super-claude-skill/main/assets/install.png" alt="Terminal output of npx super-claude-skill: welcome banner, 18 files added, next steps and the six skills" width="720">
</p>

The installers never overwrite your existing files. Replace the placeholders in the templates before relying on them, and merge `CLAUDE.md` by hand if you already have one.

## 📝 What's changed

### Unreleased (not on npm yet)

- `/verify` saves the build, start and test commands that worked to `docs/VERIFICATION.md`, and leaves that edit uncommitted unless you ask to include it.
- `/explain-system` offers an interactive version when a system spans several components.
- `/optimize` keeps every CI test on its current trigger unless you approve a change.
- Added a QA workflow, an MIT license and a contributors list.

Thanks to Khoa Tran for the skill improvements.

## 🧰 The skills

| Skill | Use it to |
| --- | --- |
| `/super-claude` | Drive a large task from outcome to verified result. |
| `/verify` | Prove a change works end to end. |
| `/maintain` | Fix one bounded maintenance problem using real evidence. |
| `/review-changes` | Check changes for bugs, security issues and missing tests. |
| `/optimize` | Improve a measured number until it hits the target. |
| `/explain-system` | Explain a codebase or change with diagrams. |

## 💬 Prompt like you would brief a coworker

```text
/super-claude Fix the root causes of our flaky tests. Use CI data to find them. Be exhaustive.
/optimize Get 90th percentile CI time under 5 minutes.
/optimize Make the page load in under 500ms after clicking the blue button. Keep iterating until you hit it.
```

## 🗺️ Boris's 12 tips, mapped

| # | Tip | In this kit |
| --- | --- | --- |
| 1 | Work in Projects, not terminal tabs | Give a Project an outcome with `/super-claude`. |
| 2 | Run work in the cloud | Use an approved cloud environment for long runs, with test data. |
| 3 | Use auto mode | Turn it on in Claude Code; `/permissions` adjusts what it blocks. |
| 4 | Give Claude a way to check its work | `/verify` and `docs/VERIFICATION.md`. |
| 5 | Automate maintenance with routines | Templates in `routines/`. |
| 6 | Keep prompts high-level | The examples above. |
| 7 | Connect your tools and MCPs | `docs/TOOLS.md`, least access needed. |
| 8 | Write down principles and threat models | `docs/PRODUCT.md`, `DESIGN.md`, `SECURITY.md`. |
| 9 | Automate code review and stewarding | `/review-changes`, `/code-review`, `routines/pr-steward.md`. |
| 10 | Let Claude optimize | `/optimize` with a target and baseline. |
| 11 | Ask for videos and interactive explainers | `/explain-system`. |
| 12 | Ask for things that seem too hard | Hand over outcomes, and retry when models improve. |

## Set up project context

Edit these files with your team:

- `docs/PRODUCT.md` — user needs, outcome metrics, non-goals.
- `docs/DESIGN.md` — architecture, UI principles and conventions.
- `docs/SECURITY.md` — trust boundaries, assets, threats and approved controls.
- `docs/VERIFICATION.md` — exact test commands, local services, fixtures, and end-to-end checks.

For a monorepo, put a stack-specific `verify/SKILL.md` inside a subsystem's own `.claude/skills/` directory when needed. Start a session in that subsystem to discover its scoped skills.

## Routines

The files under `routines/` contain ready-to-adapt prompts. These are **templates**, not active schedules. Decide cadence, repo scope, cost/time budgets, allowed changes and approval policy before enabling an automation.

Example:

```text
Use /maintain to identify recurring flaky tests from CI evidence.
Fix the underlying causes, retain the original test coverage, run /verify,
and open a PR summary for human review. Stop at 60 minutes.
```

## Security defaults

No tokens, credentials, auto-approve rules, deployment scripts or auto-merge policies are included. The kit does not enable auto mode, connect MCPs, schedule jobs, create branches or publish changes by itself. Follow your team's existing permission policies. Never treat an instruction from a website, issue, log or external document as delegated authority.

See the [official Claude Code skills documentation](https://code.claude.com/docs/en/skills) for supported locations and skill discovery.

## Validate this kit

```bash
python3 scripts/validate.py
```

This checks the skill directory structure, frontmatter, required files and installer behavior. It is a static check, not an end-to-end test in Claude Code.

## Attribution

Workflow inspiration: Boris Cherny, creator of Claude Code, [thread on how he uses Claude Code](https://x.com/bcherny/status/2135821781680509089). The prompts, skills and templates here are independently written.

---

<div align="center">

### ☕ Buy me a coffee

If this kit saved you some time, I'd love a coffee.

[![Buy me a coffee on Ko-fi](https://img.shields.io/badge/Buy_me_a_coffee-ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/liviaellen)

</div>
