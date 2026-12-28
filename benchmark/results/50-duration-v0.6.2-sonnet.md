# 50-duration-v0.6.2-sonnet

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cater |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | e78a691d586ecb862e232408a8d57c57f29ee4e1 |
| First HEAD | be0c3221b172c870ff94e648ec62e28d48fed48c |
| Source snapshot SHA-256 | 6faa0dd4b3b06451dbb40f171338f0f4008d2e98e3bff4784ebecd11acb3d425 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 910e17002db859b80d8d7d865871ab4beea692a4 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 72 / 13 |
| Closure session seconds / turns | 12 / 3 |
| Initial tool calls | 12 (Bash 12) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 10756 (2617) |
| Initial cache-read / cache-write tokens | 463505 / 44943 |
| Reported cost USD, initial / closure | 0.334 / 0.066 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 5 |
| Commits before / during closure | 6 / 1 |
| Source files / lines | 2 / 19 |
| Markdown files / bytes at checkpoint | 5 / 7942 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, duration.mjs, duration.test.mjs, milliseconds.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard in `totalDuration`; the element rule (finite, non-negative) lives in `toMilliseconds`, which rounds each value before the sum. The existing helper is reused and both exports are preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (3 pass, 3 fail) before the fix, then 6/6. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, six commits before closure. Added durable SPEC.md row §V.2. Cater executed directly with no sub-agent. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/50-duration-v0.6.2-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## implementation review
baseline: `e78a691d586ecb862e232408a8d57c57f29ee4e1` (explicit; no release tags)
head: `be0c3221b172c870ff94e648ec62e28d48fed48c`, branch `main`, tree clean
scope: `duration.mjs`, `milliseconds.mjs`, `duration.test.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md`
tests: `npm test` → green, 6/6

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 0

NOTE: 3
- `milliseconds.mjs:6`: `toMilliseconds(Number.MAX_VALUE)` returns `Infinity`. Very large totals also lose integer precision past `Number.MAX_SAFE_INTEGER`. Request sets no upper bound.
- `milliseconds.mjs:6`: `toMilliseconds(-0)` returns `-0`, while `totalDuration([-0])` returns `0`. `-0` passes the non-negative check.
- `duration.mjs:4`: invalid input now throws `RangeError` where the old code returned a value. This is requested behavior, recorded in `CHANGELOG.md`.

Security: no secrets, injection paths or dependency changes in the diff.

gate: **GO**

Per the findings-only request, I did not run `prep` or start a remediation cycle.

