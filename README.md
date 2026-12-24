# Super Claude Skill

A practical Claude Code workflow kit inspired by [Boris Cherny's thread on how he uses Claude Code](https://x.com/bcherny/status/2135821781680509089).

**Make the outcome clear. Give the agent context. Verify the result. Repeat.**

This is a community implementation, not an official Anthropic product or a skill authored by Boris Cherny. It translates the ideas in his thread into reusable repo instructions.

## Install as a Claude Code plugin

Type these inside Claude Code:

```text
/plugin marketplace add liviaellen/super-claude-skill
/plugin install super-claude@super-claude-skill
```

Plugin skills are namespaced, for example `/super-claude:super-claude` and `/super-claude:verify`. The plugin installs only the six skills. Use npx (below) to also copy the project templates.

## Quick start

Install the six skills with the [skills CLI](https://skills.sh) (add `-g` to install them for all your projects):

```bash
npx skills add liviaellen/super-claude-skill
```

To also copy the project templates, use the kit's own installer.

From your project's root:

```bash
npx github:liviaellen/super-claude-skill --dry-run
npx github:liviaellen/super-claude-skill
```

Add `--global` to install only the skills into `~/.claude/skills`. Requires Node 18.17 or newer.

Or, from a clone of this repo, use the Python installer:

```bash
python3 scripts/install.py /absolute/path/to/your/repo --dry-run
python3 scripts/install.py /absolute/path/to/your/repo
```

The installer copies missing skill and document files only; it never overwrites your existing configuration. Review the installed principle templates and replace placeholders before relying on them. If you have your own `CLAUDE.md`, merge relevant guidance manually.

Open your repository in Claude Code and run:

```text
/super-claude Improve checkout reliability and verify the end-to-end flow.
```

Or use a focused skill.

| Skill | Use it to |
| --- | --- |
| `/super-claude` | Drive a large, outcome-oriented task through discovery, implementation, review and evidence-based verification. |
| `/verify` | Prove a change works using the project's actual test and runtime flows. |
| `/maintain` | Find and address one bounded maintenance area using real evidence. |
| `/review-changes` | Inspect changes for correctness, security, regressions and missing tests. |
| `/optimize` | Profile a measurable bottleneck, improve it and verify the result. |
| `/explain-system` | Explain a codebase or change using diagrams and grounded tradeoffs. |

## Set up project context

Edit these files with your team:

- `docs/PRODUCT.md` — user needs, outcome metrics, non-goals.
- `docs/DESIGN.md` — architecture, UI principles and conventions.
- `docs/SECURITY.md` — trust boundaries, assets, threats and approved controls.
- `docs/VERIFICATION.md` — exact test commands, local services, fixtures, and end-to-end checks.

For a monorepo, put a stack-specific `verify/SKILL.md` inside a subsystem's own `.claude/skills/` directory when needed. Start a session in that subsystem to discover its scoped skills.

## How this maps to Boris's 12 tips

| Practice | How to apply it here |
| --- | --- |
| Projects instead of tab juggling | Give `/super-claude` an outcome in a Claude Code Project; use the skills as needed. |
| Cloud-first | Use an approved cloud environment for long-running work; document setup and use test data. |
| Auto mode | Configure mode and permissions in Claude Code separately. Keep sensitive actions protected. |
| Verification | Use `/verify` and document actual checks. |
| Routines | Schedule the reviewed prompts in `routines/` using your own approved scheduling tools. |
| Outcome prompts | State the goal, acceptance criteria, constraints and when human input is needed. |
| MCP context | Connect approved tools with the minimum access needed; see `docs/TOOLS.md`. |
| Team principles | Customize PRODUCT, DESIGN and SECURITY. |
| PR workflow | Use `/review-changes` and your normal branch protection / approval process. |
| Optimization | Use `/optimize` with a measurable target and baseline. |
| Explanations | Use `/explain-system` to create an evidence-grounded technical walkthrough. |
| Harder tasks | Hand off outcomes, not tiny commands; retain checkpoints for irreversible decisions. |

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
