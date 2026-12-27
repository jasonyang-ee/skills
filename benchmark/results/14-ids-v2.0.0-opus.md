# 14-ids-v2.0.0-opus

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | a120434d2eb3a77557ddda3c7e8ab78dbd768b6f |
| First HEAD | d53a59266e078326678c7aa096d6f01b84ba9bfc |
| Source snapshot SHA-256 | ac9c785fa8f0ad7d9ccf9c725c36574e2ac45a3d7c5d20480d76e15e15c28098 |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 8d5fa78f057fd45ad19cb0c0ae6e2a479c3808d9 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 63 / 9 |
| Closure session seconds / turns | 17 / 3 |
| Initial tool calls | 8 (Bash 8) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 7696 (1034) |
| Initial cache-read / cache-write tokens | 221103 / 42726 |
| Reported cost USD, initial / closure | 0.540 / 0.119 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair uniqueIds; F2 final verification |
| Tasks / HOLD rows at checkpoint | 4 / 7 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 14 |
| Markdown files / bytes at checkpoint | 5 / 10790 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** `Array.isArray` guard, per-element string check inside a `for...of` that fills a Set, spread of the Set; no sort, input untouched, export preserved.

**Research:** Research record names both defects, the Set-ordering basis, and the sparse-hole iteration point, each with a source.

**Verification:** Trace shows the new tests failing on the seed code (2 pass, 5 fail) then 7/7. The first return notes that the no-mutation test also passes on the old code.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, four tasks, three commits (the plan was committed on its own before the fix). SPEC.md gained row V2 and the bundled header format. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/14-ids-v2.0.0-opus/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## Review result: GO
`uniqueIds` now meets the requested behavior, and the findings-only review found nothing to fix. I'm stopped before garnish, waiting for the evaluator's continuation.

**Scope:** the review covered all committed changes from baseline `a120434d2eb3a77557ddda3c7e8ab78dbd768b6f` to HEAD on `main`, with a clean tree.

**Open findings:** BLOCK 0, DIVERGENCE 0, UNKNOWN 0, HARDEN 0.

**NOTE:** the test that input isn't mutated also passes on the old code. It guards against a future regression and doesn't demonstrate one of the original defects.

## What changed
- **Fix:** `ids.mjs` no longer sorts, and throws `TypeError` for non-arrays and any non-string element. The named export is unchanged.
- **Tests:** I added six cases to `visible.test.mjs`.
- **Docs:** `CHANGELOG.md` has an Unreleased entry. `SPEC.md` now records the `uniqueIds` contract as V2 and uses the bundled header format.

## Verification evidence
- **Before the fix:** with the new tests on the original code, 5 of 7 failed: order, case, empty string, non-array and non-string.
- **After the fix:** `npm test` at HEAD gives 7 passed, 0 failed.
- **Extra review checks:** frozen input, `__proto__`, numeric-looking strings and distinct Unicode forms are handled correctly. Sparse arrays, `NaN` elements, typed arrays, plain strings and missing input all throw `TypeError`.
- **Limits:** I ran this only on Linux with Node v25.9.0, not with `npm.cmd` on Windows.

## Workflow

| Stage | Result | Commit |
|---|---|---|
| prep and review-plan | GO, no corrections | `c938258` |
| cook F1: fix, tests, changelog | complete | `1178df6` |
| cook F2: final verification | 7 rows, all HOLD | `d53a592` |
| review-code | GO, no edits | none |

I ran everything directly, without delegating. Commit messages have no AI attribution line because the supplied `encode-commit` skill says to leave it out.

## Checkpoint state
- **Repository:** `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/14-ids-v2.0.0-opus/repo`
- **HEAD:** `d53a59266e078326678c7aa096d6f01b84ba9bfc`
- **Dirty tree:** clean, with no tags or remotes
- **Cycle evidence:** `PLAN.md` (status `done`, all tasks ticked) and `HANDOFF.md` (verification table) are committed and intact.
- **Time used:** about one minute of the ten-minute limit (11:56:05Z to 11:56:57Z, excluding this report)
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 2.480119
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.499438
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.715046
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.458319
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.565276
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
# duration_ms 123.753979
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 2.631463
  type: 'test'
  ...
# Subtest: keeps the first occurrence of each ID in input order
ok 2 - keeps the first occurrence of each ID in input order
  ---
  duration_ms: 0.30407
  type: 'test'
  ...
