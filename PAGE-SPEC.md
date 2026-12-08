# Ladder page specification

## Purpose

Help a person or their agent understand when to apply Ladder, install it once for a project and run evidence-backed audits of specs, instructions, agent tasks and workflows.

## Page order

1. Explain the benefit before execution: check a specification, instruction or multi-step task against evidence. Offer first use and the result/cost section as two clear actions.
2. Show a forward-only process: draft → audit → fix findings if needed → check affected points → execute or stop. No arrow returns to an unbounded audit loop. Missing evidence or unresolved findings ends in a stop and owner report. This is a workflow instruction, not a software-enforced execution gate.
3. Offer a first try without studying or installing the method: download `audit-ladder-canon.md`, attach it and the task to an agent, and use the provided localized prompt. The prompt prohibits execution, preserves the goal/constraints, requests confirmed corrections and identifies unverified conditions. Keep recurring installation as a separate path.
4. Present the localization instruction case: six recorded potential-defect groups, four rated High within one same-model self-audit. Show the relative-path counterexample, disclose the revised instruction's byte growth (1,858 → 11,406, about 6.14×), and link the English case note. Do not represent these as production failures, a detection rate, independent validation or proven savings.
5. Explain useful contexts: delegation, consequential actions and interacting preconditions. State that a full audit can be excessive for a simple reversible action; let readers choose depth.
6. Separate published instruction sizes (Lite 1,188; Full 1,302; Canon 1,924 reference tokens) from total audit cost. Show proportional static bars with zero baselines, numeric labels and units. Keep setup (731 reference tokens) separate. Explain input/context, evidence retrieval, generated output/retries and possible tool charges without assigning invented proportions. Let readers compare expected avoided consequences with additional cost; no measured universal ROI threshold is claimed.
7. Explain recurring setup once and audits during work, including direct AGENTS.md/CLAUDE.md or workflow integration for configured projects.
8. Keep full technical content accessible in native disclosure: L0–L11/evidence, the existing finding example, full/lite functionality matrix, exact metrics and estimation assumptions, graph selection using “use GitNexus or similar” and localized equivalents, approval/coverage/cost requirements, cloud indexing and source tracing. Graph analysis supplements behavior/contract tests.
9. Link all files, the repository and Issues. Invite users to star the repository when useful and report confirmed findings, costs and negative results. Retain the application's OAuth description and accessible privacy-policy link.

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

- English is the default at `/audit_ladder/`; Ukrainian, Russian and Polish use `/audit_ladder/uk/`, `/audit_ladder/ru/` and `/audit_ladder/pl/`. The URL alone represents the selection. No cookies, localStorage, automatic redirects, external assets or analytics are introduced. A small inline clipboard enhancement may run only after an explicit copy-button click; the full content, theme controls, navigation, downloads and manual prompt selection work without JavaScript. Browser language does not change the root page. Direct navigation and browser back/forward work.
- Every landing page offers English / Українська / Русский / Polski links with `lang`, `hreflang` and exactly one `aria-current="page"`. Localize both navigation accessible names. Keep visible keyboard focus and the skip link. Switching languages navigates to that landing root; preserving fragments is not required. The brand stays in the current locale.
- Root language links use `./`, `./uk/`, `./ru/`, `./pl/`; nested pages use `../`, `../uk/`, `../ru/`, `../pl/` (self may use `./`). Root Markdown and privacy links use `./filename` on English and `../filename` in locales. Preserve project-prefix resolution, inline fragments, external HTTPS destinations and download attributes. Existing IDs and ARIA references stay unchanged.
- Use UTF-8 and document languages `en`, `uk`, `ru`, `pl`; localize titles and meta descriptions. Each page has an absolute self canonical and reciprocal alternates for all four languages plus `x-default` at `https://gg-qandv.github.io/audit_ladder/`. Localized canonical/alternate destinations append `uk/`, `ru/` or `pl/`.

## Translation boundary

The current English `index.html` is the translation source. Use the approved page order above and the presentation requirements below. Preserve the technical meaning and existing IDs/ARIA targets while reorganizing the content. Translate human-facing navigation, headings, examples, table captions/headers/cells/notes, actions, file descriptions, feedback, OAuth description, footer, skip text and accessible names. Keep the technical meaning of limitations, graph approval, measured values versus estimates, and all 12 steps / nine classes.

Preserve brands, tool names, code identifiers, filenames, URLs and numerical values. Metric display strings (including example-estimate cells) and `data-file` / `data-metric` / `data-value` attributes remain exactly as in English. Preserve the English agent-rule code block, marked `lang="en"`. Explain in each locale that linked instructions/documents and the rule example remain English, downloads are not translated, and metric strings retain the original English format. Do not invent efficacy claims or statistics.

