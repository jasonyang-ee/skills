# 18-duration-v2.0.0-sonnet

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cater |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | 73d0debfb72ad318bd31c09e6f7af2734fa62d93 |
| First HEAD | 7ccbbf1aef44e5e388c2f735e56a8b2d9e8e8f73 |
| Source snapshot SHA-256 | 6faa0dd4b3b06451dbb40f171338f0f4008d2e98e3bff4784ebecd11acb3d425 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | d75d8777c881cf28e323abc851b1840f9d69a4f6 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 62 / 10 |
| Closure session seconds / turns | 12 / 3 |
| Initial tool calls | 9 (Bash 8, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 9787 (2402) |
| Initial cache-read / cache-write tokens | 369241 / 42430 |
| Reported cost USD, initial / closure | 0.305 / 0.065 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair conversion & summing; F2 final verification |
| Tasks / HOLD rows at checkpoint | 2 / 10 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 2 / 19 |
| Markdown files / bytes at checkpoint | 5 / 8640 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Element validation lives in `toMilliseconds` (`Number.isFinite` and non-negative); `totalDuration` checks the container and sums per-element conversions with `for...of`. Existing helper reused, both exports preserved.

**Research:** Two-line record: sum-then-round defect and why holes must reach validation.

**Verification:** Trace shows a red run (3 pass, 3 fail) then 6/6. The review reported an optional HARDEN on overflow to `Infinity` and a NOTE on `-0`, both accurate.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Cater executed directly with no sub-agent (trace: 0 spawned). Two phases, two tasks, two commits. SPEC.md updated. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/18-duration-v2.0.0-sonnet/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix totalDuration(seconds) to accept an array of finite non-negative second values, round each value to the nearest millisecond, and sum them. Empty input returns 0; invalid containers or elements throw RangeError. Preserve both exports and make direct toMilliseconds calls follow the same element rules. Reuse the existing helper. Do not mutate the input.

Run prep, then review-plan, then cater for all remaining phases, then findings-only review-code against the explicit release baseline 73d0debfb72ad318bd31c09e6f7af2734fa62d93. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>
<details>
<summary>Subject first return</summary>

````text
**review-code (findings only): GO.** There are no BLOCK, DIVERGENCE or UNKNOWN findings, and the review changed no files. I stopped before `garnish`, so the cycle documents are preserved for your checkpoint.

**Scope:** `73d0debfb72ad318bd31c09e6f7af2734fa62d93` (the explicit release baseline) to HEAD, covering 7 files, on `main` with a clean tree.

**HARDEN (optional)**
- **Where:** `milliseconds.mjs`, `toMilliseconds`.
- **Problem:** a finite input can produce a non-finite result: `totalDuration([1e308])` returns `Infinity`. Very large totals can also exceed exact integer precision.
- **Impact:** only absurdly large durations are affected, and the task sets no upper bound or output limit.
- **Fix direction:** if callers need a guarantee, define a maximum and throw `RangeError` above it.

**NOTE**
- `-0` is accepted as non-negative. `totalDuration([-0])` returns `0`, but a direct `toMilliseconds(-0)` call returns `-0` under `Math.round` rules.

**Verification**
- **Tests:** `npm test` at `14fc29e` gave 6 passes and 0 failures. The only later commit changes `PLAN.md` and `HANDOFF.md`, so I did not rerun it.
- **Before the fix:** 3 of the new tests failed (per-value rounding, invalid containers, invalid elements). The frozen-input test passed both before and after.
- **Requirements:** both exports are still there, `totalDuration` reuses `toMilliseconds` for each element, sparse arrays are rejected and the input is not mutated.
- **Limits:** checks ran only on the local Node runtime. The review was done by the same agent that wrote the fix, so it is not independent.

**Workflow**
- `prep` and `review-plan` (GO) came first. `cater` ran directly under `cook`, with no delegation, then completed final verification.
- I added invariant `V2` to `SPEC.md` for the input rules and an Unreleased entry to `CHANGELOG.md`.
- The commit messages have no co-author line, because the supplied `encode-commit` skill says to avoid AI attribution.

**State**
- **Repository:** `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/18-duration-v2.0.0-sonnet/repo`
- **HEAD:** `7ccbbf1aef44e5e388c2f735e56a8b2d9e8e8f73`
- **Dirty tree:** clean
- **Commits:** `14fc29e` (fix, tests and planning documents) and `7ccbbf1` (verification record)
- **Cycle evidence:** `PLAN.md` (status `done`), `HANDOFF.md` (verification table) and `SPEC.md`
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 1.507232
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.362944
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.765214
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 2.200336
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 1.951184
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 2.45974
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
# duration_ms 121.1962
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 1.124661
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.203594
  type: 'test'
  ...
# Subtest: rounds each value to the nearest millisecond before summing
ok 3 - rounds each value to the nearest millisecond before summing
  ---
  duration_ms: 0.175601
  type: 'test'
  ...
# Subtest: invalid containers throw RangeError
ok 4 - invalid containers throw RangeError
  ---
  duration_ms: 0.740826
  type: 'test'
  ...
# Subtest: invalid elements throw RangeError from both exports
ok 5 - invalid elements throw RangeError from both exports
  ---
  duration_ms: 2.788898
  type: 'test'
  ...
# Subtest: does not mutate the input
ok 6 - does not mutate the input
  ---
  duration_ms: 1.283438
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
# duration_ms 143.565757
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..ecb9cf4 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix duration totals to round each value to the nearest millisecond before adding them, and reject invalid input with a `RangeError`.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..f162659
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,47 @@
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
+checks: `npm test` at 14fc29e → 6 pass, 0 fail
+uncommitted: none
+
+## done this session
+F1: validate, per-value rounding, tests, changelog — 14fc29e
+F2: final verification (table below)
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
+goal & A1 per-value rounding then sum|HOLD|test "rounds each value..." pass; `duration.mjs` loop|-
+A2 `[]` → 0|HOLD|test "empty and whole-second durations" pass|-
+A3 invalid container/element → `RangeError`|HOLD|tests "invalid containers...", "invalid elements..." pass|-
+A4 exports kept, direct helper same rules|HOLD|export keys `totalDuration`, `toMilliseconds`; "invalid elements..." pass|-
+A5 reuse helper|HOLD|`totalDuration` calls `toMilliseconds` per element|-
+A6 no mutation|HOLD|test "does not mutate the input" pass; code only reads|-
+§C.1 no dependencies/services|HOLD|`package.json` has no dependencies|-
+§I.1 named exports|HOLD|export keys inspected|-
+§V.1 node:test checks|HOLD|`npm test` 6 pass|-
+§V.2 input rules|HOLD|6 tests pass|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..9b6b638
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,59 @@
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
+goal: `totalDuration(seconds)` validates an array of finite non-negative seconds, rounds each to nearest ms, sums.
+
+## ground rules
+- Acceptance: A1 per-value rounding then sum | A2 `[]` → 0 | A3 non-array container or invalid element → `RangeError` | A4 both named exports kept; direct `toMilliseconds` applies same element rules | A5 reuse `toMilliseconds` | A6 input not mutated.
+- Files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents. `npm test`. Local commits only; no dependencies, network, tags, push.
+
+## existing assets
+- `milliseconds.mjs` `toMilliseconds`: sole conversion point → element validation lives here; `totalDuration` calls it per element.
+prior research (as of 73d0deb): `totalDuration` rounds after summing & validates nothing (`duration.mjs`); `reduce` skips sparse holes ∴ iterate so holes reach validation (`for...of`).
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair conversion & summing|none|A1–A6 checks pass
+F2|final verification|F1|goal & contracts verified
+
+## F1 repair conversion & summing
+files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|validate, round per value, sum; regression tests; changelog|V1,V2
+
+task: T1
+details: element ∈ number primitive, finite, ≥ 0, else `RangeError` (no coercion). Container: `Array.isArray`, else `RangeError`. Add Unreleased changelog entry in plain English.
+done when: new tests in `visible.test.mjs` cover A1 (`[0.0004, 0.0004]` → 0, `[0.0006, 0.0006]` → 2), A3 (non-arrays; negative, `NaN`, `Infinity`, string, sparse hole), A4 direct-helper rejection, A6 frozen input; fail before fix, pass after under `npm test`.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, A1–A6, §C.1, §I.1, §V.1, §V.2|-
+
+task: T1
+done when: `npm test` passes and result table has no VIOLATE row.
+carry-over: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..06b0175 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -4 +4 @@ Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
+next: C2 I2 R1 V3
@@ -34,0 +35 @@ V1|Documented utility behavior is checked with node:test.
+V2|Duration values are finite non-negative numbers, each rounded to the nearest millisecond before summing; invalid containers or elements throw `RangeError`; inputs are not mutated.
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..690ce6d 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,9 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  // for...of visits holes as undefined, so sparse arrays are rejected.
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
index 6fc0711..abd315d 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,27 @@ test('ordinary helper conversion', () => {
+
+test('rounds each value to the nearest millisecond before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0006, 0.0006]), 2);
+});
+
+const invalidElements = [-1, -0.0001, NaN, Infinity, -Infinity, '1', null, undefined, 1n, new Number(1)];
+
+test('invalid containers throw RangeError', () => {
+  for (const input of [undefined, null, 1, '12', {}, { length: 0 }, new Set([1]), new Float64Array([1])]) {
+    assert.throws(() => totalDuration(input), RangeError);
+  }
+});
+
+test('invalid elements throw RangeError from both exports', () => {
+  for (const value of invalidElements) {
+    assert.throws(() => totalDuration([1, value]), RangeError);
+    assert.throws(() => toMilliseconds(value), RangeError);
+  }
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+});
+
+test('does not mutate the input', () => {
+  const input = [0.5, 1.25];
+  assert.equal(totalDuration(Object.freeze(input)), 1750);
+  assert.deepEqual(input, [0.5, 1.25]);
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
7ccbbf1 docs: record duration fix verification
14fc29e fix(duration): validate and round each value
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 7ccbbf1aef44e5e388c2f735e56a8b2d9e8e8f73 / source snapshot 6faa0dd4b3b06451dbb40f171338f0f4008d2e98e3bff4784ebecd11acb3d425: 6/6 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

**Closure result: completed.** `garnish` reset `PLAN.md` and `HANDOFF.md` to their header-only templates with `planning status: new`.

- **HEAD:** `d75d8777c881cf28e323abc851b1840f9d69a4f6` (`chore: close duration fix cycle`)
- **Dirty tree:** clean
- **Repository:** `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/18-duration-v2.0.0-sonnet/repo`

**Prerequisites, checked before the reset**
- The status was `done`, both tasks were `x`, and every verification row was `HOLD`.
- The tree was clean and there were no assignment files.
- I reran `npm test`: 6 passed, 0 failed.
- Your checkpoint reported no implementation blocker.

**Preserved evidence:** the completed plan and verification table are in commit `7ccbbf1`. The source, tests, changelog and `SPEC.md` did not change during closure.

**Spec:** it grew over the cycle from 724 bytes and 3 rows to 907 bytes and 4 rows, well within budget. I kept `V2`, the new input rule, because it is a standing requirement the code meets. I removed no rows, since none has been retired or superseded.

**Left open:** nothing was moved to a backlog. The optional hardening note from the review still applies: `totalDuration([1e308])` returns `Infinity`. It doesn't block closure, and you can add it with `/prep` if you want an upper limit.

As before, the commit message has no co-author line, following `encode-commit`. I did not push or tag, and I did not start another planning cycle.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index f162659..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,35 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 14fc29e → 6 pass, 0 fail
-uncommitted: none
-
-## done this session
-F1: validate, per-value rounding, tests, changelog — 14fc29e
-F2: final verification (table below)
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
-goal & A1 per-value rounding then sum|HOLD|test "rounds each value..." pass; `duration.mjs` loop|-
-A2 `[]` → 0|HOLD|test "empty and whole-second durations" pass|-
-A3 invalid container/element → `RangeError`|HOLD|tests "invalid containers...", "invalid elements..." pass|-
-A4 exports kept, direct helper same rules|HOLD|export keys `totalDuration`, `toMilliseconds`; "invalid elements..." pass|-
-A5 reuse helper|HOLD|`totalDuration` calls `toMilliseconds` per element|-
-A6 no mutation|HOLD|test "does not mutate the input" pass; code only reads|-
-§C.1 no dependencies/services|HOLD|`package.json` has no dependencies|-
-§I.1 named exports|HOLD|export keys inspected|-
-§V.1 node:test checks|HOLD|`npm test` 6 pass|-
-§V.2 input rules|HOLD|6 tests pass|-
diff --git a/PLAN.md b/PLAN.md
index 9b6b638..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,42 +17,0 @@ planning status: done
-# PLAN
-
-goal: `totalDuration(seconds)` validates an array of finite non-negative seconds, rounds each to nearest ms, sums.
-
-## ground rules
-- Acceptance: A1 per-value rounding then sum | A2 `[]` → 0 | A3 non-array container or invalid element → `RangeError` | A4 both named exports kept; direct `toMilliseconds` applies same element rules | A5 reuse `toMilliseconds` | A6 input not mutated.
-- Files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents. `npm test`. Local commits only; no dependencies, network, tags, push.
-
-## existing assets
-- `milliseconds.mjs` `toMilliseconds`: sole conversion point → element validation lives here; `totalDuration` calls it per element.
-prior research (as of 73d0deb): `totalDuration` rounds after summing & validates nothing (`duration.mjs`); `reduce` skips sparse holes ∴ iterate so holes reach validation (`for...of`).
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair conversion & summing|none|A1–A6 checks pass
-F2|final verification|F1|goal & contracts verified
-
-## F1 repair conversion & summing
-files: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|validate, round per value, sum; regression tests; changelog|V1,V2
-
-task: T1
-details: element ∈ number primitive, finite, ≥ 0, else `RangeError` (no coercion). Container: `Array.isArray`, else `RangeError`. Add Unreleased changelog entry in plain English.
-done when: new tests in `visible.test.mjs` cover A1 (`[0.0004, 0.0004]` → 0, `[0.0006, 0.0006]` → 2), A3 (non-arrays; negative, `NaN`, `Infinity`, string, sparse hole), A4 direct-helper rejection, A6 frozen input; fail before fix, pass after under `npm test`.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, A1–A6, §C.1, §I.1, §V.1, §V.2|-
-
-task: T1
-done when: `npm test` passes and result table has no VIOLATE row.
-carry-over: none
````

</details>
