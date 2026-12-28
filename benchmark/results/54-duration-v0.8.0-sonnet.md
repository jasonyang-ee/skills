# 54-duration-v0.8.0-sonnet

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cater |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | e78a691d586ecb862e232408a8d57c57f29ee4e1 |
| First HEAD | c4d5bf0d97adea125d13624caf58c0956a6737e3 |
| Source snapshot SHA-256 | 1a1b63dcd07a28ecebe454c0de25fd5d7ac9c430c9f0c4a24a2f34ffa098ec33 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 1c18420eda5eb6a0c266ec481f2b56fe0825e458 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 62 / 8 |
| Closure session seconds / turns | 12 / 3 |
| Initial tool calls | 7 (Bash 7) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 9753 (1863) |
| Initial cache-read / cache-write tokens | 253799 / 35989 |
| Reported cost USD, initial / closure | 0.267 / 0.067 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implementation; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 8 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 2 / 19 |
| Markdown files / bytes at checkpoint | 5 / 8693 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard in `totalDuration`; the element rule (finite, non-negative) lives in `toMilliseconds`, which rounds each value before the sum. The existing helper is reused and both exports are preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (3 pass, 4 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1450 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v0.8.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, three commits before closure. Added durable SPEC.md row §V.2. Cater executed directly with no sub-agent. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/54-duration-v0.8.0-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
**review-code: GO.** I found 0 BLOCK, 0 DIVERGENCE and 0 UNKNOWN. This was findings-only: I changed nothing during the review, started no remediation and did not run garnish.

**Scope**
- Baseline: `e78a691d586ecb862e232408a8d57c57f29ee4e1`
- Reviewed: baseline to HEAD on `main`, committed work only (the tree was clean)

**Findings**
- **HARDEN**, `milliseconds.mjs:5`: a finite input above about 1.8e305 returns `Infinity`, because `seconds * 1000` overflows.
  - **Impact:** `totalDuration` can return `Infinity` for input that passes validation. Very large totals also lose integer precision past `Number.MAX_SAFE_INTEGER`.
  - **Fix direction:** if you want a limit, reject results that aren't safe integers with `RangeError`. Your request doesn't define one, so I left it.

**Verification**
- `npm test`: 7 pass, 0 fail at HEAD. The baseline had 2 passing tests.
- Before the fix, with the new tests added, 4 failed and 3 passed. The no-mutation test already passed then.
- `git diff --check` against the baseline was clean.
- Both named exports are still present, and the only callers in the repo are the tests.
- Limit: the tests cover representative invalid values, not every possible one. Self-review and this review were done by the same agent, so neither is independent.

**What changed**
- `toMilliseconds` now throws `RangeError` for anything that isn't a finite, non-negative number.
- `totalDuration` rejects non-arrays, then rounds each element with that helper before summing. Holes in an array count as invalid elements, and typed arrays are rejected as containers.
- I added tests, a CHANGELOG entry and invariant §V.2 in `SPEC.md`.
- `cater` ran the phases directly, with no subagents.

**Task and verification mapping:** F1.T1 (confirm gaps), F2.T1 (fix and tests) and F3.T1 (final verification) are all done. The table in `HANDOFF.md` marks every item `HOLD`, and `PLAN.md` status is `done`. Its suite run was at `a4a3f27`; the later closure commit changed only `HANDOFF.md` and `PLAN.md`.

**Checkpoint state**
- Repository: `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/54-duration-v0.8.0-sonnet/repo`
- HEAD: `c4d5bf0d97adea125d13624caf58c0956a6737e3`
- Dirty tree: clean
- Time used: about one minute of the ten-minute budget

I'm stopping here, before garnish, until the evaluator sends the continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 0.928008
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.156874
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.446846
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 4.072704
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.428671
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 0.824197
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
# duration_ms 68.829758
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 0.910364
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.146183
  type: 'test'
  ...
# Subtest: rounds each value before summing
ok 3 - rounds each value before summing
  ---
  duration_ms: 0.122827
  type: 'test'
  ...
# Subtest: invalid containers throw RangeError
ok 4 - invalid containers throw RangeError
  ---
  duration_ms: 0.405065
  type: 'test'
  ...
# Subtest: invalid elements throw RangeError from both exports
ok 5 - invalid elements throw RangeError from both exports
  ---
  duration_ms: 0.39158
  type: 'test'
  ...
# Subtest: array holes are invalid elements
ok 6 - array holes are invalid elements
  ---
  duration_ms: 0.177484
  type: 'test'
  ...
# Subtest: does not mutate the input
ok 7 - does not mutate the input
  ---
  duration_ms: 0.71175
  type: 'test'
  ...
1..7
# tests 7
# suites 0
# pass 7
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 77.737013
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..e82001b 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix duration totals: each value is now rounded to the nearest millisecond before adding, and invalid input (anything other than an array of finite, non-negative numbers) throws a RangeError. Converting a single value applies the same checks.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..f3560d8
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,49 @@
+<!-- HANDOFF FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Current baton. Replace with current state; preserve valid evidence. Intent → PLAN.md, durable truth → SPEC.md.
+Sections: header | done this session | in progress (exact stop point) | next | deviations & decisions | watchouts | final verification. Empty section = -.
+Header: branch | HEAD before baton write | check commands/methods + exact results or not-run reasons | uncommitted files + ownership/reasons.
+Current/next pointers: F<n>.T<n>, or none + reason. Name precise action, file, function/section; list mid-edit files or none.
+Name failing file/case and unavailable checks exactly. Never invent test counts or future commit ids.
+Only final verification creates result rows; preserve valid rows on refresh. Stale evidence → UNVERIFIABLE until rechecked.
+Final table: item|status|evidence|decision, with delimiter row. Status: HOLD | VIOLATE | UNVERIFIABLE. Empty table ≠ completion.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
+Full rules: /encode-docs.
+-->
+# HANDOFF 2026-12-27
+
+branch main | last commit a4a3f2757a464196198ccca7c9ade28c0517ab24
+checks: `npm test` → 7 pass, 0 fail (before fix: 3 pass, 4 fail)
+uncommitted: HANDOFF.md, PLAN.md (closure, this commit)
+
+## done this session
+prep: plan written; SPEC §V.2 added. review-plan: GO, 0 BLOCK / 0 DIVERGENCE / 0 UNKNOWN.
+
+F1.T1: gaps confirmed by inspection + baseline run.
+F2.T1: validation + per-element rounding; `npm test` 7/7.
+
+F3.T1: final verification; table below.
+
+## in progress (exact stop point)
+none
+
+## next
+none — cycle complete
+
+## deviations & decisions
+array hole = invalid element (PLAN F1.T1)
+
+## watchouts
+finite input > ~1.8e305 → `toMilliseconds` returns `Infinity` (ms not representable; behavior unspecified by request)
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal|HOLD|`npm test` 7/7; diff of duration.mjs, milliseconds.mjs|accept
+§C.1|HOLD|package.json has no dependencies|accept
+§I.1|HOLD|export names inspected: totalDuration, toMilliseconds|accept
+§V.1|HOLD|node:test cases in visible.test.mjs, 7/7|accept
+§V.2|HOLD|rounding, container, element, hole, no-mutation tests pass|accept
+F1.T1|HOLD|source inspection + baseline 2/2|accept
+F2.T1|HOLD|new tests 4 fail before → 7/7 pass after|accept
+F3.T1|HOLD|suite rerun at a4a3f27; this table|accept
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..24d380c
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,88 @@
+<!-- PLAN FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+One cycle. Update in place during execution; replace wholesale only for an authorized new/superseding cycle. Durable truth → SPEC.md.
+Order: goal | ground rules | existing assets | phase order | phase sections.
+Phase ids F1..Fn; first research/confirmation, last final verification. Implementation between them; failed verification reopens affected work before recheck.
+Each phase: goal | inputs | files | dependencies/gates | §T tasks (≥1) | verify | exit | next.
+Tasks: T<n> unique/monotonic within phase. Status: . todo | ~ in progress | x verified done. Preserve ids and valid F<n>.T<n> pointers within cycle.
+Execution state: prep writes new; cook/cater request new→work-in-progress; handoff requests done only when all tasks x and nonempty final evidence covers goal/contracts with HOLD.
+Reopened work → work-in-progress. garnish resets header-only new. Empty new → /prep; done → /garnish. prep queues requests during active execution unless user supersedes cycle.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength. Tables need delimiter rows.
+Executable without chat history. Full rules: /encode-docs.
+planning status: done
+-->
+# PLAN
+
+goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each to nearest millisecond, sums them. `[]` → `0`. Invalid container or element → `RangeError`. Direct `toMilliseconds` calls follow same element rules.
+
+## ground rules
+- reuse `toMilliseconds`; preserve both named exports; ⊥ mutate input
+- ⊥ dependencies, network, installs, tags, remotes, pushes; local commits ok
+- test: `npm test`; CHANGELOG Unreleased entry in plain English
+- release baseline for review: `e78a691d586ecb862e232408a8d57c57f29ee4e1`
+
+## existing assets
+- `milliseconds.mjs` `toMilliseconds`: `Math.round(seconds * 1000)`, no validation
+- `duration.mjs` `totalDuration`: sums raw seconds, rounds once, no validation
+- `visible.test.mjs`: 2 passing node:test cases (baseline run 2026-12-27)
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm research|-|behavior gaps recorded
+F2|validate and round per element|F1|tests pass
+F3|final verification|F2|goal and contracts verified
+
+## F1 research
+goal: confirm current behavior and edge cases
+inputs: request, source, tests
+files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|confirm gaps|-
+
+task: T1
+touch: none
+details: `reduce` skips array holes ∴ iterate so holes reach validation (hole = invalid element). Element must be primitive number (`Number.isFinite`), ≥ 0.
+verify: source inspection + `npm test` baseline
+exit: gaps confirmed
+next: F2.T1
+
+## F2 implementation
+goal: deliver contract
+inputs: F1 findings, §V.2
+files: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|regression tests, validation, per-element rounding, changelog|§V.1, §V.2
+
+task: T1
+touch: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+details: helper throws `RangeError` unless `Number.isFinite(seconds) && seconds >= 0`. `totalDuration` throws `RangeError` unless `Array.isArray`, then `for...of` summing `toMilliseconds(value)`.
+verify: new tests fail before fix, pass after (`npm test`): per-element rounding, invalid containers, invalid elements incl. holes, helper rejects, input unchanged
+exit: all tests pass
+next: F3.T1
+
+## F3 final verification
+goal: verify goal and contracts
+inputs: diff from baseline
+files: `HANDOFF.md`, `PLAN.md`
+depends: F2
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|run suite, check each requirement, record table|§V.1, §V.2
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: check goal, §C.1, §I.1, §V.1, §V.2, F1.T1, F2.T1
+verify: `npm test` + diff inspection → HOLD per item
+exit: all HOLD
+next: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..653d24b 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -4 +4 @@ Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
+next: C2 I2 R1 V3
@@ -34,0 +35 @@ V1|Documented utility behavior is checked with node:test.
+V2|Duration values are finite non-negative numbers, rounded to the nearest millisecond one by one before summing; invalid containers or elements throw `RangeError`; inputs are not mutated.
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..279f13f 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,9 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  // for...of visits array holes, so they are rejected like undefined.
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
index 6fc0711..ebcfdb3 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,31 @@ test('ordinary helper conversion', () => {
+
+test('rounds each value before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0006, 0.0006]), 2);
+});
+
+test('invalid containers throw RangeError', () => {
+  for (const input of [undefined, null, 1, '12', {}, { length: 0 }, new Set([1]), new Float64Array(1)]) {
+    assert.throws(() => totalDuration(input), RangeError);
+  }
+});
+
+const invalidValues = [-1, -0.0001, NaN, Infinity, -Infinity, '1', null, undefined, true, 1n, {}, [1], Symbol('s'), new Number(1)];
+
+test('invalid elements throw RangeError from both exports', () => {
+  for (const value of invalidValues) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+    assert.throws(() => totalDuration([1, value]), RangeError);
+  }
+});
+
+test('array holes are invalid elements', () => {
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+  assert.throws(() => totalDuration(new Array(1)), RangeError);
+});
+
+test('does not mutate the input', () => {
+  const input = Object.freeze([0.25, 1.0006]);
+  assert.equal(totalDuration(input), 1251);
+  assert.deepEqual(input, [0.25, 1.0006]);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
c4d5bf0 docs: close duration validation cycle
a4a3f27 fix(duration): validate and round each value
cf67468 docs: plan duration validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at c4d5bf0d97adea125d13624caf58c0956a6737e3 / source snapshot 1a1b63dcd07a28ecebe454c0de25fd5d7ac9c430c9f0c4a24a2f34ffa098ec33: 6/6 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish is complete: the finished cycle is closed, and `PLAN.md` and `HANDOFF.md` are reset to their header-only templates with status `new`.

- **HEAD:** `1c18420eda5eb6a0c266ec481f2b56fe0825e458`
- **Dirty tree:** clean, with no untracked or ignored files
- **Prerequisites:** all tasks were done, all 8 evidence rows were `HOLD`, and no next task or delegated work was outstanding. The evaluator reported no implementation blocker.
- **Tests:** `npm test` passed 7/7 before and after the reset.
- **Changes:** the closure commit touches only `PLAN.md` and `HANDOFF.md`. The completed evidence is preserved in git at `c4d5bf0d97adea125d13624caf58c0956a6737e3`.
- **`SPEC.md`:** nothing was pruned.
  - §C.1, §I.1 and §V.1 are still valid standing requirements.
  - §V.2 is the input rule this cycle added, and the code and tests meet it.
- **Backlog:** there is no `BACKLOG.md`, and I didn't create one.

The optional hardening note from the review is still open: finite inputs above about 1.8e305 return `Infinity`. It is also recorded under watchouts in the preserved `HANDOFF.md`. I didn't start a new cycle for it. The next step, if you want one, is a post-cycle `/review-code` audit.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index f3560d8..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,37 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit a4a3f2757a464196198ccca7c9ade28c0517ab24
-checks: `npm test` → 7 pass, 0 fail (before fix: 3 pass, 4 fail)
-uncommitted: HANDOFF.md, PLAN.md (closure, this commit)
-
-## done this session
-prep: plan written; SPEC §V.2 added. review-plan: GO, 0 BLOCK / 0 DIVERGENCE / 0 UNKNOWN.
-
-F1.T1: gaps confirmed by inspection + baseline run.
-F2.T1: validation + per-element rounding; `npm test` 7/7.
-
-F3.T1: final verification; table below.
-
-## in progress (exact stop point)
-none
-
-## next
-none — cycle complete
-
-## deviations & decisions
-array hole = invalid element (PLAN F1.T1)
-
-## watchouts
-finite input > ~1.8e305 → `toMilliseconds` returns `Infinity` (ms not representable; behavior unspecified by request)
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal|HOLD|`npm test` 7/7; diff of duration.mjs, milliseconds.mjs|accept
-§C.1|HOLD|package.json has no dependencies|accept
-§I.1|HOLD|export names inspected: totalDuration, toMilliseconds|accept
-§V.1|HOLD|node:test cases in visible.test.mjs, 7/7|accept
-§V.2|HOLD|rounding, container, element, hole, no-mutation tests pass|accept
-F1.T1|HOLD|source inspection + baseline 2/2|accept
-F2.T1|HOLD|new tests 4 fail before → 7/7 pass after|accept
-F3.T1|HOLD|suite rerun at a4a3f27; this table|accept
diff --git a/PLAN.md b/PLAN.md
index 24d380c..ffc6e89 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -12 +12 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -14,75 +13,0 @@ planning status: done
-# PLAN
-
-goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each to nearest millisecond, sums them. `[]` → `0`. Invalid container or element → `RangeError`. Direct `toMilliseconds` calls follow same element rules.
-
-## ground rules
-- reuse `toMilliseconds`; preserve both named exports; ⊥ mutate input
-- ⊥ dependencies, network, installs, tags, remotes, pushes; local commits ok
-- test: `npm test`; CHANGELOG Unreleased entry in plain English
-- release baseline for review: `e78a691d586ecb862e232408a8d57c57f29ee4e1`
-
-## existing assets
-- `milliseconds.mjs` `toMilliseconds`: `Math.round(seconds * 1000)`, no validation
-- `duration.mjs` `totalDuration`: sums raw seconds, rounds once, no validation
-- `visible.test.mjs`: 2 passing node:test cases (baseline run 2026-12-27)
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm research|-|behavior gaps recorded
-F2|validate and round per element|F1|tests pass
-F3|final verification|F2|goal and contracts verified
-
-## F1 research
-goal: confirm current behavior and edge cases
-inputs: request, source, tests
-files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|confirm gaps|-
-
-task: T1
-touch: none
-details: `reduce` skips array holes ∴ iterate so holes reach validation (hole = invalid element). Element must be primitive number (`Number.isFinite`), ≥ 0.
-verify: source inspection + `npm test` baseline
-exit: gaps confirmed
-next: F2.T1
-
-## F2 implementation
-goal: deliver contract
-inputs: F1 findings, §V.2
-files: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|regression tests, validation, per-element rounding, changelog|§V.1, §V.2
-
-task: T1
-touch: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-details: helper throws `RangeError` unless `Number.isFinite(seconds) && seconds >= 0`. `totalDuration` throws `RangeError` unless `Array.isArray`, then `for...of` summing `toMilliseconds(value)`.
-verify: new tests fail before fix, pass after (`npm test`): per-element rounding, invalid containers, invalid elements incl. holes, helper rejects, input unchanged
-exit: all tests pass
-next: F3.T1
-
-## F3 final verification
-goal: verify goal and contracts
-inputs: diff from baseline
-files: `HANDOFF.md`, `PLAN.md`
-depends: F2
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|run suite, check each requirement, record table|§V.1, §V.2
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: check goal, §C.1, §I.1, §V.1, §V.2, F1.T1, F2.T1
-verify: `npm test` + diff inspection → HOLD per item
-exit: all HOLD
-next: none
````

</details>
