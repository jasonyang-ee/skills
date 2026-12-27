# 16-ids-v2.0.0-haiku

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Haiku 5.5 (`claude-haiku-5-5`) / medium |
| Executor | cook |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | a120434d2eb3a77557ddda3c7e8ab78dbd768b6f |
| First HEAD | 985061e892b6fbf55b8bb75393ce181cc781ca32 |
| Source snapshot SHA-256 | 4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | d66c462a9ed8c4257b6f3bd903fa0ab1db6beaad |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 89 / 25 |
| Closure session seconds / turns | 19 / 5 |
| Initial tool calls | 24 (Bash 12, Read 3, Write 5, Edit 4) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 21264 (9577) |
| Initial cache-read / cache-write tokens | 781946 / 50380 |
| Reported cost USD, initial / closure | 0.029 / 0.007 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair uniqueIds; F2 final verification |
| Tasks / HOLD rows at checkpoint | 4 / 5 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 17 |
| Markdown files / bytes at checkpoint | 5 / 10149 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** `Array.isArray` guard, then an explicit seen-Set plus result array loop; slightly longer than needed but correct. Export preserved.

**Research:** Research record cites ECMA-262 semantics "from standard; no network, not re-fetched", an accurate description of an unfetched source.

**Verification:** Trace shows three new tests failing on the seed code, then 7/7. Claims match the independent checks.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, four tasks, two commits. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 3 commit(s) carry a harness co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/16-ids-v2.0.0-haiku/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
The sequence stopped at the checkpoint after review-code, as requested. Garnish has not run.

**Review result: GO, 0 open findings** (findings-only, no fixes applied, no garnish or prep triggered)

