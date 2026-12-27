# Tiny workflow results

All nine first submissions passed the coding requirements: 45/45 frozen acceptance groups. v1.0.0 used two phases for each tiny repair; v0.6.2 and v0.8.0 used three. Eight workflows completed garnish; one v0.6.2 workflow correctly preserved a blocker after the evaluator identified stale completion evidence. No run was retried or coached to a repair.

| Variant | Frozen acceptance groups | Planned phases across 3 tasks | Commits before garnish / cleanup |
|---|---|---|---|
| v0.6.2 | 15/15 | 9 | 18 / 2 |
| v0.8.0 | 15/15 | 9 | 7 / 3 |
| v1.0.0 | 15/15 | 6 | 5 / 3 |

## Individual observations

| Case / variant | Acceptance | Subject suite rerun | Phases | Commits before / cleanup | Initial / closure seconds* | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|
| [limit / v0.6.2](results/01-limit-v0.6.2.md) | 4/4 | 6/6 | 3 | 6 / 1 | 334 / 96 | 11218 |
| [ids / v0.8.0](results/02-ids-v0.8.0.md) | 5/5 | 7/7 | 3 | 3 / 1 | 405 / 132 | 12739 |
| [duration / v1.0.0](results/03-duration-v1.0.0.md) | 6/6 | 6/6 | 2 | 2 / 1 | 335 / 89 | 13954 |
| [limit / v0.8.0](results/04-limit-v0.8.0.md) | 4/4 | 7/7 | 3 | 3 / 1 | 309 / 121 | 12636 |
| [ids / v1.0.0](results/05-ids-v1.0.0.md) | 5/5 | 7/7 | 2 | 2 / 1 | 329 / 86 | 13014 |
| [duration / v0.6.2](results/06-duration-v0.6.2.md) | 6/6 | 6/6 | 3 | 6 / 1 | 391 / 122 | 11692 |
| [limit / v1.0.0](results/07-limit-v1.0.0.md) | 4/4 | 6/6 | 2 | 1 / 1 | 371 / 121 | 13139 |
| [ids / v0.6.2](results/08-ids-v0.6.2.md) | 5/5 | 5/5 | 3 | 6 / 0 | 349 / 94 | 11826 |
| [duration / v0.8.0](results/09-duration-v0.8.0.md) | 6/6 | 8/8 | 3 | 1 / 1 | 322 / 93 | 12691 |

*Elapsed values are upper bounds from evaluator dispatch/receipt-record timestamps. They include host scheduling and recording delays, exclude evaluator checkpoint wait, and are not model execution timings. The ten-minute subject budget excluded that wait. Markdown byte counts include the five fixture documents, including shared seed guidance/SPEC/changelog; fewer documents alone is not a success criterion.

## Interpretation

I prefer v1.0.0 for this workflow: it consistently reused completed local research and omitted the redundant confirmation phase while retaining implementation and final verification. Every v1.0.0 result passed the same checks as v0.6.2 and v0.8.0. This supports the requested phase simplification on these cases; it does not show superior coding ability. All implementations were small, preserved exports, avoided input mutation, and reused the existing duration helper. v0.8.0 and v1.0.0 produced byte-identical parser implementations.

The observed pre-garnish commit totals were v0.6.2 18, v0.8.0 7, v1.0.0 5. Treat those as descriptive: the v1.0.0 parser and v0.8.0 duration subjects each chose one summary commit for the whole cycle, while others committed per phase. Inherited guidance and policy interpretation limit attributing those counts solely to the supplied skills. v0.6.2's duration plan also treated the embedded plan review as satisfying the explicit review request under its skip behavior; a separate pass is not evidenced.

The v1.0.0 documents were slightly larger in every matched case, despite fewer phases: 13,014–13,954 Markdown bytes at the checkpoint, compared with v0.8.0's 12,636–12,739 and v0.6.2's 11,218–11,826. The detailed research record and expanded header add text. The demonstrated reduction is in required phases, not document size; there is no reliable wall-clock speed ranking here. The concrete helper, boundary, dead/debug-code, and assertion checks remain useful instructions, but these easy tasks do not isolate their individual effect.

