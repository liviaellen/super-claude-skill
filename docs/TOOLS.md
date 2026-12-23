# Approved tool context

Use Claude Code's official plugin or MCP configuration to connect tools when appropriate. Access is intentionally not provisioned by this template.

| Tool category | Useful context | Default scope |
| --- | --- | --- |
| GitHub | Issues, PRs, CI status and repository conventions | Relevant repos; read first |
| Observability | Error traces, service metrics and regressions | Sanitized test or authorized data |
| Slack / docs | Product decisions and team context | Approved channels/docs only |
| Data warehouse | Schema, sample data or query metrics | Read-only, approved datasets |

Document the exact tool name, allowed resources, permissions, data sensitivity and owner before enabling it. Never commit credentials or copy tokens into prompts. Read permissions independently of write access, and require authorization for external changes.
