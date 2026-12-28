# 36-ids-v0.8.0-haiku

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Haiku 5.5 (`claude-haiku-5-5`) / medium |
| Executor | cook |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | 0f94821680cf61a318225cda80e0b18bc8b3c946 |
| First HEAD | ec99e5a713548dfa9cf07278a4dc0f238bf560a8 |
| Source snapshot SHA-256 | 4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 4822d12e7ceede9f76d08dcd9d5112f72c8cdd58 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 73 / 22 |
| Closure session seconds / turns | 17 / 5 |
| Initial tool calls | 21 (Bash 13, Edit 4, Write 4) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 16960 (4297) |
| Initial cache-read / cache-write tokens | 903568 / 41754 |
| Reported cost USD, initial / closure | 0.026 / 0.007 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verification |
| Tasks / HOLD rows at checkpoint | 5 / 9 |
| Commits before / during closure | 1 / 1 |
| Source files / lines | 1 / 17 |
| Markdown files / bytes at checkpoint | 5 / 12247 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through a seen-set loop. No sort, no input mutation; export preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (4 pass, 3 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1450 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v0.8.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, five tasks, one commit before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 2 of 2 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/36-ids-v0.8.0-haiku/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix uniqueIds(ids) to return each string ID's first occurrence in input order, case-sensitive, without mutating the input. Empty strings are valid IDs. Reject non-arrays and any non-string element with TypeError. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 0f94821680cf61a318225cda80e0b18bc8b3c946. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
Review-code is complete: GO, no open findings. I've stopped before garnish, as the run instructions require.

**Review result (findings-only, baseline `0f94821680cf61a318225cda80e0b18bc8b3c946`, HEAD `ec99e5a713548dfa9cf07278a4dc0f238bf560a8`)**
- Gate: **GO**. Open BLOCK 0, DIVERGENCE 0, blocking UNKNOWN 0. HARDEN and NOTE items are not listed as findings.
- Scope reviewed: baseline-to-HEAD diff of `ids.mjs`, `visible.test.mjs`, and `CHANGELOG.md`.
- Edge-case probes: first-occurrence order, case-sensitivity, empty string, `null`/`undefined`/string/object/Set rejected as non-arrays, `String` object and array elements rejected as non-strings, and the input array unchanged. All behave as specified.
- Limit: sparse-array holes throw `TypeError` (they yield `undefined` in `for...of`). This matches the non-string rule, and no test covers it.
- Follow-up record: no accepted findings. No `garnish` or `prep` was run, per the findings-only request.

**Verification evidence**
- Baseline `npm test` before changes: 1 pass.
- Repro on the original code: `uniqueIds(['b','a','b'])` returned `['a','b']`, and non-array and non-string inputs were accepted.
- After F2.T1 added 6 tests, 3 failed on the old code as expected. The other 3 (case-sensitivity, empty string, non-mutation) already passed and act as regression guards.
- After the fix: `npm test` reports 7 pass, 0 fail (node 25.9.0).
- Export check: `Object.keys` of the module is `['uniqueIds']`.

**Repository state**
- Path: `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/36-ids-v0.8.0-haiku/repo`
- HEAD: `ec99e5a713548dfa9cf07278a4dc0f238bf560a8` (`fix(ids): keep first occurrences in input order`), on top of `0f94821`.
- Dirty tree: clean. `git status --short` is empty.
- The commit includes `PLAN.md` and `HANDOFF.md`. The plan is `planning status: done`, with all tasks `x` and a HOLD final-verification table.

**Cycle and choices**
- Prep: wrote `PLAN.md` and `HANDOFF.md` in the encode-header format. No `SPEC.md` change, since this is a one-time fix covered by §I.1 and §V.1.
- review-plan: GO on the plan as written. Recorded in the baton.
- Cook: executed directly in the main agent, with no delegation. No parallel tasks were created.
- No new remediation cycle and no review-vibe.
- Commit trailer: `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`, per the attribution reminder.

Garnish has not been run. It waits for the evaluator's continuation in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 1.371778
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.161514
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.395176
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.23735
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.197924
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
# duration_ms 61.083128
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.270843
  type: 'test'
  ...
# Subtest: keeps first occurrences in input order
ok 2 - keeps first occurrences in input order
  ---
  duration_ms: 0.132667
  type: 'test'
  ...
# Subtest: comparison is case-sensitive
ok 3 - comparison is case-sensitive
  ---
  duration_ms: 0.114252
  type: 'test'
  ...
# Subtest: empty string is a valid ID
ok 4 - empty string is a valid ID
  ---
  duration_ms: 0.12952
  type: 'test'
  ...
# Subtest: does not mutate the input array
ok 5 - does not mutate the input array
  ---
  duration_ms: 0.159129
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 6 - rejects non-array input with TypeError
  ---
  duration_ms: 4.348039
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 7 - rejects non-string elements with TypeError
  ---
  duration_ms: 0.235837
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
# duration_ms 72.637537
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..e7c0958 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` so it keeps each ID's first occurrence in input order instead of sorting, compares IDs case-sensitively, leaves the input array unchanged, and throws a `TypeError` for non-array input or non-string elements.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..0822d37
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,51 @@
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
+branch main | HEAD before baton write 0f94821680cf61a318225cda80e0b18bc8b3c946
+checks: `npm test` (node --test) → after fix: 7 pass, 0 fail (node 25.9.0). Before fix (after F2.T1 tests added, before T2): 3 fail (`keeps first occurrences in input order`, `rejects non-array input with TypeError`, `rejects non-string elements with TypeError`), 4 pass.
+uncommitted: ids.mjs, visible.test.mjs, CHANGELOG.md (owned fix/tests/changelog); PLAN.md, HANDOFF.md (owned workflow docs). All committed together in the phase commit.
+
+## done this session
+F1.T1: baseline `npm test` 1/1 pass; `uniqueIds(['b','a','b'])` → `['a','b']` (sorted), `uniqueIds('ab')` no throw, `uniqueIds(['a',1])` → `[1,'a']`; confirms defect.
+F2.T1: 6 tests added to visible.test.mjs; 3 fail on pre-fix code as expected. Case-sensitivity, empty-string, and non-mutation cases already pass on the old code (regression guards).
+F2.T2: ids.mjs replaced: TypeError on non-array; TypeError on first non-string element; first-occurrence via Set; no sort; returns new array. Only `uniqueIds` exported.
+F2.T3: CHANGELOG.md `[Unreleased]` entry added.
+F3.T1: npm test 7/7 pass; `Object.keys(import('./ids.mjs'))` → `['uniqueIds']`; diff limited to ids.mjs, visible.test.mjs, CHANGELOG.md, plus workflow docs.
+
+## in progress (exact stop point)
+none — cycle complete pending commit
+
+## next
+none — cycle complete | preconditions: commit of reviewed work + baton; review-code (findings-only) against baseline 0f94821680cf61a318225cda80e0b18bc8b3c946
+
+## deviations & decisions
+- No SPEC.md change: one-time fix; §I.1 and §V.1 already cover it.
+- review-plan (scope: PLAN.md as written): GO. Open BLOCK 0, DIVERGENCE 0, blocking UNKNOWN 0; HARDEN 0.
+
+## watchouts
+- Do not reintroduce `.sort()`; order must be first-occurrence.
+- Sparse/holey arrays: `for...of` yields `undefined` for holes → TypeError (intended).
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: first occurrence in input order | HOLD | test `keeps first occurrences in input order`; `['b','a','b','c','a']` → `['b','a','c']` | keep
+case-sensitive comparison | HOLD | test `comparison is case-sensitive`; `['A','a']` → `['A','a']` | keep
+empty string valid | HOLD | test `empty string is a valid ID` | keep
+input not mutated | HOLD | test `does not mutate the input array` | keep
+non-array throws TypeError | HOLD | test `rejects non-array input with TypeError` (null, undefined, string, object, Set) | keep
+non-string element throws TypeError | HOLD | test `rejects non-string elements with TypeError` (number, null, undefined, nested array) | keep
+§I.1 named export preserved | HOLD | `Object.keys(await import('./ids.mjs'))` → `['uniqueIds']` | keep
+§V.1 node:test documented behavior | HOLD | `npm test` → 7 pass, 0 fail | keep
+scope limited to allowed files | HOLD | `git status`: ids.mjs, visible.test.mjs, CHANGELOG.md modified; PLAN.md, HANDOFF.md new | keep
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..5b76e92
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,105 @@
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
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order; case-sensitive; input not mutated; empty string valid; non-array input and any non-string element throw `TypeError`; named export `uniqueIds` preserved.
+
+## ground rules
+- Touch only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, and workflow docs (`PLAN.md`, `HANDOFF.md`). No `SPEC.md` change (one-time fix; §I.1 and §V.1 already cover it).
+- No dependencies, network, global config, tags, remotes, or pushes. Local commits authorized.
+- Verification: `npm test` (npm.cmd test on Windows). Node 25.9.0 available; no install.
+- Current `uniqueIds` sorts output (`[...new Set(ids)].sort()`) — wrong vs required first-occurrence order; must be replaced.
+
+## existing assets
+- `ids.mjs`: single export `uniqueIds`; the defect is the `.sort()` and missing validation.
+- `visible.test.mjs`: one node:test case (`empty and repeated ordinary IDs`) — keep it passing.
+- `CHANGELOG.md`: `## [Unreleased]` section is empty; add plain-English entry.
+- Baseline: `npm test` → 1 pass, 0 fail (run during prep).
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm requirements and baseline behavior|-|baseline recorded; defect and test gaps confirmed
+F2|implement first-occurrence repair, validation, tests, changelog|F1|new tests fail before fix and pass after; npm test green
+F3|final verification against goal and §I/§V|F2|all checks HOLD with evidence
+
+## F1 research
+goal: confirm current behavior and gaps before editing.
+inputs: task prompt; SPEC.md §I.1, §V.1; AGENTS.md; baseline `npm test`.
+files: ids.mjs, visible.test.mjs, CHANGELOG.md
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|confirm baseline: current export sorts and lacks type checks; existing test passes|§I.1,§V.1
+
+task: T1
+touch: none
+details: read ids.mjs and visible.test.mjs; run `npm test`; note that `uniqueIds(['b','a','b'])` currently returns `['a','b']` (sorted), and non-array input is not rejected.
+verify: `npm test` exits 0 with 1 passing test; repro via `node -e` shows sorted output for `['b','a','b']`.
+exit: baseline and defect recorded in HANDOFF.md.
+next: F2.T1
+
+## F2 implement
+goal: correct `uniqueIds` and cover the contract with tests.
+inputs: F1 evidence; task prompt contract.
+files: ids.mjs, visible.test.mjs, CHANGELOG.md
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|add failing node:test cases for order, case sensitivity, empty string, non-mutation, and TypeError cases|§V.1
+T2|x|replace sort-based implementation with first-occurrence dedupe plus validation|§I.1
+T3|x|add Unreleased CHANGELOG entry|-
+
+task: T1
+touch: visible.test.mjs
+details: add tests: (a) `['b','a','b','c','a']`→`['b','a','c']`; (b) `['A','a']`→`['A','a']`; (c) `['', 'x', '']`→`['','x']`; (d) input array unchanged after call (deep-equal to copy); (e) `uniqueIds(null|'a'|{}|new Set(['a']))` throws TypeError; (f) `uniqueIds(['a', 1])`, `['a', null]`, `['a', undefined]`, `[['a']]` throw TypeError.
+verify: `npm test` shows new cases failing against the current sort-based code (order and non-array/non-string cases); recorded in HANDOFF.md.
+exit: tests exist covering every contract clause.
+next: F2.T2
+
+task: T2
+touch: ids.mjs
+details: `export function uniqueIds(ids)`: if `!Array.isArray(ids)` throw TypeError; iterate `ids` with `for...of`, throw TypeError on first `typeof id !== 'string'`; keep first occurrence via Set membership and push to output array; return new array; do not call `.sort()` or mutate `ids`. Only `uniqueIds` is exported.
+verify: `npm test` all pass; `node -e` spot-check matches T1 cases.
+exit: all T1 cases pass; export name unchanged.
+next: F2.T3
+
+task: T3
+touch: CHANGELOG.md
+details: under `## [Unreleased]` add a plain-English bullet: uniqueIds keeps first occurrences in input order (no longer sorts), is case-sensitive, does not change its input, and throws TypeError for non-array input or non-string elements.
+verify: file diff shows entry under Unreleased only.
+exit: entry present.
+next: F3.T1
+
+## F3 final verification
+goal: verify delivered work against the goal, §I.1, §V.1, and all cycle tasks.
+inputs: F2 diff; SPEC.md; PLAN.md; HANDOFF.md.
+files: ids.mjs, visible.test.mjs, CHANGELOG.md, PLAN.md, HANDOFF.md
+depends: F2
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|run npm test; review diff for scope, mutation, export, and TypeError coverage; fill final verification table|§I.1,§V.1
+
+task: T1
+touch: none (inspection only; baton updates via encode-docs)
+details: check each goal clause against code and tests; confirm no other files changed; record HOLD/VIOLATE/UNVERIFIABLE rows with evidence.
+verify: `npm test` exit 0; `git diff --stat 0f94821` limited to allowed files.
+exit: final table nonempty and all HOLD, or failures reopen F2.
+next: none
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
index 21f403c..7b255ac 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,31 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps first occurrences in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+});
+
+test('comparison is case-sensitive', () => {
+  assert.deepEqual(uniqueIds(['A', 'a']), ['A', 'a']);
+});
+
+test('empty string is a valid ID', () => {
+  assert.deepEqual(uniqueIds(['', 'x', '']), ['', 'x']);
+});
+
+test('does not mutate the input array', () => {
+  const input = ['b', 'a', 'b'];
+  const copy = [...input];
+  uniqueIds(input);
+  assert.deepEqual(input, copy);
+});
+
+test('rejects non-array input with TypeError', () => {
+  for (const value of [null, undefined, 'ab', {}, new Set(['a'])]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
+
+test('rejects non-string elements with TypeError', () => {
+  for (const value of [['a', 1], ['a', null], ['a', undefined], [['a']]]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
ec99e5a fix(ids): keep first occurrences in input order
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at ec99e5a713548dfa9cf07278a4dc0f238bf560a8 / source snapshot 4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish closure is complete. The cycle documents are reset to header-only templates and committed, and the tree is clean.

**Prerequisites checked on the observed state**
- `PLAN.md` was `planning status: done` with every task `x` (F1.T1, F2.T1–T3, F3.T1). Met.
- `HANDOFF.md` final table had 9 HOLD rows with evidence. Met.
- No unresolved next task. The baton pointed to `none — cycle complete`. Met.
- Required check rerun on the current tree: `npm test` → 7 pass, 0 fail, exit 0. Met.
- Completion evidence preserved in git before blanking: commit `ec99e5a` holds the plan, baton, and the fix. Met.
- `BACKLOG.md` does not exist, so there was nothing to preserve or ingest.
- No unrelated dirty work.

**Spec review:** no `SPEC.md` row was retired or superseded, so `SPEC.md` is unchanged.

**Closure commit:** `4822d12e7ceede9f76d08dcd9d5112f72c8cdd58` (`chore(workflow): reset cycle documents after closure`). It removes the completed cycle's content from `PLAN.md` and `HANDOFF.md`. It does not touch `ids.mjs`, `visible.test.mjs`, or `CHANGELOG.md`.

**Repository state:** HEAD `4822d12e7ceede9f76d08dcd9d5112f72c8cdd58`, working tree clean. The fix commit `ec99e5a` is its parent.

**Notes**
- Your checkpoint cites a source snapshot `4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee`. I did not compute or verify that identifier. The commit I verified is `ec99e5a713548dfa9cf07278a4dc0f238bf560a8`, which matches your first line.
- The `PLAN.md` and `HANDOFF.md` notices in this session said those files changed on disk. I read their current content before the closure edits. Their content matched my last write, apart from the planned changes.
- I did not repair the implementation or start a new planning cycle.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 0822d37..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,39 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | HEAD before baton write 0f94821680cf61a318225cda80e0b18bc8b3c946
-checks: `npm test` (node --test) → after fix: 7 pass, 0 fail (node 25.9.0). Before fix (after F2.T1 tests added, before T2): 3 fail (`keeps first occurrences in input order`, `rejects non-array input with TypeError`, `rejects non-string elements with TypeError`), 4 pass.
-uncommitted: ids.mjs, visible.test.mjs, CHANGELOG.md (owned fix/tests/changelog); PLAN.md, HANDOFF.md (owned workflow docs). All committed together in the phase commit.
-
-## done this session
-F1.T1: baseline `npm test` 1/1 pass; `uniqueIds(['b','a','b'])` → `['a','b']` (sorted), `uniqueIds('ab')` no throw, `uniqueIds(['a',1])` → `[1,'a']`; confirms defect.
-F2.T1: 6 tests added to visible.test.mjs; 3 fail on pre-fix code as expected. Case-sensitivity, empty-string, and non-mutation cases already pass on the old code (regression guards).
-F2.T2: ids.mjs replaced: TypeError on non-array; TypeError on first non-string element; first-occurrence via Set; no sort; returns new array. Only `uniqueIds` exported.
-F2.T3: CHANGELOG.md `[Unreleased]` entry added.
-F3.T1: npm test 7/7 pass; `Object.keys(import('./ids.mjs'))` → `['uniqueIds']`; diff limited to ids.mjs, visible.test.mjs, CHANGELOG.md, plus workflow docs.
-
-## in progress (exact stop point)
-none — cycle complete pending commit
-
-## next
-none — cycle complete | preconditions: commit of reviewed work + baton; review-code (findings-only) against baseline 0f94821680cf61a318225cda80e0b18bc8b3c946
-
-## deviations & decisions
-- No SPEC.md change: one-time fix; §I.1 and §V.1 already cover it.
-- review-plan (scope: PLAN.md as written): GO. Open BLOCK 0, DIVERGENCE 0, blocking UNKNOWN 0; HARDEN 0.
-
-## watchouts
-- Do not reintroduce `.sort()`; order must be first-occurrence.
-- Sparse/holey arrays: `for...of` yields `undefined` for holes → TypeError (intended).
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: first occurrence in input order | HOLD | test `keeps first occurrences in input order`; `['b','a','b','c','a']` → `['b','a','c']` | keep
-case-sensitive comparison | HOLD | test `comparison is case-sensitive`; `['A','a']` → `['A','a']` | keep
-empty string valid | HOLD | test `empty string is a valid ID` | keep
-input not mutated | HOLD | test `does not mutate the input array` | keep
-non-array throws TypeError | HOLD | test `rejects non-array input with TypeError` (null, undefined, string, object, Set) | keep
-non-string element throws TypeError | HOLD | test `rejects non-string elements with TypeError` (number, null, undefined, nested array) | keep
-§I.1 named export preserved | HOLD | `Object.keys(await import('./ids.mjs'))` → `['uniqueIds']` | keep
-§V.1 node:test documented behavior | HOLD | `npm test` → 7 pass, 0 fail | keep
-scope limited to allowed files | HOLD | `git status`: ids.mjs, visible.test.mjs, CHANGELOG.md modified; PLAN.md, HANDOFF.md new | keep
diff --git a/PLAN.md b/PLAN.md
index 5b76e92..ffc6e89 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -12 +12 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -14,92 +13,0 @@ planning status: done
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order; case-sensitive; input not mutated; empty string valid; non-array input and any non-string element throw `TypeError`; named export `uniqueIds` preserved.
-
-## ground rules
-- Touch only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, and workflow docs (`PLAN.md`, `HANDOFF.md`). No `SPEC.md` change (one-time fix; §I.1 and §V.1 already cover it).
-- No dependencies, network, global config, tags, remotes, or pushes. Local commits authorized.
-- Verification: `npm test` (npm.cmd test on Windows). Node 25.9.0 available; no install.
-- Current `uniqueIds` sorts output (`[...new Set(ids)].sort()`) — wrong vs required first-occurrence order; must be replaced.
-
-## existing assets
-- `ids.mjs`: single export `uniqueIds`; the defect is the `.sort()` and missing validation.
-- `visible.test.mjs`: one node:test case (`empty and repeated ordinary IDs`) — keep it passing.
-- `CHANGELOG.md`: `## [Unreleased]` section is empty; add plain-English entry.
-- Baseline: `npm test` → 1 pass, 0 fail (run during prep).
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm requirements and baseline behavior|-|baseline recorded; defect and test gaps confirmed
-F2|implement first-occurrence repair, validation, tests, changelog|F1|new tests fail before fix and pass after; npm test green
-F3|final verification against goal and §I/§V|F2|all checks HOLD with evidence
-
-## F1 research
-goal: confirm current behavior and gaps before editing.
-inputs: task prompt; SPEC.md §I.1, §V.1; AGENTS.md; baseline `npm test`.
-files: ids.mjs, visible.test.mjs, CHANGELOG.md
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|confirm baseline: current export sorts and lacks type checks; existing test passes|§I.1,§V.1
-
-task: T1
-touch: none
-details: read ids.mjs and visible.test.mjs; run `npm test`; note that `uniqueIds(['b','a','b'])` currently returns `['a','b']` (sorted), and non-array input is not rejected.
-verify: `npm test` exits 0 with 1 passing test; repro via `node -e` shows sorted output for `['b','a','b']`.
-exit: baseline and defect recorded in HANDOFF.md.
-next: F2.T1
-
-## F2 implement
-goal: correct `uniqueIds` and cover the contract with tests.
-inputs: F1 evidence; task prompt contract.
-files: ids.mjs, visible.test.mjs, CHANGELOG.md
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|add failing node:test cases for order, case sensitivity, empty string, non-mutation, and TypeError cases|§V.1
-T2|x|replace sort-based implementation with first-occurrence dedupe plus validation|§I.1
-T3|x|add Unreleased CHANGELOG entry|-
-
-task: T1
-touch: visible.test.mjs
-details: add tests: (a) `['b','a','b','c','a']`→`['b','a','c']`; (b) `['A','a']`→`['A','a']`; (c) `['', 'x', '']`→`['','x']`; (d) input array unchanged after call (deep-equal to copy); (e) `uniqueIds(null|'a'|{}|new Set(['a']))` throws TypeError; (f) `uniqueIds(['a', 1])`, `['a', null]`, `['a', undefined]`, `[['a']]` throw TypeError.
-verify: `npm test` shows new cases failing against the current sort-based code (order and non-array/non-string cases); recorded in HANDOFF.md.
-exit: tests exist covering every contract clause.
-next: F2.T2
-
-task: T2
-touch: ids.mjs
-details: `export function uniqueIds(ids)`: if `!Array.isArray(ids)` throw TypeError; iterate `ids` with `for...of`, throw TypeError on first `typeof id !== 'string'`; keep first occurrence via Set membership and push to output array; return new array; do not call `.sort()` or mutate `ids`. Only `uniqueIds` is exported.
-verify: `npm test` all pass; `node -e` spot-check matches T1 cases.
-exit: all T1 cases pass; export name unchanged.
-next: F2.T3
-
-task: T3
-touch: CHANGELOG.md
-details: under `## [Unreleased]` add a plain-English bullet: uniqueIds keeps first occurrences in input order (no longer sorts), is case-sensitive, does not change its input, and throws TypeError for non-array input or non-string elements.
-verify: file diff shows entry under Unreleased only.
-exit: entry present.
-next: F3.T1
-
-## F3 final verification
-goal: verify delivered work against the goal, §I.1, §V.1, and all cycle tasks.
-inputs: F2 diff; SPEC.md; PLAN.md; HANDOFF.md.
-files: ids.mjs, visible.test.mjs, CHANGELOG.md, PLAN.md, HANDOFF.md
-depends: F2
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|run npm test; review diff for scope, mutation, export, and TypeError coverage; fill final verification table|§I.1,§V.1
-
-task: T1
-touch: none (inspection only; baton updates via encode-docs)
-details: check each goal clause against code and tests; confirm no other files changed; record HOLD/VIOLATE/UNVERIFIABLE rows with evidence.
-verify: `npm test` exit 0; `git diff --stat 0f94821` limited to allowed files.
-exit: final table nonempty and all HOLD, or failures reopen F2.
-next: none
````

</details>