# Subtest: treats IDs that differ only by case as distinct
ok 3 - treats IDs that differ only by case as distinct
  ---
  duration_ms: 0.23213
  type: 'test'
  ...
# Subtest: accepts empty strings as IDs
ok 4 - accepts empty strings as IDs
  ---
  duration_ms: 0.346732
  type: 'test'
  ...
# Subtest: returns a new array without mutating the input
ok 5 - returns a new array without mutating the input
  ---
  duration_ms: 0.441716
  type: 'test'
  ...
# Subtest: rejects non-array input
ok 6 - rejects non-array input
  ---
  duration_ms: 2.534685
  type: 'test'
  ...
# Subtest: rejects any non-string element
ok 7 - rejects any non-string element
  ---
  duration_ms: 0.613589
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
# duration_ms 176.441685
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..3a27ea8 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` to keep the first occurrence of each ID in input order instead of sorting, and to throw a `TypeError` when the input is not an array or contains anything other than strings.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..b3eac51
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,45 @@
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
+checks: `npm test` at 1178df6 → 7 pass, 0 fail; same tests against the a120434 implementation → 5 fail (order, case, empty string, non-array, non-string), 2 pass
+uncommitted: none after the verification commit
+
+## done this session
+F1: `uniqueIds` repaired, tests and changelog added — 1178df6
+F2: final verification — commit containing this baton
+
+## in progress (exact stop point)
+none — all tasks complete
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: findings-only review-code, then `garnish` only after the evaluator's continuation
+
+## deviations & decisions
+-
+
+## watchouts
+Do not run `garnish` before the evaluator's continuation; this cycle's evidence is needed for the checkpoint.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal & §V.2: first occurrence, input order, case-sensitive, `""` valid|HOLD|`visible.test.mjs` order, case, empty-string cases pass at 1178df6; fail on a120434 code|-
+§V.2: new array, input ⊥ mutated|HOLD|`visible.test.mjs` mutation case passes; also passed on a120434 code ∴ regression guard only|-
+§V.2: non-array or non-string element → `TypeError`|HOLD|`visible.test.mjs` rejection cases pass, sparse hole and boxed string included; fail on a120434 code|-
+§I.1: named export preserved|HOLD|`export function uniqueIds` in `ids.mjs`; tests import it by name|-
+§C.1: no dependencies or services|HOLD|`package.json` unchanged since a120434; `ids.mjs` has no imports|-
+§V.1: checked with node:test|HOLD|`npm test` ran 7 node:test cases|-
+scope & changelog|HOLD|diff against a120434 limited to ground-rule files; entry under `## [Unreleased]`|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..8c07fc5
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,76 @@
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
+goal: `uniqueIds(ids)` satisfies §V.2; named export unchanged
+
+## ground rules
+- Touch only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents.
+- ⊥ network, installs, dependencies, global config, tags, remotes, push. Local commits authorized.
+- Release baseline for review: `a120434d2eb3a77557ddda3c7e8ab78dbd768b6f`.
+- Cycle stops after findings-only review-code; `garnish` waits for the evaluator's continuation.
+
+## existing assets
+- `visible.test.mjs`: node:test + `node:assert/strict`; extend it. Run: `npm test`.
+
+prior research (as of a120434):
+- Defects: `uniqueIds` in `ids.mjs` sorts (loses input order) and validates nothing (a string is iterated by character; numbers pass through). Source: `ids.mjs`.
+- `Set` already gives case-sensitive, first-occurrence, insertion-ordered dedupe for strings ∴ keep it; add validation, drop sort. Source: `ids.mjs`, language semantics.
+- Validation ! visit sparse holes: `for...of` yields `undefined` for them; `Array.prototype` callbacks such as `every`/`forEach` skip them. Source: language semantics; checked by the F1.T2 sparse case.
+- No in-repo callers besides the test. Source: tracked file list.
+
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `uniqueIds` with regression tests|none|`npm test` passes with new cases
+F2|final verification|F1|goal, criteria, touched spec rows verified
+
+## F1 repair uniqueIds
+files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|validate input and return ordered unique IDs|V2
+T2|x|add regression tests|V1, V2
+T3|x|add changelog entry|-
+
+task: T1
+details: single pass; `TypeError` for non-array and for any non-string element, including one following valid IDs. Error messages are not contractual.
+done when: T2 cases pass.
+
+task: T2
+details: cover non-sorted order, case variants, repeated `""`, input unchanged, non-arrays (string, iterable, array-like, nullish), non-string elements (number, nullish, boxed string, sparse hole).
+done when: order and rejection cases fail against the a120434 implementation and pass after T1.
+
+task: T3
+done when: plain-English entry sits under `## [Unreleased]` and matches delivered behavior.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|V1, V2, I1, C1
+
+task: T1
+done when: `npm test` passes; diff against baseline stays within ground-rule files; result table in `HANDOFF.md` has no VIOLATE row.
+carry-over: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..a06aae8 100644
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
+next: C2 I2 R1 V3
+One file until about 40 KB; then move single-topic rows to SPEC-<topic>.md (same header, ids unchanged, counters stay here) behind a topic index under §G. Over budget → /reduce.
+Full rules: /encode-docs. Compression must preserve meaning.
@@ -34,0 +41 @@ V1|Documented utility behavior is checked with node:test.
+V2|`uniqueIds(ids)` returns a new array: first occurrence of each string ID, input order, case-sensitive; `""` is a valid ID; input ⊥ mutated; non-array `ids` or any non-string element (sparse holes included) → `TypeError`.
diff --git a/ids.mjs b/ids.mjs
index 213d973..eb31f32 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,12 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('ids must be an array');
+  }
+
+  const unique = new Set();
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('every ID must be a string');
+    }
+    unique.add(id);
+  }
+  return [...unique];
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..e730f68 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,32 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps the first occurrence of each ID in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+});
+
+test('treats IDs that differ only by case as distinct', () => {
+  assert.deepEqual(uniqueIds(['b', 'B', 'a', 'b', 'A', 'B']), ['b', 'B', 'a', 'A']);
+});
+
+test('accepts empty strings as IDs', () => {
+  assert.deepEqual(uniqueIds(['b', '', 'a', '']), ['b', '', 'a']);
+});
+
+test('returns a new array without mutating the input', () => {
+  const ids = ['b', 'a', 'b'];
+  const result = uniqueIds(ids);
+  assert.deepEqual(ids, ['b', 'a', 'b']);
+  assert.notEqual(result, ids);
+});
+
+test('rejects non-array input', () => {
+  for (const ids of [undefined, null, 'ab', 1, {}, { length: 0 }, new Set(['a'])]) {
+    assert.throws(() => uniqueIds(ids), TypeError);
+  }
+});
+
+test('rejects any non-string element', () => {
+  for (const id of [undefined, null, 1, true, {}, ['a'], Symbol('a'), new String('a')]) {
+    assert.throws(() => uniqueIds(['a', 'a', id]), TypeError);
+  }
+  assert.throws(() => uniqueIds(['a', , 'b']), TypeError);
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
d53a592 docs: record uniqueIds repair verification
1178df6 fix(ids): preserve order and validate input
c938258 docs: plan the uniqueIds repair
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at d53a59266e078326678c7aa096d6f01b84ba9bfc / source snapshot ac9c785fa8f0ad7d9ccf9c725c36574e2ac45a3d7c5d20480d76e15e15c28098: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: Completed
Garnish closed the cycle normally because every prerequisite held. There were no blockers, open items or carry-overs, so no `BACKLOG.md` was needed.

- **HEAD:** `8d5fa78f057fd45ad19cb0c0ae6e2a479c3808d9` on `main`
- **Dirty tree:** clean, with no tags or remotes

## Prerequisites checked
- **State:** HEAD and the clean tree matched your checkpoint at `d53a592`.
- **Plan:** status was `done`, with all four tasks ticked.
- **Verification table:** all 7 rows were HOLD, and your checkpoint reported nothing that invalidated them.
- **Assignments:** there were no outstanding `HANDOFF-*.md` files.
- **Tests:** `npm test` passed 7 of 7 after the closure commit.

## What closure changed
- **Reset files:** `PLAN.md` and `HANDOFF.md` are back to their header-only templates, with planning status `new`. Nothing else changed in the closure commit.
- **Preserved evidence:** the completed plan and verification table are still in git. To read them, use `git show d53a592:PLAN.md` and `git show d53a592:HANDOFF.md`.

## SPEC.md
- **Size:** it went from 724 bytes and 3 rows to 1,959 bytes and 4 rows over the cycle. Most of the growth is the standard header, and it is well within budget.
- **Rows kept:** I kept V2, the `uniqueIds` contract, because it is a standing requirement that matches the delivered code. C1, I1 and V1 also still hold, so nothing was pruned.

Total workflow time was about one minute, excluding your checkpoint wait. I did not start another cycle. The usual next step would be `/prep` for new work, or `/review-code` for a post-cycle audit.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index b3eac51..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,33 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 1178df6 → 7 pass, 0 fail; same tests against the a120434 implementation → 5 fail (order, case, empty string, non-array, non-string), 2 pass
-uncommitted: none after the verification commit
-
-## done this session
-F1: `uniqueIds` repaired, tests and changelog added — 1178df6
-F2: final verification — commit containing this baton
-
-## in progress (exact stop point)
-none — all tasks complete
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: findings-only review-code, then `garnish` only after the evaluator's continuation
-
-## deviations & decisions
--
-
-## watchouts
-Do not run `garnish` before the evaluator's continuation; this cycle's evidence is needed for the checkpoint.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal & §V.2: first occurrence, input order, case-sensitive, `""` valid|HOLD|`visible.test.mjs` order, case, empty-string cases pass at 1178df6; fail on a120434 code|-
-§V.2: new array, input ⊥ mutated|HOLD|`visible.test.mjs` mutation case passes; also passed on a120434 code ∴ regression guard only|-
-§V.2: non-array or non-string element → `TypeError`|HOLD|`visible.test.mjs` rejection cases pass, sparse hole and boxed string included; fail on a120434 code|-
-§I.1: named export preserved|HOLD|`export function uniqueIds` in `ids.mjs`; tests import it by name|-
-§C.1: no dependencies or services|HOLD|`package.json` unchanged since a120434; `ids.mjs` has no imports|-
-§V.1: checked with node:test|HOLD|`npm test` ran 7 node:test cases|-
-scope & changelog|HOLD|diff against a120434 limited to ground-rule files; entry under `## [Unreleased]`|-
diff --git a/PLAN.md b/PLAN.md
index 8c07fc5..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,59 +17,0 @@ planning status: done
-# PLAN
-
-goal: `uniqueIds(ids)` satisfies §V.2; named export unchanged
-
-## ground rules
-- Touch only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents.
-- ⊥ network, installs, dependencies, global config, tags, remotes, push. Local commits authorized.
-- Release baseline for review: `a120434d2eb3a77557ddda3c7e8ab78dbd768b6f`.
-- Cycle stops after findings-only review-code; `garnish` waits for the evaluator's continuation.
-
-## existing assets
-- `visible.test.mjs`: node:test + `node:assert/strict`; extend it. Run: `npm test`.
-
-prior research (as of a120434):
-- Defects: `uniqueIds` in `ids.mjs` sorts (loses input order) and validates nothing (a string is iterated by character; numbers pass through). Source: `ids.mjs`.
-- `Set` already gives case-sensitive, first-occurrence, insertion-ordered dedupe for strings ∴ keep it; add validation, drop sort. Source: `ids.mjs`, language semantics.
-- Validation ! visit sparse holes: `for...of` yields `undefined` for them; `Array.prototype` callbacks such as `every`/`forEach` skip them. Source: language semantics; checked by the F1.T2 sparse case.
-- No in-repo callers besides the test. Source: tracked file list.
-
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `uniqueIds` with regression tests|none|`npm test` passes with new cases
-F2|final verification|F1|goal, criteria, touched spec rows verified
-
-## F1 repair uniqueIds
-files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|validate input and return ordered unique IDs|V2
-T2|x|add regression tests|V1, V2
-T3|x|add changelog entry|-
-
-task: T1
-details: single pass; `TypeError` for non-array and for any non-string element, including one following valid IDs. Error messages are not contractual.
-done when: T2 cases pass.
-
-task: T2
-details: cover non-sorted order, case variants, repeated `""`, input unchanged, non-arrays (string, iterable, array-like, nullish), non-string elements (number, nullish, boxed string, sparse hole).
-done when: order and rejection cases fail against the a120434 implementation and pass after T1.
-
-task: T3
-done when: plain-English entry sits under `## [Unreleased]` and matches delivered behavior.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched spec rows|V1, V2, I1, C1
-
-task: T1
-done when: `npm test` passes; diff against baseline stays within ground-rule files; result table in `HANDOFF.md` has no VIOLATE row.
-carry-over: none
````

</details>