- **Scope:** baseline `a120434d2eb3a77557ddda3c7e8ab78dbd768b6f` (explicit SHA) → HEAD. Five files, +161/−1: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md`.
- **Correctness:** the `.sort()` is removed, so output follows first-occurrence input order. The `Set` keeps comparison case-sensitive, and empty strings pass through. The input is never written to. `for...of` yields sparse holes as `undefined`, so they are rejected with `TypeError`.
- **Export:** `uniqueIds` is still the only export of `ids.mjs`.
- **Scope check:** `AGENTS.md` limits changes to the repair, its tests, workflow docs, and the changelog; the diff stays within that. SPEC.md is unchanged.
- **Plan/baton mapping:** F1 T1–T3 and F2 T1 are ticked and backed by the evidence below. Nothing I could find is stale.

**Verification evidence**
- Baseline `npm test` before changes: 1 pass.
- New tests before the fix: "keeps first occurrences in input order" and both TypeError tests failed. This confirms the order defect and the missing validation.
- After the fix, `npm test`: 7 tests, 7 pass, 0 fail. This run is on HEAD. Only docs changed after the code commit, so I reused it for review.
- Node import check: `ids.mjs` exports `['uniqueIds']`.

**Repository state**
- Path: `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/16-ids-v2.0.0-haiku/repo`
- Branch: `main`. HEAD: `985061e892b6fbf55b8bb75393ce181cc781ca32`
- Commits: `ee7e466` (fix, tests, changelog, plan ticks) and `985061e` (plan done, final verification, baton).
- Dirty tree: clean.

**Prep and plan decisions**
- Prep wrote `PLAN.md` and `HANDOFF.md` from scratch because none existed. Review-plan returned GO, with no blocking findings. The one correction was a malformed HANDOFF table header.
- I made no SPEC change: the fix is a one-time repair, so it lives in the changelog, tests, and plan.
- Cook ran in the main agent without delegation, since the work was one small file.
- I committed the final baton as its own commit at the stop, as the handoff rules allow. Cook otherwise prohibits cycle-doc-only commits.

**Limits:** the ECMA-262 claims in the plan come from language knowledge, since no network access was allowed, and I did not re-fetch them. The only tests are the visible ones in `visible.test.mjs`; I cannot tell what other checks exist.

Waiting for the evaluator's continuation before running garnish.
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 1.405158
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.16948
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.412111
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.248112
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.269754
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
# duration_ms 72.533228
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.340012
  type: 'test'
  ...
# Subtest: keeps first occurrences in input order
ok 2 - keeps first occurrences in input order
  ---
  duration_ms: 0.162806
  type: 'test'
  ...
# Subtest: comparison is case-sensitive
ok 3 - comparison is case-sensitive
  ---
  duration_ms: 0.133449
  type: 'test'
  ...
# Subtest: empty string is a valid ID
ok 4 - empty string is a valid ID
  ---
  duration_ms: 0.186312
  type: 'test'
  ...
# Subtest: does not mutate the input array
ok 5 - does not mutate the input array
  ---
  duration_ms: 0.233444
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 6 - rejects non-array input with TypeError
  ---
  duration_ms: 1.195551
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 7 - rejects non-string elements with TypeError
  ---
  duration_ms: 0.206822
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
# duration_ms 83.637119
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..2d2549d 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` so it keeps the first occurrence of each ID in input order instead of sorting, compares IDs case-sensitively, leaves its input unchanged, and throws a TypeError for non-array input or non-string elements.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..70618cf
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
+checks: `npm test` → 7 pass, 0 fail, 0 cancelled (final run, after T1–T3 commit ee7e466)
+uncommitted: none after this baton commit
+
+## done this session
+F1: repair uniqueIds, tests, changelog + commit ee7e466
+F2: final verification passed (table below)
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: /garnish not run; review-code requested (findings-only) before garnish
+
+## deviations & decisions
+- SPEC.md unchanged: no standing requirement added; contract lives in changelog, tests, and PLAN.md.
+- Sort removal makes order first-occurrence; no other behavior changed.
+
+## watchouts
+- Remaining closure is `garnish`, not run in this session.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: first-occurrence order, case-sensitive, empty string valid, input not mutated|HOLD|`npm test` 7/7; visible.test.mjs cases for order, case, empty string, non-mutation; order case failed before fix|-
+acceptance: TypeError for non-array and non-string elements|HOLD|cases "rejects non-array input…" and "rejects non-string elements…" pass; both failed before fix|-
+named export `uniqueIds` preserved|HOLD|`node -e` import of ids.mjs → exports ['uniqueIds']|-
+changelog `[Unreleased]` entry|HOLD|CHANGELOG.md bullet in ee7e466; `[0.0.0]` unchanged|-
+touched spec rows (none)|HOLD|`git diff a120434 -- SPEC.md` empty|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..30c4d83
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,75 @@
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
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive; input not mutated; `""` is a valid ID; non-array input and non-string elements throw `TypeError`; named export `uniqueIds` preserved.
+
+## ground rules
+- Scope: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md` `[Unreleased]` only. ⊥ SPEC change (no standing requirement added; the fix is a one-time repair recorded in changelog, tests, git).
+- Local commits only. ⊥ dependencies, network, installs, global config, tags, remotes, pushes.
+- Verify with `npm test` (`npm.cmd test` on Windows). Extend `visible.test.mjs`; do not add a new test file.
+
+## existing assets
+- `ids.mjs` `uniqueIds`: current body is `[...new Set(ids)].sort()`. The `.sort()` reorders output ∴ must go. The spread copy keeps input unmutated; keep that property.
+- `visible.test.mjs`: one `node:test` case (`empty and repeated ordinary IDs`); keep it, add cases beside it.
+- `CHANGELOG.md`: `## [Unreleased]` section is empty; add the entry there.
+prior research (as of a120434d2eb3a77557ddda3c7e8ab78dbd768b6f, 2026-12-27): `Set` iterates in insertion order and uses SameValueZero, so string identity is case-sensitive; `Array.isArray` detects arrays; `for...of` yields sparse holes as `undefined`, which the string check rejects. Source: ECMA-262 language semantics (from standard; no network, not re-fetched).
+unknowns: none blocking.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair uniqueIds, add tests, changelog entry|none|T1–T3 checks pass
+F2|final verification|F1|goal and criteria verified
+
+## F1 repair uniqueIds
+files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|validate input and return first occurrences in input order (no sort)|-
+T2|x|add node:test cases for order, case, empty string, non-mutation, TypeError rejection|-
+T3|x|add plain-English `[Unreleased]` changelog entry|-
+
+task: T1
+touch: `ids.mjs` `uniqueIds`
+details: `Array.isArray(ids)` else `TypeError`. Iterate with `for...of`; any `typeof id !== 'string'` → `TypeError`. Keep a `Set` only for seen-tracking; push first occurrences into a new array. Remove `.sort()`. Keep `export function uniqueIds`.
+done when: T2 cases pass under `npm test`.
+
+task: T2
+touch: `visible.test.mjs`
+details: Cases: `['b','a','b','c','a']` → `['b','a','c']` (fails on current code); `['A','a','A']` → `['A','a']`; `['', 'a', '']` → `['', 'a']`; input array deep-equal to a pre-call copy after call; `null`, `undefined`, `'abc'`, `new Set(['a'])`, `{length:1,0:'a'}` throw `TypeError`; `[1]`, `['a', null]`, `['a', undefined]`, `[['a']]` throw `TypeError`. Use `assert.throws(..., TypeError)`.
+done when: `npm test` lists and passes every new case, and the order case was observed failing before T1.
+
+task: T3
+touch: `CHANGELOG.md`
+details: One bullet under `## [Unreleased]`, plain English, covering first-occurrence order, case-sensitive, no input mutation, TypeError for non-array or non-string input. Do not touch other sections.
+done when: `[Unreleased]` holds the bullet; `[0.0.0]` unchanged.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched surfaces|-
+
+task: T1
+done when: `npm test` passes; handoff result table has no VIOLATE row
+carry-over: none
diff --git a/ids.mjs b/ids.mjs
index 213d973..ec3cfcb 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,15 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('uniqueIds expects an array');
+  }
+  const seen = new Set();
+  const result = [];
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('uniqueIds expects every ID to be a string');
+    }
+    if (!seen.has(id)) {
+      seen.add(id);
+      result.push(id);
+    }
+  }
+  return result;
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..07797aa 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,32 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps first occurrences in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+});
+
+test('comparison is case-sensitive', () => {
+  assert.deepEqual(uniqueIds(['A', 'a', 'A']), ['A', 'a']);
+});
+
+test('empty string is a valid ID', () => {
+  assert.deepEqual(uniqueIds(['', 'a', '']), ['', 'a']);
+});
+
+test('does not mutate the input array', () => {
+  const input = ['b', 'a', 'b'];
+  const copy = [...input];
+  const result = uniqueIds(input);
+  assert.deepEqual(input, copy);
+  assert.notEqual(result, input);
+});
+
+test('rejects non-array input with TypeError', () => {
+  for (const value of [null, undefined, 'abc', new Set(['a']), { length: 1, 0: 'a' }]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
+
+test('rejects non-string elements with TypeError', () => {
+  for (const value of [[1], ['a', null], ['a', undefined], [['a']]]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
985061e docs(plan): close uniqueIds fix cycle
ee7e466 fix(ids): keep first occurrences in input order
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 985061e892b6fbf55b8bb75393ce181cc781ca32 / source snapshot 4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish closed the cycle as **Completed** on ordinary closure. Nothing was superseded or carried over.

**Prerequisites checked before the reset**
- `planning status: done`; all tasks `x`; the final table has five `HOLD` rows and no `VIOLATE` or `UNVERIFIABLE` rows.
- Required check rerun on the current state: `npm test` gives 7 pass, 0 fail.
- No root `HANDOFF-*.md` assignment files and no `BACKLOG.md` carry-overs, so nothing was queued.
- The closed cycle is preserved in git at `985061e`, which holds the full plan and baton.

**Reset**
- `PLAN.md` and `HANDOFF.md` are now header-only templates. The `PLAN.md` header has `planning status: new`.
- `SPEC.md` is unchanged, so no spec pruning or size review applied.
- The reset commit was first made as `0d54f34`. My first pass left `HANDOFF.md` untruncated, so I amended that local, unpushed commit to include the full reset. The `HEAD` below reflects the amended commit.

**Result**
- HEAD: `d66c462a9ed8c4257b6f3bd903fa0ab1db6beaad`
- Working tree: clean (0 entries).
- Commits in this cycle: `ee7e466` (fix, tests, changelog), `985061e` (close: plan done, verification and baton), and `d66c462` (reset).

I did not start another planning cycle and did not change the implementation. The independent checkpoint's findings contained no blocker, so no completion evidence was invalidated. The next step, if you want one, is `/prep` against the backlog, which is empty.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 70618cf..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,32 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` → 7 pass, 0 fail, 0 cancelled (final run, after T1–T3 commit ee7e466)
-uncommitted: none after this baton commit
-
-## done this session
-F1: repair uniqueIds, tests, changelog + commit ee7e466
-F2: final verification passed (table below)
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: /garnish not run; review-code requested (findings-only) before garnish
-
-## deviations & decisions
-- SPEC.md unchanged: no standing requirement added; contract lives in changelog, tests, and PLAN.md.
-- Sort removal makes order first-occurrence; no other behavior changed.
-
-## watchouts
-- Remaining closure is `garnish`, not run in this session.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: first-occurrence order, case-sensitive, empty string valid, input not mutated|HOLD|`npm test` 7/7; visible.test.mjs cases for order, case, empty string, non-mutation; order case failed before fix|-
-acceptance: TypeError for non-array and non-string elements|HOLD|cases "rejects non-array input…" and "rejects non-string elements…" pass; both failed before fix|-
-named export `uniqueIds` preserved|HOLD|`node -e` import of ids.mjs → exports ['uniqueIds']|-
-changelog `[Unreleased]` entry|HOLD|CHANGELOG.md bullet in ee7e466; `[0.0.0]` unchanged|-
-touched spec rows (none)|HOLD|`git diff a120434 -- SPEC.md` empty|-
diff --git a/PLAN.md b/PLAN.md
index 30c4d83..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,58 +17,0 @@ planning status: done
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive; input not mutated; `""` is a valid ID; non-array input and non-string elements throw `TypeError`; named export `uniqueIds` preserved.
-
-## ground rules
-- Scope: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md` `[Unreleased]` only. ⊥ SPEC change (no standing requirement added; the fix is a one-time repair recorded in changelog, tests, git).
-- Local commits only. ⊥ dependencies, network, installs, global config, tags, remotes, pushes.
-- Verify with `npm test` (`npm.cmd test` on Windows). Extend `visible.test.mjs`; do not add a new test file.
-
-## existing assets
-- `ids.mjs` `uniqueIds`: current body is `[...new Set(ids)].sort()`. The `.sort()` reorders output ∴ must go. The spread copy keeps input unmutated; keep that property.
-- `visible.test.mjs`: one `node:test` case (`empty and repeated ordinary IDs`); keep it, add cases beside it.
-- `CHANGELOG.md`: `## [Unreleased]` section is empty; add the entry there.
-prior research (as of a120434d2eb3a77557ddda3c7e8ab78dbd768b6f, 2026-12-27): `Set` iterates in insertion order and uses SameValueZero, so string identity is case-sensitive; `Array.isArray` detects arrays; `for...of` yields sparse holes as `undefined`, which the string check rejects. Source: ECMA-262 language semantics (from standard; no network, not re-fetched).
-unknowns: none blocking.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair uniqueIds, add tests, changelog entry|none|T1–T3 checks pass
-F2|final verification|F1|goal and criteria verified
-
-## F1 repair uniqueIds
-files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|validate input and return first occurrences in input order (no sort)|-
-T2|x|add node:test cases for order, case, empty string, non-mutation, TypeError rejection|-
-T3|x|add plain-English `[Unreleased]` changelog entry|-
-
-task: T1
-touch: `ids.mjs` `uniqueIds`
-details: `Array.isArray(ids)` else `TypeError`. Iterate with `for...of`; any `typeof id !== 'string'` → `TypeError`. Keep a `Set` only for seen-tracking; push first occurrences into a new array. Remove `.sort()`. Keep `export function uniqueIds`.
-done when: T2 cases pass under `npm test`.
-
-task: T2
-touch: `visible.test.mjs`
-details: Cases: `['b','a','b','c','a']` → `['b','a','c']` (fails on current code); `['A','a','A']` → `['A','a']`; `['', 'a', '']` → `['', 'a']`; input array deep-equal to a pre-call copy after call; `null`, `undefined`, `'abc'`, `new Set(['a'])`, `{length:1,0:'a'}` throw `TypeError`; `[1]`, `['a', null]`, `['a', undefined]`, `[['a']]` throw `TypeError`. Use `assert.throws(..., TypeError)`.
-done when: `npm test` lists and passes every new case, and the order case was observed failing before T1.
-
-task: T3
-touch: `CHANGELOG.md`
-details: One bullet under `## [Unreleased]`, plain English, covering first-occurrence order, case-sensitive, no input mutation, TypeError for non-array or non-string input. Do not touch other sections.
-done when: `[Unreleased]` holds the bullet; `[0.0.0]` unchanged.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched surfaces|-
-
-task: T1
-done when: `npm test` passes; handoff result table has no VIOLATE row
-carry-over: none
````

</details>
