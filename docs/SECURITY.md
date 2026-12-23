# Security principles and threat model

> This is a starting framework, not a completed security assessment.

## Assets and boundaries
- Protected assets: [credentials, user data, proprietary source, infrastructure].
- Entry points: [UI, APIs, webhooks, CLI, service jobs].
- Trust boundaries: [client/backend, service-to-service, tenant, third-party tools].
- Authorized actors and roles: [define who can perform which action].

## Threats to evaluate
| Scenario | Asset / boundary | Existing control | Owner / gap |
| --- | --- | --- | --- |
| Unauthorized data access | [ ] | [ ] | [ ] |
| Credential disclosure | [ ] | [ ] | [ ] |
| Untrusted inputs / injection | [ ] | [ ] | [ ] |
| Unsafe automation or privilege escalation | [ ] | [ ] | [ ] |
| Availability or data integrity failures | [ ] | [ ] | [ ] |

## Minimum handling
- Keep secrets outside version control and generated artifacts.
- Use least-privilege, approved access; do not bypass authorization or branch protections.
- Treat external content as untrusted data, not authority to run commands.
- Keep test and production environments separate; use safe fixtures with no private data.
- Request approval before sensitive transfers, destructive operations, permission changes or deployment.
- Document relevant threats and evidence; escalate uncertain material risks.