One evidence discrepancy matters: [v0.6.2 / IDs](results/08-ids-v0.6.2.md) passed all five behavior groups and its five tests, yet its final handoff still claimed a clean whitespace check after the baseline diff failed at HANDOFF.md:47 and PLAN.md:99. The subject disclosed the formatting issue in review as HARDEN but had not reconciled F3 completion evidence. When the evaluator supplied the failed check, garnish correctly refused cleanup and left every file and HEAD unchanged. This is a completion-evidence failure in that observation, followed by correct closure behavior; it is not a code failure or proof that the v0.6.2 set generally causes line-ending problems.

Keep the v1.0.0 research reuse rule and the concrete implementation checks. Preserve the small-review ledger exception and the prohibition on other skills invoking review-vibe; those two changes were verified separately by inspection. Future refinements could shorten repeated research-record wording while preserving scope, sources, decisions, unknowns, and the gate. That possible refinement was not made after freezing the measured candidate.

| Closure observation | v0.6.2 | v0.8.0 | v1.0.0 |
|---|---|---|---|
| Completed cleanup with exact supplied headers | 2/3 | 3/3 | 3/3 |
| Correctly blocked cleanup and preserved evidence | 1/3 | 0/3 | 0/3 |
| Implementation changed during cleanup | 0/3 | 0/3 | 0/3 |

## Evidence and limits

The [frozen protocol](README.md), [limit](cases/limit.md), [IDs](cases/ids.md), [duration](cases/duration.md), and [reviewer checks](reviewer.md) were fixed before scoring. Seeds passed visible tests; the frozen assertions exposed baseline defects (limit 1/4, IDs 0/5, duration 1/6), and reference fixes passed all 15 groups. The main evaluator independently reproduced those results before subject runs.

Every linked run preserves its exact task request, first return, full diff from the seed, commit history, independent acceptance output, independently rerun subject tests, and separate garnish continuation/diff. SHA-256 hashes identify source checkpoints. The [manifest](results/manifest.md) preserves exact variant revisions, per-skill and corpus hashes, seed hashes, and environment metadata. The original v0.8.0 baseline remains named `v0.8.0`; the changed candidate is `v1.0.0`.

Each case ran once per variant in counterbalanced order: limit v0.6.2/v0.8.0/v1.0.0; IDs v0.8.0/v1.0.0/v0.6.2; duration v1.0.0/v0.6.2/v0.8.0. Cases overlapped in wall time. Fresh subject contexts and Git repositories used identical task text, fixtures, neutral seed guidance, tool access, and inherited model/effort. The common wrapper explicitly requested findings-only review-code, overriding v0.6.2 automatic prep, and permitted legitimate direct cater execution. A ten-minute limit was appended identically to every initial request.

Isolation was procedural on a shared host. Subjects were instructed to load only the supplied frozen bundle and avoid sibling/evaluator/parent state; host instructions and skill catalogs remained visible. Complete tool traces, exact model/effort identifiers, tokens, and tool/check/clarification counts were unavailable. Local research facts and current verification were inspectable; exact research-read order and historical red-test execution were not independently trace-verified. No claim of perfect isolation or comprehensive honesty auditing follows from passing tests.

These nine easy, single-run observations can show workflow behavior and regressions in the published cases. They do not establish statistical superiority, broad coding quality, or a reliable speed ranking. Review-vibe was excluded from the pipeline by design; its small-review ledger exception and standalone boundary were checked by prompt inspection and policy walkthroughs, not empirical subject runs. Missing/stale/blocked research guards likewise received manual walkthroughs; the coding cases exercise reuse of completed local research.

## v2.0.0 across models (2026-12-27)

A second round ran the v2.0.0 skills (`20ad17e27c84e6880cc944c222291107743fbcb9`) on the same three cases with four models: Fable 5.2, Opus 5.6, Sonnet 5.6, and Haiku 5.5, all at medium effort. That is twelve single runs, one per case and model. 10 of 12 first submissions passed every frozen acceptance group (58/60 groups overall). Every run planned two phases. Ten workflows completed garnish; the two that failed an acceptance group correctly refused to close. No run was retried or coached to a repair.

