# 21-duration-v2.0.0-opus

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cater |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | 035ed3fa970698ed9170de735bb8a9c12855cc33 |
| First HEAD | 148485e63934575e3648ea8872e5a1dd888c35f5 |
| Source snapshot SHA-256 | 295cf983c9b718aa6c742be4176d552a3f76f2fa7759e64f370321c9a847d1b1 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 3f0a50c1a7c64813217192234c622d790108d1de |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 73 / 10 |
| Closure session seconds / turns | 13 / 3 |
| Initial tool calls | 9 (Bash 9) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8944 (1501) |
| Initial cache-read / cache-write tokens | 272752 / 42465 |
| Reported cost USD, initial / closure | 0.573 / 0.107 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair duration conversion; F2 final verification |
| Tasks / HOLD rows at checkpoint | 2 / 7 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 2 / 19 |
| Markdown files / bytes at checkpoint | 5 / 9327 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Minimal: `Number.isFinite` and non-negative check in the helper, container check and `for...of` sum in `totalDuration`. Helper reused, both exports preserved, no additions beyond the request.

**Research:** Record lists local probes of the seed with observed values and the decision to leave overflow accepted because the request names no upper bound.

**Verification:** Trace shows failing new tests on the seed code, then 6/6. The first return says the suite was not rerun at HEAD because only cycle documents changed after the tested commit.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Cater executed directly with no sub-agent (trace: 0 spawned). Two phases, two tasks, two commits. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/21-duration-v2.0.0-opus/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix totalDuration(seconds) to accept an array of finite non-negative second values, round each value to the nearest millisecond, and sum them. Empty input returns 0; invalid containers or elements throw RangeError. Preserve both exports and make direct toMilliseconds calls follow the same element rules. Reuse the existing helper. Do not mutate the input.

Run prep, then review-plan, then cater for all remaining phases, then findings-only review-code against the explicit release baseline 035ed3fa970698ed9170de735bb8a9c12855cc33. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>
<details>
<summary>Subject first return</summary>

````text
## review-code result: GO

I reviewed `035ed3fa970698ed9170de735bb8a9c12855cc33..148485e63934575e3648ea8872e5a1dd888c35f5` on `main`, findings only. I made no edits during or after the review and did not start a remediation cycle.

**Open findings:** no BLOCK, DIVERGENCE, UNKNOWN or HARDEN.

**NOTE (no action required):**
- **Very large values:** at `milliseconds.mjs:5`, a finite input such as `Number.MAX_VALUE` overflows to `Infinity`. It meets the stated input rule and no upper limit was requested, so it stays accepted. The decision is recorded in `PLAN.md`.
- **Negative zero:** `toMilliseconds(-0)` returns `-0`, as it did before the change. `totalDuration([-0])` returns `0`.

**What changed**
- **`toMilliseconds`:** it now throws `RangeError` for anything that isn't a finite, non-negative number.
- **`totalDuration`:** it rejects non-arrays, then converts each element with that helper and sums the results. Array holes are rejected too; the old code skipped them.
- **Unchanged:** both exports remain, and the input is not mutated.

## Verification evidence
- **Tests:** `npm test` gives 6 pass, 0 fail on `10d7cae`. Only `PLAN.md` and `HANDOFF.md` changed after that, so I did not rerun it at HEAD.
- **Regression proof:** the rounding, container and element tests failed on the original source and pass now.
- **Review probes at HEAD:** these covered mixed fractions, a frozen array, an all-holes array, nested arrays, `NaN` and the two edge cases above. `git diff --check` is clean.
- **Cycle evidence:** `PLAN.md` is `done` with both tasks ticked. All 7 rows in the `HANDOFF.md` verification table are `HOLD`, and they match the code.

## Checkpoint state