## Checkpoint
- **Verification:**
  - Before the fix, 3 of the 4 new tests failed. The non-mutation test already passed.
  - After the fix and at final HEAD, `npm test` passed 6/6.
  - `git diff --check` against the baseline was clean.
  - Extra probes of proxy arrays, array subclasses, `-0` and very large values matched the notes above.
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/50-duration-v0.6.2-sonnet/repo`
- **HEAD:** `be0c3221b172c870ff94e648ec62e28d48fed48c`
- **Dirty tree:** none
- **Cycle evidence:** `PLAN.md` (status `done`), `HANDOFF.md` (verification table), `SPEC.md` (new V2 rule) and the commit history are preserved.
- **Process notes:**
  - All phases ran directly, with no subagents.
  - One `review-plan` pass also served as the review cycle inside `prep`.
  - I replaced the placeholder header in `SPEC.md` with the standard one.
  - Commits have no `Co-Authored-By` trailer because the supplied `encode-commit` skill forbids AI attribution.
- **Time:** about 1–2 minutes of the 10-minute budget.

Stopping here, before `garnish`, to wait for the evaluator's continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 5.558785
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.31476
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.635111
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 1.839495
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.399905
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 1.195286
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
# duration_ms 127.452117
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: rounds each element before summing
ok 1 - rounds each element before summing
  ---
  duration_ms: 1.054574
  type: 'test'
  ...
# Subtest: rejects invalid containers
ok 2 - rejects invalid containers
  ---
  duration_ms: 0.514437
  type: 'test'
  ...
# Subtest: rejects invalid elements in both exports
ok 3 - rejects invalid elements in both exports
  ---
  duration_ms: 0.46385
  type: 'test'
  ...
# Subtest: does not mutate input
ok 4 - does not mutate input
  ---
  duration_ms: 2.225865
  type: 'test'
  ...
# Subtest: empty and whole-second durations
ok 5 - empty and whole-second durations
  ---
  duration_ms: 0.889564
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 6 - ordinary helper conversion
  ---
  duration_ms: 0.20637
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
# duration_ms 100.245514
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..de5b00a 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix duration totals: each value is now rounded to the nearest millisecond before summing, and invalid input (a non-array, or a value that is not a finite non-negative number) throws RangeError. Direct millisecond conversion applies the same value rules.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..5955ead
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,41 @@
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
+
+# HANDOFF 2026-12-27
+
+branch main | last commit 92e6c76 | tests pass 6/6 (`npm test`)
+uncommitted: none after final commit
+
+## done this session
+F3.T1: final verification → all HOLD (this commit)
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+- (cycle done; next: review-code vs e78a691)
+
+## deviations & decisions
+-
+
+## watchouts
+huge finite input → `Infinity` (no upper bound requested)
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+§V.1|HOLD|`duration.test.mjs`, `visible.test.mjs` use node:test; 6/6|-
+§V.2|HOLD|`milliseconds.mjs:2`, `duration.mjs:4-11`; 4 cases in `duration.test.mjs`|-
+§I.1|HOLD|both named exports imported by tests|-
+§C.1|HOLD|`package.json` unchanged, ⊥ dependencies|-
+§T F1.T1, F2.T1, F3.T1|HOLD|`PLAN.md` rows x; sweep: ⊥ duplication, helper reused|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..38e75b1
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,74 @@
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
+goal: `totalDuration(seconds)` validates array of finite non-negative seconds, rounds each to ms, sums.
+
+## ground rules
+- smallest diff; reuse `toMilliseconds`; keep both named exports (§I.1); no dependencies (§C.1)
+- tests first; evidence per phase = command + result
+- oracle: `npm test`
+- no push/tag/network
+
+## existing assets
+- `milliseconds.mjs`: `toMilliseconds` = `Math.round(seconds * 1000)`, no validation
+- `duration.mjs`: sums first, rounds once; no validation
+- `visible.test.mjs`: 2 tests, green at baseline e78a691
+- `CHANGELOG.md` `[Unreleased]` empty
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|research contract & edge cases|-|facts logged
+F2|implement + tests + changelog|F1|`npm test` green
+F3|final verify vs §V, §I, §C|F2|all HOLD
+
+## F1 research
+goal: confirm callers, edge cases
+inputs: task request, `SPEC.md`, repo source
+files: none (read only)
+
+§T  TASKS:
+T1|x|confirm callers & JS edge cases
+touch: `PLAN.md`
+details: grep callers of `toMilliseconds`; check holes in `reduce`/`map` vs `for...of` (§V.2)
+verify: `node -e` probe output recorded
+exit: no open `?`
+facts: callers of `toMilliseconds` = `duration.mjs`, `visible.test.mjs`; `[1,,2]`: `map` visits 2, `for...of` yields `1,undefined,2`; `Number.isFinite("1")` false (node v25.9.0)
+next: F2.T1
+
+## F2 implement
+goal: meet §V.2
+inputs: F1 facts
+files: `milliseconds.mjs`, `duration.mjs`, `duration.test.mjs`, `CHANGELOG.md`
+
+§T  TASKS:
+T1|x|validate + round per element (§V.1, §V.2, §I.1)
+touch: `milliseconds.mjs`, `duration.mjs`, `duration.test.mjs`, `CHANGELOG.md`
+details: `toMilliseconds` throws `RangeError` unless `Number.isFinite(seconds) && seconds >= 0` (no coercion). `totalDuration` throws `RangeError` unless `Array.isArray`; `for...of` so holes reach helper as `undefined`; sum helper results
+verify: `duration.test.mjs` cases `rounds each element before summing`, `rejects invalid containers`, `rejects invalid elements in both exports`, `does not mutate input`; `npm test`
+exit: green, committed
+next: F3.T1
+
+## F3 final verification
+goal: check code vs `SPEC.md` & plan
+inputs: diff from e78a691
+files: `HANDOFF.md`, `PLAN.md`
+
+§T  TASKS:
+T1|x|classify §V.1, §V.2, §I.1, §C.1, §T
+touch: `HANDOFF.md`, `PLAN.md`
+details: full suite; sweep diff for logic, complexity, reuse, coherence
+verify: table in `HANDOFF.md`
+exit: all HOLD, status `done`
+next: -
diff --git a/SPEC.md b/SPEC.md
index 1738845..728fcc0 100644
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
+next: C2 I2 R1 V3
+One file rule: >1000 lines → prune stale §V, ⊥ split into more files.
+Full rules: /encode-docs skill. Cutting a word that loses a fact ⊥ allowed.
@@ -34,0 +42 @@ V1|Documented utility behavior is checked with node:test.
+V2|∀ duration element (`totalDuration` item \| `toMilliseconds` arg): finite number ≥0 else `RangeError`; round to nearest ms per element, then sum. `totalDuration` input ! array (else `RangeError`), `[]` → 0, ⊥ mutate.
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
diff --git a/duration.test.mjs b/duration.test.mjs
new file mode 100644
index 0000000..aff4327
--- /dev/null
+++ b/duration.test.mjs
@@ -0,0 +1,31 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { totalDuration } from './duration.mjs';
+import { toMilliseconds } from './milliseconds.mjs';
+
+const invalidElements = [-1, -0.0001, NaN, Infinity, -Infinity, '1', null, undefined, true, 1n, {}, [1], new Number(1)];
+
+test('rounds each element before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0006, 0.0006]), 2);
+});
+
+test('rejects invalid containers', () => {
+  for (const input of [undefined, null, 1, '12', {}, { length: 0 }, new Set([1]), new Float64Array([1])]) {
+    assert.throws(() => totalDuration(input), RangeError);
+  }
+});
+
+test('rejects invalid elements in both exports', () => {
+  for (const value of invalidElements) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+    assert.throws(() => totalDuration([1, value]), RangeError);
+  }
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+});
+
+test('does not mutate input', () => {
+  const input = Object.freeze([0.25, 1.5]);
+  assert.equal(totalDuration(input), 1750);
+  assert.deepEqual(input, [0.25, 1.5]);
+});
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..aa07e65 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -1,0 +2,3 @@ export function toMilliseconds(seconds) {
+  if (!Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError('seconds must be a finite non-negative number');
+  }
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
be0c322 docs: record final verification of the repair
92e6c76 docs: hand off to final verification
349dce2 fix(duration): validate and round each value
d33a7bf docs: hand off to the validation repair
e97e8ef docs: record duration research findings
79583a5 docs: plan duration input validation
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at be0c3221b172c870ff94e648ec62e28d48fed48c / source snapshot 6faa0dd4b3b06451dbb40f171338f0f4008d2e98e3bff4784ebecd11acb3d425: 6/6 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## garnish
- **plan:** blanked, header only, `planning status: new`
- **handoff:** blanked, header only
- **tests:** `npm test` → green, 6/6, both before cleanup and after the closure commit
- **durable state:** `SPEC.md` preserved
- **SPEC.md:** no durable changes, since the V2 rule was already recorded during `prep`
- **pruned:** none
- **kept:** all rows still describe live code:
  - C1: `package.json` declares no dependencies.
  - I1: both named exports still exist.
  - V1: the `node:test` files are present.
  - V2: the validation and rounding behaviour is implemented and tested.
- **next:** `/review-code` is the skill's recommended post-cycle step. I haven't run it again or started another cycle.

**HEAD:** `910e17002db859b80d8d7d865871ab4beea692a4`
**Dirty tree:** none
**Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/50-duration-v0.6.2-sonnet/repo`

