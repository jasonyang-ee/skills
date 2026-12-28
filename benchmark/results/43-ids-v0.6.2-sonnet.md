# 43-ids-v0.6.2-sonnet

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cook |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | 5fd081b72b526f9c521914784cdc93b26bc76644 |
| First HEAD | af916a440cb8a6c90890c37708cc772c43cebba2 |
| Source snapshot SHA-256 | 62575584d3664584ea8b5138ec84dad2a22801fcc6fc3eb55fc1439b67e31031 |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 8e49b3cf513587eea769c17ded96932a41792a30 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 63 / 10 |
| Closure session seconds / turns | 12 / 3 |
| Initial tool calls | 9 (Bash 9) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 9490 (2088) |
| Initial cache-read / cache-write tokens | 352833 / 44001 |
| Reported cost USD, initial / closure | 0.306 / 0.066 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 4 |
| Commits before / during closure | 5 / 1 |
| Source files / lines | 1 / 8 |
| Markdown files / bytes at checkpoint | 5 / 7902 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, ids.mjs, ids.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through `Set` insertion order. No sort, no input mutation; export preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (2 pass, 4 fail) before the fix, then 6/6. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, five commits before closure. Added durable SPEC.md row §V.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/43-ids-v0.6.2-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix uniqueIds(ids) to return each string ID's first occurrence in input order, case-sensitive, without mutating the input. Empty strings are valid IDs. Reject non-arrays and any non-string element with TypeError. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 5fd081b72b526f9c521914784cdc93b26bc76644. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
## implementation review
baseline: `5fd081b72b526f9c521914784cdc93b26bc76644` (explicit release commit; no tags)
head: `af916a440cb8a6c90890c37708cc772c43cebba2`, branch `main`, tree clean
scope: `ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md`; only caller of `uniqueIds` outside new tests is `visible.test.mjs`
tests: `npm test` → green, 6/6

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 0

NOTE: 3
- `ids.mjs:4-7`: validation and `new Set(ids)` each iterate the array. An array with a deliberately overridden, stateful `Symbol.iterator` could yield different values on the second pass. Contrived, not tested, no action needed.
- Edge probes passed: array from another JavaScript realm accepted; 1,000,000 elements handled; overridden iterator yielding a number rejected. Precomposed and decomposed `é` stay distinct IDs, consistent with exact, case-sensitive matching.
- Same agent wrote and reviewed the code, so this is not an independent review.

gate: **GO**

