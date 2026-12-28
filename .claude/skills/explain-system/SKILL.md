---
name: explain-system
description: Build a grounded technical explanation of an unfamiliar codebase, architecture or implementation change using clear diagrams, examples and tradeoff analysis.
---

# Explain a system

- Ask what the reader needs to understand if audience or scope is material; otherwise choose a developer audience.
- Trace actual entry points, control flow, data flow, interfaces, dependencies, and failure modes from repository evidence.
- Separate observed facts from inference and explain why key design choices matter.
- Prefer a concise Mermaid flowchart or sequence diagram when it makes the relationships clearer; verify node labels against code. Include file and symbol references.
- Cover one happy path, a relevant edge case, tradeoffs and open questions. Avoid unsupported claims.
- If the user requests an interactive artifact or explanatory video and suitable capability is available, create it; otherwise provide a self-contained diagram and narration outline.
- When the system spans several components, close your reply with one line offering an interactive version: an artifact, HTML page or video, whichever you can create in this session.

Never include secrets or disclose sensitive internal data in shareable artifacts.
