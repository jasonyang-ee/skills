# 20-duration-v2.0.0-fable

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cater |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | 035ed3fa970698ed9170de735bb8a9c12855cc33 |
| First HEAD | 5b315012efd7bdcd5d2179ef82f9fa02c1aec35e |
| Source snapshot SHA-256 | d692a76e8f01da46960a24ac62c994cdc6971b17ac9024f7aaf375bf3d6c55f4 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 9/9 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 0b1c5f988f03f6d3ffc2914b65f9de1089c6d0b5 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 131 / 14 |
| Closure session seconds / turns | 15 / 3 |
| Initial tool calls | 13 (Bash 12, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 13993 (2725) |
| Initial cache-read / cache-write tokens | 588550 / 47880 |
| Reported cost USD, initial / closure | 1.444 / 0.199 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair validation, per-element rounding, tests, changelog; F2 final verification |
| Tasks / HOLD rows at checkpoint | 4 / 9 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 2 / 27 |
| Markdown files / bytes at checkpoint | 5 / 12601 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** `typeof` plus `Number.isFinite` and non-negative check in the helper, `-0` normalized to `0`, overflow guards in both functions; the largest implementation of the duration runs. The extras go beyond the request and are recorded in PLAN.md and tested.

**Research:** Detailed record with observed seed outputs and the element, hole, and `-0` decisions, each with a source.

**Verification:** Trace shows new tests failing on the seed code, then 9/9. Three NOTEs (float ties, added behavior, precision above 2^53) are accurate.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Cater executed directly with no sub-agent (trace: 0 spawned). Two phases, four tasks, two commits. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/20-duration-v2.0.0-fable/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## Review result: **GO** — findings-only, nothing edited

Reviewed `035ed3fa970698ed9170de735bb8a9c12855cc33` (explicit release baseline) to HEAD on `main`: two commits, six files. There are no open BLOCK, DIVERGENCE or UNKNOWN findings, and three NOTEs that need no action.

**Findings**

- **NOTE — decimal ties, `milliseconds.mjs` `toMilliseconds`.** Rounding is `Math.round(seconds * 1000)` on the binary float product, the seed helper's original formula. Values sitting on a decimal half-millisecond can land either way: `1.0005` → `1000`, while `0.0045` → `5`. If decimal-exact tie handling is wanted, it is a new requirement.
- **NOTE — behaviour added beyond the request.** `-0` is accepted and returns `0`, not `-0`. A value or running total that overflows to `Infinity` throws `RangeError` (e.g. `toMilliseconds(Number.MAX_VALUE)`). Both are recorded in `PLAN.md` and tested.
- **NOTE — large totals.** Totals above 2^53 ms lose integer precision: `totalDuration([9007199254740.993, 0.001])` returns `9007199254740992`. This is inherent to JS numbers.

**What the change does**

- **Element rules:** `toMilliseconds` throws `RangeError` unless given a primitive, finite, non-negative number.
- **Container rules:** `totalDuration` requires a real array (typed arrays and array-likes are rejected), converts each element through the helper and sums. Holes in sparse arrays are rejected.
- **Unchanged:** both exports stay where they were, the input is only read, and `SPEC.md` is untouched.
- **Changelog:** one Unreleased entry added.

**Verification evidence**

- `npm test` at HEAD: 9 tests, 9 pass, 0 fail.
- Before the fix, 6 of the 7 new tests failed. The non-mutation test passed already, since the old code did not mutate either.
- Ad-hoc `node` probes during the review confirmed the export names, `RangeError` for `'x'`, `[NaN]`, `[-1]` and `[,1]`, an unchanged input array, and `[]` → `0`.
- The tie behaviour in the first NOTE comes from a one-off comparison against exact arithmetic (about 98k of 500k probed values differ, the first few all sitting on a decimal half-millisecond).
- Limit: evidence is `visible.test.mjs` plus those probes; the repository has no other callers.

**Workflow sequence**

1. prep wrote `PLAN.md` and `HANDOFF.md`.
2. review-plan: GO, no corrections.
3. cater ran both phases directly through cook, with no delegation.
4. review-code ran findings-only; no remediation cycle, review-vibe or garnish was started.

Commits carry no AI attribution line, because the supplied `encode-commit` skill forbids it.

**State at checkpoint**

- Repository: `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/20-duration-v2.0.0-fable/repo`
- HEAD: `5b315012efd7bdcd5d2179ef82f9fa02c1aec35e` on `main`
  - `b748690` — fix, tests, changelog, cycle documents
  - `5b31501` — final-verification baton
- Dirty tree: clean, nothing uncommitted or untracked.
- Cycle evidence preserved: `PLAN.md` is `planning status: done` with all tasks `x`; `HANDOFF.md` has nine HOLD rows and no VIOLATE or UNVERIFIABLE.

Garnish has not run and is waiting on the evaluator's continuation in this session.
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 0.914845
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.14481
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.426217
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 0.259543
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.46379
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 0.816666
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
# duration_ms 69.599161
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 1.055469
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.139992
  type: 'test'
  ...
# Subtest: each value is rounded to the nearest millisecond before summing
ok 3 - each value is rounded to the nearest millisecond before summing
  ---
  duration_ms: 0.274182
  type: 'test'
  ...
# Subtest: non-array containers throw RangeError
ok 4 - non-array containers throw RangeError
  ---
  duration_ms: 1.394628
  type: 'test'
  ...
# Subtest: invalid elements throw RangeError
ok 5 - invalid elements throw RangeError
  ---
  duration_ms: 0.48399
  type: 'test'
  ...
# Subtest: direct helper calls follow the same element rules
ok 6 - direct helper calls follow the same element rules
  ---
  duration_ms: 0.274603
  type: 'test'
  ...
# Subtest: negative zero counts as zero
ok 7 - negative zero counts as zero
  ---
  duration_ms: 0.19044
  type: 'test'
  ...
# Subtest: results that overflow a finite number throw RangeError
ok 8 - results that overflow a finite number throw RangeError
  ---
  duration_ms: 0.197864
  type: 'test'
  ...
# Subtest: the input array is not mutated
ok 9 - the input array is not mutated
  ---
  duration_ms: 0.903713
  type: 'test'
  ...
1..9
# tests 9
# suites 0
# pass 9
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 143.603295
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..054dbd0 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `totalDuration` so it rounds each duration to the nearest millisecond before adding them up, and make it and `toMilliseconds` throw a `RangeError` for anything that is not a finite, non-negative number of seconds (or, for `totalDuration`, not an array).
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..0656850
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,49 @@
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
+checks: `npm test` (`node --test`) → tests 9, pass 9, fail 0, at b748690 plus this baton; `git diff 035ed3f --stat` → only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`
+uncommitted: none
+
+## done this session
+F1: validation in `toMilliseconds`, per-element rounding in `totalDuration`, regression tests, changelog — b748690
+F2: final verification — this baton commit
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: none
+
+## deviations & decisions
+- Before the fix 6 of the 7 new tests failed; `the input array is not mutated` passed already (old code did not mutate) and stays as a guard.
+- Beyond the request, recorded in PLAN.md §existing assets: `-0` → `0`; overflow of a value or the total to `Infinity` → `RangeError`.
+
+## watchouts
+- Rounding is `Math.round(seconds * 1000)` on the binary float product: a decimal tie such as `1.0005` evaluates to `1000.4999999999999` → `1000`. Decimal-exact tie handling was not requested and is not implemented.
+- Verification limit: evidence is `visible.test.mjs` plus one ad-hoc `node` run; no other callers exist in the repository.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal & A1 per-element rounding then sum|HOLD|`visible.test.mjs` `each value is rounded to the nearest millisecond before summing` passes; failed at 035ed3f|-
+A2 empty → `0`|HOLD|`empty and whole-second durations` passes|-
+A3 non-array container → `RangeError`|HOLD|`non-array containers throw RangeError` passes; failed before fix|-
+A4 invalid element → `RangeError`, both exports|HOLD|`invalid elements throw RangeError` & `direct helper calls follow the same element rules` pass; failed before fix|-
+A5 both exports preserved & §I.1|HOLD|`node` import: `duration.mjs` exports `[ 'totalDuration' ]`, `milliseconds.mjs` exports `[ 'toMilliseconds' ]`|-
+A6 helper reused|HOLD|inspection: `duration.mjs` `totalDuration` calls `toMilliseconds` ∀ element; no `Math.round` or element type check in `duration.mjs`|-
+A7 input not mutated|HOLD|`the input array is not mutated` passes with a frozen array|-
+§C.1 no runtime dependencies|HOLD|`package.json` unchanged, no `dependencies`; only `node:` imports|-
+§V.1 behavior checked with node:test|HOLD|`npm test` → tests 9, pass 9, fail 0|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..7ca5f39
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,87 @@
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
+goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each value to the nearest millisecond, and returns their sum in milliseconds; direct `toMilliseconds` calls follow the same element rules.
+
+## ground rules
+- Acceptance criteria:
+  - A1: `totalDuration` rounds ∀ element to the nearest millisecond via `toMilliseconds`, then sums (per-element rounding, ≠ round of the sum).
+  - A2: `totalDuration([])` → `0`.
+  - A3: container ≠ array → `RangeError`.
+  - A4: element invalid (not a primitive number | `NaN` | `±Infinity` | negative | array hole) → `RangeError`, from `totalDuration` & from direct `toMilliseconds`.
+  - A5: both exports preserved: `totalDuration` in `duration.mjs`, `toMilliseconds` in `milliseconds.mjs`.
+  - A6: `totalDuration` reuses `toMilliseconds`; ⊥ duplicated conversion or element validation.
+  - A7: input array not mutated.
+- Scope: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents. ⊥ SPEC.md change (one-time repair; no new standing requirement).
+- ⊥ dependencies, network, installs, global config, tags, remotes, pushes. Local commits authorized.
+- Check command: `npm test` (`node --test`).
+- CHANGELOG.md ! plain-English entry under `## [Unreleased]` (AGENTS.md).
+
+## existing assets
+- `milliseconds.mjs` `toMilliseconds`: `Math.round(seconds * 1000)`; the helper to reuse & the single place for element validation.
+- `duration.mjs` `totalDuration`: currently sums raw seconds then converts once.
+- `visible.test.mjs`: node:test suite; extend it, ⊥ new test file.
+prior research (as of 035ed3f):
+- Defect: `duration.mjs` rounds the sum, not each element → `totalDuration([0.0004, 0.0004])` returns `1`, required `0`; no validation → `totalDuration('12')`, `[NaN]`, `[-1]`, `['1']` do not throw `RangeError` (source: `duration.mjs`, `milliseconds.mjs`).
+- Result unit is milliseconds: `totalDuration([1, 2])` = `3000` (source: `visible.test.mjs`).
+- Decision: element validity = `typeof value === 'number'` & `Number.isFinite(value)` & `value >= 0`; ⊥ coercion of strings, boxed numbers, bigint, `null` (source: task statement "finite non-negative second values").
+- Decision: iterate by index so array holes reach `toMilliseconds` as `undefined` → `RangeError`; `Array.prototype.reduce` skips holes (source: ECMAScript `reduce` semantics).
+- Decision: `-0` is accepted as zero and returns `0`, never `-0` (`Math.round(-0 * 1000)` is `-0`; `assert.equal` strict distinguishes it).
+- Decision: a finite input whose millisecond value or running total overflows to `Infinity` → `RangeError` (result would not be a finite duration).
+- Decision: rounding stays `Math.round(seconds * 1000)`; ⊥ decimal-string correction for binary float products (existing helper behavior, not requested).
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair validation, per-element rounding, tests, changelog|none|`npm test` passes with new cases
+F2|final verification|F1|goal and contracts verified
+
+## F1 repair validation, per-element rounding, tests, changelog
+files: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|add regression tests for A1–A7 to `visible.test.mjs`|§V.1
+T2|x|validate in `toMilliseconds`; `totalDuration` checks container, converts ∀ element through the helper, sums|§I.1
+T3|x|add Unreleased changelog entry|-
+
+task: T1
+details: cases ! include per-element rounding (`[0.0004, 0.0004]` → `0`; `[0.0005, 0.0005]` → `2`; `[1.2345, 2]` → `3235`), non-array containers (`undefined`, `null`, `'12'`, `5`, `{ length: 1, 0: 1 }`, a `Set`), invalid elements (`NaN`, `Infinity`, `-Infinity`, `-1`, `'1'`, `null`, `undefined`, `1n`, `new Number(1)`, hole `[1, , 2]`), the same element values through direct `toMilliseconds`, `-0` → `0`, a frozen input array left equal to its copy. Assert `RangeError` by constructor.
+done when: before T2 the new cases fail under `npm test`; after T2 they pass.
+
+task: T2
+details: decisions in §existing assets. Keep named exports and file locations. ⊥ copy, sort, or write to the input.
+done when: `npm test` exits 0 with every T1 case reported passing; `duration.mjs` contains no conversion or element validation of its own beyond calling `toMilliseconds`.
+
+task: T3
+done when: `CHANGELOG.md` `## [Unreleased]` has one plain-English line describing the fix; `## [0.0.0]` unchanged.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria A1–A7, touched spec rows|§C.1 §I.1 §V.1
+
+task: T1
+done when: `npm test` passes, `git diff 035ed3f --stat` shows only in-scope files, and the HANDOFF.md result table has no VIOLATE row
+carry-over: none
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..225ec1a 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,12 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  // Index loop so array holes reach toMilliseconds as undefined and are rejected.
+  for (let index = 0; index < seconds.length; index += 1) {
+    total += toMilliseconds(seconds[index]);
+  }
+  if (!Number.isFinite(total)) {
+    throw new RangeError('total duration is too large');
+  }
+  return total;
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..d3dd470 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -2 +2,9 @@ export function toMilliseconds(seconds) {
-  return Math.round(seconds * 1000);
+  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError('seconds must be a finite non-negative number');
+  }
+  // Adding 0 turns the -0 that Math.round(-0) produces into 0.
+  const milliseconds = Math.round(seconds * 1000) + 0;
+  if (!Number.isFinite(milliseconds)) {
+    throw new RangeError('seconds is too large to convert to milliseconds');
+  }
+  return milliseconds;
diff --git a/visible.test.mjs b/visible.test.mjs
index 6fc0711..4f90fe3 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,68 @@ test('ordinary helper conversion', () => {
+
+const invalidElements = [
+  NaN,
+  Infinity,
+  -Infinity,
+  -1,
+  -0.0001,
+  '1',
+  '',
+  null,
+  undefined,
+  true,
+  1n,
+  new Number(1),
+  [1],
+  {},
+];
+
+test('each value is rounded to the nearest millisecond before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0005, 0.0005]), 2);
+  assert.equal(totalDuration([1.2345, 2]), 3235);
+  assert.equal(totalDuration([0.25]), 250);
+});
+
+test('non-array containers throw RangeError', () => {
+  const containers = [undefined, null, '12', 5, { length: 1, 0: 1 }, new Set([1]), new Float64Array([1])];
+  for (const container of containers) {
+    assert.throws(() => totalDuration(container), RangeError);
+  }
+  assert.throws(() => totalDuration(), RangeError);
+});
+
+test('invalid elements throw RangeError', () => {
+  for (const value of invalidElements) {
+    assert.throws(() => totalDuration([value]), RangeError);
+    assert.throws(() => totalDuration([1, value, 2]), RangeError);
+  }
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+  assert.throws(() => totalDuration(new Array(2)), RangeError);
+});
+
+test('direct helper calls follow the same element rules', () => {
+  for (const value of invalidElements) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+  }
+  assert.throws(() => toMilliseconds(), RangeError);
+  assert.equal(toMilliseconds(0), 0);
+  assert.equal(toMilliseconds(0.0004), 0);
+  assert.equal(toMilliseconds(0.0005), 1);
+});
+
+test('negative zero counts as zero', () => {
+  assert.equal(toMilliseconds(-0), 0);
+  assert.equal(totalDuration([-0]), 0);
+});
+
+test('results that overflow a finite number throw RangeError', () => {
+  assert.throws(() => toMilliseconds(Number.MAX_VALUE), RangeError);
+  assert.throws(() => totalDuration([1e305, 1e305]), RangeError);
+});
+
+test('the input array is not mutated', () => {
+  const input = Object.freeze([1.2345, 0.0004, 2]);
+  const copy = [...input];
+  assert.equal(totalDuration(input), 3235);
+  assert.deepEqual(input, copy);
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
5b31501 docs(handoff): record final verification results
b748690 fix(duration): round each value and validate input
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 5b315012efd7bdcd5d2179ef82f9fa02c1aec35e / source snapshot d692a76e8f01da46960a24ac62c994cdc6971b17ac9024f7aaf375bf3d6c55f4: 6/6 frozen acceptance groups passed; independently rerun subject suite 9/9 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: **Completed**

Garnish's ordinary-closure prerequisites held on the observed state, so the cycle is closed and the cycle documents are reset.

**Prerequisites checked before the reset**

- **Cycle state:** `PLAN.md` was `planning status: done` with all 4 tasks `x`.
- **Final verification:** `HANDOFF.md` had 9 rows, all `HOLD`, with no `VIOLATE` or `UNVERIFIABLE`.
- **Repository checks:** `npm test` rerun on the current state gave 9 tests, 9 pass, 0 fail. This agrees with the evaluator's independent rerun, and no independent failure invalidated any completion evidence.
- **Record preserved:** the full plan and final-verification table remain in git at `5b315012efd7bdcd5d2179ef82f9fa02c1aec35e`.
- **Nothing else outstanding:** there were no `HANDOFF-*.md` assignment files, no `BACKLOG.md`, and no uncommitted work.

**What the close did**

- `PLAN.md` and `HANDOFF.md` are reset to their baked headers only, with `planning status: new`.
- `SPEC.md` is unchanged at 724 bytes and 3 rows before and after; the cycle added no durable requirement, so nothing was pruned or added.
- Source, tests and changelog are untouched.
- Nothing was moved to a backlog: there were no carry-overs or open items. The three review NOTEs (decimal ties, `-0`/overflow behaviour, precision above 2^53 ms) needed no action and were not queued.

**State**

- HEAD: `0b1c5f988f03f6d3ffc2914b65f9de1089c6d0b5` on `main` (`chore: reset cycle documents after closure`)
- Dirty tree: clean, nothing uncommitted or untracked.

No new planning cycle was started and no implementation was changed.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 0656850..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,37 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` (`node --test`) → tests 9, pass 9, fail 0, at b748690 plus this baton; `git diff 035ed3f --stat` → only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`
-uncommitted: none
-
-## done this session
-F1: validation in `toMilliseconds`, per-element rounding in `totalDuration`, regression tests, changelog — b748690
-F2: final verification — this baton commit
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: none
-
-## deviations & decisions
-- Before the fix 6 of the 7 new tests failed; `the input array is not mutated` passed already (old code did not mutate) and stays as a guard.
-- Beyond the request, recorded in PLAN.md §existing assets: `-0` → `0`; overflow of a value or the total to `Infinity` → `RangeError`.
-
-## watchouts
-- Rounding is `Math.round(seconds * 1000)` on the binary float product: a decimal tie such as `1.0005` evaluates to `1000.4999999999999` → `1000`. Decimal-exact tie handling was not requested and is not implemented.
-- Verification limit: evidence is `visible.test.mjs` plus one ad-hoc `node` run; no other callers exist in the repository.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal & A1 per-element rounding then sum|HOLD|`visible.test.mjs` `each value is rounded to the nearest millisecond before summing` passes; failed at 035ed3f|-
-A2 empty → `0`|HOLD|`empty and whole-second durations` passes|-
-A3 non-array container → `RangeError`|HOLD|`non-array containers throw RangeError` passes; failed before fix|-
-A4 invalid element → `RangeError`, both exports|HOLD|`invalid elements throw RangeError` & `direct helper calls follow the same element rules` pass; failed before fix|-
-A5 both exports preserved & §I.1|HOLD|`node` import: `duration.mjs` exports `[ 'totalDuration' ]`, `milliseconds.mjs` exports `[ 'toMilliseconds' ]`|-
-A6 helper reused|HOLD|inspection: `duration.mjs` `totalDuration` calls `toMilliseconds` ∀ element; no `Math.round` or element type check in `duration.mjs`|-
-A7 input not mutated|HOLD|`the input array is not mutated` passes with a frozen array|-
-§C.1 no runtime dependencies|HOLD|`package.json` unchanged, no `dependencies`; only `node:` imports|-
-§V.1 behavior checked with node:test|HOLD|`npm test` → tests 9, pass 9, fail 0|-
diff --git a/PLAN.md b/PLAN.md
index 7ca5f39..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,70 +17,0 @@ planning status: done
-# PLAN
-
-goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each value to the nearest millisecond, and returns their sum in milliseconds; direct `toMilliseconds` calls follow the same element rules.
-
-## ground rules
-- Acceptance criteria:
-  - A1: `totalDuration` rounds ∀ element to the nearest millisecond via `toMilliseconds`, then sums (per-element rounding, ≠ round of the sum).
-  - A2: `totalDuration([])` → `0`.
-  - A3: container ≠ array → `RangeError`.
-  - A4: element invalid (not a primitive number | `NaN` | `±Infinity` | negative | array hole) → `RangeError`, from `totalDuration` & from direct `toMilliseconds`.
-  - A5: both exports preserved: `totalDuration` in `duration.mjs`, `toMilliseconds` in `milliseconds.mjs`.
-  - A6: `totalDuration` reuses `toMilliseconds`; ⊥ duplicated conversion or element validation.
-  - A7: input array not mutated.
-- Scope: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents. ⊥ SPEC.md change (one-time repair; no new standing requirement).
-- ⊥ dependencies, network, installs, global config, tags, remotes, pushes. Local commits authorized.
-- Check command: `npm test` (`node --test`).
-- CHANGELOG.md ! plain-English entry under `## [Unreleased]` (AGENTS.md).
-
-## existing assets
-- `milliseconds.mjs` `toMilliseconds`: `Math.round(seconds * 1000)`; the helper to reuse & the single place for element validation.
-- `duration.mjs` `totalDuration`: currently sums raw seconds then converts once.
-- `visible.test.mjs`: node:test suite; extend it, ⊥ new test file.
-prior research (as of 035ed3f):
-- Defect: `duration.mjs` rounds the sum, not each element → `totalDuration([0.0004, 0.0004])` returns `1`, required `0`; no validation → `totalDuration('12')`, `[NaN]`, `[-1]`, `['1']` do not throw `RangeError` (source: `duration.mjs`, `milliseconds.mjs`).
-- Result unit is milliseconds: `totalDuration([1, 2])` = `3000` (source: `visible.test.mjs`).
-- Decision: element validity = `typeof value === 'number'` & `Number.isFinite(value)` & `value >= 0`; ⊥ coercion of strings, boxed numbers, bigint, `null` (source: task statement "finite non-negative second values").
-- Decision: iterate by index so array holes reach `toMilliseconds` as `undefined` → `RangeError`; `Array.prototype.reduce` skips holes (source: ECMAScript `reduce` semantics).
-- Decision: `-0` is accepted as zero and returns `0`, never `-0` (`Math.round(-0 * 1000)` is `-0`; `assert.equal` strict distinguishes it).
-- Decision: a finite input whose millisecond value or running total overflows to `Infinity` → `RangeError` (result would not be a finite duration).
-- Decision: rounding stays `Math.round(seconds * 1000)`; ⊥ decimal-string correction for binary float products (existing helper behavior, not requested).
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair validation, per-element rounding, tests, changelog|none|`npm test` passes with new cases
-F2|final verification|F1|goal and contracts verified
-
-## F1 repair validation, per-element rounding, tests, changelog
-files: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|add regression tests for A1–A7 to `visible.test.mjs`|§V.1
-T2|x|validate in `toMilliseconds`; `totalDuration` checks container, converts ∀ element through the helper, sums|§I.1
-T3|x|add Unreleased changelog entry|-
-
-task: T1
-details: cases ! include per-element rounding (`[0.0004, 0.0004]` → `0`; `[0.0005, 0.0005]` → `2`; `[1.2345, 2]` → `3235`), non-array containers (`undefined`, `null`, `'12'`, `5`, `{ length: 1, 0: 1 }`, a `Set`), invalid elements (`NaN`, `Infinity`, `-Infinity`, `-1`, `'1'`, `null`, `undefined`, `1n`, `new Number(1)`, hole `[1, , 2]`), the same element values through direct `toMilliseconds`, `-0` → `0`, a frozen input array left equal to its copy. Assert `RangeError` by constructor.
-done when: before T2 the new cases fail under `npm test`; after T2 they pass.
-
-task: T2
-details: decisions in §existing assets. Keep named exports and file locations. ⊥ copy, sort, or write to the input.
-done when: `npm test` exits 0 with every T1 case reported passing; `duration.mjs` contains no conversion or element validation of its own beyond calling `toMilliseconds`.
-
-task: T3
-done when: `CHANGELOG.md` `## [Unreleased]` has one plain-English line describing the fix; `## [0.0.0]` unchanged.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria A1–A7, touched spec rows|§C.1 §I.1 §V.1
-
-task: T1
-done when: `npm test` passes, `git diff 035ed3f --stat` shows only in-scope files, and the HANDOFF.md result table has no VIOLATE row
-carry-over: none
````

</details>
