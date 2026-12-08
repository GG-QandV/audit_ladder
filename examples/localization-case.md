# Case note: auditing a landing-page localization task

## Scope and evidence boundary

This case concerns the **instruction before implementation**, not six observed production failures. One model wrote a task for adding Ukrainian, Russian and Polish to an English landing page, then used Ladder to audit that task against repository sources. The recorded self-audit grouped its findings into six root causes, rating four High and two Medium. The same-model assessment is not independent validation or a controlled comparison with ordinary self-review.

The audit led to a revised task document. That document made URL behavior, translation boundaries, repository preconditions, protected metrics, test sensitivity and cleanup explicit. Correction of the document did not by itself establish successful implementation or runtime checks.

## Reproducible example: a relative download link

At the inspected baseline, the root landing contains `href="./audit-ladder.md"`. The file is at `/audit_ladder/audit-ladder.md`.

- From `/audit_ladder/`, `./audit-ladder.md` resolves to the intended file.
- From `/audit_ladder/uk/`, the same link resolves to `/audit_ladder/uk/audit-ladder.md`.
- A nested page needs `../audit-ladder.md` to reach the original root file.

A literal copy of the root page can therefore preserve the link text while changing its destination. This is a counterexample to the original instruction's underspecified promise to keep links working. It is not evidence that the defective copy was ever deployed.

Inspected source snapshot: [index.html at 78f8ba2](https://github.com/GG-QandV/audit_ladder/blob/78f8ba28a53b8a83983e09288e256796151580fb/index.html).

## Six recorded finding groups

| ID | Self-audit severity | Instruction gap | Revised requirement |
| --- | --- | --- | --- |
| F1 | High | Root-relative assumptions break under locale subdirectories. | Explicit URL contract and tests under the GitHub project prefix. |
| F2 | High | Privacy and legal-language behavior is undefined. | Preserve English privacy verbatim, disclose its language and English Home destination. |
| F3 | High | Branch, baseline, dirty state, freshness and publishing source are insufficiently gated. | Verify actual checkout and stop on unexpected state before changes. |
| F4 | Medium | Metric attributes and measured-versus-estimated claims are insufficiently protected. | Preserve values, labels and attributes; compare protected file hashes. |
| F5 | High | Checks can claim success without proving the intended artifact or visiting every locale. | Content inventory, exact destinations/bytes and negative controls. |
| F6 | Medium | Server scope, deadlines and cleanup are unspecified. | Public-only loopback fixture, bounded operations, owned PID and cleanup. |

## The cost of the revision

The owner-supplied UTF-8 task documents have these exact byte sizes:

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| V1 instruction | 1,858 | bc25434897f25aa7d65d99505375208ef079a9c35158ac6bf3807ff56f75d52d |
| V2 instruction | 11,406 | 189a75fd36b7eed4eb6a9162333cee1390317e64d2715b794fb342d3982ac69f |
| Audit record | 6,375 | 66b4fd8b59c83eea4f5a34f15b80afc0652ec97069bf7df7f61ee48f916df487 |

V2 is about 6.14 times V1's byte size. This is document growth, not a token count, audit bill, timing measurement or estimate of efficiency. Necessary clarification and excessive specification can both increase text; this case does not quantify their respective shares. The supplied artifacts are not reproduced here in full.

## What the case does and does not establish

It illustrates concrete instruction gaps found by a structured second pass against sources. It does not establish defect recall, a causal improvement over ordinary self-review, a universal audit budget, or savings in total implementation cost. The reported month-long average of 3–5 findings is an owner observation without an accompanying run dataset; it is not used as a performance metric on the landing page. Model ratings such as 9/10 are opinions, not benchmark results.

A useful next experiment would compare the same models and task set under three conditions: no second review, ordinary self-review, and Ladder. Independently validate findings and record false positives, missed defects, input/output/cached tokens, tool costs, time and subsequent rework. Do not equate findings per task with verified prevented failures.

## Source commentary

These two shared model analyses supply interpretation, not independent evidence:

- [Method overview](https://chatgpt.com/s/t_6b16ebc8737881918ed64520b96bc27b).
- [Case assessment and trade-offs](https://chatgpt.com/s/t_6b16ebf259288191a495927fbb9d6f03).

Primary implementation and methodology sources are in this repository. The task-document sizes and recorded findings above were checked against the owner-supplied V1, V2 and audit files. Claims remain limited to that material.
