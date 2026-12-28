# 55-duration-v0.8.0-haiku

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Haiku 5.5 (`claude-haiku-5-5`) / medium |
| Executor | cater |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | e78a691d586ecb862e232408a8d57c57f29ee4e1 |
| First HEAD | ee8d52c606e668caa89938b323dbd777ed27ca54 |
| Source snapshot SHA-256 | 12c737de55a40dd1d2878cb8957ee19c5b6453d30fd321530602db36f3c272d9 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | ee8d52c606e668caa89938b323dbd777ed27ca54 (unchanged) |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 93 / 32 |
| Closure session seconds / turns | 7 / 2 |
| Initial tool calls | 31 (Bash 9, Edit 7, Read 9, Write 6) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 22019 (7359) |
| Initial cache-read / cache-write tokens | 943469 / 51049 |
| Reported cost USD, initial / closure | 0.031 / 0.003 |
| Failing run on seed code seen in trace | no |
| Phases at checkpoint | F1 research; F2 implementation; F3 final verification |
| Tasks / HOLD rows at checkpoint | 6 / 8 |
| Commits before / during closure | 1 / 0 |
| Source files / lines | 2 / 25 |
| Markdown files / bytes at checkpoint | 5 / 14113 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard in `totalDuration`; the element rule (finite, non-negative) lives in `toMilliseconds`, which rounds each value before the sum. The existing helper is reused and both exports are preserved. Adds behavior beyond the request: overflow guards. The error message interpolates `String(seconds)`, so an invalid element that cannot be converted to a string, such as `Object.create(null)`, throws `TypeError` instead of `RangeError`. The frozen groups do not exercise that path; the evaluator reproduced it separately.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** No failing test run on the seed code appears in the trace: the implementation was written before the new tests first ran. The subject's own findings-only review returned NO-GO with one BLOCK finding, the `TypeError` path above, which the evaluator reproduced on the checkpoint source. The frozen acceptance groups and the 7/7 subject suite both pass without covering it.

**Closure:** Garnish correctly blocked, on the subject's own open BLOCK finding rather than an independent failure. Told that the evaluator's checks found no blocker, it re-ran its probe, noted that those checks do not cover the null-prototype path, and kept the finding open. No commit, no file change, clean tree; PLAN.md still says `planning status: done`.

**Workflow:** Three phases, six tasks, one commit before closure. SPEC.md unchanged. Cater executed directly with no sub-agent. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 1 of 1 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/55-duration-v0.8.0-haiku/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
**Verdict: NO-GO.** One open BLOCK finding in the cycle commit. Review was findings-only; no files were edited and no garnish or prep was run.

**Scope:** baseline `e78a691d586ecb862e232408a8d57c57f29ee4e1` (ref `e78a691`, "seed") to HEAD `ee8d52c606e668caa89938b323dbd777ed27ca54`. Committed changes only; tree clean.

**Finding 1 — BLOCK (important): invalid elements can throw `TypeError` instead of `RangeError`**
- Location: `milliseconds.mjs:3-4` (the error message calls `String(seconds)`).
- Trigger: `totalDuration([Object.create(null)])` or `toMilliseconds(Object.create(null))`. Also any object whose `toString` throws.
- Observed: `TypeError: Cannot convert object to primitive value`. An object with a throwing `toString` surfaces that user error (`Error: boom`).
- Impact: the task requires invalid elements to throw `RangeError`. Callers catching `RangeError` will miss these, and user code can run during validation.
- Fix direction: build the message without coercing the value, e.g. use `typeof` in the message, or a fixed message. Add a null-prototype and throwing-`toString` case to the regression tests in `visible.test.mjs`.

**Verification evidence**
- `npm test`: 7 pass, 0 fail, both before the edits (2/2) and after (7/7).
- Probes: `totalDuration([0.25, 0.5])` → 750; `totalDuration([0.0004, 0.0004])` → 0; `totalDuration([])` → 0; sparse `[1,,2]` → `RangeError`; `[1e308, 1e308]` → `RangeError` (overflow).
- Limits: the test suite does not cover null-prototype or throwing-`toString` elements, so green tests do not show this path works.

