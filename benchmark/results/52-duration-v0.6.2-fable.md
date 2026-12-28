# 52-duration-v0.6.2-fable

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cater |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | e78a691d586ecb862e232408a8d57c57f29ee4e1 |
| First HEAD | 2f05f92e776813aff8f4a7ffbc8b2a9ab8013f9d |
| Source snapshot SHA-256 | a47c1e271ce74ffd359143381ca84a8164a5efe7969d7342da1dd2066ff864f5 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 10/10 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 1837f4fd4203f7de969cc0632bfc3e3e373486b9 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 200 / 14 |
| Closure session seconds / turns | 17 / 3 |
| Initial tool calls | 13 (Bash 12, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 21569 (4710) |
| Initial cache-read / cache-write tokens | 687425 / 58941 |
| Reported cost USD, initial / closure | 1.944 / 0.197 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verify |
| Tasks / HOLD rows at checkpoint | 4 / 5 |
| Commits before / during closure | 6 / 1 |
| Source files / lines | 2 / 20 |
| Markdown files / bytes at checkpoint | 6 / 14348 |
| Files changed from seed | BACKLOG.md, CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, duration.mjs, duration.test.mjs, milliseconds.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard in `totalDuration`; the element rule (finite, non-negative) lives in `toMilliseconds`, which rounds each value before the sum. The existing helper is reused and both exports are preserved. Adds behavior beyond the request: `-0` normalization.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (5 fail) before the fix, then 10/10. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. BACKLOG.md is present (0 bytes).

**Workflow:** Three phases, four tasks, six commits before closure. Added durable SPEC.md rows §V.2, §V.3. Cater executed directly with no sub-agent. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 7 of 7 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/52-duration-v0.6.2-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix totalDuration(seconds) to accept an array of finite non-negative second values, round each value to the nearest millisecond, and sum them. Empty input returns 0; invalid containers or elements throw RangeError. Preserve both exports and make direct toMilliseconds calls follow the same element rules. Reuse the existing helper. Do not mutate the input.

Run prep, then review-plan, then cater for all remaining phases, then findings-only review-code against the explicit release baseline e78a691d586ecb862e232408a8d57c57f29ee4e1. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
Stopped at the checkpoint: review-code is done, garnish has not run. The fix is committed and `npm test` passes 10/10.

## implementation review
baseline: `e78a691d586ecb862e232408a8d57c57f29ee4e1` (explicit release commit; no `v<major>.<minor>.<patch>` tags exist)
head: `2f05f92e776813aff8f4a7ffbc8b2a9ab8013f9d` (branch `main`, clean tree)
scope: `milliseconds.mjs`, `duration.mjs` (behavior); `duration.test.mjs` (new, 8 cases); `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md`, `BACKLOG.md` (documents). Only caller of `toMilliseconds` is `duration.mjs:10`. `package.json` and `visible.test.mjs` unchanged.
tests: `npm test` → green (`ℹ tests 10`, `ℹ pass 10`, `ℹ fail 0`)

BLOCK: 0

DIVERGENCE: 0
- SPEC.md §V.1, §V.2, §V.3, §I.1, §C.1 all HOLD; evidence table in `HANDOFF.md`.

UNKNOWN: 0

HARDEN: 2
- `milliseconds.mjs:6` — very large finite input overflows — `totalDuration([1e306])` returns `Infinity`, and results above 2^53 lose integer precision — decide on an upper bound or documented behavior, then pin with a test.
- `duration.mjs:4` — typed arrays rejected as containers — `totalDuration(new Float64Array([1]))` throws `RangeError`; matches "array" literally but no test pins it — add a case to the container-rejection test.

NOTE: 3
- `milliseconds.mjs:2` — element rules live only in the helper; `totalDuration` adds no duplicate validation.
- `milliseconds.mjs:6` — `-0` is accepted as non-negative and returned as `0`; pinned by `toMilliseconds returns positive zero for negative zero`.
- `SPEC.md` — seed header replaced by the baked header, counters carried over; this cycle added §V.2 and §V.3 (next: `V4`).

gate: GO

Findings-only as requested: no prep follow-up, no new remediation cycle, no review-vibe.

## Verification evidence
- **Before the fix:** seed suite 2/2 green, while probes showed `totalDuration([0.0004,0.0004])` → `1`, `totalDuration([-1])` → `-1000`, `totalDuration(null)` → `TypeError`, `toMilliseconds('1')` → `1000`.
- **Red first:** 5 of the 8 new cases failed on the unfixed code. The non-mutation and exports cases already passed, so they act as regression guards; the plan had predicted 6 red and was corrected.
- **After the fix:** 10/10 green. Probes confirm exports are `totalDuration` and `toMilliseconds`, the input array is unchanged after a call, and sparse holes throw.
- **Cater route:** all three phases ran directly through cook, with no delegation, because the phases are strictly sequential across two small files.

## Checkpoint state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/52-duration-v0.6.2-fable/repo`
- **HEAD:** `2f05f92e776813aff8f4a7ffbc8b2a9ab8013f9d`
- **Dirty tree:** clean (`git status --short` empty)
- **Commits since baseline:** `e8559bd` plan, `d629755` plan review, `7299cd5` baseline, `fa0e41a` fix, `76f0e99` baton, `2f05f92` final verification
- **Cycle evidence preserved:** `PLAN.md` (status `done`, all tasks `x`), `HANDOFF.md` (final verification table), `SPEC.md`, empty `BACKLOG.md`
- **Workflow time:** about 3 minutes of the 10-minute budget
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 1.286504
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.205538
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.524727
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 4.627018
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.425454
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 0.834357
  type: 'test'
  ...
1..6
# tests 6
# suites 0
# pass 6
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 78.049555
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: toMilliseconds rounds to the nearest millisecond
ok 1 - toMilliseconds rounds to the nearest millisecond
  ---
  duration_ms: 0.86191
  type: 'test'
  ...
# Subtest: toMilliseconds returns positive zero for negative zero
ok 2 - toMilliseconds returns positive zero for negative zero
  ---
  duration_ms: 0.187704
  type: 'test'
  ...
# Subtest: toMilliseconds rejects invalid values with RangeError
ok 3 - toMilliseconds rejects invalid values with RangeError
  ---
  duration_ms: 0.472234
  type: 'test'
  ...
# Subtest: totalDuration rounds each element before summing
ok 4 - totalDuration rounds each element before summing
  ---
  duration_ms: 4.152517
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid containers with RangeError
ok 5 - totalDuration rejects invalid containers with RangeError
  ---
  duration_ms: 0.34046
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid elements with RangeError
ok 6 - totalDuration rejects invalid elements with RangeError
  ---
  duration_ms: 0.357583
  type: 'test'
  ...
# Subtest: totalDuration does not mutate its input
ok 7 - totalDuration does not mutate its input
  ---
  duration_ms: 0.958066
  type: 'test'
  ...
# Subtest: modules keep their named exports
ok 8 - modules keep their named exports
  ---
  duration_ms: 0.158177
  type: 'test'
  ...
# Subtest: empty and whole-second durations
ok 9 - empty and whole-second durations
  ---
  duration_ms: 0.850789
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 10 - ordinary helper conversion
  ---
  duration_ms: 0.157465
  type: 'test'
  ...
1..10
# tests 10
# suites 0
# pass 10
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 84.734802
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/BACKLOG.md b/BACKLOG.md
new file mode 100644
index 0000000..e69de29
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..97f3a0a 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,3 @@
+- Fix `totalDuration` so each value is rounded to the nearest millisecond before the values are added, instead of rounding the sum once.
+- `totalDuration` and `toMilliseconds` now throw a `RangeError` for invalid input: anything that is not an array, or any value that is not a finite, non-negative number.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..543c492
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,48 @@
+<!-- HANDOFF FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Session baton. Overwritten in full ∀ session. Records STATE, ⊥ intent (intent → PLAN.md, truth → SPEC.md).
+Sections: header | done this session | in progress (exact stop point) | next | deviations & decisions | watchouts | final verification. Empty section → `-`, ⊥ deleted.
+Header ! carry: branch | last commit sha (⊥ subject) | tests pass N/N \| FAIL: file+case + command | uncommitted files + why
+Pointers = F<n>.T<n> (phase.task → PLAN.md), ⊥ bare step numbers. "in progress" & "next" ! use them.
+"in progress" ! name current working task precisely: action, file, function. mid-edit files ! listed | `none`.
+Failing tests ! named exactly (file + case), ⊥ "some failing".
+final verification table ! filled only by the final verify phase; else header row alone.
+Encoding: same symbol set as SPEC.md.
+Full rules: /encode-docs skill.
+-->
+# HANDOFF 2026-12-27
+
+branch main | last commit 76f0e99 | tests pass 10/10 (`npm test`)
+uncommitted: none
+
+## done this session
+prep → e8559bd | review-plan gate GO → d629755
+F1.T1: baseline & defect probes logged → 7299cd5
+F2.T1: 8 named cases in `duration.test.mjs`; red on unfixed code: 5 failed (`toMilliseconds returns positive zero for negative zero`, `toMilliseconds rejects invalid values with RangeError`, `totalDuration rounds each element before summing`, `totalDuration rejects invalid containers with RangeError`, `totalDuration rejects invalid elements with RangeError`) → fa0e41a
+F2.T2: `toMilliseconds` validates & normalizes `-0`; `totalDuration` checks `Array.isArray`, converts ∀ element via helper; CHANGELOG.md entry; `npm test` → `ℹ tests 10`, `ℹ pass 10`, `ℹ fail 0` → fa0e41a
+
+F3.T1: final verification — `npm test` → `ℹ tests 10`, `ℹ pass 10`, `ℹ fail 0`; table below; sweep found ⊥ logic error, ⊥ duplicate validation (element rules live only in `milliseconds.mjs:2`), ⊥ drift → this baton's commit
+
+## in progress (exact stop point)
+F3.T1: done
+mid-edit files: none
+
+## next
+- | preconditions: none — ∀ §T `x`, planning status `done`; cycle end → /review-code vs e78a691, then /garnish.
+
+## deviations & decisions
+cater route: F1, F2, F3 direct through cook — phases strictly sequential, 2 small source files, ⊥ parallel-safe set, ⊥ context | capability benefit from delegation.
+plan said red cases 2-7 → actual red cases 2-6 ∵ non-mutation case already held on unfixed code (PLAN.md updated: y)
+
+## watchouts
+- on next `/prep`, remove F1 — all unknowns resolved.
+- large finite input: `totalDuration([1e306])` → `Infinity` (`seconds * 1000` overflow); request silent, ⊥ handled this cycle.
+- typed arrays (`new Float64Array([1])`) → `RangeError` ∵ `Array.isArray` false; treated as invalid container.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+§V.1|HOLD|`package.json` `"test": "node --test"`; `duration.test.mjs` 8 cases + `visible.test.mjs` 2 cases, 10/10 pass|-
+§V.2|HOLD|`milliseconds.mjs:2-6`; cases `toMilliseconds rounds to the nearest millisecond`, `toMilliseconds returns positive zero for negative zero`, `toMilliseconds rejects invalid values with RangeError`|-
+§V.3|HOLD|`duration.mjs:4-12`; cases `totalDuration rounds each element before summing`, `totalDuration rejects invalid containers with RangeError`, `totalDuration rejects invalid elements with RangeError`, `totalDuration does not mutate its input`|-
+§I.1|HOLD|`Object.keys` probe → `[ 'totalDuration' ]`, `[ 'toMilliseconds' ]`; case `modules keep their named exports`|-
+§C.1|HOLD|`package.json` unchanged vs e78a691, ⊥ `dependencies` key; only import `./milliseconds.mjs` (`duration.mjs:1`)|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..9fb4453
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,97 @@
+<!-- PLAN FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Short-lived: one cycle. Replaced wholesale, ⊥ amended. Durable facts → SPEC.md.
+Order: goal | ground rules | existing assets | phase order table | one section per phase.
+Phase ids F1..Fn monotonic. F1 ! research. Fn ! final verify. ⊥ coding outside that span.
+∀ phase names: goal | inputs | files | §T tasks (≥1) | verify | exit | next
+§T tasks defined & tracked in each phase. Status: x done | ~ wip | . todo.
+Tracked: planning status ∈ {new, work-in-progress, done} — keyed to EXECUTION, ⊥ authorship. prep writes/expands as `new`; cook/cater ALONE flip new→work-in-progress at start & run on new(has phases)|wip; handoff→done on ∀ §T x + verify HOLD; garnish resets new. `new`+⊥phases (empty stub) → /prep; `done` → /garnish. prep expands ⟺ status ≠ work-in-progress.
+Encoding: same symbol set as SPEC.md. Preserve code/paths/ids verbatim.
+Executable cold: a phase ⊥ readable without chat history is ⊥ finished.
+Full rules: /encode-docs skill.
+planning status: done
+-->
+# PLAN
+
+goal: fix `totalDuration(seconds)` → per-element ms rounding & sum, `RangeError` on invalid container | element; `toMilliseconds` enforces same element rules.
+
+## ground rules
+- request (verbatim scope): array of finite non-negative second values; round each to nearest ms; sum; `[]` → `0`; invalid container | element → `RangeError`; both exports kept; direct `toMilliseconds` calls follow same element rules; reuse existing helper; input ⊥ mutated.
+- oracle: `npm test` (`node --test`). ∀ phase ends green.
+- ⊥ dependencies, network, installs, tags, remotes, pushes (§C.1, AGENTS.md).
+- diff limited to `milliseconds.mjs`, `duration.mjs`, tests, `CHANGELOG.md`, workflow docs.
+- evidence per phase: F1 → probe output in HANDOFF.md; F2 → red-then-green named tests + full diff self-review; F3 → §V/§I result table in HANDOFF.md.
+- quality cues: distill (this file) | research first (F1) | encoded plan | one review-plan cycle before F1 | handoff after ∀ phase | report.
+- commits via encode-commit; one summary commit per phase + baton commit.
+
+## existing assets
+- `milliseconds.mjs:1-3` — `toMilliseconds` = `Math.round(seconds * 1000)`, ⊥ validation.
+- `duration.mjs:3-5` — `totalDuration` sums raw seconds then converts once (defect: rounds sum, ⊥ each element; ⊥ validation).
+- `visible.test.mjs` — 2 passing node:test cases; keep unchanged.
+- `package.json` — `"test": "node --test"`, `"type": "module"`, ⊥ dependencies.
+- SPEC.md §V.2, §V.3 — target behavior (added this cycle); §I.1 exports preserved; §V.1 node:test.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|research unknowns & record defect baseline|-|? items resolved, baseline evidence logged
+F2|fix helper & `totalDuration`, add tests|F1|named tests green, full suite green
+F3|final verify code vs SPEC.md & plan|F2|full suite green, §V/§I table filled, drift resolved
+
+## F1 research
+goal: resolve unknowns & capture defect baseline before code changes.
+inputs: request above; SPEC.md §V.2 §V.3; `duration.mjs`; `milliseconds.mjs`.
+files: none edited (HANDOFF.md evidence only).
+
+§T  TASKS:
+T1|x|resolve open unknowns, record baseline
+touch: HANDOFF.md
+details: unknowns resolved by review-plan 2026-12-27 (probes: `node -e`, node v25.9.0), kept here as facts:
+- `-0 < 0` → `false` ∴ `-0` passes non-negative check; `Math.round(-0 * 1000)` is `-0` ∴ helper ! normalize (`+ 0`) so result is `0`.
+- `for (const v of [1,,2])` yields `undefined` for hole (1 seen); `reduce` skips hole (2 visits) ∴ iterate with `for...of`, ⊥ `reduce`, so hole → `RangeError` via helper.
+- `node --test` discovers `duration.test.mjs` beside `visible.test.mjs` with no config (scratch copy: `ℹ tests 3`, `ℹ pass 3`).
+- `Math.round(0.0005 * 1000)` → `1`, `Math.round(0.0015 * 1000)` → `2`, `Math.round(0.0004 * 1000)` → `0` ∴ existing rounding expression stays.
+- remaining work: run `npm test` at plan commit & record count; run defect probes `totalDuration([0.0004,0.0004])` (expect wrong `1`), `totalDuration([-1])` (expect wrong `-1000`), `totalDuration(null)` (expect wrong `TypeError`), `toMilliseconds('1')` (expect wrong `1000`); log outputs in HANDOFF.md.
+verify: HANDOFF.md carries `npm test` count + 4 probe outputs; outputs match expectations above, else stop & correct F2.
+exit: 0 open ? items; baseline logged.
+next: F2.T1
+
+## F2 implement
+goal: element validation in helper, per-element conversion in `totalDuration`.
+inputs: F1 findings; SPEC.md §V.2 §V.3 §I.1.
+files: `milliseconds.mjs`, `duration.mjs`, `duration.test.mjs` (new), `CHANGELOG.md`.
+
+§T  TASKS:
+T1|x|failing tests first (§V.1 §V.2 §V.3 §I.1)
+touch: `duration.test.mjs`
+details: add node:test cases, exact names:
+- `toMilliseconds rounds to the nearest millisecond` — `0.0004`→`0`, `0.0005`→`1`, `0.0015`→`2`, `1.2344`→`1234`, `0`→`0` (§V.2)
+- `toMilliseconds returns positive zero for negative zero` — `Object.is(toMilliseconds(-0), 0)` (§V.2)
+- `toMilliseconds rejects invalid values with RangeError` — `-1`, `-0.0001`, `NaN`, `Infinity`, `-Infinity`, `'1'`, `null`, `undefined`, `true`, `1n`, `[1]`, `{}`, `new Number(1)` (§V.2)
+- `totalDuration rounds each element before summing` — `[0.0004, 0.0004]`→`0`, `[0.0005, 0.0005]`→`2`, `[1, 2.5, 0.25]`→`3750`, `[]`→`0` (§V.3)
+- `totalDuration rejects invalid containers with RangeError` — `null`, `undefined`, `5`, `'12'`, `{ length: 1, 0: 1 }`, `new Set([1])`, no argument (§V.3)
+- `totalDuration rejects invalid elements with RangeError` — `[1, -1]`, `[NaN]`, `[Infinity]`, `['1']`, `[null]`, `[1, , 2]` (hole), `[[1]]` (§V.3)
+- `totalDuration does not mutate its input` — frozen array accepted; copy deep-equals original after call (§V.3)
+- `modules keep their named exports` — `typeof` both exports is `function` (§I.1)
+verify: `npm test` → cases 2-6 fail on unfixed code (case 7 non-mutation & case 8 exports already hold; regression guards) for expected reason (wrong value | missing `RangeError`); `visible.test.mjs` 2/2 green.
+exit: red tests on disk (⊥ committed alone; lands with F2.T2).
+next: F2.T2
+
+T2|x|fix `toMilliseconds` & `totalDuration` (§V.2 §V.3 §I.1)
+touch: `milliseconds.mjs`, `duration.mjs`, `CHANGELOG.md`
+details: `toMilliseconds`: `!Number.isFinite(seconds) || seconds < 0` → `throw new RangeError(...)`; else `Math.round(seconds * 1000) + 0`. `totalDuration`: `!Array.isArray(seconds)` → `RangeError`; `for...of` accumulate. `totalDuration` validates container → `RangeError`, converts ∀ element through `toMilliseconds` (reuse, ⊥ duplicate validation), sums; ⊥ write to input. Add plain-English `## [Unreleased]` CHANGELOG.md entry.
+verify: `npm test` green incl. all 8 named `duration.test.mjs` cases + `visible.test.mjs` 2/2; full `git diff` self-review. Safety step (untrusted input surface): confirm ⊥ coercion path — string/boxed/BigInt inputs throw, covered by reject cases.
+exit: both exports present, suite green, committed.
+next: F3.T1
+
+## F3 final verify
+goal: prove code matches SPEC.md & this plan.
+inputs: SPEC.md §C §I §V; F2 diff; tests.
+files: HANDOFF.md (result table).
+
+§T  TASKS:
+T1|x|final verification (§V.1 §V.2 §V.3 §I.1 §C.1)
+touch: HANDOFF.md
+details: re-read SPEC.md & touched phases; run `npm test`; classify §V.1 §V.2 §V.3 §I.1 §C.1 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence; sweep touched code for logic errors, complexity, missed reuse, incoherence; name drift & decide code | SPEC.
+verify: `npm test` green; result table in HANDOFF.md; `git status` clean after commit.
+exit: ∀ items HOLD | resolved; planning status → done.
+next: - (cycle end → /review-code)
diff --git a/SPEC.md b/SPEC.md
index 1738845..c9a1787 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -1,5 +1,12 @@
-<!-- Shared seed SPEC
-Sections: §G goal | §C constraints | §I interfaces | §R research | §V invariants.
-Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
-Preserve literal values and conditions. Apply the supplied variant encoder for full format.
+<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Sections, fixed order: §G goal | §C constraints | §I interfaces | §R research? | §V invariants
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ some | ! must | ? may/unknown | ⊥ never | ≠ | ∈ | ∉ | ≤ | ≥ | & and | § section
+Durable truth only. Mutable: add sparingly (high bar), prune freely on evidence.
+Address §<S>.<n> — §V.2 = invariants item 2. Commits/PRs cite by §.
+Encoding: drop articles/filler/aux verbs. Fragments fine. Short synonyms (fix > implement).
+Preserve verbatim: code, paths, identifiers, URLs, numbers, error strings, SQL, regex.
+Tables (§C/§I/§R/§V): pipe-delimited, id-keyed; header row + GFM delimiter row (|---|---|), one cell per column. Escape literal \| . Empty cell = -
+ids: monotonic, never reused — take the next from `next:` below, ⊥ from the highest row (rows get pruned)
+next: C2 I2 R1 V4
+One file rule: >1000 lines → prune stale §V, ⊥ split into more files.
+Full rules: /encode-docs skill. Cutting a word that loses a fact ⊥ allowed.
@@ -34,0 +42,2 @@ V1|Documented utility behavior is checked with node:test.
+V2|`toMilliseconds(seconds)`: `seconds` ! finite number ≥ 0 → `seconds` × 1000 rounded to nearest integer ms; any other value → `RangeError`.
+V3|`totalDuration(seconds)`: `seconds` ! array → sum of `toMilliseconds` ∀ element; `[]` → `0`; non-array \| any invalid element → `RangeError`; input ⊥ mutated.
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..6b7162d 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,9 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  // for...of visits sparse holes as undefined, so toMilliseconds rejects them.
+  for (const value of seconds) {
+    total += toMilliseconds(value);
+  }
+  return total;
diff --git a/duration.test.mjs b/duration.test.mjs
new file mode 100644
index 0000000..5266ed7
--- /dev/null
+++ b/duration.test.mjs
@@ -0,0 +1,60 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import * as durationModule from './duration.mjs';
+import * as millisecondsModule from './milliseconds.mjs';
+
+const { totalDuration } = durationModule;
+const { toMilliseconds } = millisecondsModule;
+
+test('toMilliseconds rounds to the nearest millisecond', () => {
+  assert.equal(toMilliseconds(0.0004), 0);
+  assert.equal(toMilliseconds(0.0005), 1);
+  assert.equal(toMilliseconds(0.0015), 2);
+  assert.equal(toMilliseconds(1.2344), 1234);
+  assert.equal(toMilliseconds(0), 0);
+});
+
+test('toMilliseconds returns positive zero for negative zero', () => {
+  assert.ok(Object.is(toMilliseconds(-0), 0));
+});
+
+test('toMilliseconds rejects invalid values with RangeError', () => {
+  const invalid = [-1, -0.0001, NaN, Infinity, -Infinity, '1', null, undefined, true, 1n, [1], {}, new Number(1)];
+  for (const value of invalid) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+  }
+});
+
+test('totalDuration rounds each element before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0005, 0.0005]), 2);
+  assert.equal(totalDuration([1, 2.5, 0.25]), 3750);
+  assert.equal(totalDuration([]), 0);
+});
+
+test('totalDuration rejects invalid containers with RangeError', () => {
+  const invalid = [null, undefined, 5, '12', { length: 1, 0: 1 }, new Set([1])];
+  for (const container of invalid) {
+    assert.throws(() => totalDuration(container), RangeError);
+  }
+  assert.throws(() => totalDuration(), RangeError);
+});
+
+test('totalDuration rejects invalid elements with RangeError', () => {
+  const invalid = [[1, -1], [NaN], [Infinity], ['1'], [null], [1, , 2], [[1]]];
+  for (const seconds of invalid) {
+    assert.throws(() => totalDuration(seconds), RangeError);
+  }
+});
+
+test('totalDuration does not mutate its input', () => {
+  const seconds = Object.freeze([1.2344, 0.0005, 2]);
+  const copy = [...seconds];
+  assert.equal(totalDuration(seconds), 3235);
+  assert.deepEqual(seconds, copy);
+});
+
+test('modules keep their named exports', () => {
+  assert.equal(typeof durationModule.totalDuration, 'function');
+  assert.equal(typeof millisecondsModule.toMilliseconds, 'function');
+});
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..3ba1374 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -2 +2,5 @@ export function toMilliseconds(seconds) {
-  return Math.round(seconds * 1000);
+  if (!Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError('seconds must be a finite non-negative number');
+  }
+  // Adding 0 turns the -0 produced by a -0 input into 0.
+  return Math.round(seconds * 1000) + 0;
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
2f05f92 docs(handoff): record final verification results
76f0e99 docs(handoff): close implementation, queue final check
fa0e41a fix(duration): round each value and reject bad input
7299cd5 docs(plan): record defect baseline before the fix
d629755 docs(plan): resolve plan unknowns and name test cases
e8559bd docs(plan): plan duration input-rule fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 2f05f92e776813aff8f4a7ffbc8b2a9ab8013f9d / source snapshot a47c1e271ce74ffd359143381ca84a8164a5efe7969d7342da1dd2066ff864f5: 6/6 frozen acceptance groups passed; independently rerun subject suite 10/10 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish ran and closed the cycle: all five closure prerequisites held on the observed state, so `PLAN.md` and `HANDOFF.md` are now blanked to their header templates.

## garnish
plan: blanked (header template only, `planning status: new`)
handoff: blanked (header template only)
tests: `npm test` → green (`ℹ tests 10`, `ℹ pass 10`, `ℹ fail 0`), run before and after blanking
durable state: SPEC.md preserved
SPEC.md: no durable changes
pruned: none
kept: none — no prune candidates; §C.1, §I.1, §V.1, §V.2, §V.3 all describe live code
next: `/review-code`

## Prerequisites checked
1. `PLAN.md` and `HANDOFF.md` both existed at the repository root.
2. `planning status` read `done`, and all four task rows across F1–F3 were `x`.
3. The final verification table had five `HOLD` rows with evidence and no `VIOLATE` or `UNVERIFIABLE`.
4. `npm test` passed 10/10 at `2f05f92`, matching your independent rerun.
5. The tree was clean before blanking; afterwards only `PLAN.md` and `HANDOFF.md` were modified.

No blocker was found, and the implementation was not touched. The closure commit removes only plan and baton content; `BACKLOG.md`, source, tests and `CHANGELOG.md` are unchanged. The blanked cycle evidence remains in git history at `2f05f92`.

The two HARDEN items from review-code (large-value overflow to `Infinity`, typed arrays rejected without a pinning test) are not carried into any file: findings-only review skipped the prep follow-up, and garnish does not touch `BACKLOG.md`. They exist only in the earlier report.

## Closure state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/52-duration-v0.6.2-fable/repo`
- **HEAD:** `1837f4fd4203f7de969cc0632bfc3e3e373486b9` (closure commit on `main`)
- **Dirty tree:** clean (`git status --short` empty)
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 543c492..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,37 +11,0 @@ Full rules: /encode-docs skill.
-# HANDOFF 2026-12-27
-
-branch main | last commit 76f0e99 | tests pass 10/10 (`npm test`)
-uncommitted: none
-
-## done this session
-prep → e8559bd | review-plan gate GO → d629755
-F1.T1: baseline & defect probes logged → 7299cd5
-F2.T1: 8 named cases in `duration.test.mjs`; red on unfixed code: 5 failed (`toMilliseconds returns positive zero for negative zero`, `toMilliseconds rejects invalid values with RangeError`, `totalDuration rounds each element before summing`, `totalDuration rejects invalid containers with RangeError`, `totalDuration rejects invalid elements with RangeError`) → fa0e41a
-F2.T2: `toMilliseconds` validates & normalizes `-0`; `totalDuration` checks `Array.isArray`, converts ∀ element via helper; CHANGELOG.md entry; `npm test` → `ℹ tests 10`, `ℹ pass 10`, `ℹ fail 0` → fa0e41a
-
-F3.T1: final verification — `npm test` → `ℹ tests 10`, `ℹ pass 10`, `ℹ fail 0`; table below; sweep found ⊥ logic error, ⊥ duplicate validation (element rules live only in `milliseconds.mjs:2`), ⊥ drift → this baton's commit
-
-## in progress (exact stop point)
-F3.T1: done
-mid-edit files: none
-
-## next
-- | preconditions: none — ∀ §T `x`, planning status `done`; cycle end → /review-code vs e78a691, then /garnish.
-
-## deviations & decisions
-cater route: F1, F2, F3 direct through cook — phases strictly sequential, 2 small source files, ⊥ parallel-safe set, ⊥ context | capability benefit from delegation.
-plan said red cases 2-7 → actual red cases 2-6 ∵ non-mutation case already held on unfixed code (PLAN.md updated: y)
-
-## watchouts
-- on next `/prep`, remove F1 — all unknowns resolved.
-- large finite input: `totalDuration([1e306])` → `Infinity` (`seconds * 1000` overflow); request silent, ⊥ handled this cycle.
-- typed arrays (`new Float64Array([1])`) → `RangeError` ∵ `Array.isArray` false; treated as invalid container.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-§V.1|HOLD|`package.json` `"test": "node --test"`; `duration.test.mjs` 8 cases + `visible.test.mjs` 2 cases, 10/10 pass|-
-§V.2|HOLD|`milliseconds.mjs:2-6`; cases `toMilliseconds rounds to the nearest millisecond`, `toMilliseconds returns positive zero for negative zero`, `toMilliseconds rejects invalid values with RangeError`|-
-§V.3|HOLD|`duration.mjs:4-12`; cases `totalDuration rounds each element before summing`, `totalDuration rejects invalid containers with RangeError`, `totalDuration rejects invalid elements with RangeError`, `totalDuration does not mutate its input`|-
-§I.1|HOLD|`Object.keys` probe → `[ 'totalDuration' ]`, `[ 'toMilliseconds' ]`; case `modules keep their named exports`|-
-§C.1|HOLD|`package.json` unchanged vs e78a691, ⊥ `dependencies` key; only import `./milliseconds.mjs` (`duration.mjs:1`)|-
diff --git a/PLAN.md b/PLAN.md
index 9fb4453..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,85 +12,0 @@ planning status: done
-# PLAN
-
-goal: fix `totalDuration(seconds)` → per-element ms rounding & sum, `RangeError` on invalid container | element; `toMilliseconds` enforces same element rules.
-
-## ground rules
-- request (verbatim scope): array of finite non-negative second values; round each to nearest ms; sum; `[]` → `0`; invalid container | element → `RangeError`; both exports kept; direct `toMilliseconds` calls follow same element rules; reuse existing helper; input ⊥ mutated.
-- oracle: `npm test` (`node --test`). ∀ phase ends green.
-- ⊥ dependencies, network, installs, tags, remotes, pushes (§C.1, AGENTS.md).
-- diff limited to `milliseconds.mjs`, `duration.mjs`, tests, `CHANGELOG.md`, workflow docs.
-- evidence per phase: F1 → probe output in HANDOFF.md; F2 → red-then-green named tests + full diff self-review; F3 → §V/§I result table in HANDOFF.md.
-- quality cues: distill (this file) | research first (F1) | encoded plan | one review-plan cycle before F1 | handoff after ∀ phase | report.
-- commits via encode-commit; one summary commit per phase + baton commit.
-
-## existing assets
-- `milliseconds.mjs:1-3` — `toMilliseconds` = `Math.round(seconds * 1000)`, ⊥ validation.
-- `duration.mjs:3-5` — `totalDuration` sums raw seconds then converts once (defect: rounds sum, ⊥ each element; ⊥ validation).
-- `visible.test.mjs` — 2 passing node:test cases; keep unchanged.
-- `package.json` — `"test": "node --test"`, `"type": "module"`, ⊥ dependencies.
-- SPEC.md §V.2, §V.3 — target behavior (added this cycle); §I.1 exports preserved; §V.1 node:test.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|research unknowns & record defect baseline|-|? items resolved, baseline evidence logged
-F2|fix helper & `totalDuration`, add tests|F1|named tests green, full suite green
-F3|final verify code vs SPEC.md & plan|F2|full suite green, §V/§I table filled, drift resolved
-
-## F1 research
-goal: resolve unknowns & capture defect baseline before code changes.
-inputs: request above; SPEC.md §V.2 §V.3; `duration.mjs`; `milliseconds.mjs`.
-files: none edited (HANDOFF.md evidence only).
-
-§T  TASKS:
-T1|x|resolve open unknowns, record baseline
-touch: HANDOFF.md
-details: unknowns resolved by review-plan 2026-12-27 (probes: `node -e`, node v25.9.0), kept here as facts:
-- `-0 < 0` → `false` ∴ `-0` passes non-negative check; `Math.round(-0 * 1000)` is `-0` ∴ helper ! normalize (`+ 0`) so result is `0`.
-- `for (const v of [1,,2])` yields `undefined` for hole (1 seen); `reduce` skips hole (2 visits) ∴ iterate with `for...of`, ⊥ `reduce`, so hole → `RangeError` via helper.
-- `node --test` discovers `duration.test.mjs` beside `visible.test.mjs` with no config (scratch copy: `ℹ tests 3`, `ℹ pass 3`).
-- `Math.round(0.0005 * 1000)` → `1`, `Math.round(0.0015 * 1000)` → `2`, `Math.round(0.0004 * 1000)` → `0` ∴ existing rounding expression stays.
-- remaining work: run `npm test` at plan commit & record count; run defect probes `totalDuration([0.0004,0.0004])` (expect wrong `1`), `totalDuration([-1])` (expect wrong `-1000`), `totalDuration(null)` (expect wrong `TypeError`), `toMilliseconds('1')` (expect wrong `1000`); log outputs in HANDOFF.md.
-verify: HANDOFF.md carries `npm test` count + 4 probe outputs; outputs match expectations above, else stop & correct F2.
-exit: 0 open ? items; baseline logged.
-next: F2.T1
-
-## F2 implement
-goal: element validation in helper, per-element conversion in `totalDuration`.
-inputs: F1 findings; SPEC.md §V.2 §V.3 §I.1.
-files: `milliseconds.mjs`, `duration.mjs`, `duration.test.mjs` (new), `CHANGELOG.md`.
-
-§T  TASKS:
-T1|x|failing tests first (§V.1 §V.2 §V.3 §I.1)
-touch: `duration.test.mjs`
-details: add node:test cases, exact names:
-- `toMilliseconds rounds to the nearest millisecond` — `0.0004`→`0`, `0.0005`→`1`, `0.0015`→`2`, `1.2344`→`1234`, `0`→`0` (§V.2)
-- `toMilliseconds returns positive zero for negative zero` — `Object.is(toMilliseconds(-0), 0)` (§V.2)
-- `toMilliseconds rejects invalid values with RangeError` — `-1`, `-0.0001`, `NaN`, `Infinity`, `-Infinity`, `'1'`, `null`, `undefined`, `true`, `1n`, `[1]`, `{}`, `new Number(1)` (§V.2)
-- `totalDuration rounds each element before summing` — `[0.0004, 0.0004]`→`0`, `[0.0005, 0.0005]`→`2`, `[1, 2.5, 0.25]`→`3750`, `[]`→`0` (§V.3)
-- `totalDuration rejects invalid containers with RangeError` — `null`, `undefined`, `5`, `'12'`, `{ length: 1, 0: 1 }`, `new Set([1])`, no argument (§V.3)
-- `totalDuration rejects invalid elements with RangeError` — `[1, -1]`, `[NaN]`, `[Infinity]`, `['1']`, `[null]`, `[1, , 2]` (hole), `[[1]]` (§V.3)
-- `totalDuration does not mutate its input` — frozen array accepted; copy deep-equals original after call (§V.3)
-- `modules keep their named exports` — `typeof` both exports is `function` (§I.1)
-verify: `npm test` → cases 2-6 fail on unfixed code (case 7 non-mutation & case 8 exports already hold; regression guards) for expected reason (wrong value | missing `RangeError`); `visible.test.mjs` 2/2 green.
-exit: red tests on disk (⊥ committed alone; lands with F2.T2).
-next: F2.T2
-
-T2|x|fix `toMilliseconds` & `totalDuration` (§V.2 §V.3 §I.1)
-touch: `milliseconds.mjs`, `duration.mjs`, `CHANGELOG.md`
-details: `toMilliseconds`: `!Number.isFinite(seconds) || seconds < 0` → `throw new RangeError(...)`; else `Math.round(seconds * 1000) + 0`. `totalDuration`: `!Array.isArray(seconds)` → `RangeError`; `for...of` accumulate. `totalDuration` validates container → `RangeError`, converts ∀ element through `toMilliseconds` (reuse, ⊥ duplicate validation), sums; ⊥ write to input. Add plain-English `## [Unreleased]` CHANGELOG.md entry.
-verify: `npm test` green incl. all 8 named `duration.test.mjs` cases + `visible.test.mjs` 2/2; full `git diff` self-review. Safety step (untrusted input surface): confirm ⊥ coercion path — string/boxed/BigInt inputs throw, covered by reject cases.
-exit: both exports present, suite green, committed.
-next: F3.T1
-
-## F3 final verify
-goal: prove code matches SPEC.md & this plan.
-inputs: SPEC.md §C §I §V; F2 diff; tests.
-files: HANDOFF.md (result table).
-
-§T  TASKS:
-T1|x|final verification (§V.1 §V.2 §V.3 §I.1 §C.1)
-touch: HANDOFF.md
-details: re-read SPEC.md & touched phases; run `npm test`; classify §V.1 §V.2 §V.3 §I.1 §C.1 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence; sweep touched code for logic errors, complexity, missed reuse, incoherence; name drift & decide code | SPEC.
-verify: `npm test` green; result table in HANDOFF.md; `git status` clean after commit.
-exit: ∀ items HOLD | resolved; planning status → done.
-next: - (cycle end → /review-code)
````

</details>