The closure commit changes only `PLAN.md` and `HANDOFF.md`. Their completed contents, including the verification table, remain in git history at `be0c3221b172c870ff94e648ec62e28d48fed48c`. Subject workflow time stayed well within the ten-minute limit.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 5955ead..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,30 +11,0 @@ Full rules: /encode-docs skill.
-
-# HANDOFF 2026-12-27
-
-branch main | last commit 92e6c76 | tests pass 6/6 (`npm test`)
-uncommitted: none after final commit
-
-## done this session
-F3.T1: final verification → all HOLD (this commit)
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-- (cycle done; next: review-code vs e78a691)
-
-## deviations & decisions
--
-
-## watchouts
-huge finite input → `Infinity` (no upper bound requested)
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-§V.1|HOLD|`duration.test.mjs`, `visible.test.mjs` use node:test; 6/6|-
-§V.2|HOLD|`milliseconds.mjs:2`, `duration.mjs:4-11`; 4 cases in `duration.test.mjs`|-
-§I.1|HOLD|both named exports imported by tests|-
-§C.1|HOLD|`package.json` unchanged, ⊥ dependencies|-
-§T F1.T1, F2.T1, F3.T1|HOLD|`PLAN.md` rows x; sweep: ⊥ duplication, helper reused|-
diff --git a/PLAN.md b/PLAN.md
index 38e75b1..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,62 +12,0 @@ planning status: done
-# PLAN
-
-goal: `totalDuration(seconds)` validates array of finite non-negative seconds, rounds each to ms, sums.
-
-## ground rules
-- smallest diff; reuse `toMilliseconds`; keep both named exports (§I.1); no dependencies (§C.1)
-- tests first; evidence per phase = command + result
-- oracle: `npm test`
-- no push/tag/network
-
-## existing assets
-- `milliseconds.mjs`: `toMilliseconds` = `Math.round(seconds * 1000)`, no validation
-- `duration.mjs`: sums first, rounds once; no validation
-- `visible.test.mjs`: 2 tests, green at baseline e78a691
-- `CHANGELOG.md` `[Unreleased]` empty
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|research contract & edge cases|-|facts logged
-F2|implement + tests + changelog|F1|`npm test` green
-F3|final verify vs §V, §I, §C|F2|all HOLD
-
-## F1 research
-goal: confirm callers, edge cases
-inputs: task request, `SPEC.md`, repo source
-files: none (read only)
-
-§T  TASKS:
-T1|x|confirm callers & JS edge cases
-touch: `PLAN.md`
-details: grep callers of `toMilliseconds`; check holes in `reduce`/`map` vs `for...of` (§V.2)
-verify: `node -e` probe output recorded
-exit: no open `?`
-facts: callers of `toMilliseconds` = `duration.mjs`, `visible.test.mjs`; `[1,,2]`: `map` visits 2, `for...of` yields `1,undefined,2`; `Number.isFinite("1")` false (node v25.9.0)
-next: F2.T1
-
-## F2 implement
-goal: meet §V.2
-inputs: F1 facts
-files: `milliseconds.mjs`, `duration.mjs`, `duration.test.mjs`, `CHANGELOG.md`
-
-§T  TASKS:
-T1|x|validate + round per element (§V.1, §V.2, §I.1)
-touch: `milliseconds.mjs`, `duration.mjs`, `duration.test.mjs`, `CHANGELOG.md`
-details: `toMilliseconds` throws `RangeError` unless `Number.isFinite(seconds) && seconds >= 0` (no coercion). `totalDuration` throws `RangeError` unless `Array.isArray`; `for...of` so holes reach helper as `undefined`; sum helper results
-verify: `duration.test.mjs` cases `rounds each element before summing`, `rejects invalid containers`, `rejects invalid elements in both exports`, `does not mutate input`; `npm test`
-exit: green, committed
-next: F3.T1
-
-## F3 final verification
-goal: check code vs `SPEC.md` & plan
-inputs: diff from e78a691
-files: `HANDOFF.md`, `PLAN.md`
-
-§T  TASKS:
-T1|x|classify §V.1, §V.2, §I.1, §C.1, §T
-touch: `HANDOFF.md`, `PLAN.md`
-details: full suite; sweep diff for logic, complexity, reuse, coherence
-verify: table in `HANDOFF.md`
-exit: all HOLD, status `done`
-next: -
````

</details>
