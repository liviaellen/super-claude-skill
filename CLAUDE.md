# Project workflow

Read the relevant project principles before making changes:
- docs/PRODUCT.md
- docs/DESIGN.md
- docs/SECURITY.md
- docs/VERIFICATION.md

Treat unfilled template values as unknown, not facts. Prefer small, reversible steps inside the authorized scope. Clarify material ambiguity and obtain approval before destructive, externally visible, costly or privilege-changing actions.

For substantive changes, discover existing tests, implement a focused change, then use the verification skill. Report exactly what passed, failed or was unavailable. Never claim an unrun test passed. Use observed repository commands, not invented ones.

Review diffs before handoff. Do not publish, deploy, merge, alter credentials, or bypass policy unless explicitly authorized and permitted. Keep secrets and sensitive production data out of generated files and logs.