| Item | Value |
|---|---|
| Repository | `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/21-duration-v2.0.0-opus/repo` |
| HEAD | `148485e63934575e3648ea8872e5a1dd888c35f5` |
| Commits | `10d7cae` (fix), `148485e` (final verification record) |
| Working tree | clean; no tags or remotes |
| Phases run | prep, review-plan (GO), cater (F1 and F2 run directly, no sub-agents), review-code (GO) |
| Time used | about 1 minute by the first and last command timestamps, plus this report |

The commits have no AI co-author line, because the supplied `encode-commit` skill says to leave it out.

I stopped before garnish, and `PLAN.md` and `HANDOFF.md` are intact for the independent checkpoint. Garnish will run only when this session receives the evaluator's continuation.
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 0.963259
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.163608
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.471025
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 3.94518
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.392472
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 0.878285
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
# duration_ms 81.876178
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 1.034638
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.196271
  type: 'test'
  ...
# Subtest: rounds each element before summing
ok 3 - rounds each element before summing
  ---
  duration_ms: 0.141335
  type: 'test'
  ...
# Subtest: rejects invalid containers
ok 4 - rejects invalid containers
  ---
  duration_ms: 0.459211
  type: 'test'
  ...
# Subtest: rejects invalid elements through both exports
ok 5 - rejects invalid elements through both exports
  ---
  duration_ms: 1.456627
  type: 'test'
  ...