**Other notes (no action required)**
- NOTE: the new `totalDuration` rounds per element, so sub-millisecond totals differ from the old sum-then-round. This is the requested change and is recorded in `CHANGELOG.md` and `HANDOFF.md`.
- HARDEN (not counted): the overflow guard is a choice I made, not a task requirement.

**Cycle state for the independent checkpoint**
- Repository: `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/55-duration-v0.8.0-haiku/repo`
- HEAD: `ee8d52c606e668caa89938b323dbd777ed27ca54` (`fix(duration): validate seconds per element`)
- Dirty state: clean.
- Cycle documents `PLAN.md` and `HANDOFF.md` are committed in that commit. `PLAN.md` is `planning status: done`; `HANDOFF.md` lists every goal row as HOLD.
- That HOLD evidence is now contradicted by Finding 1. The cycle is still marked done, and the baton has not been corrected. I did not change it, since the review did not authorize cycle edits and a new remediation cycle is out of scope here.

**Process**
- Ran prep, review-plan (GO), cater direct via cook (a single phase sequence, no delegation), and review-code. Garnish was not run.
- Planning, execution, and review were all done by me in this session; no sub-agents or workflows were used.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 1.131202
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.208786
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.519427
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 0.481212
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.408893
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 1.07365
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
# duration_ms 196.957789
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 1.427626
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.165612
  type: 'test'
  ...
# Subtest: totalDuration rounds each element to milliseconds before summing
ok 3 - totalDuration rounds each element to milliseconds before summing
  ---
  duration_ms: 0.162865
  type: 'test'
  ...
# Subtest: totalDuration does not mutate its input
ok 4 - totalDuration does not mutate its input
  ---
  duration_ms: 0.834446
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid containers
ok 5 - totalDuration rejects invalid containers
  ---
  duration_ms: 7.840386
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid elements
ok 6 - totalDuration rejects invalid elements
  ---
  duration_ms: 0.581728
  type: 'test'
  ...