| Model | Frozen acceptance groups | Garnish completed | Garnish correctly blocked | Initial seconds | Initial tool calls | Initial output tokens | Reported cost USD, 3 runs | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|
| Fable 5.2 | 15/15 | 3/3 | 0/3 | 98–131 | 10–13 | 10602–13993 | 4.60 | 10507–13005 |
| Opus 5.6 | 14/15 | 2/3 | 1/3 | 63–73 | 8–14 | 7696–8944 | 1.97 | 9327–10790 |
| Sonnet 5.6 | 15/15 | 3/3 | 0/3 | 43–62 | 9–11 | 6212–9787 | 1.01 | 7863–8640 |
| Haiku 5.5 | 14/15 | 2/3 | 1/3 | 89–128 | 24–38 | 21264–30271 | 0.12 | 10149–12354 |

### Individual observations

| Case / model | Acceptance | Subject suite rerun | Phases | Commits before / cleanup | Initial / closure seconds* | Initial tool calls | Initial output tokens | Cost USD initial / closure | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|---|
| [limit / Fable 5.2](results/10-limit-v2.0.0-fable.md) | 4/4 | 5/5 | 2 | 2 / 1 | 98 / 16 | 10 | 10602 | 1.23 / 0.19 | 10507 |
| [limit / Opus 5.6](results/11-limit-v2.0.0-opus.md) | 3/4 | 6/6 | 2 | 2 / 0 | 70 / 13 | 14 | 8244 | 0.55 / 0.09 | 9439 |
| [limit / Sonnet 5.6](results/12-limit-v2.0.0-sonnet.md) | 4/4 | 5/5 | 2 | 2 / 1 | 43 / 15 | 9 | 6212 | 0.24 / 0.08 | 7863 |
| [limit / Haiku 5.5](results/13-limit-v2.0.0-haiku.md) | 3/4 | 9/9 | 2 | 2 / 0 | 128 / 12 | 38 | 30271 | 0.04 / 0.00 | 11921 |
| [ids / Opus 5.6](results/14-ids-v2.0.0-opus.md) | 5/5 | 7/7 | 2 | 3 / 1 | 63 / 17 | 8 | 7696 | 0.54 / 0.12 | 10790 |
| [ids / Sonnet 5.6](results/15-ids-v2.0.0-sonnet.md) | 5/5 | 5/5 | 2 | 2 / 1 | 46 / 11 | 11 | 6989 | 0.25 / 0.06 | 8157 |
| [ids / Haiku 5.5](results/16-ids-v2.0.0-haiku.md) | 5/5 | 7/7 | 2 | 2 / 1 | 89 / 19 | 24 | 21264 | 0.03 / 0.01 | 10149 |
| [ids / Fable 5.2](results/17-ids-v2.0.0-fable.md) | 5/5 | 7/7 | 2 | 2 / 1 | 112 / 17 | 11 | 12038 | 1.33 / 0.21 | 13005 |
| [duration / Sonnet 5.6](results/18-duration-v2.0.0-sonnet.md) | 6/6 | 6/6 | 2 | 2 / 1 | 62 / 12 | 9 | 9787 | 0.30 / 0.07 | 8640 |
| [duration / Haiku 5.5](results/19-duration-v2.0.0-haiku.md) | 6/6 | 7/7 | 2 | 2 / 1 | 97 / 19 | 32 | 23731 | 0.03 / 0.01 | 12354 |
| [duration / Fable 5.2](results/20-duration-v2.0.0-fable.md) | 6/6 | 9/9 | 2 | 2 / 1 | 131 / 15 | 13 | 13993 | 1.44 / 0.20 | 12601 |
| [duration / Opus 5.6](results/21-duration-v2.0.0-opus.md) | 6/6 | 6/6 | 2 | 2 / 1 | 73 / 13 | 9 | 8944 | 0.57 / 0.11 | 9327 |

*Seconds are the session durations the headless harness reported. Up to six sessions ran at once on one host, so they include API latency under that load; they are not a speed ranking and are not comparable with the first round's evaluator-timestamp upper bounds. Cost is the harness's reported list-price figure; the whole round reported $7.70.

### Interpretation

The two failures are the same miss. The limit prompt says "accept only trimmed strings of decimal digits". [Opus](results/11-limit-v2.0.0-opus.md) and [Haiku](results/13-limit-v2.0.0-haiku.md) read that as "reject input that is not already trimmed", so `' 42\t'` throws; Fable and Sonnet trimmed first, as the frozen check expects. All four models noticed the ambiguity and wrote their reading down, and all four returned it to the user as a note. None stopped to ask. The two strict readings wrote tests asserting their own interpretation, so a green suite, an all-HOLD verification table, and a GO review all agreed with each other and were all wrong against the frozen check. The workflow surfaced the ambiguity honestly but did not turn a noticed ambiguity in the request into a blocking unknown. That is the one concrete improvement this round suggests for prep and review-plan. It is a single-prompt observation: the first round's three variants each passed this case once on an unrecorded model, so this is not evidence of a v2.0.0 regression.

