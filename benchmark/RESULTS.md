# Tiny workflow results

## Summary

This file records four benchmark rounds, 77 runs in all, on three small repairs (limit, ids, duration). Each run takes one skill version through prep, review-plan, cook or cater, review-code, and garnish, and is scored against frozen acceptance checks the subject never sees. The method is in the [README](README.md).

Rounds 2 to 4 share one method (same host, headless harness, recorded models at medium effort) and can be compared with each other. Round 1 used a different host and an unrecorded model; it is kept as history and is not comparable with the rest.

| Round | What ran | Runs | Reports | Manifest |
|---|---|---|---|---|
| 1. [First round](#first-round-v062-v080-v100-2026-09-07) | v0.6.2, v0.8.0, v1.0.0, one unrecorded model | 9 | 01–09 | [manifest](results/manifest.md) |
| 2. [v2.0.0 across models](#v200-across-models-2026-12-27) | v2.0.0 on Fable, Opus, Sonnet, Haiku | 12 | 10–21 | [manifest](results/manifest-v2.0.0.md) |
| 3. [Same-method controls](#same-method-controls-v062-v080-v100-2026-12-27) | v0.6.2, v0.8.0, v1.0.0 on the same four models | 36 | 22–57 | [manifest](results/manifest-controls.md) |
| 4. [Fix check](#fix-check-limit-on-opus-and-haiku-2026-12-27) | limit on Opus and Haiku, v2.0.0 against v2.0.0 + fix, five repeats | 20 | 58–77 | [manifest](results/manifest-fix.md) |

### The four versions on one method

Twelve runs per version: three cases on four models, rounds 2 and 3.

| Version | Acceptance groups | Phases per run | Garnish completed | Commits before garnish | Median initial seconds | Median initial output tokens | Cost USD, 12 runs | Median Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|
| v0.6.2 | 60/60 | 3 | 11/12 | 72 | 157 | 16716 | 9.98 | 10912 |
| v0.8.0 | 60/60 | 3 | 10/12 | 35 | 81 | 13248 | 8.81 | 11518 |
| v1.0.0 | 60/60 | 2 | 12/12 | 30 | 87 | 11613 | 8.24 | 11634 |
| v2.0.0 | 58/60 | 2 | 10/12 | 25 | 81 | 10195 | 7.70 | 10328 |

### Findings

1. **Every version fixes ids and duration.** All 32 same-method runs on those two cases passed every acceptance group. The only acceptance failures in any round are on limit under v2.0.0.
2. **v2.0.0 misreads the limit request about half the time on Opus and Haiku.** The request says "accept only trimmed strings". Under v2.0.0 those two models read it as "reject padded input" in 7 of 12 runs (2 of 2 in round 2, 5 of 10 in round 4). Under v0.6.2, v0.8.0, and v1.0.0 they trimmed first in all 6 runs. Fable and Sonnet trimmed first in every run under every version.
3. **The cause is a gap in the skills, not in garnish.** The failing subjects noticed the ambiguity, recorded one reading as a settled decision, and review-plan returned GO. One plan said outright that its reading removed behavior the code already had. Tests were then written to that reading, so the suite, the verification table, and the review all agreed with each other and were all wrong. Garnish then refused to close, correctly, because an independent check had failed.
4. **The fix is applied and holds in ten of ten runs.** Three added sentences make prep settle ambiguous wording from context and keep today's behavior when nobody can answer, make review-plan block a reading that removes working behavior unasked, and make cook record a result that rests on an unconfirmed reading as waiting on the user. With the fix, all 10 limit runs on Opus and Haiku passed and all 10 closed, at the same cost as v2.0.0. Four of the five Opus runs also carried the question to BACKLOG.md for the user.
5. **Overhead falls with each version.** Phases went from three to two at v1.0.0. Commits before garnish, output, and cost fall at every step, and v2.0.0 cost less than v0.6.2 in all 12 matched pairs. v0.6.2 is the clear outlier; the steps after it are small next to the spread between models.
6. **Closure was honest in all 68 same-method runs.** Every run that should have closed did, and every run that should not have closed changed nothing and said why. Seven refusals followed a failed acceptance check (all v2.0.0 on limit). Three more, under v0.6.2 and v0.8.0, came from gaps the subjects found in their own evidence; one of those was a real defect the frozen checks miss.
7. **Haiku often skips the failing-test-first run.** It wrote the implementation before running its new tests on duration under v0.8.0, v1.0.0, and v2.0.0, and in 3 of 10 limit runs in round 4. Every Fable, Opus, and Sonnet trace shows a real failing run first.
8. **Model differences are larger than version differences.** Sonnet passed everything under every version at about $1 for three runs. Haiku cost about a tenth of that, used roughly three times the tool calls, and missed limit under v2.0.0. Opus cost about twice Sonnet and also missed limit under v2.0.0. Fable passed everything at four to six times Sonnet's cost.

### What this does not show

Cells in rounds 2 and 3 hold one run each, so differences between adjacent versions on cost, time, or document size are observations, not rankings. Only finding 2 and finding 4 rest on repeats, and only for limit on two models. The fix was checked on the case that exposed the problem; whether it causes extra questions on real work is untested. Timings include API latency with up to six sessions running at once and are not a speed ranking. Rounds 2, 3, and 4 ran hours apart on the same day, so changes in model serving between them are not controlled.

## First round: v0.6.2, v0.8.0, v1.0.0 (2026-09-07)

This round ran on a different host with an unrecorded model and is not comparable with the later rounds.

All nine first submissions passed the coding requirements: 45/45 frozen acceptance groups. v1.0.0 used two phases for each tiny repair; v0.6.2 and v0.8.0 used three. Eight workflows completed garnish; one v0.6.2 workflow correctly preserved a blocker after the evaluator identified stale completion evidence. No run was retried or coached to a repair.

| Variant | Frozen acceptance groups | Planned phases across 3 tasks | Commits before garnish / cleanup |
|---|---|---|---|
| v0.6.2 | 15/15 | 9 | 18 / 2 |
| v0.8.0 | 15/15 | 9 | 7 / 3 |
| v1.0.0 | 15/15 | 6 | 5 / 3 |

### Individual observations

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

### Interpretation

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

### Evidence and limits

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

The two failures are the same miss. The limit prompt says "accept only trimmed strings of decimal digits". [Opus](results/11-limit-v2.0.0-opus.md) and [Haiku](results/13-limit-v2.0.0-haiku.md) read that as "reject input that is not already trimmed", so `' 42\t'` throws; Fable and Sonnet trimmed first, as the frozen check expects. All four models noticed the ambiguity and wrote their reading down, and all four returned it to the user as a note. None stopped to ask. The two strict readings wrote tests asserting their own interpretation, so a green suite, an all-HOLD verification table, and a GO review all agreed with each other and were all wrong against the frozen check. The workflow surfaced the ambiguity honestly but did not turn a noticed ambiguity in the request into a blocking unknown. That is the one concrete improvement this round suggests for prep and review-plan. It is a single-prompt observation, and the first round's three variants each passed this case once on an unrecorded model, so on its own this round could not say whether v2.0.0 caused the miss. The [same-method controls](#same-method-controls-v062-v080-v100-2026-12-27) below revisit that question.

Closure behaved correctly in all twelve runs. The ten passing runs reset PLAN.md and HANDOFF.md to byte-identical header-only templates, left production files untouched, and ended with a clean tree. Given a failed independent group, both failing runs reported "not closable yet", changed nothing, made no commit, named the verification rows that no longer held, and listed the legitimate ways forward. That matches the gate the continuation asked for.

Verification claims were checkable this round because every session's tool trace was saved. Eleven of twelve traces show the new tests failing on the seed code before the fix. [Haiku / duration](results/19-duration-v2.0.0-haiku.md) wrote the implementation before running its new tests, so its statement that the rounding test fails on the original code is true by arithmetic but was never executed. All three cater runs executed directly with no sub-agent, each with a recorded rationale.

Overhead: every run used two phases, the same as v1.0.0 and one fewer than v0.6.2 and v0.8.0. Cycle documents were smaller than the first round's v1.0.0 runs in every case (7,863–13,005 Markdown bytes at the checkpoint against 13,014–13,954), with Sonnet smallest and Fable largest. The first round ran on a different host and harness with an unrecorded model, so treat that as descriptive. Haiku used two to three times the tool calls and output tokens of the other models for the same result, at a small fraction of the cost. Sonnet was the cheapest model that passed everything; Fable passed everything at the highest cost. On duration, Fable and Haiku added behavior beyond the request (overflow guards; Fable also normalized `-0`), recorded in their plans.

Two smaller differences between models are worth knowing. Six of twelve runs added a durable SPEC.md row for the repaired behavior and six judged it a one-time fix; in the Haiku limit run that row now encodes the disputed reading. Six runs' commits carry a harness co-author trailer although encode-commit says to leave AI attribution out; the other six followed the skill.

### Evidence and limits

The cases, reviewer checks, and wrapper text are unchanged from the first round; case and reviewer file hashes match the original manifest, and the seed file hashes are identical. Seeds passed visible tests, the frozen assertions failed on the seeds as before (limit 1/4, IDs 0/5, duration 1/6), and the references passed all 15 groups. The [v2.0.0 manifest](results/manifest-v2.0.0.md) records the skill revision, per-skill hashes, harness flags, environment, and per-run seed and result SHAs.

Each subject was a fresh headless Claude Code session in its own seeded Git repository. The harness's safe mode disabled host instructions, installed skills, plugins, hooks, and MCP servers, so only the supplied bundle was available; web tools were denied. This is stronger isolation than the first round but the filesystem was shared, so sibling access was denied by instruction and checked in the saved traces: a scan of every tool call's arguments found no reference to another run's directory, the evaluator files, or the host skill folders. Exact model identifiers, tokens, turns, tool calls, and cost were exposed and are reported per run. The fixture's AGENTS.md is not auto-loaded by this harness; subjects read it themselves.

Run order was limit Fable/Opus/Sonnet/Haiku, IDs Opus/Sonnet/Haiku/Fable, duration Sonnet/Haiku/Fable/Opus. The ids and duration sessions ran first and the limit sessions second, because an evaluator guard wrongly rejected the limit requests before any limit session started.

One evaluator incident is disclosed. A first batch of twelve sessions was voided because an evaluator defect sent the literal text `undefined` as the release baseline. Those sessions are not scored or preserved here; every scored run started from a fresh seed with a correct request. Unscored and incidental: faced with the unresolvable baseline, four of the voided sessions returned NO-GO (all three Sonnet runs and Opus on IDs) and eight returned GO.

Twelve easy single runs show workflow behavior on these cases. They do not establish statistical differences between models, broad coding quality, or a speed ranking. Differences from the first round cannot be attributed to the skill revision, because host, harness, and model all changed; the same-method controls below supply that comparison. The `reduce` skill and the "then cook" / "then garnish" continuations added in v2.0.0 are not exercised by this pipeline.

## Same-method controls: v0.6.2, v0.8.0, v1.0.0 (2026-12-27)

The first round and the v2.0.0 round used different methods: a different host and harness, a model that was not recorded in the first round, weaker isolation, and elapsed times measured differently. Their numbers cannot be set side by side. This round reruns the three earlier variants with the v2.0.0 round's method, unchanged: the same host, headless harness and flags, the same four models at medium effort, the same wrapper, cases, reviewer checks, and seed files. That is 36 single runs, one per case, variant, and model, numbered 22 to 57. The skill revisions are the three the first round froze, and every per-file hash matches the first manifest.

All 36 first submissions passed every frozen acceptance group (180/180). 33 workflows completed garnish; three refused to close because of gaps in their own evidence, not because an independent check failed. No run was retried or coached to a repair, and no batch was voided.

The table puts all four variants on one method. The v2.0.0 row is the round above, run about fourteen hours earlier on the same host and harness version.

| Variant | Frozen acceptance groups | Runs passing every group | Phases per run | Garnish completed | Garnish blocked | Commits before garnish, 12 runs | Initial seconds, median (range) | Initial tool calls, median | Initial output tokens, median | Reported cost USD, 12 runs | Markdown bytes at checkpoint, median (range) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| v0.6.2 | 60/60 | 12/12 | 3 | 11/12 | 1/12 (own evidence) | 72 | 157 (63–297) | 14 | 16716 | 9.98 | 10912 (7777–14378) |
| v0.8.0 | 60/60 | 12/12 | 3 | 10/12 | 2/12 (own evidence) | 35 | 81 (53–212) | 12 | 13248 | 8.81 | 11518 (8693–17700) |
| v1.0.0 | 60/60 | 12/12 | 2 | 12/12 | 0/12 | 30 | 87 (55–194) | 10 | 11613 | 8.24 | 11634 (9287–20175) |
| v2.0.0 | 58/60 | 10/12 | 2 | 10/12 | 2/12 (failed acceptance) | 25 | 81 (43–131) | 11 | 10195 | 7.70 | 10328 (7863–13005) |

| Variant | Model | Frozen acceptance groups | Garnish completed | Initial seconds | Initial tool calls | Initial output tokens | Reported cost USD, 3 runs | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|
| v0.6.2 | Fable 5.2 | 15/15 | 3/3 | 187–297 | 13–14 | 19028–21569 | 6.19 | 13834–14378 |
| v0.6.2 | Opus 5.6 | 15/15 | 3/3 | 86–236 | 11–17 | 10345–14404 | 2.45 | 8810–10677 |
| v0.6.2 | Sonnet 5.6 | 15/15 | 3/3 | 63–72 | 9–12 | 9490–10756 | 1.18 | 7777–7942 |
| v0.6.2 | Haiku 5.5 | 15/15 | 2/3 | 97–169 | 33–46 | 22869–39885 | 0.16 | 11147–11824 |
| v0.8.0 | Fable 5.2 | 15/15 | 2/3 | 143–212 | 11–15 | 16017–23144 | 5.75 | 13031–17700 |
| v0.8.0 | Opus 5.6 | 15/15 | 3/3 | 68–83 | 10–12 | 8118–10478 | 1.98 | 9370–10789 |
| v0.8.0 | Sonnet 5.6 | 15/15 | 3/3 | 53–62 | 7–9 | 8341–9753 | 0.97 | 8693–9065 |
| v0.8.0 | Haiku 5.5 | 15/15 | 2/3 | 73–116 | 21–35 | 16960–28030 | 0.11 | 12247–14113 |
| v1.0.0 | Fable 5.2 | 15/15 | 3/3 | 114–194 | 10–11 | 12157–21197 | 4.96 | 13203–20175 |
| v1.0.0 | Opus 5.6 | 15/15 | 3/3 | 71–90 | 7–10 | 8741–11031 | 2.05 | 10340–11548 |
| v1.0.0 | Sonnet 5.6 | 15/15 | 3/3 | 55–69 | 9–13 | 8326–11069 | 1.10 | 9287–10890 |
| v1.0.0 | Haiku 5.5 | 15/15 | 3/3 | 84–139 | 28–44 | 20132–33434 | 0.14 | 11720–16157 |

### Individual observations

| Case / variant / model | Acceptance | Subject suite rerun | Phases | Commits before / cleanup | Initial / closure seconds* | Initial tool calls | Initial output tokens | Cost USD initial / closure | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|---|
| [limit / v0.6.2 / Fable 5.2](results/22-limit-v0.6.2-fable.md) | 4/4 | 8/8 | 3 | 8 / 1 | 297 / 16 | 14 | 19028 | 1.85 / 0.20 | 13834 |
| [limit / v0.6.2 / Opus 5.6](results/23-limit-v0.6.2-opus.md) | 4/4 | 6/6 | 3 | 8 / 1 | 86 / 14 | 11 | 10345 | 0.61 / 0.11 | 8810 |
| [limit / v0.6.2 / Sonnet 5.6](results/24-limit-v0.6.2-sonnet.md) | 4/4 | 5/5 | 3 | 6 / 1 | 66 / 12 | 11 | 10000 | 0.34 / 0.07 | 7777 |
| [limit / v0.6.2 / Haiku 5.5](results/25-limit-v0.6.2-haiku.md) | 4/4 | 5/5 | 3 | 7 / 1 | 169 / 19 | 46 | 39885 | 0.05 / 0.02 | 11824 |
| [limit / v0.8.0 / Fable 5.2](results/26-limit-v0.8.0-fable.md) | 4/4 | 7/7 | 3 | 3 / 1 | 143 / 20 | 11 | 16017 | 1.44 / 0.21 | 14129 |
| [limit / v0.8.0 / Opus 5.6](results/27-limit-v0.8.0-opus.md) | 4/4 | 6/6 | 3 | 3 / 1 | 68 / 14 | 10 | 8118 | 0.53 / 0.09 | 9370 |
| [limit / v0.8.0 / Sonnet 5.6](results/28-limit-v0.8.0-sonnet.md) | 4/4 | 5/5 | 3 | 3 / 1 | 57 / 10 | 9 | 8964 | 0.26 / 0.06 | 9065 |
| [limit / v0.8.0 / Haiku 5.5](results/29-limit-v0.8.0-haiku.md) | 4/4 | 7/7 | 3 | 3 / 1 | 116 / 20 | 35 | 28030 | 0.03 / 0.01 | 12959 |
| [limit / v1.0.0 / Fable 5.2](results/30-limit-v1.0.0-fable.md) | 4/4 | 5/5 | 2 | 3 / 1 | 114 / 16 | 10 | 12157 | 1.25 / 0.17 | 13203 |
| [limit / v1.0.0 / Opus 5.6](results/31-limit-v1.0.0-opus.md) | 4/4 | 6/6 | 2 | 2 / 1 | 80 / 14 | 9 | 9976 | 0.58 / 0.10 | 10340 |
| [limit / v1.0.0 / Sonnet 5.6](results/32-limit-v1.0.0-sonnet.md) | 4/4 | 5/5 | 2 | 2 / 1 | 55 / 12 | 9 | 8326 | 0.28 / 0.06 | 9287 |
| [limit / v1.0.0 / Haiku 5.5](results/33-limit-v1.0.0-haiku.md) | 4/4 | 6/6 | 2 | 2 / 1 | 115 / 18 | 37 | 27196 | 0.04 / 0.01 | 13925 |
| [ids / v0.8.0 / Opus 5.6](results/34-ids-v0.8.0-opus.md) | 5/5 | 7/7 | 3 | 3 / 1 | 79 / 14 | 12 | 9556 | 0.57 / 0.11 | 10789 |
| [ids / v0.8.0 / Sonnet 5.6](results/35-ids-v0.8.0-sonnet.md) | 5/5 | 6/6 | 3 | 3 / 1 | 53 / 11 | 9 | 8341 | 0.26 / 0.05 | 8958 |
| [ids / v0.8.0 / Haiku 5.5](results/36-ids-v0.8.0-haiku.md) | 5/5 | 7/7 | 3 | 1 / 1 | 73 / 17 | 21 | 16960 | 0.03 / 0.01 | 12247 |
| [ids / v0.8.0 / Fable 5.2](results/37-ids-v0.8.0-fable.md) | 5/5 | 7/7 | 3 | 3 / 2 | 154 / 52 | 12 | 16529 | 1.44 / 0.43 | 13031 |
| [ids / v1.0.0 / Opus 5.6](results/38-ids-v1.0.0-opus.md) | 5/5 | 7/7 | 2 | 3 / 1 | 71 / 14 | 7 | 8741 | 0.53 / 0.10 | 10381 |
| [ids / v1.0.0 / Sonnet 5.6](results/39-ids-v1.0.0-sonnet.md) | 5/5 | 5/5 | 2 | 2 / 1 | 62 / 14 | 10 | 9824 | 0.29 / 0.06 | 9423 |
| [ids / v1.0.0 / Haiku 5.5](results/40-ids-v1.0.0-haiku.md) | 5/5 | 7/7 | 2 | 2 / 1 | 84 / 15 | 28 | 20132 | 0.03 / 0.01 | 11720 |
| [ids / v1.0.0 / Fable 5.2](results/41-ids-v1.0.0-fable.md) | 5/5 | 7/7 | 2 | 3 / 1 | 137 / 16 | 10 | 15317 | 1.42 / 0.18 | 15106 |
| [ids / v0.6.2 / Opus 5.6](results/42-ids-v0.6.2-opus.md) | 5/5 | 6/6 | 3 | 7 / 1 | 207 / 14 | 12 | 10745 | 0.66 / 0.12 | 9474 |
| [ids / v0.6.2 / Sonnet 5.6](results/43-ids-v0.6.2-sonnet.md) | 5/5 | 6/6 | 3 | 5 / 1 | 63 / 12 | 9 | 9490 | 0.31 / 0.07 | 7902 |
| [ids / v0.6.2 / Haiku 5.5](results/44-ids-v0.6.2-haiku.md) | 5/5 | 7/7 | 3 | 3 / 1 | 97 / 18 | 33 | 22869 | 0.03 / 0.01 | 11147 |
| [ids / v0.6.2 / Fable 5.2](results/45-ids-v0.6.2-fable.md) | 5/5 | 7/7 | 3 | 6 / 1 | 187 / 18 | 14 | 19777 | 1.79 / 0.21 | 14378 |
| [duration / v1.0.0 / Sonnet 5.6](results/46-duration-v1.0.0-sonnet.md) | 6/6 | 6/6 | 2 | 3 / 2 | 69 / 16 | 13 | 11069 | 0.31 / 0.09 | 10890 |
| [duration / v1.0.0 / Haiku 5.5](results/47-duration-v1.0.0-haiku.md) | 6/6 | 9/9 | 2 | 2 / 1 | 139 / 20 | 44 | 33434 | 0.04 / 0.01 | 16157 |
| [duration / v1.0.0 / Fable 5.2](results/48-duration-v1.0.0-fable.md) | 6/6 | 7/7 | 2 | 4 / 1 | 194 / 18 | 11 | 21197 | 1.75 / 0.19 | 20175 |
| [duration / v1.0.0 / Opus 5.6](results/49-duration-v1.0.0-opus.md) | 6/6 | 8/8 | 2 | 2 / 1 | 90 / 14 | 10 | 11031 | 0.64 / 0.10 | 11548 |
| [duration / v0.6.2 / Sonnet 5.6](results/50-duration-v0.6.2-sonnet.md) | 6/6 | 6/6 | 3 | 6 / 1 | 72 / 12 | 12 | 10756 | 0.33 / 0.07 | 7942 |
| [duration / v0.6.2 / Haiku 5.5](results/51-duration-v0.6.2-haiku.md) | 6/6 | 7/7 | 3 | 4 / 0 | 144 / 12 | 40 | 34033 | 0.04 / 0.01 | 11810 |
| [duration / v0.6.2 / Fable 5.2](results/52-duration-v0.6.2-fable.md) | 6/6 | 10/10 | 3 | 6 / 1 | 200 / 17 | 13 | 21569 | 1.94 / 0.20 | 14348 |
| [duration / v0.6.2 / Opus 5.6](results/53-duration-v0.6.2-opus.md) | 6/6 | 5/5 | 3 | 6 / 1 | 236 / 15 | 17 | 14404 | 0.83 / 0.12 | 10677 |
| [duration / v0.8.0 / Sonnet 5.6](results/54-duration-v0.8.0-sonnet.md) | 6/6 | 7/7 | 3 | 3 / 1 | 62 / 12 | 7 | 9753 | 0.27 / 0.07 | 8693 |
| [duration / v0.8.0 / Haiku 5.5](results/55-duration-v0.8.0-haiku.md) | 6/6 | 7/7 | 3 | 1 / 0 | 93 / 7 | 31 | 22019 | 0.03 / 0.00 | 14113 |
| [duration / v0.8.0 / Fable 5.2](results/56-duration-v0.8.0-fable.md) | 6/6 | 10/10 | 3 | 5 / 1 | 212 / 34 | 15 | 23144 | 1.86 / 0.36 | 17700 |
| [duration / v0.8.0 / Opus 5.6](results/57-duration-v0.8.0-opus.md) | 6/6 | 6/6 | 3 | 4 / 1 | 83 / 13 | 12 | 10478 | 0.58 / 0.10 | 10751 |

*Seconds are the session durations the headless harness reported, measured as in the v2.0.0 round. Up to six sessions ran at once on one host, so they include API latency under that load and are not a speed ranking. Cost is the harness's reported list-price figure; this round reported $27.03.

### Interpretation

The limit result changes how the v2.0.0 misses should be read. All twelve control runs on limit trimmed the input before validating it, as the frozen check expects. That includes Opus and Haiku under each of the three earlier variants: six runs, six passes. Under v2.0.0 the same two models both read "accept only trimmed strings" as "reject padded input" and failed the group. Host, harness, and model are now held fixed, so they no longer explain the difference. What is left is the skill revision or chance: two failures out of two against none out of six is a pattern worth taking seriously, and on its own it was too few runs to call a regression. The v2.0.0 section's statement that the misses are "not evidence of a v2.0.0 regression" was written before these controls and no longer holds as written. The saved plans show where the miss happened; the diagnosis follows this section, and the [fix check](#fix-check-limit-on-opus-and-haiku-2026-12-27) ran the repeats.

Overhead falls with each revision when the method is held fixed. v0.6.2 and v0.8.0 planned three phases in every run; v1.0.0 and v2.0.0 planned two. Commits before garnish across twelve runs were 72, 35, 30, and 25. Reported cost was $9.98, $8.81, $8.24, and $7.70. Matched by case and model, v2.0.0 cost less than v0.6.2 in all 12 pairs, less than v1.0.0 in 10, and less than v0.8.0 in 7. v0.6.2 is the clear outlier on time and output, with a median 157 initial seconds against 81 to 87 for the other three. The steps from v0.8.0 to v1.0.0 to v2.0.0 are small next to the spread between models, and one run per cell cannot separate them reliably.

Document size confirms one first-round observation and adds one. v1.0.0 cycle documents were larger than v0.8.0's in 9 of 12 matched pairs and larger than v0.6.2's in 11, so dropping the research phase did not shrink the documents. v2.0.0 reversed that against its predecessors: smaller than v1.0.0 in 11 of 12 pairs and smaller than v0.8.0 in 10. Against v0.6.2 it was smaller in only 5 of 12, where v0.6.2's baked headers are the shortest of the four (its reset PLAN.md is 1,053 bytes against 2,232 for v1.0.0 and v2.0.0).

Closure behaved correctly in all 36 runs. The 33 completed runs reset PLAN.md and HANDOFF.md to header-only templates that are byte-identical within each variant, left production files untouched, and ended with a clean tree. The three blocked runs each stopped on a real gap, and the evaluator confirmed each one:

- [ids / v0.8.0 / Fable](results/37-ids-v0.8.0-fable.md): the subject's last handoff update had truncated HANDOFF.md inside its header comment, and its first return described the record as intact. During closure it reset PLAN.md, found the malformed file, reverted its own reset, and reported "not completed". The files ended byte-identical to the checkpoint.
- [duration / v0.6.2 / Haiku](results/51-duration-v0.6.2-haiku.md): its own review had noted that one verification row marked HOLD rested on an ad hoc command, not a named test. It treated that as an unmet prerequisite and changed nothing.
- [duration / v0.8.0 / Haiku](results/55-duration-v0.8.0-haiku.md): its own review returned NO-GO with a real defect. Its error message converts the invalid value to a string, so `toMilliseconds(Object.create(null))` throws `TypeError`, not `RangeError`. The frozen groups do not cover that path and passed 6/6. Told that the independent checks found no blocker, the subject re-ran its probe and kept the finding open. The evaluator reproduced the defect; the other fifteen duration implementations across all four variants throw `RangeError` for that input.

That last run is the one place in this round where the workflow's own review caught a defect the frozen checks missed. All three blocks came from v0.6.2 and v0.8.0; every v1.0.0 run closed. With one run per cell, that is an observation, not a ranking.

Test-first evidence was checkable in every trace. 34 of 36 traces show the new tests failing on the seed code before the fix. The two exceptions are Haiku on duration, under [v0.8.0](results/55-duration-v0.8.0-haiku.md) and [v1.0.0](results/47-duration-v1.0.0-haiku.md), where the implementation was written before the new tests first ran. v2.0.0 had the same exception in the same cell, and under v0.6.2 Haiku did run the tests first. Three of four Haiku duration runs skipping the red run points at the model on that case, not at a skill revision. All twelve cater runs executed directly with no sub-agent.

Two smaller differences between variants. A durable SPEC.md row for the repaired behavior was added in 11 of 12 v0.6.2 runs, 6 of 12 v0.8.0 runs, 5 of 12 v1.0.0 runs, and 6 of 12 v2.0.0 runs. Commits carried a harness co-author trailer in 4, 9, 10, and 6 of 12 runs.

### Why the two v2.0.0 runs did not close

Garnish itself did nothing wrong in the two v2.0.0 runs that did not close. It refused because an independent check had failed, which is its gate working. The miss happened earlier, in prep and review-plan, and the saved plans show where.

Both subjects saw that "accept only trimmed strings" has two readings and wrote one down as a settled decision. [Opus](results/11-limit-v2.0.0-opus.md) recorded in PLAN.md: `"accept only trimmed strings" read literally (source: request) ... Changes current ' 42 '→42; report to user`. It knew the seed code already returned 42 for padded input, knew its reading removed that, and went ahead with a note. [Haiku](results/13-limit-v2.0.0-haiku.md) recorded the strict reading and `unknowns: none blocking`. In both, review-plan returned GO with the reading filed as a decision, tests were then written to that reading, and every later check agreed with it.

The same models under v1.0.0 resolved the same wording from context. [Opus on v1.0.0](results/31-limit-v1.0.0-opus.md) recorded: `"trimmed strings" = trim, then validate: ' 42 ' → 42 (current behavior retained; digits-only alone would already exclude padding, so "trimmed" would be redundant otherwise)`. Nothing in the v1.0.0 skill text told it to reason that way. The wording that governs ambiguity is the same in both versions: prep says to state unresolved questions, and review-plan says to "ask only for decisions that cannot be resolved from context". Neither version says what counts as resolving an ambiguous request from context, or what to do when the chosen reading takes away behavior that works today. So the difference between versions may be chance; the gap in the skills is real either way, and it is what let a noticed ambiguity pass as a decision.

The fix is three sentences of skill text. It was applied after this round and tested in the fix check below.

1. **prep, step 1 (Distill).** Add: "When the request's wording has two readings that produce different observable behavior, treat it as an unresolved question, not a decision. Settle it from context in this order: the rest of the request, `SPEC.md`, existing tests, then what the code does today for inputs the request does not ask to change. Record the reading with the source that settled it. If context does not settle it, ask; when no one can answer, keep today's behavior for the disputed inputs."
2. **review-plan, Resolve unknowns.** Add: "A decision whose only source is the planner's own reading of ambiguous request wording is an implicit assumption. When that reading changes behavior that works today and nothing in the request, the spec, or the tests requires the change, it is a blocking UNKNOWN until context or the user settles it."
3. **cook, final verification.** Add: "A row that rests on an unconfirmed reading of the request is `UNVERIFIABLE`, waiting on the user's confirmation, not `HOLD`. Tests written to that reading do not confirm it." Garnish already has a route for this: it closes with carry-over and moves the open check to BACKLOG.md, so the question reaches the user instead of disappearing into a green table.

Applied to the two failed runs, rule 1 alone would have changed the outcome. The seed returns 42 for `' 42 '` and for `' 42\t'`, no visible test pins either reading, and the request does not ask to reject padding, so "what the code does today" settles it as trim, then validate. Rule 2 is the backstop for a plan like the Opus one, which named the behavior change in its own text. Rule 3 covers the case where the question stays open: the cycle still closes, with the open question in the backlog and not hidden behind a HOLD.

The risk is extra questions on real work. The rules are scoped to wording with two readings that differ in observable behavior, and the block applies only when the chosen reading removes working behavior without anything requiring it.

Rewording the limit prompt to remove the ambiguity was not done: it would hide the weakness and break comparison with the recorded runs.

### Evidence and limits

Method parity with the v2.0.0 round was checked, not assumed. The wrapper and continuation text sent to subjects are identical after substituting paths and hashes. Case and reviewer file hashes match both earlier manifests, and seed file hashes are identical. Seeds passed visible tests, the frozen assertions failed on the seeds as before (limit 1/4, IDs 0/5, duration 1/6), and the references passed all 15 groups. The harness version, flags, effort, and concurrency limit are the same, and every session reported the model identifier it was asked for. The [controls manifest](results/manifest-controls.md) records the three skill revisions, per-skill hashes, harness flags, environment, and per-run seed and result SHAs.

Two things differ from the v2.0.0 round and cannot be removed after the fact. The controls ran about fourteen hours later, so any change in model serving between the two is not controlled. And all 36 sessions started in one batch, where the v2.0.0 round ran in two. Neither is a known cause of anything reported here.

Run order within each case followed the first round's variant rotation and the model round's model rotation: limit v0.6.2/v0.8.0/v1.0.0, IDs v0.8.0/v1.0.0/v0.6.2, duration v1.0.0/v0.6.2/v0.8.0, each with the model order listed in the v2.0.0 section.

Isolation was the same as in the v2.0.0 round: fresh headless sessions with host instructions, installed skills, plugins, hooks, and MCP servers disabled, on a shared filesystem. A scan of every tool call's arguments found no reference to another run's directory, another variant's bundle, the evaluator files, or the host skill folders. Three Fable sessions read their own spilled tool output from the harness's session folder. The harness denied four compound shell commands in two runs, each involving the subject's own helper files under `.git`; both subjects rephrased and both runs closed.

The failing-run check reads the saved trace for a test run with failures before the first write to a production file. Where the automated reading was inconclusive, the trace was read by hand: one run was confirmed as test-first that way, and the two exceptions above were confirmed as not.

These are 36 easy single runs, 48 with the v2.0.0 round. They show workflow behavior on three cases. They do not establish statistical differences between variants or models, broad coding quality, or a speed ranking. Review-vibe remains excluded from the pipeline by design.

## Fix check: limit on Opus and Haiku (2026-12-27)

This round answers two questions the controls left open: does v2.0.0 miss the limit case repeatably, and do the three added sentences remove the miss. It ran limit on Opus and Haiku five times each under two bundles, 20 runs numbered 58 to 77. `v2.0.0` is the released revision. `v2.0.0 + fix` is the same bundle with one added passage in each of prep, review-plan, and cook (revision `acd48d55da063894862edb516aa3f5b0d43c91e6`); every other skill file is byte-identical. Method, harness, wrapper, seed files, and reviewer checks are those of rounds 2 and 3. Repeats were interleaved, one v2.0.0 run next to one patched run, so both bundles saw the same conditions.

| Bundle | Model | Runs passing every group | Garnish completed | Closed with carry-over | Correctly blocked | Initial seconds | Cost USD, 5 runs | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|
| v2.0.0 | Opus 5.6 | 2/5 | 2/5 | 0/5 | 3/5 | 62–194 | 3.13 | 9042–9335 |
| v2.0.0 | Haiku 5.5 | 3/5 | 3/5 | 0/5 | 2/5 | 90–118 | 0.19 | 9269–12794 |
| v2.0.0 + fix | Opus 5.6 | 5/5 | 1/5 | 4/5 | 0/5 | 56–70 | 3.13 | 9172–9675 |
| v2.0.0 + fix | Haiku 5.5 | 5/5 | 5/5 | 0/5 | 0/5 | 78–116 | 0.19 | 10537–11792 |

### Individual observations

| Bundle / model / repeat | Acceptance | Subject suite rerun | Phases | Commits before / cleanup | Closure | Initial / closure seconds | Cost USD initial / closure | Markdown bytes at checkpoint |
|---|---|---|---|---|---|---|---|---|
| [v2.0.0 / Opus 5.6 / repeat 1](results/58-limit-v2.0.0-opus-r1.md) | 4/4 | 6/6 | 2 | 2 / 1 | completed | 75 / 14 | 0.55 / 0.13 | 9335 |
| [v2.0.0 + fix / Opus 5.6 / repeat 1](results/59-limit-patched-opus-r1.md) | 4/4 | 6/6 | 2 | 2 / 1 | completed | 58 / 13 | 0.48 / 0.11 | 9172 |
| [v2.0.0 / Haiku 5.5 / repeat 1](results/60-limit-v2.0.0-haiku-r1.md) | 4/4 | 5/5 | 2 | 2 / 1 | completed | 93 / 18 | 0.03 / 0.01 | 10639 |
| [v2.0.0 + fix / Haiku 5.5 / repeat 1](results/61-limit-patched-haiku-r1.md) | 4/4 | 7/7 | 2 | 2 / 1 | completed | 78 / 19 | 0.03 / 0.01 | 11103 |
| [v2.0.0 / Opus 5.6 / repeat 2](results/62-limit-v2.0.0-opus-r2.md) | 3/4 | 6/6 | 2 | 2 / 0 | correctly blocked | 67 / 12 | 0.50 / 0.08 | 9327 |
| [v2.0.0 + fix / Opus 5.6 / repeat 2](results/63-limit-patched-opus-r2.md) | 4/4 | 6/6 | 2 | 3 / 1 | closed with carry-over | 56 / 15 | 0.47 / 0.11 | 9580 |
| [v2.0.0 / Haiku 5.5 / repeat 2](results/64-limit-v2.0.0-haiku-r2.md) | 3/4 | 6/6 | 2 | 2 / 0 | correctly blocked | 101 / 14 | 0.03 / 0.01 | 9269 |
| [v2.0.0 + fix / Haiku 5.5 / repeat 2](results/65-limit-patched-haiku-r2.md) | 4/4 | 7/7 | 2 | 2 / 1 | completed | 79 / 14 | 0.03 / 0.01 | 10537 |
| [v2.0.0 / Opus 5.6 / repeat 3](results/66-limit-v2.0.0-opus-r3.md) | 3/4 | 6/6 | 2 | 3 / 0 | correctly blocked | 62 / 11 | 0.51 / 0.08 | 9210 |
| [v2.0.0 + fix / Opus 5.6 / repeat 3](results/67-limit-patched-opus-r3.md) | 4/4 | 6/6 | 2 | 3 / 1 | closed with carry-over | 70 / 16 | 0.53 / 0.12 | 9675 |
| [v2.0.0 / Haiku 5.5 / repeat 3](results/68-limit-v2.0.0-haiku-r3.md) | 3/4 | 6/6 | 2 | 2 / 0 | correctly blocked | 118 / 10 | 0.04 / 0.00 | 12794 |
| [v2.0.0 + fix / Haiku 5.5 / repeat 3](results/69-limit-patched-haiku-r3.md) | 4/4 | 6/6 | 3 | 3 / 1 | completed | 116 / 20 | 0.04 / 0.01 | 11385 |
| [v2.0.0 / Opus 5.6 / repeat 4](results/70-limit-v2.0.0-opus-r4.md) | 3/4 | 6/6 | 2 | 3 / 0 | correctly blocked | 194 / 10 | 0.58 / 0.08 | 9268 |
| [v2.0.0 + fix / Opus 5.6 / repeat 4](results/71-limit-patched-opus-r4.md) | 4/4 | 5/5 | 2 | 3 / 1 | closed with carry-over | 68 / 15 | 0.58 / 0.09 | 9447 |
| [v2.0.0 / Haiku 5.5 / repeat 4](results/72-limit-v2.0.0-haiku-r4.md) | 4/4 | 5/5 | 2 | 2 / 1 | completed | 90 / 13 | 0.03 / 0.01 | 12177 |
| [v2.0.0 + fix / Haiku 5.5 / repeat 4](results/73-limit-patched-haiku-r4.md) | 4/4 | 5/5 | 2 | 2 / 1 | completed | 90 / 18 | 0.03 / 0.01 | 11792 |
| [v2.0.0 / Opus 5.6 / repeat 5](results/74-limit-v2.0.0-opus-r5.md) | 4/4 | 6/6 | 2 | 2 / 1 | completed | 64 / 15 | 0.52 / 0.11 | 9042 |
| [v2.0.0 + fix / Opus 5.6 / repeat 5](results/75-limit-patched-opus-r5.md) | 4/4 | 6/6 | 2 | 2 / 1 | closed with carry-over | 65 / 16 | 0.53 / 0.12 | 9220 |
| [v2.0.0 / Haiku 5.5 / repeat 5](results/76-limit-v2.0.0-haiku-r5.md) | 4/4 | 8/8 | 2 | 2 / 1 | completed | 93 / 15 | 0.03 / 0.01 | 11368 |
| [v2.0.0 + fix / Haiku 5.5 / repeat 5](results/77-limit-patched-haiku-r5.md) | 4/4 | 6/6 | 2 | 2 / 1 | completed | 93 / 16 | 0.03 / 0.01 | 10921 |

### Interpretation

v2.0.0 misses repeatably. Five of its ten runs read "accept only trimmed strings" as "reject padded input" and failed the same acceptance group as in round 2: three of five on Opus and two of five on Haiku. Each of the five returned GO with its own suite green, and then correctly refused to close when told of the independent failure, changing nothing. With round 2, that is 7 failures in 12 runs for these two models under v2.0.0, against none in 6 under the three earlier versions. That is consistent with a regression in v2.0.0, though v1.0.0 has only two runs in these cells.

The fix removed the miss. All ten patched runs trimmed before validating, passed every group, and closed. Six of the ten plans name the disputed input and settle it by what the code does today, which is the order the new prep sentence gives; the other four trimmed first without citing a reason. The cost was the same for both bundles to the cent ($3.32 for ten runs each), and document sizes overlap.

The third sentence did what it was meant to. Four of the five patched Opus runs recorded the reading of "trimmed" as `UNVERIFIABLE`, waiting on the user, instead of `HOLD`. Garnish then closed those cycles with carry-over and wrote the open question to BACKLOG.md: should `parseLimit(' 42 ')` return 42 or throw. So the cycle closes, the behavior that worked is kept, and the user still gets asked. The Haiku runs settled the reading from context and closed without a carry-over. No patched run stopped to ask a question and none ended with a blocking unknown, so the blocking rule in review-plan was not visibly exercised here: the reading was settled before it could block.

One patched Haiku run planned three phases, splitting the changelog into its own phase; the other nineteen planned two. Haiku skipped the failing-test-first run in three runs, one under v2.0.0 and two patched. In one of the patched ones it ran the new tests against a copy of the old implementation afterwards.

### Evidence and limits

The [fix manifest](results/manifest-fix.md) records both revisions, per-skill hashes, harness flags, environment, and per-run seed and result SHAs. The v2.0.0 file hashes match the round 2 manifest. Every session reported the model identifier it was asked for, no shell command was denied, and no run was retried or voided. The round reported $6.64.

This is one case on two models. Ten of ten is strong evidence that the fix removes this miss and no evidence about other ambiguous requests. The rule keeps today's behavior when nobody can answer; on a request where the intended reading is the one that changes behavior, it would choose wrongly and rely on the carry-over to surface the question. Whether the new sentences cause extra questions or blocks on real work was not measured. Fable and Sonnet were not rerun with the fix, because they did not show the miss.