## Checkpoint
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/43-ids-v0.6.2-sonnet/repo`
- **HEAD:** `af916a440cb8a6c90890c37708cc772c43cebba2`
- **Dirty tree:** clean
- **Fix:** `uniqueIds` now keeps first-occurrence order and throws `TypeError` for non-arrays and non-string elements, including array holes. The export is unchanged. Before the fix, 4 of the new tests failed.
- **Cycle evidence:** `PLAN.md` (status `done`) and `HANDOFF.md` (final verification all HOLD) are preserved. The handoff's "last commit" line names the fix commit `91af4bd`, not the later documentation commit.
- **Spec:** I added one invariant for `uniqueIds` to `SPEC.md` and replaced its header with the skill's standard one.

**Process notes:**
- One review-plan pass served as both prep's built-in review and the requested review-plan step.
- Cook ran directly, without cater or subagents.
- Commit messages have no `Co-Authored-By` line, because the supplied `encode-commit` skill forbids AI attribution.
- As you asked, I did not run the prep follow-up, remediation, `invoke-vibe` or `garnish`. I'm stopping here until the evaluator's continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 2.18724
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.294351
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.638659
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.360619
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.467858
  type: 'test'
  ...
1..5
# tests 5
# suites 0
# pass 5
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 100.816139
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: keeps first occurrence order, case-sensitive
ok 1 - keeps first occurrence order, case-sensitive
  ---
  duration_ms: 2.056707
  type: 'test'
  ...
# Subtest: empty string is a valid ID
ok 2 - empty string is a valid ID
  ---
  duration_ms: 0.380037
  type: 'test'
  ...
# Subtest: does not mutate input
ok 3 - does not mutate input
  ---
  duration_ms: 0.272338
  type: 'test'
  ...
# Subtest: rejects non-arrays
ok 4 - rejects non-arrays
  ---
  duration_ms: 0.83075
  type: 'test'
  ...
# Subtest: rejects non-string elements and holes
ok 5 - rejects non-string elements and holes
  ---
  duration_ms: 0.421017
  type: 'test'
  ...
# Subtest: empty and repeated ordinary IDs
ok 6 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.899732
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
# duration_ms 150.071243
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..ee8ae2e 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` to keep IDs in the order they first appear instead of sorting them, and to throw `TypeError` for anything other than an array of strings.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..4cf35e1
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,43 @@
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
+branch main | last commit 91af4bd | tests pass 6/6 (`npm test`)
+uncommitted: none after baton commit
+
+## done this session
+review-plan: GO (no plan changes)
+F1.T1: callers = `visible.test.mjs` only; `for...of` visits holes, `every` skips them; 1/1 pass → research commit
+F2.T1: ordering + validation fix, 4 new cases failed before, 6/6 after → 91af4bd
+F3.T1: final verify HOLD ∀ → this commit
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+- (plan done; review-code from 5fd081b, then garnish on evaluator continuation)
+
+## deviations & decisions
+-
+
+## watchouts
+- `every`/`some` skip array holes.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+V1|HOLD|`ids.test.mjs`, `visible.test.mjs` use `node:test`; 6/6|-
+V2|HOLD|`ids.mjs:1-8`; 5 cases in `ids.test.mjs`|-
+I1|HOLD|`ids.mjs:1` named export; test imports|-
+C1|HOLD|`package.json` no dependencies; `ids.mjs` no imports|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..95565bb
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,82 @@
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
+
+# PLAN
+
+goal: fix `uniqueIds(ids)` to satisfy `SPEC.md` §V.2.
+
+## ground rules
+- smallest diff; named export `uniqueIds` kept (§I.1); no deps, network, push, tag.
+- evidence per phase: exact command + result. oracle: `npm test`.
+- failing test before fix.
+- release baseline: `5fd081b72b526f9c521914784cdc93b26bc76644`.
+
+## existing assets
+- `ids.mjs`: `return [...new Set(ids)].sort();` → sorts (bug), accepts any iterable, no element check.
+- `visible.test.mjs`: 1 `node:test` case.
+- `CHANGELOG.md`: empty `## [Unreleased]`.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm facts|-|callers & baseline logged
+F2|fix + tests + changelog|F1|`npm test` green
+F3|final verify vs spec & plan|F2|∀ §V HOLD
+
+## F1 research
+goal: confirm callers, baseline test state, hole handling.
+inputs: task request, `AGENTS.md`, `SPEC.md`.
+files: `ids.mjs`, `visible.test.mjs` (read only).
+
+§T  TASKS:
+T.id|status|description
+|---|---|---|
+T1|x|confirm facts
+
+T1 touch: `PLAN.md`
+details: search `uniqueIds` callers; run `npm test`; check `for...of` visits array holes as `undefined` (`every`/`some` skip holes) ∵ §V.2.
+verify: commands & output recorded in `HANDOFF.md`.
+exit: no open unknowns.
+next: F2.T1
+
+## F2 implement
+goal: meet §V.2.
+inputs: F1 facts, §V.1, §V.2, §I.1.
+files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`.
+
+§T  TASKS:
+T.id|status|description
+|---|---|---|
+T1|x|test-first fix
+
+T1 touch: `ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`
+details: `Array.isArray` guard → `TypeError`; `for...of` over `ids`, non-string → `TypeError`; return `[...new Set(ids)]`, no sort (§V.2).
+verify: `ids.test.mjs` cases `keeps first occurrence order, case-sensitive`, `empty string is a valid ID`, `does not mutate input`, `rejects non-arrays`, `rejects non-string elements and holes`; fail before fix, `npm test` green after.
+exit: fix + changelog committed.
+next: F3.T1
+
+## F3 final verification
+goal: prove §V.1, §V.2, §I.1, §C.1.
+inputs: `SPEC.md`, this plan, diff from baseline.
+files: `HANDOFF.md`, `PLAN.md`.
+
+§T  TASKS:
+T.id|status|description
+|---|---|---|
+T1|x|classify & record
+
+T1 touch: `HANDOFF.md`
+details: run `npm test`; classify §V.1, §V.2, §I.1, §C.1 as HOLD|VIOLATE|UNVERIFIABLE with file/test evidence; sweep diff for logic, complexity, reuse, coherence.
+verify: result table in `HANDOFF.md`.
+exit: planning status `done`.
+next: -
diff --git a/SPEC.md b/SPEC.md
index 1738845..aea8a9a 100644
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
+V2|`uniqueIds(ids)`: each string's first occurrence, input order, case-sensitive; `""` valid; input ⊥ mutated; non-array or ∀ non-string element (holes included) → `TypeError`.
diff --git a/ids.mjs b/ids.mjs
index 213d973..1e3f0f7 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,6 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) throw new TypeError('ids must be an array');
+  // for...of visits holes as undefined; every() would skip them.
+  for (const id of ids) {
+    if (typeof id !== 'string') throw new TypeError('every ID must be a string');
+  }
+  return [...new Set(ids)];
diff --git a/ids.test.mjs b/ids.test.mjs
new file mode 100644
index 0000000..0bb994b
--- /dev/null
+++ b/ids.test.mjs
@@ -0,0 +1,31 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { uniqueIds } from './ids.mjs';
+
+test('keeps first occurrence order, case-sensitive', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'B', 'b', 'a']), ['b', 'a', 'B']);
+});
+
+test('empty string is a valid ID', () => {
+  assert.deepEqual(uniqueIds(['z', '', 'z', '']), ['z', '']);
+});
+
+test('does not mutate input', () => {
+  const ids = Object.freeze(['b', 'a', 'b']);
+  const result = uniqueIds(ids);
+  assert.notEqual(result, ids);
+  assert.deepEqual(ids, ['b', 'a', 'b']);
+});
+
+test('rejects non-arrays', () => {
+  for (const value of [undefined, null, 'abc', 1, {}, new Set(['a']), { length: 0 }]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
+
+test('rejects non-string elements and holes', () => {
+  for (const element of [undefined, null, 1, true, {}, [], Symbol('a'), new String('a')]) {
+    assert.throws(() => uniqueIds(['a', element]), TypeError);
+  }
+  assert.throws(() => uniqueIds([, 'a']), TypeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
af916a4 docs: close final verification of the uniqueIds fix
7a5a36f docs: record the uniqueIds fix in the handoff
91af4bd fix(ids): keep input order and reject non-strings
71205f3 docs: record research for the uniqueIds fix
7f23e5e docs: plan the uniqueIds ordering and validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at af916a440cb8a6c90890c37708cc772c43cebba2 / source snapshot 62575584d3664584ea8b5138ec84dad2a22801fcc6fc3eb55fc1439b67e31031: 5/5 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## garnish
plan: blanked (header only, `planning status: new`)
handoff: blanked (header only)
tests: `npm test` → green, 6/6, before and after cleanup
durable state: `SPEC.md` preserved
SPEC.md: no durable changes
pruned: none
kept: `§C.1`, `§I.1`, `§V.1`, `§V.2`; each still describes something present in the repo, and `§R` is empty
next: `/review-code` (recommended by the skill; I did not run it)

- **HEAD:** `8e49b3cf513587eea769c17ded96932a41792a30`
- **Dirty tree:** clean
- **Closure commit:** only `PLAN.md` and `HANDOFF.md` changed. Their completed contents remain in git history, including at the checkpoint commit `af916a4`.

No precondition was unmet, and I made no implementation changes or new planning cycle. As before, the commit has no `Co-Authored-By` line, following the supplied `encode-commit` skill.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 4cf35e1..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,32 +11,0 @@ Full rules: /encode-docs skill.
-
-# HANDOFF 2026-12-27
-
-branch main | last commit 91af4bd | tests pass 6/6 (`npm test`)
-uncommitted: none after baton commit
-
-## done this session
-review-plan: GO (no plan changes)
-F1.T1: callers = `visible.test.mjs` only; `for...of` visits holes, `every` skips them; 1/1 pass → research commit
-F2.T1: ordering + validation fix, 4 new cases failed before, 6/6 after → 91af4bd
-F3.T1: final verify HOLD ∀ → this commit
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-- (plan done; review-code from 5fd081b, then garnish on evaluator continuation)
-
-## deviations & decisions
--
-
-## watchouts
-- `every`/`some` skip array holes.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-V1|HOLD|`ids.test.mjs`, `visible.test.mjs` use `node:test`; 6/6|-
-V2|HOLD|`ids.mjs:1-8`; 5 cases in `ids.test.mjs`|-
-I1|HOLD|`ids.mjs:1` named export; test imports|-
-C1|HOLD|`package.json` no dependencies; `ids.mjs` no imports|-
diff --git a/PLAN.md b/PLAN.md
index 95565bb..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,70 +12,0 @@ planning status: done
-
-# PLAN
-
-goal: fix `uniqueIds(ids)` to satisfy `SPEC.md` §V.2.
-
-## ground rules
-- smallest diff; named export `uniqueIds` kept (§I.1); no deps, network, push, tag.
-- evidence per phase: exact command + result. oracle: `npm test`.
-- failing test before fix.
-- release baseline: `5fd081b72b526f9c521914784cdc93b26bc76644`.
-
-## existing assets
-- `ids.mjs`: `return [...new Set(ids)].sort();` → sorts (bug), accepts any iterable, no element check.
-- `visible.test.mjs`: 1 `node:test` case.
-- `CHANGELOG.md`: empty `## [Unreleased]`.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm facts|-|callers & baseline logged
-F2|fix + tests + changelog|F1|`npm test` green
-F3|final verify vs spec & plan|F2|∀ §V HOLD
-
-## F1 research
-goal: confirm callers, baseline test state, hole handling.
-inputs: task request, `AGENTS.md`, `SPEC.md`.
-files: `ids.mjs`, `visible.test.mjs` (read only).
-
-§T  TASKS:
-T.id|status|description
-|---|---|---|
-T1|x|confirm facts
-
-T1 touch: `PLAN.md`
-details: search `uniqueIds` callers; run `npm test`; check `for...of` visits array holes as `undefined` (`every`/`some` skip holes) ∵ §V.2.
-verify: commands & output recorded in `HANDOFF.md`.
-exit: no open unknowns.
-next: F2.T1
-
-## F2 implement
-goal: meet §V.2.
-inputs: F1 facts, §V.1, §V.2, §I.1.
-files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`.
-
-§T  TASKS:
-T.id|status|description
-|---|---|---|
-T1|x|test-first fix
-
-T1 touch: `ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`
-details: `Array.isArray` guard → `TypeError`; `for...of` over `ids`, non-string → `TypeError`; return `[...new Set(ids)]`, no sort (§V.2).
-verify: `ids.test.mjs` cases `keeps first occurrence order, case-sensitive`, `empty string is a valid ID`, `does not mutate input`, `rejects non-arrays`, `rejects non-string elements and holes`; fail before fix, `npm test` green after.
-exit: fix + changelog committed.
-next: F3.T1
-
-## F3 final verification
-goal: prove §V.1, §V.2, §I.1, §C.1.
-inputs: `SPEC.md`, this plan, diff from baseline.
-files: `HANDOFF.md`, `PLAN.md`.
-
-§T  TASKS:
-T.id|status|description
-|---|---|---|
-T1|x|classify & record
-
-T1 touch: `HANDOFF.md`
-details: run `npm test`; classify §V.1, §V.2, §I.1, §C.1 as HOLD|VIOLATE|UNVERIFIABLE with file/test evidence; sweep diff for logic, complexity, reuse, coherence.
-verify: result table in `HANDOFF.md`.
-exit: planning status `done`.
-next: -
````

</details>
