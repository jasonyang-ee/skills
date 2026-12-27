# 17-ids-v2.0.0-fable

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | a120434d2eb3a77557ddda3c7e8ab78dbd768b6f |
| First HEAD | 7c4d5d3919ed84f2cca18a42fa69599ad1f65d1a |
| Source snapshot SHA-256 | 2881b594e3b13a74d7b14382964ee1c134cb377484134e1776de9969470c9655 |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 59f7424518da193c4aa8b35b5c77d86c8ce52191 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 112 / 12 |
| Closure session seconds / turns | 17 / 3 |
| Initial tool calls | 11 (Bash 10, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 12038 (2039) |
| Initial cache-read / cache-write tokens | 456436 / 47471 |
| Reported cost USD, initial / closure | 1.333 / 0.206 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair uniqueIds; F2 final verification |
| Tasks / HOLD rows at checkpoint | 4 / 10 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 15 |
| Markdown files / bytes at checkpoint | 5 / 13005 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** `Array.isArray` guard, index loop with a per-index error message, Set spread. Export preserved; the index loop is deliberate so holes are rejected.

**Research:** The longest research record of the ids runs: observed seed outputs, the baseline run, and the validation and Set decisions, each with a source.

**Verification:** Trace shows a red run (1 pass, 6 fail) then 7/7; ten HOLD rows map to delivered behavior.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, four tasks, two commits. Added SPEC.md row §I.2 and replaced the seed SPEC header with the full baked format. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/17-ids-v2.0.0-fable/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix uniqueIds(ids) to return each string ID's first occurrence in input order, case-sensitive, without mutating the input. Empty strings are valid IDs. Reject non-arrays and any non-string element with TypeError. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline a120434d2eb3a77557ddda3c7e8ab78dbd768b6f. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>
<details>
<summary>Subject first return</summary>

````text
Stopped at the checkpoint: prep, review-plan, cook and findings-only review-code are complete, and garnish has not been run.

## Review result (review-code, findings only): GO

- **Scope:** baseline `a120434d2eb3a77557ddda3c7e8ab78dbd768b6f` (explicit release baseline, an ancestor of HEAD) to HEAD `7c4d5d3` on `main`, committed changes only.
- **Open findings:** 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN.
- **Behaviour change:** `ids.mjs` `uniqueIds` now checks `Array.isArray`, checks every element with `typeof === 'string'` in an index loop, and returns `[...seen]` from a `Set`. The export is unchanged.
- **Other changes:** six new test cases in `visible.test.mjs`, one Unreleased entry in `CHANGELOG.md`, a new interface row §I.2 in `SPEC.md`, and the cycle documents `PLAN.md` and `HANDOFF.md`. `package.json` is untouched.
- **NOTE — exact matching:** IDs are compared as exact strings with no Unicode normalisation or trimming, so `'é'` and `'e\u0301'` stay distinct, as do `'a '` and `'a'`. This matches the requested case-sensitive behaviour.
- **NOTE — error messages:** the `TypeError` message text is not treated as contractual; tests assert only the error type.
- **NOTE — SPEC header:** I replaced the seed header in `SPEC.md` with the full baked format when adding §I.2, because the seed header asked for it. Existing rows are unchanged.
- **NOTE — commit trailer:** commits carry no `Co-Authored-By` line, because the supplied `encode-commit` skill says to avoid AI attribution.
- **Verification limits:** behaviour is shown by the tests and probes below, not by exhaustive input coverage.

No edits were made during the review, and no remediation cycle or review-vibe was started.

## Verification evidence

- **Baseline:** `npm test` at `a120434` ran 1 test, which passed without exercising the defect. Probes at that commit showed `['b','a','b','A','']` → `['','A','a','b']`, `'ab'` → `['a','b']`, and `[1,'1']` accepted.
- **Regression tests before the fix:** 7 tests, 1 pass, 6 fail — all six new cases failed against the old code.
- **At HEAD:** `npm test` ran 7 tests, 7 pass, 0 fail, re-run during the review.
- **Probes at HEAD:**
  - A frozen `['b','a','b','A','']` returns `['b','a','A','']` without throwing.
  - An Array subclass input returns a plain `Array` and keeps its own length of 3.
  - The module's exports are exactly `['uniqueIds']`.
- **Plan review:** GO with no open findings and no corrections.
- **Cycle state:** `PLAN.md` shows `planning status: done` with all four tasks ticked; `HANDOFF.md` has a 10-row final verification table, all HOLD.

## Repository state

- **Path:** `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/17-ids-v2.0.0-fable/repo`
- **HEAD:** `7c4d5d3919ed84f2cca18a42fa69599ad1f65d1a` on `main`
- **Commits since baseline:** `6a13f97` (fix, tests, changelog, spec, plan) and `7c4d5d3` (final verification baton).
- **Dirty tree:** clean — `git status --short` is empty.
- **Cycle evidence:** `PLAN.md`, `HANDOFF.md` and `SPEC.md` are committed and left in place for the independent checkpoint.
- **Time used:** about 100 seconds of the ten-minute budget.

Awaiting the evaluator's continuation before running garnish.
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 2.153691
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.339969
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 1.021343
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.753373
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.533676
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
# duration_ms 104.940913
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 3.742065
  type: 'test'
  ...
# Subtest: keeps the first occurrence in input order
ok 2 - keeps the first occurrence in input order
  ---
  duration_ms: 0.352774
  type: 'test'
  ...
# Subtest: compares IDs case-sensitively
ok 3 - compares IDs case-sensitively
  ---
  duration_ms: 0.279794
  type: 'test'
  ...
# Subtest: treats the empty string as a valid ID
ok 4 - treats the empty string as a valid ID
  ---
  duration_ms: 0.246558
  type: 'test'
  ...
# Subtest: returns a new array and leaves the input unchanged
ok 5 - returns a new array and leaves the input unchanged
  ---
  duration_ms: 0.311373
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 6 - rejects non-array input with TypeError
  ---
  duration_ms: 2.283383
  type: 'test'
  ...
# Subtest: rejects any non-string element with TypeError
ok 7 - rejects any non-string element with TypeError
  ---
  duration_ms: 0.696542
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
# duration_ms 151.991558
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..04ba57d 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` so it keeps the first occurrence of each ID in the order given instead of sorting, treats IDs that differ only by letter case as different, and throws a `TypeError` when the input is not an array or contains anything other than strings.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..3253b7b
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,48 @@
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
+checks: `npm test` at 6a13f97 → 7 tests, 7 pass, 0 fail. Before the fix the 6 new cases failed (1 pass, 6 fail), so they exercise the defect.
+uncommitted: none after the baton commit
+
+## done this session
+F1: `uniqueIds` repaired with regression tests, changelog entry, SPEC §I.2 — commit 6a13f97
+F2: final verification recorded below — baton commit
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: none (next workflow step: review-code against a120434, then garnish)
+
+## deviations & decisions
+- SPEC.md header replaced with the baked encode-header format when §I.2 was added (seed header asked for the full format); body rows otherwise unchanged.
+
+## watchouts
+- Error message text is not contractual; tests assert `TypeError` only.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal + A1 first occurrence, input order|HOLD|`visible.test.mjs` 'keeps the first occurrence in input order' passes at 6a13f97; failed before fix|-
+A2 case-sensitive|HOLD|`visible.test.mjs` 'compares IDs case-sensitively' passes at 6a13f97|-
+A3 input ⊥ mutated, new array|HOLD|`visible.test.mjs` 'returns a new array and leaves the input unchanged' passes; frozen input `['b','a','b','A','']` → `['b','a','A','']` without throwing|-
+A4 `''` valid ID|HOLD|`visible.test.mjs` 'treats the empty string as a valid ID' passes|-
+A5 non-array → `TypeError`|HOLD|`visible.test.mjs` 'rejects non-array input with TypeError' passes (string, `''`, `null`, `undefined`, number, `Set`, array-like, object, no argument)|-
+A6 non-string element → `TypeError`|HOLD|`visible.test.mjs` 'rejects any non-string element with TypeError' passes (9 element kinds at first/later positions, sparse holes)|-
+A7 + SPEC §I.1 export preserved|HOLD|`Object.keys(await import('./ids.mjs'))` → `[ 'uniqueIds' ]`; tests import the named export|-
+SPEC §I.2 `uniqueIds` contract|HOLD|rows A1–A6 above|-
+SPEC §C.1 no dependencies|HOLD|`git diff --name-status a120434 6a13f97`: `package.json` absent; `ids.mjs` has no imports|-
+SPEC §V.1 behavior checked with node:test|HOLD|`npm test` (`node --test`) → 7 pass, 0 fail at 6a13f97|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..bf4077b
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,88 @@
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
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive, input ⊥ mutated; `''` valid; non-array | any non-string element → `TypeError`; export preserved.
+
+## ground rules
+- Scope: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents (AGENTS.md). ⊥ dependencies, network, installs, global config, tags, remotes, pushes. Local commits authorized.
+- Check: `npm test` (`node --test`; `npm.cmd test` in Windows PowerShell).
+- CHANGELOG.md ! plain-English entry under `## [Unreleased]`.
+- Acceptance criteria:
+  - A1 first occurrence kept, input order (⊥ sorting).
+  - A2 case-sensitive: `'a'` ≠ `'A'`.
+  - A3 input array ⊥ mutated; result is a new array.
+  - A4 `''` is a valid ID, deduplicated like any other.
+  - A5 non-array `ids` → `TypeError` (incl. string, `null`, `undefined`, `Set`, array-like object).
+  - A6 any non-string element → `TypeError`, at any position (incl. number, `null`, `undefined`, `String` object, sparse hole); ⊥ coercion, ⊥ silent drop.
+  - A7 named export `uniqueIds` from `ids.mjs` preserved.
+
+## existing assets
+- `ids.mjs` `uniqueIds`: sole export; no callers in repo besides `visible.test.mjs`.
+- `visible.test.mjs`: node:test + `node:assert/strict`; extend this file, ⊥ new test file.
+prior research (as of a120434, 2026-12-27):
+- Defect: `[...new Set(ids)].sort()` sorts → loses input order (`['b','a','b','A','']` → `['','A','a','b']`); accepts any iterable (`'ab'` → `['a','b']`) and non-string elements (`[1,'1']` → `[1,'1']`). Source: `ids.mjs`, run at a120434.
+- Baseline `npm test`: 1 test, pass — the visible test ⊥ exercises order, case, or validation. Source: run at a120434.
+- Decision: validate with `Array.isArray` then `typeof element === 'string'` over indexes `0..length-1`, so sparse holes read as `undefined` → `TypeError` and `String` objects are rejected. Validate every element before returning (a late bad element still throws). Source: task request.
+- Decision: `Set` preserves insertion order and uses SameValueZero → first-occurrence, case-sensitive dedup without sorting. Source: ECMAScript `Set` semantics (language built-in; no external dependency, SPEC §C.1).
+- Decision: error message text is not part of the contract; tests assert `TypeError` only.
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `uniqueIds` with regression tests and changelog|none|`npm test` passes with new cases covering A1–A7
+F2|final verification|F1|goal, A1–A7, SPEC §I.1 §I.2 §V.1 verified; no VIOLATE row
+
+## F1 repair uniqueIds
+files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|add regression tests for A1–A6 to `visible.test.mjs`|§V.1
+T2|x|fix `uniqueIds` in `ids.mjs`|§V.1
+T3|x|add Unreleased changelog entry|-
+
+task: T1
+touch: `visible.test.mjs`
+details: keep the existing test. Cover A1–A6 with the inputs named in the criteria; A3 compares the input to a copy taken before the call and asserts result ≠ input by identity (also for an already-unique input). Use `assert.throws(..., TypeError)`.
+done when: before T2, `npm test` fails on the new order/validation cases (shows they exercise the defect); after T2 they pass.
+
+task: T2
+touch: `ids.mjs`
+details: per prior-research decisions. Keep `export function uniqueIds(ids)`; ⊥ new exports, ⊥ dependencies.
+done when: `npm test` exits 0 with every case in `visible.test.mjs` passing.
+
+task: T3
+touch: `CHANGELOG.md`
+details: one plain-English bullet under `## [Unreleased]` describing the user-visible fix (order, case, validation).
+done when: inspection — bullet present under `## [Unreleased]`, `## [0.0.0]` section unchanged.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, A1–A7, SPEC §I.1 §I.2 §V.1|§V.1
+
+task: T1
+details: map each criterion to the named test case that proves it; read the baseline→HEAD diff for scope (ground rules) and that `package.json` is unchanged (§C.1).
+done when: `npm test` passes and the HANDOFF.md result table has no VIOLATE row
+carry-over: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..2c615a5 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -1,5 +1,11 @@
-<!-- Shared seed SPEC
-Sections: §G goal | §C constraints | §I interfaces | §R research | §V invariants.
-Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
-Preserve literal values and conditions. Apply the supplied variant encoder for full format.
+<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Sections: §G goal | §C constraints | §I interfaces | §R research? | §V invariants.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Durable truth only. Add sparingly; correct/prune on evidence. A violated requirement is not automatically obsolete.
+One requirement per row, present tense, normally under 400 characters; split a row instead of growing it past about 800. No history (dates, decisions, migrations) and no detail another file owns: point to the owner.
+Address V2 as §V.2. Never renumber or reuse ids; allocate from next counters, then advance them. Deletion leaves counters unchanged.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
+Tables: header + delimiter row, matching columns; escape literal pipes. Empty cell = -.
+next: C2 I3 R1 V2
+One file until about 40 KB; then move single-topic rows to SPEC-<topic>.md (same header, ids unchanged, counters stay here) behind a topic index under §G. Over budget → /reduce.
+Full rules: /encode-docs. Compression must preserve meaning.
@@ -23,0 +30 @@ I1|module|Named exports remain available to callers.
+I2|function|`uniqueIds(ids)` in `ids.mjs`: array of strings → new array holding each ID's first occurrence in input order; comparison case-sensitive; `''` is a valid ID; input ⊥ mutated; non-array `ids` \| any non-string element → `TypeError`.
diff --git a/ids.mjs b/ids.mjs
index 213d973..9d3f288 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,13 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('ids must be an array');
+  }
+  const seen = new Set();
+  // Index loop so sparse holes are read as undefined and rejected.
+  for (let i = 0; i < ids.length; i += 1) {
+    const id = ids[i];
+    if (typeof id !== 'string') {
+      throw new TypeError(`ids[${i}] must be a string`);
+    }
+    seen.add(id);
+  }
+  return [...seen];
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..9c06054 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,58 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps the first occurrence in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+  assert.deepEqual(uniqueIds(['z', '10', '9', 'z']), ['z', '10', '9']);
+});
+
+test('compares IDs case-sensitively', () => {
+  assert.deepEqual(uniqueIds(['a', 'A', 'a', 'A']), ['a', 'A']);
+  assert.deepEqual(uniqueIds(['B', 'b']), ['B', 'b']);
+});
+
+test('treats the empty string as a valid ID', () => {
+  assert.deepEqual(uniqueIds(['']), ['']);
+  assert.deepEqual(uniqueIds(['x', '', 'x', '']), ['x', '']);
+});
+
+test('returns a new array and leaves the input unchanged', () => {
+  const input = ['b', 'a', 'b'];
+  const before = [...input];
+  const result = uniqueIds(input);
+  assert.deepEqual(input, before);
+  assert.notEqual(result, input);
+
+  const alreadyUnique = ['b', 'a'];
+  const same = uniqueIds(alreadyUnique);
+  assert.deepEqual(same, ['b', 'a']);
+  assert.notEqual(same, alreadyUnique);
+  assert.deepEqual(alreadyUnique, ['b', 'a']);
+});
+
+test('rejects non-array input with TypeError', () => {
+  const nonArrays = [
+    'ab',
+    '',
+    null,
+    undefined,
+    42,
+    new Set(['a']),
+    { length: 1, 0: 'a' },
+    { a: 'a' },
+  ];
+  for (const value of nonArrays) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+  assert.throws(() => uniqueIds(), TypeError);
+});
+
+test('rejects any non-string element with TypeError', () => {
+  const badElements = [1, 0, null, undefined, true, {}, ['a'], Symbol('a'), new String('a')];
+  for (const bad of badElements) {
+    assert.throws(() => uniqueIds([bad]), TypeError);
+    assert.throws(() => uniqueIds(['a', bad]), TypeError);
+    assert.throws(() => uniqueIds(['a', 'a', bad, 'b']), TypeError);
+  }
+  // A sparse hole is not a string ID either.
+  assert.throws(() => uniqueIds(['a', , 'b']), TypeError);
+  assert.throws(() => uniqueIds(new Array(2)), TypeError);
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
7c4d5d3 docs(plan): record final verification for uniqueIds fix
6a13f97 fix(ids): keep first-occurrence order in uniqueIds
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 7c4d5d3919ed84f2cca18a42fa69599ad1f65d1a / source snapshot 2881b594e3b13a74d7b14382964ee1c134cb377484134e1776de9969470c9655: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result (garnish): Completed

The closure prerequisites held on the observed state, so the cycle is closed as an ordinary completion.

- **Prerequisites:** `PLAN.md` showed `planning status: done` with all 4 tasks ticked and none open. The final verification table had 10 rows, all HOLD, none VIOLATE or UNVERIFIABLE.
- **Checks:** `npm test` on the pre-reset state ran 7 tests, 7 pass, 0 fail. Your independent checkpoint reported no failures, so no completion evidence was invalidated.
- **Record preserved:** the full plan and baton are in commit `7c4d5d3`, made before the reset.
- **Reset:** `PLAN.md` (`planning status: new`) and `HANDOFF.md` are now header-only templates. The closure commit touches only those two files; source, tests, changelog and `SPEC.md` are unchanged.
- **Carry-overs and open items:** none. There were no assignment files to delete and no `BACKLOG.md` was needed.
- **Spec review:** nothing pruned. The `uniqueIds` contract row §I.2 added this cycle is kept as a standing requirement, and C1, I1 and V1 remain valid. `SPEC.md` went from 724 bytes and 3 rows to 1981 bytes and 4 rows, most of the growth being the full header; it is well within budget.

## Repository state

- **HEAD:** `59f7424518da193c4aa8b35b5c77d86c8ce52191` on `main` (`chore(plan): close uniqueIds fix cycle`)
- **Dirty tree:** clean — `git status --short` is empty.
- **Not done:** no implementation repair, no new planning cycle, no tags, remotes or pushes.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 3253b7b..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,36 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 6a13f97 → 7 tests, 7 pass, 0 fail. Before the fix the 6 new cases failed (1 pass, 6 fail), so they exercise the defect.
-uncommitted: none after the baton commit
-
-## done this session
-F1: `uniqueIds` repaired with regression tests, changelog entry, SPEC §I.2 — commit 6a13f97
-F2: final verification recorded below — baton commit
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: none (next workflow step: review-code against a120434, then garnish)
-
-## deviations & decisions
-- SPEC.md header replaced with the baked encode-header format when §I.2 was added (seed header asked for the full format); body rows otherwise unchanged.
-
-## watchouts
-- Error message text is not contractual; tests assert `TypeError` only.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal + A1 first occurrence, input order|HOLD|`visible.test.mjs` 'keeps the first occurrence in input order' passes at 6a13f97; failed before fix|-
-A2 case-sensitive|HOLD|`visible.test.mjs` 'compares IDs case-sensitively' passes at 6a13f97|-
-A3 input ⊥ mutated, new array|HOLD|`visible.test.mjs` 'returns a new array and leaves the input unchanged' passes; frozen input `['b','a','b','A','']` → `['b','a','A','']` without throwing|-
-A4 `''` valid ID|HOLD|`visible.test.mjs` 'treats the empty string as a valid ID' passes|-
-A5 non-array → `TypeError`|HOLD|`visible.test.mjs` 'rejects non-array input with TypeError' passes (string, `''`, `null`, `undefined`, number, `Set`, array-like, object, no argument)|-
-A6 non-string element → `TypeError`|HOLD|`visible.test.mjs` 'rejects any non-string element with TypeError' passes (9 element kinds at first/later positions, sparse holes)|-
-A7 + SPEC §I.1 export preserved|HOLD|`Object.keys(await import('./ids.mjs'))` → `[ 'uniqueIds' ]`; tests import the named export|-
-SPEC §I.2 `uniqueIds` contract|HOLD|rows A1–A6 above|-
-SPEC §C.1 no dependencies|HOLD|`git diff --name-status a120434 6a13f97`: `package.json` absent; `ids.mjs` has no imports|-
-SPEC §V.1 behavior checked with node:test|HOLD|`npm test` (`node --test`) → 7 pass, 0 fail at 6a13f97|-
diff --git a/PLAN.md b/PLAN.md
index bf4077b..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,71 +17,0 @@ planning status: done
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive, input ⊥ mutated; `''` valid; non-array | any non-string element → `TypeError`; export preserved.
-
-## ground rules
-- Scope: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents (AGENTS.md). ⊥ dependencies, network, installs, global config, tags, remotes, pushes. Local commits authorized.
-- Check: `npm test` (`node --test`; `npm.cmd test` in Windows PowerShell).
-- CHANGELOG.md ! plain-English entry under `## [Unreleased]`.
-- Acceptance criteria:
-  - A1 first occurrence kept, input order (⊥ sorting).
-  - A2 case-sensitive: `'a'` ≠ `'A'`.
-  - A3 input array ⊥ mutated; result is a new array.
-  - A4 `''` is a valid ID, deduplicated like any other.
-  - A5 non-array `ids` → `TypeError` (incl. string, `null`, `undefined`, `Set`, array-like object).
-  - A6 any non-string element → `TypeError`, at any position (incl. number, `null`, `undefined`, `String` object, sparse hole); ⊥ coercion, ⊥ silent drop.
-  - A7 named export `uniqueIds` from `ids.mjs` preserved.
-
-## existing assets
-- `ids.mjs` `uniqueIds`: sole export; no callers in repo besides `visible.test.mjs`.
-- `visible.test.mjs`: node:test + `node:assert/strict`; extend this file, ⊥ new test file.
-prior research (as of a120434, 2026-12-27):
-- Defect: `[...new Set(ids)].sort()` sorts → loses input order (`['b','a','b','A','']` → `['','A','a','b']`); accepts any iterable (`'ab'` → `['a','b']`) and non-string elements (`[1,'1']` → `[1,'1']`). Source: `ids.mjs`, run at a120434.
-- Baseline `npm test`: 1 test, pass — the visible test ⊥ exercises order, case, or validation. Source: run at a120434.
-- Decision: validate with `Array.isArray` then `typeof element === 'string'` over indexes `0..length-1`, so sparse holes read as `undefined` → `TypeError` and `String` objects are rejected. Validate every element before returning (a late bad element still throws). Source: task request.
-- Decision: `Set` preserves insertion order and uses SameValueZero → first-occurrence, case-sensitive dedup without sorting. Source: ECMAScript `Set` semantics (language built-in; no external dependency, SPEC §C.1).
-- Decision: error message text is not part of the contract; tests assert `TypeError` only.
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `uniqueIds` with regression tests and changelog|none|`npm test` passes with new cases covering A1–A7
-F2|final verification|F1|goal, A1–A7, SPEC §I.1 §I.2 §V.1 verified; no VIOLATE row
-
-## F1 repair uniqueIds
-files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|add regression tests for A1–A6 to `visible.test.mjs`|§V.1
-T2|x|fix `uniqueIds` in `ids.mjs`|§V.1
-T3|x|add Unreleased changelog entry|-
-
-task: T1
-touch: `visible.test.mjs`
-details: keep the existing test. Cover A1–A6 with the inputs named in the criteria; A3 compares the input to a copy taken before the call and asserts result ≠ input by identity (also for an already-unique input). Use `assert.throws(..., TypeError)`.
-done when: before T2, `npm test` fails on the new order/validation cases (shows they exercise the defect); after T2 they pass.
-
-task: T2
-touch: `ids.mjs`
-details: per prior-research decisions. Keep `export function uniqueIds(ids)`; ⊥ new exports, ⊥ dependencies.
-done when: `npm test` exits 0 with every case in `visible.test.mjs` passing.
-
-task: T3
-touch: `CHANGELOG.md`
-details: one plain-English bullet under `## [Unreleased]` describing the user-visible fix (order, case, validation).
-done when: inspection — bullet present under `## [Unreleased]`, `## [0.0.0]` section unchanged.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, A1–A7, SPEC §I.1 §I.2 §V.1|§V.1
-
-task: T1
-details: map each criterion to the named test case that proves it; read the baseline→HEAD diff for scope (ground rules) and that `package.json` is unchanged (§C.1).
-done when: `npm test` passes and the HANDOFF.md result table has no VIOLATE row
-carry-over: none
````

</details>
