# Ladder page specification

## Purpose

Help a person or their agent understand when to apply Ladder, install it once for a project and run evidence-backed audits of specs, instructions, agent tasks and workflows.

## Page order

1. Introductory Ladder explanation in the selected page language (English by default), with a concrete use case of auditing a spec or worker instruction before handoff. Link to the runtime instruction and setup file.
2. Explain L0–L11, evidence and bug-class coverage. A pass requires verification. Graph analysis supplements behavioral and contract checks.
3. Show two stages, setup once and audit during work. Explain direct integration for an already configured project.
4. Explain graph selection using the phrase “use GitNexus or similar” in English and its equivalent in each translation. Assess suitability and cost, obtain one project-level decision, and reuse it. Cover cloud checkout/mirror indexing and the graph-free alternative.
5. Provide an agent-rule integration example and a short finding/report example. Explain where installation belongs in AGENTS.md, CLAUDE.md or a workflow.
6. Show a full/lite functionality matrix with UTF-8 KB and reference token counts, plus the separate one-time setup footprint. Name the tokenizer and explain what the counts include.
7. Link all files, the repository and GitHub Issues. Ask users to star the repository when Ladder finds bugs, and welcome comments, suggestions and error reports.
8. Retain the application's OAuth description and accessible privacy-policy link.

## Files

- `ladder-setup.md` owns graph selection, installation, saved decisions and one-time verification.
- `audit-ladder.md` is the compact graph-backed runtime source. The ready-to-use `audit-ladder-lite.md` contains the source-tracing alternative. Each target project receives only the selected runtime mode.
- `README.md` documents purpose, file roles, installation, direct integration, use, report expectations, graph decisions and limitations.

## Acceptance

- English, Ukrainian, Russian and Polish landing content is readable by people and agents. Static HTML works without JavaScript.
- File links resolve. Setup and runtime responsibilities are explicit.
- Graph-free installation contains source-tracing replacements and no graph instructions.
- Routine audits reuse the approved configuration. An observed environment/provider failure can trigger reconfiguration.
- Preserve L0–L11 and all nine bug classes when adapting the supplied source.
- Report partial coverage honestly. Published material contains no project-private configuration or credentials.
- Responsive layout, visible keyboard focus, readable contrast and a descriptive document title.

- Context figures must match the downloadable files. Reproduce with `scripts/context-sizes.cjs` using `js-tiktoken@1.0.21` and `o200k_base`.

- Show how each graph operation maps to lite source tracing. Distinguish zero-token local computation, measured instruction size, newly retrieved input and total billed model usage.
- Label running-token budgets as planning estimates, state the retrieval-volume assumptions and separate optional model-backed graph costs.


## Languages and static URLs

- English is the default at `/opencode-mcp/`; Ukrainian, Russian and Polish use `/opencode-mcp/uk/`, `/opencode-mcp/ru/` and `/opencode-mcp/pl/`. The URL alone represents the selection. No scripts, cookies, localStorage, automatic redirects, external assets or analytics are introduced. Browser language does not change the root page. Direct navigation and browser back/forward work.
- Every landing page offers English / Українська / Русский / Polski links with `lang`, `hreflang` and exactly one `aria-current="page"`. Localize both navigation accessible names. Keep visible keyboard focus and the skip link. Switching languages navigates to that landing root; preserving fragments is not required. The brand stays in the current locale.
- Root language links use `./`, `./uk/`, `./ru/`, `./pl/`; nested pages use `../`, `../uk/`, `../ru/`, `../pl/` (self may use `./`). Root Markdown and privacy links use `./filename` on English and `../filename` in locales. Preserve project-prefix resolution, inline fragments, external HTTPS destinations and download attributes. Existing IDs and ARIA references stay unchanged.
- Use UTF-8 and document languages `en`, `uk`, `ru`, `pl`; localize titles and meta descriptions. Each page has an absolute self canonical and reciprocal alternates for all four languages plus `x-default` at `https://gg-qandv.github.io/opencode-mcp/`. Localized canonical/alternate destinations append `uk/`, `ru/` or `pl/`.

## Translation boundary

The current English `index.html` is the translation source. Preserve its content order and design, allowing only necessary responsive language-navigation adjustments. Translate human-facing navigation, headings, examples, table captions/headers/cells/notes, actions, file descriptions, feedback, OAuth description, footer, skip text and accessible names. Keep the technical meaning of limitations, graph approval, measured values versus estimates, and all 12 steps / nine classes.

Preserve brands, tool names, code identifiers, filenames, URLs and numerical values. Metric display strings (including example-estimate cells) and `data-file` / `data-metric` / `data-value` attributes remain exactly as in English. Preserve the English agent-rule code block, marked `lang="en"`. Explain in each locale that linked instructions/documents and the rule example remain English, downloads are not translated, and metric strings retain the original English format. Do not invent efficacy claims or statistics.

Downloadable instructions, audit methodology, setup/runtime files and `scripts/context-sizes.cjs` are unchanged. Keep root `privacy.html` verbatim; localized links explicitly identify it as English. Its Home link returns to English by design. Translate the landing OAuth description faithfully without changing the application's claims or translating legal text.

## Localization acceptance

Apply `audit-ladder-canon.md` for audit methodology; do not duplicate that methodology here.

- Inventory English content and semantic roles, comparing all sections, table rows, actions, labels and metadata across translations; explicitly identify permitted English content. Structural parity alone does not establish linguistic correctness. State whether language review was model self-review or independent review.
- Verify all 16 language transitions, back/forward, direct navigation, root default regardless of browser language, localized brand destinations and no-JavaScript operation.
- In a fresh temporary public-file copy under the `/opencode-mcp/` prefix, parse HTML and resolve every local href/src and fragment; verify unique IDs, ARIA targets, UTF-8, document language, canonical/reciprocal alternates, downloads, exact code and metric invariants. Compare protected-file SHA-256 before/after and actual HTTP response bytes. No success based solely on a 200 response or process exit code.
- Check four pages in an actual browser at 320, 375, 768 and 1440 CSS pixels: keyboard navigation, visible focus, skip behavior, contrast, glyphs and no document overflow (the table may scroll internally). Verify with JavaScript disabled and record screenshots, observations and unexpected errors/requests.
- Demonstrate checker sensitivity using broken temporary fixtures for wrong destinations, missing content/labels, broken nested links, altered metadata/metrics, bounded request failure, wrong prefix/stale copy, empty pages and a harmless synthetic secret marker. Restore the good fixture and rerun affected checks. Keep logs/fixtures outside the checkout; clean up owned servers and temporary copies.
- Preserve existing context counts as baseline claims; any new token measurement uses only the existing script, `js-tiktoken@1.0.21` and `o200k_base`. That script covers three instruction files, not the canon. Do not claim remeasurement without an actual run.
- Review complete changed files, including untracked translations, for private data and unexpected external requests. Run `git diff --check`; retain only the intended landing/spec changes and README entry-point documentation if needed. Report commands, actual results, negative controls and unresolved checks. Local validation does not establish production verification. No commit, push or deployment is part of this localization task.