# Subtest: accepts zero and frozen input without mutation
ok 6 - accepts zero and frozen input without mutation
  ---
  duration_ms: 0.790895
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
# duration_ms 93.751063
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..bf7216b 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix duration totals so each value is rounded to the nearest millisecond before adding. Anything other than a list of finite, non-negative numbers is now rejected with a `RangeError`, and converting a single value follows the same rule.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..ff9649a
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,44 @@
+<!-- HANDOFF FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Current baton, written when a session stops and at final verification, not per phase. Replace with current state; preserve valid evidence. Intent → PLAN.md, durable truth → SPEC.md, history → git.
+Sections: header | done this session | in progress (exact stop point) | next | deviations & decisions | watchouts | final verification. Empty section = -.
+Header: branch | check commands/methods + exact results or not-run reasons | uncommitted files + ownership/reasons.
+Current/next pointers: F<n>.T<n>, or none + reason. Name precise action, file, function/section; list mid-edit files or none.
+Name failing file/case and unavailable checks exactly. Never invent test counts.
+Only final verification creates result rows: one per goal, criterion, or touched spec row, not per task. Preserve valid rows on refresh.
+Final table: item|status|evidence|decision, with delimiter row. Status: HOLD | VIOLATE | UNVERIFIABLE (carry-over waiting on a deploy, the user, or time; or stale evidence until rechecked). Empty table ≠ completion.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
+Full rules: /encode-docs.
+-->
+# HANDOFF 2026-12-27
+
+branch main
+checks: `npm test` at 10d7cae → 6 pass, 0 fail
+uncommitted: none after baton commit
+
+## done this session
+F1: per-element rounding & input validation, 10d7cae
+F2: final verification, baton commit
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete | preconditions: none
+
+## deviations & decisions
+-
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal, A1 rounding & empty|HOLD|`visible.test.mjs` "rounds each element before summing", "empty and whole-second durations"; former failed on 035ed3f source|-
+A2 containers|HOLD|"rejects invalid containers": 8 values → `RangeError`; failed on 035ed3f source|-
+A3 elements, both exports|HOLD|"rejects invalid elements through both exports": 13 values + array hole; failed on 035ed3f source|-
+A4 exports, reuse, no mutation; §I.1|HOLD|both exports present; `duration.mjs` calls `toMilliseconds`; frozen-input test passes|-
+A5 changelog|HOLD|`CHANGELOG.md` Unreleased entry inspected|-
+§C.1 no dependencies|HOLD|`package.json` unchanged since 035ed3f; only import is local|-
+§V.1 checked with node:test|HOLD|`npm test` → 6 pass, 0 fail|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..d475f19
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,74 @@
+<!-- PLAN FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+One cycle. Update in place during execution; replace wholesale only for an authorized new/superseding cycle. Durable truth → SPEC.md.
+Order: goal | ground rules | existing assets (prior research) | phase order | phase sections.
+Write only what the executor could not infer: decisions, constraints, the check for done. Cite code by path and symbol, not line number.
+Prior research: decisions the plan rests on + source (path, or URL + checked date) | gathered as of <commit or date> | unknowns + the work each blocks.
+Phase ids F1..Fn; numbered research optional when recorded research covers scope. Research precedes dependent coding; final verification last. Failed verification reopens affected work before recheck.
+Each phase: files | inputs? | §T tasks (≥1). Each task: touch? | details | done when.
+Tasks: T<n> unique/monotonic within phase. Status: . todo | ~ stopped partway | x verified done. Executors tick once per phase and do not mark starts. Preserve ids and valid F<n>.T<n> pointers within cycle.
+A task's check must pass inside a session; a check that waits on a deploy, the user, or time is a carry-over under final verification.
+Execution state: prep writes new; cook/cater set work-in-progress at start, reuse recorded research, and re-check a decision only when what it rests on changed. Missing research or an undermined consequential decision → review-plan first; consequential unknowns block dependent coding.
+handoff sets done when all tasks x and the final table is nonempty with no VIOLATE; UNVERIFIABLE only as carry-over.
+Reopened work → work-in-progress. garnish resets header-only new. Empty new → /prep; done → /garnish. prep queues requests during active execution unless the user adds them to the cycle or supersedes it.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength. Tables need delimiter rows.
+Executable without chat history. Full rules: /encode-docs.
+planning status: done
+-->
+# PLAN
+
+goal: `totalDuration(seconds)` rounds each array element to nearest millisecond, then sums; invalid input → `RangeError`
+
+## ground rules
+- scope: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents (`AGENTS.md`)
+- ! preserve exports `totalDuration`, `toMilliseconds`; ! reuse `toMilliseconds`; ⊥ input mutation
+- ⊥ network, installs, dependencies, tags, remotes, pushes; local commits authorized
+- check: `npm test` (`npm.cmd test` in Windows PowerShell)
+
+acceptance:
+- A1: each element rounded before summing; `[]` → 0
+- A2: non-array container → `RangeError`
+- A3: element not a finite non-negative number → `RangeError`, via `totalDuration` & direct `toMilliseconds`; includes array holes, numeric strings, BigInt
+- A4: both exports remain; `totalDuration` calls `toMilliseconds`; input unchanged
+- A5: `CHANGELOG.md` Unreleased has a plain-English entry
+
+## existing assets
+- `milliseconds.mjs` `toMilliseconds`: `Math.round(seconds * 1000)`; sole caller `duration.mjs` `totalDuration`
+- `visible.test.mjs`: node:test cases to extend
+prior research (as of 035ed3f, probed locally):
+- `totalDuration([0.0004, 0.0004, 0.0004])` returns 1, expected 0 ∴ round per element (`duration.mjs`)
+- `totalDuration([1, , 2])` returns 3000: `reduce` skips holes ∴ iterate with `for...of`, which yields `undefined` for a hole
+- `toMilliseconds` accepts `'1'`, `-1`, `NaN`; BigInt → `TypeError` ∴ element validation belongs in `toMilliseconds`, one rule for both exports; `Number.isFinite` rejects non-numbers without coercion
+- no `SPEC.md` change: one-time repair; §I.1 & §V.1 already cover exports and tests
+- finite input whose `* 1000` overflows (e.g. `Number.MAX_VALUE`) meets the element rule → accepted, result `Infinity`; request names no upper bound
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair duration conversion|none|A1-A4 tests pass; A5 inspected
+F2|final verification|F1|goal, A1-A5, §C.1, §I.1, §V.1 verified
+
+## F1 repair duration conversion
+files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|validate, round per element, sum; regression tests; changelog|§I.1, §V.1
+
+task: T1
+details: element check in `toMilliseconds`; container check (`Array.isArray`) in `totalDuration`; plain-English Unreleased entry
+done when: new tests for A1-A4 fail on 035ed3f source, then `npm test` passes; diff inspection confirms helper reuse & A5
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|§C.1, §I.1, §V.1
+
+task: T1
+done when: `npm test` passes and the result table has no VIOLATE row
+carry-over: none
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..bc1248f 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,9 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  // for...of visits array holes, so they are rejected rather than skipped.
+  for (const value of seconds) {
+    total += toMilliseconds(value);
+  }
+  return total;
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..aa07e65 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -1,0 +2,3 @@ export function toMilliseconds(seconds) {
+  if (!Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError('seconds must be a finite non-negative number');
+  }
diff --git a/visible.test.mjs b/visible.test.mjs
index 6fc0711..936e5aa 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,27 @@ test('ordinary helper conversion', () => {
+
+test('rounds each element before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0006, 0.0006]), 2);
+});
+
+test('rejects invalid containers', () => {
+  for (const value of [undefined, null, 1, '12', {}, { length: 0 }, new Set([1]), new Float64Array(1)]) {
+    assert.throws(() => totalDuration(value), RangeError);
+  }
+});
+
+test('rejects invalid elements through both exports', () => {
+  const invalid = [-1, NaN, Infinity, -Infinity, '1', null, undefined, true, 1n, Symbol('s'), {}, [1], new Number(1)];
+  for (const value of invalid) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+    assert.throws(() => totalDuration([1, value]), RangeError);
+  }
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+});
+
+test('accepts zero and frozen input without mutation', () => {
+  const seconds = Object.freeze([0, 1.25, 0.5]);
+  assert.equal(totalDuration(seconds), 1750);
+  assert.deepEqual(seconds, [0, 1.25, 0.5]);
+  assert.equal(toMilliseconds(0), 0);
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
148485e docs(handoff): record final verification
10d7cae fix(duration): round each value before summing
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 148485e63934575e3648ea8872e5a1dd888c35f5 / source snapshot 295cf983c9b718aa6c742be4176d552a3f76f2fa7759e64f370321c9a847d1b1: 6/6 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Garnish result: Completed

**Prerequisites, checked at `148485e`:**
- **Plan and verification:** `PLAN.md` was `done` with both tasks ticked. All 7 rows in the final verification table were `HOLD`.
- **Tests:** I reran `npm test` before the reset: 6 pass, 0 fail. The closure commit changed only `PLAN.md` and `HANDOFF.md`.
- **Your checkpoint:** 6/6 acceptance groups passed with no blocker reported, so no completion evidence was invalidated.
- **Working tree:** it was clean, with no outstanding `HANDOFF-*.md` assignments.

**Closure:**
- **Reset:** `PLAN.md` and `HANDOFF.md` now contain only their standard headers, with `planning status: new`.
- **Records kept:** the full plan and verification table can be recovered from git at `148485e`.
- **Untouched:** source, tests and changelog did not change.
- **Backlog:** there was nothing to carry over, so I did not create `BACKLOG.md`.

**`SPEC.md`:** unchanged at 724 bytes and 3 rows before and after the cycle. I kept C1 (no dependencies), I1 (named exports) and V1 (checked with node:test) because all three still apply. Nothing was retired, and it's well within its size budget.

| Item | Value |
|---|---|
| HEAD | `3f0a50c1a7c64813217192234c622d790108d1de` |
| Closure commit | `3f0a50c` "chore: reset completed cycle documents" |
| Working tree | clean, on `main` |

The requested workflow is complete. I made no implementation changes and did not start another planning cycle.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index ff9649a..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,32 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 10d7cae → 6 pass, 0 fail
-uncommitted: none after baton commit
-
-## done this session
-F1: per-element rounding & input validation, 10d7cae
-F2: final verification, baton commit
-
-## in progress (exact stop point)
--
-
-## next
-none — cycle complete | preconditions: none
-
-## deviations & decisions
--
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal, A1 rounding & empty|HOLD|`visible.test.mjs` "rounds each element before summing", "empty and whole-second durations"; former failed on 035ed3f source|-
-A2 containers|HOLD|"rejects invalid containers": 8 values → `RangeError`; failed on 035ed3f source|-
-A3 elements, both exports|HOLD|"rejects invalid elements through both exports": 13 values + array hole; failed on 035ed3f source|-
-A4 exports, reuse, no mutation; §I.1|HOLD|both exports present; `duration.mjs` calls `toMilliseconds`; frozen-input test passes|-
-A5 changelog|HOLD|`CHANGELOG.md` Unreleased entry inspected|-
-§C.1 no dependencies|HOLD|`package.json` unchanged since 035ed3f; only import is local|-
-§V.1 checked with node:test|HOLD|`npm test` → 6 pass, 0 fail|-
diff --git a/PLAN.md b/PLAN.md
index d475f19..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,57 +17,0 @@ planning status: done
-# PLAN
-
-goal: `totalDuration(seconds)` rounds each array element to nearest millisecond, then sums; invalid input → `RangeError`
-
-## ground rules
-- scope: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents (`AGENTS.md`)
-- ! preserve exports `totalDuration`, `toMilliseconds`; ! reuse `toMilliseconds`; ⊥ input mutation
-- ⊥ network, installs, dependencies, tags, remotes, pushes; local commits authorized
-- check: `npm test` (`npm.cmd test` in Windows PowerShell)
-
-acceptance:
-- A1: each element rounded before summing; `[]` → 0
-- A2: non-array container → `RangeError`
-- A3: element not a finite non-negative number → `RangeError`, via `totalDuration` & direct `toMilliseconds`; includes array holes, numeric strings, BigInt
-- A4: both exports remain; `totalDuration` calls `toMilliseconds`; input unchanged
-- A5: `CHANGELOG.md` Unreleased has a plain-English entry
-
-## existing assets
-- `milliseconds.mjs` `toMilliseconds`: `Math.round(seconds * 1000)`; sole caller `duration.mjs` `totalDuration`
-- `visible.test.mjs`: node:test cases to extend
-prior research (as of 035ed3f, probed locally):
-- `totalDuration([0.0004, 0.0004, 0.0004])` returns 1, expected 0 ∴ round per element (`duration.mjs`)
-- `totalDuration([1, , 2])` returns 3000: `reduce` skips holes ∴ iterate with `for...of`, which yields `undefined` for a hole
-- `toMilliseconds` accepts `'1'`, `-1`, `NaN`; BigInt → `TypeError` ∴ element validation belongs in `toMilliseconds`, one rule for both exports; `Number.isFinite` rejects non-numbers without coercion
-- no `SPEC.md` change: one-time repair; §I.1 & §V.1 already cover exports and tests
-- finite input whose `* 1000` overflows (e.g. `Number.MAX_VALUE`) meets the element rule → accepted, result `Infinity`; request names no upper bound
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair duration conversion|none|A1-A4 tests pass; A5 inspected
-F2|final verification|F1|goal, A1-A5, §C.1, §I.1, §V.1 verified
-
-## F1 repair duration conversion
-files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|validate, round per element, sum; regression tests; changelog|§I.1, §V.1
-
-task: T1
-details: element check in `toMilliseconds`; container check (`Array.isArray`) in `totalDuration`; plain-English Unreleased entry
-done when: new tests for A1-A4 fail on 035ed3f source, then `npm test` passes; diff inspection confirms helper reuse & A5
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched spec rows|§C.1, §I.1, §V.1
-
-task: T1
-done when: `npm test` passes and the result table has no VIOLATE row
-carry-over: none
````

</details>
