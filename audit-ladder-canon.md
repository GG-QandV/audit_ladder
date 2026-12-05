# Ladder audit — universal guide

**Core.** Anything with more than one step (spec, edit, refactor, batch, script, task for an agent, instruction) passes L0–L11 before it is sent or run. Every step is **verified against a source** (`file:line`, command output, test). A filled table without verification is not a ladder.

## Principles

1. **Fact, not memory** — every claim backed by a reference or an output.
2. **Fail early** — preconditions first; "no" → stop and report, never a silent fix.
3. **One step — one command** + "Expect:" + "If not:".
4. **Side effects named**; everything created is removed by a cleanup step.
5. **A green check proves only its own bug class.** At L9 list the affected classes and give a check for **each**.
6. **Check the check** — see it go red at least once on a known-bad input.
7. **Misses** fixed before sending and listed in the report.

## Steps

| L   | Question                                                                                                                                                                        | How to verify                           |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| L0  | Goal and a checkable "done when"                                                                                                                                                | one sentence + result signs             |
| L1  | Basis (plan, spec, owner decision); no duplicate of the primary source                                                                                                          | link to the section                     |
| L2  | Executor fits (role, skill)                                                                                                                                                     | its real capability list                |
| L3  | Tools, versions, permissions, PATH                                                                                                                                              | `command -v`, `--version`, a trial call |
| L4  | Which code will actually run (branch, commit, path, config, env)                                                                                                                | `git rev-parse`, path, variables        |
| L5  | Inputs fresh (needed commits present, artifacts not stale)                                                                                                                      | `merge-base --is-ancestor`, rebuild     |
| L6  | Task words = code behavior                                                                                                                                                      | read the code, test, trial call         |
| L7  | Resources: disk, memory, keys, quotas, time, executor busy                                                                                                                      | `df`, `test -s`, `pgrep`, limits; presence/access without revealing secret values |
| L8  | Clean initial state (working copy, processes, temp dirs)                                                                                                                        | `git status --porcelain`, `pgrep`, `ls` |
| L9  | Static checks and tests green **for every affected class**                                                                                                                      | see "Bug classes"                       |
| L10 | The scenario itself fails early on bad preconditions                                                                                                                            | first step                              |
| L11 | **Whole logic**: step order and inputs, all branches (success/fail/stop/retry), initial state, numbers add up, no contradiction with plan and decisions, "created → removed by" | trace as one chain                      |

## Step → which bug classes it catches

Steps and classes are **two axes**: a step is the order of checking, a class is what to check. One step catches several classes; one class is caught at several steps (a gap — at L1, L9 and L11). Almost all checking of **code** happens at L9.

| Step   | Catches                                                                 |
| ------ | ----------------------------------------------------------------------- |
| L0–L1  | gap: doing the wrong thing, requirement lost                            |
| L2–L3  | environment: missing tool, version, permission                          |
| L4–L5  | state: wrong branch, stale artifact                                     |
| L6     | logic and contract at task level: promised one thing, code does another |
| L7–L8  | hangs and state: no disk, a stuck process, dirty copy                   |
| **L9** | **every class in the code** — one check per affected class              |
| L10    | silent failure: work does not proceed from a bad start                  |
| L11    | path logic, gaps in outcome branches, side effects, false verdict       |

## Bug classes — what catches them and what misses them

| Class                                                  | Looks like                                                                                                                     | Caught by                                                                         | **Missed** by                                                                 |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **Logic**                                              | wrong branch, off-by-one, order, formula                                                                                       | unit tests with edge and negative cases; property tests                           | types, linter, graph — "correctly wired wrong code"                           |
| **Gap**                                                | case unhandled, requirement not implemented, decision recorded but not executed                                                | requirement → code → test matrix, branch coverage, `TODO` search                  | any green tests: they check only what was written                             |
| **Parasitic links** (after edit, refactor)             | old caller not updated, duplicated logic, dead code alive, old name left, hidden coupling via shared file, cache, global state | upstream call graph, changed-scope analysis, search for the old name, clean build | module unit tests: neighbors are mocked                                       |
| **Contract and format** (endpoint, file, CLI, message) | field renamed, type or units, `null` vs empty, order, encoding, schema version                                                 | contract test, golden file, schema, end-to-end with the **real** consumer         | unit tests on both sides with their own fixtures: both green, broken together |
| **Hangs**                                              | deadlock, endless wait, timeout, resource leak, stuck process, executor left before a long command ended                       | real conditions with a timeout, load, "process finished" check                    | fast tests on small data                                                      |
| **State and environment**                              | stale artifact, wrong branch, env variable, dirty copy, order-dependent tests                                                  | clean clone ("as the reviewer runs it"), preconditions, rebuild                   | local incremental run                                                         |
| **Silent failure**                                     | error swallowed; `exit 0` without work; `grep` with no match kills the script under `pipefail`, or emptiness passes            | check the **artifact** (file, hash, output), negative control                     | "command exited successfully"                                                 |
| **False verdict of a check**                           | check looks in the wrong place (wrong scan scope), a tamper makes data look "valid"                                            | negative control: plant something bad, see red                                    | the check itself, if never seen red                                           |
| **Leaks**                                              | secret, private path, internal document in what is published                                                                   | secret scanner, publication gates, diff review                                    | functional tests                                                              |

**Choosing checks:** logic → logic test **+** graph; refactor → graph **+** contract at the boundaries; new endpoint/format → contract **+** gap against requirements; script/pipeline → silent failure, hangs, environment.

## Code graph (GitNexus or similar)

| When                    | What               | Rule                                                                        |
| ----------------------- | ------------------ | --------------------------------------------------------------------------- |
| Before editing a symbol | upstream `impact`  | callers, processes, risk; HIGH/CRITICAL — stop, ask the owner               |
| `UNKNOWN` or empty      | —                  | not "safe": the graph does not see dynamic calls — confirm with text search |
| Unfamiliar code         | `query`, `context` | graph first; `grep` — for literals and empty answers                        |
| Rename                  | `rename`           | never find-and-replace                                                      |
| Before commit           | `detect_changes`   | only the expected scope; a partial answer — rerun                           |

The graph catches **parasitic links** but not logic, contracts or hangs — use it only together with tests.

## By kind of work

| What                     | Key points                                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Spec                     | no duplicates (L1); every claim about code — `file:line` (L6); graph per symbol; gaps against requirements; L11           |
| Code edit                | graph → edit → tests per affected class → changed-scope analysis                                                          |
| Refactor                 | pin behavior with tests **before**; graph and old names; contract at boundaries **after**                                 |
| Endpoint, format, API    | schema or golden file, contract with the real consumer, backward compatibility                                            |
| Batch, task for an agent | mini-steps, preconditions, resources, cleanup, L11                                                                        |
| Script, pipeline         | syntax; `pipefail` with empty matches in mind; trial run on a copy; gates before side effects plus their negative control |
| Document, instruction    | L0, L1, L6, L11; no secrets or private paths                                                                              |

For a document-only audit, assess executable instructions against available sources and explicitly list execution checks that remain pending.

## Report

Give verdict (**passed**, **findings**, or **blocked**), verified scope, L0–L11 status, affected classes → checks → evidence, fixes made and remaining limitations. Use `Ladder L0–L11 passed with verification` only when every applicable check is evidenced. Keep the report concise and explicitly identify unverified execution, dependencies or check sensitivity.
