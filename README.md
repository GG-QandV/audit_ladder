# Ladder audit

![Ladder audit — a 12-step specification check: the L0–L11 ladder, 9 bug classes, an evidence gate](./banner-ladder.jpg)

Ladder is an evidence-backed mini-audit for multi-step specifications, instructions, agent/worker tasks, code changes and workflows. It helps find mistakes before an artifact is handed off or its instructions are executed. Apply `audit-ladder.md` after drafting a spec or worker task, and before executing a multi-step change.

The audit covers L0–L11, from goals and preconditions through tests and whole-path reasoning. It checks logic, missing requirements, unintended dependencies, contracts, hangs, state/environment, silent failures, false check verdicts and publication leaks. A pass requires evidence for each applicable check.

[Website](https://gg-qandv.github.io/audit_ladder/) · [Feedback and bug reports](https://github.com/GG-QandV/audit_ladder/issues)

## Decision flow

![Ladder audit decision flow: passed with verification leads to handoff, findings loop through revision and recheck, blocked returns to the task owner and resumes after unblocking](./ladder-flow.svg)

Three verdicts, not two: **passed with verification**, **findings**, **blocked**. A pass needs evidence for every applicable check, so a completed checklist — or "nothing found" on its own — does not authorize a handoff. Findings go back through revision and a recheck of the affected scope, because a fix can break a neighbouring item; findings that survive the recheck stop the run instead of becoming a partial pass. Blocked means the audit lacks data, capability or a satisfied precondition: it stops and reports rather than degrading quietly, and resumes only after the owner unblocks it. Every handoff states the verified scope and what stayed unverified.

## Files

| File | Purpose |
| --- | --- |
| [ladder-setup.md](ladder-setup.md) | One-time project setup and installation of the selected mode. |
| [audit-ladder-canon.md](audit-ladder-canon.md) | Canon — the full universal guide. Prefer it when context budget allows. |
| [audit-ladder.md](audit-ladder.md) | Full runtime instruction with graph-backed dependency checks. Compressed version of the canon. |
| [audit-ladder-lite.md](audit-ladder-lite.md) | Shorter runtime instruction using source tracing. |
| [PAGE-SPEC.md](PAGE-SPEC.md) | Page content, file responsibilities and acceptance criteria. |

`audit-ladder.md` is the compressed runtime version of the [canon](audit-ladder-canon.md). The canon costs 622 extra tokens (1,924 vs 1,302 with `o200k_base`) — if that is irrelevant to your budget, use the canon.

## Install once

Read `ladder-setup.md`, or ask your agent to apply it for the target project. Setup chooses an approved graph or a graph-free audit, records the decision and installs the runtime instruction in the project's rule/workflow structure.

Use GitNexus or similar when an appropriate graph is available and approved. Availability alone does not determine suitability. Consider project coverage, index freshness, purpose and query/resource cost. An alternative graph requires agreement on its use. A cloud agent with sufficient tools and resources can propose creating a GitNexus graph for a checkout/mirror, within the approved data and resource scope.

When graph use is declined or unavailable, setup installs `audit-ladder-lite.md`, which uses repository search, language-aware references, source tracing, diff review and relevant tests. The installed graph-free instruction contains only that mode. Both modes retain L0–L11 and all bug classes, with dependency-coverage limits stated in reports.

An already configured project can integrate the selected instruction directly. Otherwise complete setup once. Routine audits reuse the saved choice. Reconfigure when the project/environment changes, an observed provider failure requires a decision, or the user requests it.

## Integrate with your agent

Install the selected runtime at `.ladder/audit-ladder.md`, or an equivalent path in your project. Add a reference to `AGENTS.md`, `CLAUDE.md` or the appropriate orchestrator/worker stage. Adapt the reference to your host's supported instruction-loading mechanism and verify that it is actually read.

```markdown
Before delivering a multi-step spec, plan, instruction, agent/worker task,
or before executing a multi-step change, load `.ladder/audit-ladder.md`
and apply it to the artifact and affected scope. Resolve confirmed findings
within the authorized scope, then recheck affected items. Report evidence
and remaining limits.
```

Only the selected runtime needs to be loaded during recurring work. Keep setup outside the recurring audit context. Credentials and private project settings belong in the project's approved private configuration.

## Context footprint

The website compares the full and lite files by functionality, UTF-8 bytes and reference tokens. Setup is listed separately because it runs once. During recurring work, load the selected runtime file.

Counts use the complete downloadable file, including Markdown, with `o200k_base` from `js-tiktoken@1.0.21`. Kilobytes use 1 KB = 1,000 bytes. Counts exclude project-specific additions, message framing, the audited artifact, tool outputs and generated reports. Other model tokenizers can produce different counts.

Reproduce the measurements from the repository root in an environment with `js-tiktoken@1.0.21` installed.

```bash
npm install --no-save --package-lock=false js-tiktoken@1.0.21
node scripts/context-sizes.cjs
```

The script outputs byte and token counts plus file hashes so the measurements can be tied to the exact content.

## Dependency work and token usage

The full instruction delegates structural dependency analysis to GitNexus or another approved graph. GitNexus indexes code locally without an LLM. Its structural indexing and traversal use zero LLM tokens. Optional remote embeddings, wiki generation and AI chat use the configured providers. Other graphs can have their own model-backed indexing or query costs. See the [GitNexus privacy description](https://github.com/abhigyanpatwari/GitNexus#security-and-privacy).

The lite instruction uses local repository search, language tools, source inspection and Git. Those local operations also use zero LLM tokens. The agent's tool calls, reading returned evidence and producing reasoning/reports contribute to model usage in either mode.

| Graph operation | Replacement in the lite instruction |
| --- | --- |
| Upstream impact and callers | Find definitions and references, follow callers and imports/exports through source. |
| Symbol context and dependency paths | Trace entry points, calls, configuration, generated registrations and shared state. |
| Semantic rename | Language-aware rename, old-name/reference search and real-consumer contract checks. |
| Changed-scope analysis | Inspect the diff, trace affected callers and run relevant boundary checks. |

A small dependency-inspection pass can be budgeted using the following illustrative assumptions. These are planning estimates based on retrieval volume. They are separate from the measured instruction-file counts.

| Input component | Full with an existing GitNexus structural index | Lite source tracing |
| --- | --- | --- |
| Retrieved results and source excerpts | About 1,000–2,000 tokens | About 2,000–8,000 tokens |
| Instruction plus retrieved evidence | About 2,302–3,302 tokens | About 3,188–9,188 tokens |

Assume one changed symbol and one inspection pass. The full estimate uses a 500–1,000-token graph result plus two excerpts of 250–500 tokens each. Lite uses a 200–500-token search result plus 4–10 excerpts of 450–750 tokens each. These ranges describe assumed input text using the same reference-token scale as the instruction sizes. Reusing existing context reduces fresh retrieval. A broader scope or retries increase it.

Tool schemas, prompts, tool-call arguments, generated reasoning and reports add to usage. Repeated turns may bill earlier context again, subject to provider caching. A live run is required to measure total cost. The two modes have different dependency-coverage limits, which remain explicit in audit reports.

## Use and interpret results

Ask the agent to draft the artifact and apply Ladder before handing it off. For executable work, verify preconditions before consequential steps. Review the report for scope, L0–L11 status, affected bug classes, evidence, fixes and limitations.

For example, a worker instruction may omit what happens when its input is empty. A useful finding identifies the missing branch, cites the instruction and verifies the expected stop/retry behavior. Merely filling a checklist does not establish a pass.

Graph analysis helps trace dependencies. It cannot prove logic, contracts or termination. Search can miss dynamic references too. Tests and safe negative controls supply evidence for their specific bug classes. Document-only audits must identify execution checks that remain unverified. Ladder provides a checking method, with results limited by the evidence and tools available.

## Media

| File | Size | Purpose |
|---|---|---|
| `banner-ladder.jpg` | 1920x1080 (16:9) | README hero and wide banner for LinkedIn posts, talks and repo headers |
| `og-ladder.png` | 1731x909 (1.90:1) | Open Graph / Twitter card preview; also the GitHub social preview |
| `ladder-flow.svg` | vector, 1080x960 | Decision flow rendered in this README; scales without blur |

The README shows the banner (`banner-ladder.jpg`) at the top: 16:9 fills the page width
and stays sharp when GitHub scales it down.

Every landing page (`index.html`, `uk/`, `ru/`, `pl/`) declares `og:image` and
`twitter:image` pointing at `https://gg-qandv.github.io/audit_ladder/og-ladder.png`.
Use the 1200x630 file wherever the platform draws a link card — 1.91:1 is what
messengers and social networks crop to, so a 16:9 banner loses its edges there.
The OG image is also uploaded as the repository social preview
(Settings -> General -> Social preview).

## Feedback

When Ladder finds bugs in your specs, instructions, or tasks, please give the repository a star on GitHub. I’d also appreciate your comments, suggestions, and reports of any errors you find. [Open an issue](https://github.com/GG-QandV/audit_ladder/issues).

## Privacy (analytics)

Page views and file-download events are counted with [GoatCounter](https://www.goatcounter.com/) (EU-hosted, no cookies, no personal data stored; data lives in the GoatCounter account). During the migration window Umami Cloud runs in parallel; afterwards it is removed.

## License

Licensed under the **GNU Affero General Public License v3.0** (AGPL-3.0). Commercial use is allowed. If you distribute a modified version — or make it available to users over a network — you must release the complete corresponding source under the same license. See [LICENSE](./LICENSE).


## Search and agent discovery

[Sitemap](https://gg-qandv.github.io/audit_ladder/sitemap.xml) lists the four language pages. [llms.txt](https://gg-qandv.github.io/audit_ladder/llms.txt) provides a short overview and primary source links for agents. See [crawler setup](docs/crawler-discovery.md) for the required host-root robots.txt placement on GitHub Pages.