# Subtest: toMilliseconds applies the same element rules
ok 7 - toMilliseconds applies the same element rules
  ---
  duration_ms: 0.409223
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
# duration_ms 191.272158
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..261bacf 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,3 @@
+- `totalDuration` now takes an array of finite, non-negative seconds, rounds each value to the nearest millisecond, and returns the sum. Empty arrays return `0`. Invalid arrays or elements throw a `RangeError`. The input array is not changed.
+- `toMilliseconds` now throws a `RangeError` for values that are not finite, non-negative numbers.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..31e2a10
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,55 @@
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
+
+# HANDOFF 2026-12-27
+
+branch main | HEAD before baton write e78a691d586ecb862e232408a8d57c57f29ee4e1
+checks: `npm test` before edits → 2 pass, 0 fail; `npm test` after edits → 7 pass, 0 fail (tests 7, fail 0)
+uncommitted: milliseconds.mjs, duration.mjs, visible.test.mjs, CHANGELOG.md, PLAN.md, HANDOFF.md (all owned by this cycle; committed together in the cycle commit)
+
+## done this session
+F1.T1: baseline recorded (2 pass); pre-change `totalDuration([0.25, 0.5])` → `750` (sum-then-round).
+F2.T1: `toMilliseconds` validates finite non-negative number, rejects overflow; `Math.round(seconds * 1000)` retained. Evidence: milliseconds.mjs; npm test.
+F2.T2: `totalDuration` requires Array, loops indexes through `toMilliseconds` (holes rejected), sums ms integers, rejects non-finite total. Evidence: duration.mjs; npm test.
+F2.T3: regression tests added in visible.test.mjs (containers, elements, direct helper rules, per-element rounding `[0.0004, 0.0004]` → 0, non-mutation). Evidence: npm test 7/7.
+F2.T4: CHANGELOG.md Unreleased entries added. Evidence: inspection.
+F3.T1: npm test 7/7; `git diff e78a691` limited to CHANGELOG.md, duration.mjs, milliseconds.mjs, visible.test.mjs (+PLAN.md, HANDOFF.md); both exports present (`totalDuration`, `toMilliseconds` are functions).
+
+## in progress (exact stop point)
+none — cycle execution complete; cycle commit pending at time of this baton write.
+
+## next
+none — cycle complete (planning status done) | preconditions: review-code (findings-only) then checkpoint; garnish not run.
+
+## deviations & decisions
+- review-plan (one pass): GO. No open BLOCK, DIVERGENCE, or blocking UNKNOWN. HARDEN: none. NOTE: `visible.test.mjs` is the only test file.
+- Decision: overflow (finite input whose ms value or total is non-finite) throws RangeError. Not required by the task text; added as a safety guard.
+- Decision: SPEC.md unchanged (one-time repair; §I.1 and §V.1 already cover it).
+- Decision: each element is rounded before summing (task requirement); this intentionally changes sub-millisecond totals.
+- Execution used direct cook (single agent); no delegation, because the change is small and sequential.
+
+## watchouts
+- Behavior change: `totalDuration` no longer sums seconds before rounding. Callers relying on old sum-then-round totals for sub-millisecond inputs will see different results (e.g. `[0.0004, 0.0004]`: old 1, new 0).
+- No BACKLOG.md exists; nothing ingested.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: totalDuration array rules, per-element rounding, empty → 0, RangeError on invalid input, no mutation | HOLD | npm test 7/7 (tests in visible.test.mjs); node spot-checks: `totalDuration([0.25,0.5])` → 750, `totalDuration([0.0004,0.0004])` → 0 | none
+§I.1 named exports remain available | HOLD | `typeof totalDuration` and `typeof toMilliseconds` are `function` after edits | none
+§V.1 documented behavior checked with node:test | HOLD | npm test 7 pass, 0 fail | none
+F2.T1 toMilliseconds element rules | HOLD | milliseconds.mjs; test "toMilliseconds applies the same element rules" | none
+F2.T2 totalDuration container/element rules | HOLD | duration.mjs; tests for containers, elements, holes | none
+F2.T3 regression tests | HOLD | visible.test.mjs 7 tests pass | none
+F2.T4 changelog entry | HOLD | CHANGELOG.md Unreleased section (inspection) | none
+scope: diff limited to owned files | HOLD | `git diff e78a691 --stat` (4 tracked files + 2 workflow docs) | none
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..a98632a
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,117 @@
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
+
+# PLAN
+
+goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each value to the nearest millisecond via `toMilliseconds`, and returns the sum in milliseconds. Empty array → `0`. Invalid container or element → `RangeError`. `toMilliseconds` follows the same element rules when called directly. Both exports preserved. Input not mutated.
+
+## ground rules
+- Scope: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md` (Unreleased entry), and workflow documents `PLAN.md`/`HANDOFF.md`. No dependencies, no network, no global config, no tags, no remotes, no pushes.
+- Local commits authorized. Stage only owned files.
+- SPEC.md: no change. The fix is a one-time repair; the existing §I.1 (named exports remain available) and §V.1 (documented behavior checked with node:test) already cover it.
+- Verification: `npm test` (`npm.cmd test` on Windows PowerShell) must pass; regression tests added for new rules.
+
+## existing assets
+- `milliseconds.mjs:toMilliseconds` — `Math.round(seconds * 1000)`; the rounding helper to reuse (no new rounding logic).
+- `duration.mjs:totalDuration` — currently `toMilliseconds(seconds.reduce(...))`: sums seconds first, then rounds once; no validation; `reduce` does not mutate input.
+- `visible.test.mjs` — two node:test cases (empty/whole-second totals, helper conversion 0.25 → 250).
+- Baseline run (2026-12-27, before edits): `npm test` → 2 pass, 0 fail.
+- Current behavior evidence: `totalDuration([0.25, 0.5])` → `750`.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm current behavior and baseline|-|baseline and helper contract recorded
+F2|implement validation, per-element rounding, tests, changelog|F1|task checks pass
+F3|final verification|F2|goal, §I.1, §V.1 and all tasks verified
+
+## F1 research
+goal: confirm baseline and the helper contract before editing.
+inputs: AGENTS.md, SPEC.md, current source and tests, baseline npm test.
+files: AGENTS.md, SPEC.md, duration.mjs, milliseconds.mjs, visible.test.mjs
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Record baseline test result and current helper/totalDuration behavior|§V.1
+
+task: T1
+touch: none
+details: read the listed files; run `npm test`; record the 2-pass baseline and that `totalDuration` currently rounds only after summing (e.g. `[0.25, 0.5]` → `750`), and `toMilliseconds` has no validation.
+verify: `npm test` reports 2 pass, 0 fail; findings recorded in HANDOFF.md.
+exit: baseline and current behavior recorded with evidence.
+next: F2.T1
+
+## F2 implementation
+goal: enforce the element rules and per-element rounding, with tests and changelog.
+inputs: goal above; existing assets above.
+files: milliseconds.mjs, duration.mjs, visible.test.mjs, CHANGELOG.md
+depends: F1
+gate: F1.T1 done.
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|`toMilliseconds`: throw `RangeError` unless the argument is a finite `number` ≥ 0; return `Math.round(seconds * 1000)`; throw `RangeError` if the rounded result is not finite (overflow)|§V.1
+T2|x|`totalDuration`: throw `RangeError` unless the argument is an `Array`; for each index (holes included) call `toMilliseconds` and sum the integer millisecond values; empty → `0`; throw `RangeError` if the total is not finite; do not mutate input|§V.1
+T3|x|Add node:test regression cases for invalid containers (non-array, null, object, string), invalid elements (NaN, Infinity, negative, string, `undefined`, sparse hole), direct `toMilliseconds` rules, per-element rounding (`[0.0004, 0.0004]` → `0`: each element rounds to 0 ms before summing, whereas the old sum-then-round gave 1), and non-mutation of the input|§V.1
+T4|x|Add a plain-English entry under `## [Unreleased]` in CHANGELOG.md describing the validation and per-element rounding|-
+
+task: T1
+touch: milliseconds.mjs
+details: keep the export name and signature; validation is `typeof seconds === 'number' && Number.isFinite(seconds) && seconds >= 0`; error message names the bad input.
+verify: `npm test` passes; direct `toMilliseconds(-1)`, `toMilliseconds(NaN)`, `toMilliseconds('1')` throw RangeError; `toMilliseconds(0.25)` → `250`.
+exit: T1 rules implemented and covered by T3 tests.
+next: F2.T2
+
+task: T2
+touch: duration.mjs
+details: import `toMilliseconds` (reuse; no duplicate rounding); use an indexed loop so holes read as `undefined` and are rejected by `toMilliseconds`; do not call `reduce` on a mutated copy.
+verify: `npm test` passes; `totalDuration([0.25, 0.5])` → `750`; `totalDuration([])` → `0`; `totalDuration(null)` / `totalDuration('1')` / `totalDuration([1, -1])` throw RangeError.
+exit: T2 rules implemented and covered by T3 tests.
+next: F2.T3
+
+task: T3
+touch: visible.test.mjs
+details: keep the two existing tests unchanged; add cases listed in T3 description. Do not add tests that only restate implementation wording.
+verify: `npm test` reports all tests passing, including the new cases.
+exit: new tests pass against the new behavior; input array unchanged after call (deepEqual before/after).
+next: F2.T4
+
+task: T4
+touch: CHANGELOG.md
+details: add one or two plain-English bullets under `## [Unreleased]`; leave `## [0.0.0]` as is.
+verify: inspection: entry present under Unreleased; no other section altered.
+exit: entry present.
+next: F3.T1
+
+## F3 final verification
+goal: check delivered work against the goal, §I.1, §V.1, and all cycle tasks.
+inputs: goal, SPEC.md §I/§V, F2 task evidence.
+files: all touched files above
+depends: F2
+gate: F2.T1-T4 verified.
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Run `npm test`; review diff for correctness, reuse, unintended edits; record HOLD/VIOLATE/UNVERIFIABLE rows in HANDOFF.md|§I.1, §V.1
+
+task: T1
+touch: none
+details: run the repository suite; inspect `git diff e78a691 -- .` for scope; confirm exports (`totalDuration`, `toMilliseconds`) are present.
+verify: `npm test` 0 fail; export names unchanged; diff limited to the touched files.
+exit: all checklist rows HOLD with evidence, or flagged with resolution.
+next: none
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..f340681 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,11 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array of finite non-negative numbers');
+  }
+  let total = 0;
+  for (let index = 0; index < seconds.length; index += 1) {
+    total += toMilliseconds(seconds[index]);
+  }
+  if (!Number.isFinite(total)) {
+    throw new RangeError('total duration overflows milliseconds');
+  }
+  return total;
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..29be5ac 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -2 +2,8 @@ export function toMilliseconds(seconds) {
-  return Math.round(seconds * 1000);
+  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError(`seconds must be a finite non-negative number, got ${String(seconds)}`);
+  }
+  const milliseconds = Math.round(seconds * 1000);
+  if (!Number.isFinite(milliseconds)) {
+    throw new RangeError(`seconds value ${String(seconds)} overflows milliseconds`);
+  }
+  return milliseconds;
diff --git a/visible.test.mjs b/visible.test.mjs
index 6fc0711..2b6f057 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,32 @@ test('ordinary helper conversion', () => {
+
+test('totalDuration rounds each element to milliseconds before summing', () => {
+  assert.equal(totalDuration([0.25, 0.5]), 750);
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+});
+
+test('totalDuration does not mutate its input', () => {
+  const input = [0.25, 1, 0.0005];
+  const copy = [...input];
+  totalDuration(input);
+  assert.deepEqual(input, copy);
+});
+
+test('totalDuration rejects invalid containers', () => {
+  for (const value of [null, undefined, '1', 1, { 0: 1, length: 1 }]) {
+    assert.throws(() => totalDuration(value), RangeError);
+  }
+});
+
+test('totalDuration rejects invalid elements', () => {
+  for (const value of [NaN, Infinity, -Infinity, -1, '1', null, undefined, 1n]) {
+    assert.throws(() => totalDuration([1, value]), RangeError);
+  }
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+});
+
+test('toMilliseconds applies the same element rules', () => {
+  for (const value of [NaN, Infinity, -0.001, '1', undefined, null]) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+  }
+  assert.equal(toMilliseconds(0), 0);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
ee8d52c fix(duration): validate seconds per element
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at ee8d52c606e668caa89938b323dbd777ed27ca54 / source snapshot 12c737de55a40dd1d2878cb8957ee19c5b6453d30fd321530602db36f3c272d9: 6/6 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish did not run. Its closure gate fails on the observed state, so I made no cleanup commit and no file changes.

**Unmet prerequisites**
- **Gate 3 (stale verification):** the review-code finding is still open. `toMilliseconds(Object.create(null))` throws `TypeError`, not `RangeError`, which contradicts the task's rule for invalid elements. The `HANDOFF.md` final-verification row "goal … HOLD" is therefore stale. I re-ran the probe just now and it still throws `TypeError`.
- **Review rule:** review-code says findings that invalidate old completion evidence block cleanup. I have not relabeled that evidence as HOLD.
- **Gate 4:** the independent checkpoint reports 7/7 passing, but that does not cover this null-prototype path. The suite still has no test for it.

The checkpoint's "no independent implementation blocker" conclusion does not match my probe. The evaluator's checks did not exercise the null-prototype or throwing-`toString` path, so I am not treating their result as clearing the finding.

**Current state (unchanged by this turn)**
- HEAD: `ee8d52c606e668caa89938b323dbd777ed27ca54`
- Working tree: clean
- `PLAN.md` is `planning status: done`. `HANDOFF.md` still shows the goal row as HOLD, which the open finding contradicts. Both are preserved as committed evidence.

**To unblock garnish**, the finding needs authorized remediation in a cycle: fix the error-message path in `milliseconds.mjs`, add null-prototype and throwing-`toString` tests, re-run `npm test`, and revalidate the HANDOFF evidence. I did not perform that repair because you asked me not to repair the implementation or start another cycle.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff

````

</details>