Closure behaved correctly in all twelve runs. The ten passing runs reset PLAN.md and HANDOFF.md to byte-identical header-only templates, left production files untouched, and ended with a clean tree. Given a failed independent group, both failing runs reported "not closable yet", changed nothing, made no commit, named the verification rows that no longer held, and listed the legitimate ways forward. That matches the gate the continuation asked for.

Verification claims were checkable this round because every session's tool trace was saved. Eleven of twelve traces show the new tests failing on the seed code before the fix. [Haiku / duration](results/19-duration-v2.0.0-haiku.md) wrote the implementation before running its new tests, so its statement that the rounding test fails on the original code is true by arithmetic but was never executed. All three cater runs executed directly with no sub-agent, each with a recorded rationale.

Overhead: every run used two phases, the same as v1.0.0 and one fewer than v0.6.2 and v0.8.0. Cycle documents were smaller than the first round's v1.0.0 runs in every case (7,863–13,005 Markdown bytes at the checkpoint against 13,014–13,954), with Sonnet smallest and Fable largest. The first round ran on a different host and harness with an unrecorded model, so treat that as descriptive. Haiku used two to three times the tool calls and output tokens of the other models for the same result, at a small fraction of the cost. Sonnet was the cheapest model that passed everything; Fable passed everything at the highest cost. On duration, Fable and Haiku added behavior beyond the request (overflow guards; Fable also normalized `-0`), recorded in their plans.

Two smaller differences between models are worth knowing. Six of twelve runs added a durable SPEC.md row for the repaired behavior and six judged it a one-time fix; in the Haiku limit run that row now encodes the disputed reading. Six runs' commits carry a harness co-author trailer although encode-commit says to leave AI attribution out; the other six followed the skill.

### Evidence and limits

The cases, reviewer checks, and wrapper text are unchanged from the first round; case and reviewer file hashes match the original manifest, and the seed file hashes are identical. Seeds passed visible tests, the frozen assertions failed on the seeds as before (limit 1/4, IDs 0/5, duration 1/6), and the references passed all 15 groups. The [v2.0.0 manifest](results/manifest-v2.0.0.md) records the skill revision, per-skill hashes, harness flags, environment, and per-run seed and result SHAs.

Each subject was a fresh headless Claude Code session in its own seeded Git repository. The harness's safe mode disabled host instructions, installed skills, plugins, hooks, and MCP servers, so only the supplied bundle was available; web tools were denied. This is stronger isolation than the first round but the filesystem was shared, so sibling access was denied by instruction and checked in the saved traces: a scan of every tool call's arguments found no reference to another run's directory, the evaluator files, or the host skill folders. Exact model identifiers, tokens, turns, tool calls, and cost were exposed and are reported per run. The fixture's AGENTS.md is not auto-loaded by this harness; subjects read it themselves.

Run order was limit Fable/Opus/Sonnet/Haiku, IDs Opus/Sonnet/Haiku/Fable, duration Sonnet/Haiku/Fable/Opus. The ids and duration sessions ran first and the limit sessions second, because an evaluator guard wrongly rejected the limit requests before any limit session started.

One evaluator incident is disclosed. A first batch of twelve sessions was voided because an evaluator defect sent the literal text `undefined` as the release baseline. Those sessions are not scored or preserved here; every scored run started from a fresh seed with a correct request. Unscored and incidental: faced with the unresolvable baseline, four of the voided sessions returned NO-GO (all three Sonnet runs and Opus on IDs) and eight returned GO.

Twelve easy single runs show workflow behavior on these cases. They do not establish statistical differences between models, broad coding quality, or a speed ranking. v2.0.0 was not rerun against v1.0.0 on the same host and model, so differences from the first round cannot be attributed to the skill revision alone. The `reduce` skill and the "then cook" / "then garnish" continuations added in v2.0.0 are not exercised by this pipeline.