Downloadable instructions, audit methodology, setup/runtime files and `scripts/context-sizes.cjs` are unchanged. Keep root `privacy.html` verbatim; localized links explicitly identify it as English. Its Home link returns to English by design. Translate the landing OAuth description faithfully without changing the application's claims or translating legal text.

## Localization acceptance

Apply `audit-ladder-canon.md` for audit methodology; do not duplicate that methodology here.

- Inventory English content and semantic roles, comparing all sections, table rows, actions, labels and metadata across translations; explicitly identify permitted English content. Structural parity alone does not establish linguistic correctness. State whether language review was model self-review or independent review.
- Verify all 16 language transitions, back/forward, direct navigation, root default regardless of browser language, localized brand destinations and no-JavaScript operation.
- In a fresh temporary public-file copy under the `/audit_ladder/` prefix, parse HTML and resolve every local href/src and fragment; verify unique IDs, ARIA targets, UTF-8, document language, canonical/reciprocal alternates, downloads, exact code and metric invariants. Compare protected-file SHA-256 before/after and actual HTTP response bytes. No success based solely on a 200 response or process exit code.
- Check four pages in an actual browser at 320, 375, 768 and 1440 CSS pixels: keyboard navigation, visible focus, skip behavior, contrast, glyphs and no document overflow (the table may scroll internally). Verify with JavaScript disabled and record screenshots, observations and unexpected errors/requests.
- Demonstrate checker sensitivity using broken temporary fixtures for wrong destinations, missing content/labels, broken nested links, altered metadata/metrics, bounded request failure, wrong prefix/stale copy, empty pages and a harmless synthetic secret marker. Restore the good fixture and rerun affected checks. Keep logs/fixtures outside the checkout; clean up owned servers and temporary copies.
- Preserve existing context counts as baseline claims; any new token measurement uses only the existing script, `js-tiktoken@1.0.21` and `o200k_base`. That script covers three instruction files, not the canon. Do not claim remeasurement without an actual run.
- Review complete changed files, including untracked translations, for private data and unexpected external requests. Run `git diff --check`; retain only the intended landing/spec changes and README entry-point documentation if needed. Report commands, actual results, negative controls and unresolved checks. Local validation does not establish production verification. No commit, push or deployment is part of this localization task.


## Presentation and interaction

- Use a light theme by default, drawing on the blog's gray-blue background, pale reading surfaces, dark type, violet links and teal evidence accents. Adapt its visual character to a compact landing page; “about 80%” is a design reference, not a measured similarity score.
- Offer an explicit, localized Light/Dark radio group on all four pages. Implement the theme with CSS and native controls; the dark option uses blue-gray rather than black surfaces. Theme selection is local to the current document; no stored preference or automatic redirect is introduced.
- Use plain reading surfaces without decorative dot, diamond, lattice or other graphic background patterns. Distinguish blocks with surface color, spacing and fine borders.
- Reflow the process vertically and use only forward arrows. Show exact token values as text alongside bars; never encode essential information by color alone. The total-cost ingredients have no quantitative lengths because their shares are unknown.
- Keep a real labeled, read-only textarea for the localized quick-start prompt. With JavaScript, expose the Copy button and announce success only after clipboard resolution. On failure, select the text and show a manual-copy instruction. With JavaScript disabled, retain the textarea and all first-use instructions without a nonfunctional copy button.
- Preserve visible focus, the skip link, native disclosure semantics, readable contrast and internal table scrolling. Validate both themes on all four languages at 320, 375, 768 and 1440 CSS pixels, with and without JavaScript as appropriate. Confirm no horizontal document overflow, no unexpected requests, correct canonical/alternate links and unchanged protected instruction/privacy/script bytes. Keep development logs and screenshots outside the checkout.

- Display `Ladder Audit` as the top brand and footer identity. Keep repository URLs consistent with the current repository. Present the OAuth application information as six concise localized list items, including an accessible privacy-policy link. Use compact typography and vertical spacing, with two columns on wider screens and one on mobile; preserve the substantive existing application/privacy claims and keep privacy.html verbatim.

- Owner refinement: OAuth list text is exactly 8px with line-height 1.2, no list markers or indentation, and 2px row gaps. The heading remains separate.

- Place the feedback/star invitation immediately before the technical-details disclosure, ahead of the file list.

## License

- The repository ships `LICENSE` with the GNU Affero General Public License v3.0 (AGPL-3.0). Commercial use is permitted; distribution or network use of modified versions requires releasing the complete corresponding source under the same license.
- Every landing footer links the license from the repository; `privacy.html` links it as well. `LICENSE` is legal text and is never translated.
