# Ladder page specification

## Purpose

Help a person or their agent understand when to apply Ladder, install it once for a project and run evidence-backed audits of specs, instructions, agent tasks and workflows.

## Page order

1. Introductory Ladder explanation in English, with a concrete use case of auditing a spec or worker instruction before handoff. Link to the runtime instruction and setup file.
2. Explain L0–L11, evidence and bug-class coverage. A pass requires verification. Graph analysis supplements behavioral and contract checks.
3. Show two stages, setup once and audit during work. Explain direct integration for an already configured project.
4. Explain graph selection using the phrase “use GitNexus or similar”. Assess suitability and cost, obtain one project-level decision, and reuse it. Cover cloud checkout/mirror indexing and the graph-free alternative.
5. Provide an agent-rule integration example and a short finding/report example. Explain where installation belongs in AGENTS.md, CLAUDE.md or a workflow.
6. Show a full/lite functionality matrix with UTF-8 KB and reference token counts, plus the separate one-time setup footprint. Name the tokenizer and explain what the counts include.
7. Link all files, the repository and GitHub Issues. Ask users to star the repository when Ladder finds bugs, and welcome comments, suggestions and error reports.
8. Retain the application's OAuth description and accessible privacy-policy link.

## Files

- `ladder-setup.md` owns graph selection, installation, saved decisions and one-time verification.
- `audit-ladder.md` is the compact graph-backed runtime source. The ready-to-use `audit-ladder-lite.md` contains the source-tracing alternative. Each target project receives only the selected runtime mode.
- `README.md` documents purpose, file roles, installation, direct integration, use, report expectations, graph decisions and limitations.

## Acceptance

- English content is readable by people and agents. Static HTML works without JavaScript.
- File links resolve. Setup and runtime responsibilities are explicit.
- Graph-free installation contains source-tracing replacements and no graph instructions.
- Routine audits reuse the approved configuration. An observed environment/provider failure can trigger reconfiguration.
- Preserve L0–L11 and all nine bug classes when adapting the supplied source.
- Report partial coverage honestly. Published material contains no project-private configuration or credentials.
- Responsive layout, visible keyboard focus, readable contrast and a descriptive document title.

- Context figures must match the downloadable files. Reproduce with `scripts/context-sizes.cjs` using `js-tiktoken@1.0.21` and `o200k_base`.

- Show how each graph operation maps to lite source tracing. Distinguish zero-token local computation, measured instruction size, newly retrieved input and total billed model usage.
- Label running-token budgets as planning estimates, state the retrieval-volume assumptions and separate optional model-backed graph costs.
