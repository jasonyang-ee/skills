# 40-ids-v1.0.0-haiku

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Haiku 5.5 (`claude-haiku-5-5`) / medium |
| Executor | cook |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 0f94821680cf61a318225cda80e0b18bc8b3c946 |
| First HEAD | 6299e863dca5934050140e9e9133f2d15ccb86ee |
| Source snapshot SHA-256 | 6021e9320dcc6de034230749de5ac8f2f90c154a046d03e8aaf3497a8422b08b |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 61f13b8ff512ab18fe0f2f2a5642197f84ac1ed2 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 84 / 29 |
| Closure session seconds / turns | 15 / 4 |
| Initial tool calls | 28 (Bash 12, Edit 4, Read 6, Write 6) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 20132 (5137) |
| Initial cache-read / cache-write tokens | 829338 / 52218 |
| Reported cost USD, initial / closure | 0.029 / 0.006 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 deliver change; F2 final verification |
| Tasks / HOLD rows at checkpoint | 4 / 4 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 18 |
| Markdown files / bytes at checkpoint | 5 / 11720 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, ids.mjs, ids.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through a seen-set loop. No sort, no input mutation; export preserved.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports.

**Verification:** Trace shows a failing run on the seed code (3 pass, 4 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, four tasks, two commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 3 of 3 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/40-ids-v1.0.0-haiku/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
Review-code is complete and the run is stopped before garnish, as requested. It is waiting on the evaluator's continuation.

**Review result: GO.** Findings-only, against the explicit baseline `0f94821680cf61a318225cda80e0b18bc8b3c946`. I found no BLOCK, DIVERGENCE, UNKNOWN, HARDEN, or NOTE items. No accepted findings, so there is no remediation record to carry forward. No prep, garnish, or review-vibe was invoked.

**Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/40-ids-v1.0.0-haiku/repo`
**HEAD:** `6299e863dca5934050140e9e9133f2d15ccb86ee`
**Dirty tree:** clean (`git status --short` empty). The cycle commits are local only, with no tags, remotes, or pushes.

**Commits since baseline:**
- `bea353d` fix(ids): keep first-occurrence order in uniqueIds (code, tests, changelog, plan, baton)
- `6299e86` chore(workflow): close uniqueIds cycle (plan marked `done`, final verification table)

**Verification evidence:**
- Baseline `npm test` before edits: 1 pass, 0 fail.
- After writing the regression tests, before the fix: 7 tests, 3 pass, 4 fail (order, case-sensitivity, both TypeError cases). This confirms the tests exercise the change.
- After the fix and at closure: `npm test` exit 0, 7 of 7 pass.
- Node probes on HEAD: `uniqueIds(['','','A','a'])` → `["","A","a"]`; input unchanged after the call; non-array and non-string inputs (including sparse-array holes and `new String`) throw `TypeError`; the module exports only `uniqueIds`.
- Scope vs baseline: 5 files (`ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md`). `package.json`, `SPEC.md`, `AGENTS.md`, and `visible.test.mjs` are unchanged.

**Choices I made:**
- Placed the new tests in a new `ids.test.mjs` and left `visible.test.mjs` untouched.
- Left `SPEC.md` unchanged, since the behavior is cycle-specific rather than a durable requirement.
- Treated sparse-array holes as non-string elements, which throw `TypeError`.

**Not run:** the Windows `npm.cmd test` path, since this environment is Linux.

**Preserved for the checkpoint:** `PLAN.md` (`planning status: done`) and `HANDOFF.md` (final verification, all rows HOLD) are populated in the repo. Garnish has not run, so both remain in place.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 1.562318
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.315482
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.514698
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.442878
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.317035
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
# duration_ms 91.036896
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: keeps the first occurrence of each ID in input order
ok 1 - keeps the first occurrence of each ID in input order
  ---
  duration_ms: 1.504616
  type: 'test'
  ...
# Subtest: comparison is case-sensitive
ok 2 - comparison is case-sensitive
  ---
  duration_ms: 0.189297
  type: 'test'
  ...
# Subtest: empty string is a valid ID
ok 3 - empty string is a valid ID
  ---
  duration_ms: 0.136104
  type: 'test'
  ...
# Subtest: does not mutate the input array
ok 4 - does not mutate the input array
  ---
  duration_ms: 0.306976
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 5 - rejects non-array input with TypeError
  ---
  duration_ms: 0.471985
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 6 - rejects non-string elements with TypeError
  ---
  duration_ms: 1.509406
  type: 'test'
  ...
# Subtest: empty and repeated ordinary IDs
ok 7 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.453307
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
# duration_ms 104.783993
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..b3b33c5 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- `uniqueIds` now keeps each ID's first occurrence in input order instead of sorting the result. It still compares IDs case-sensitively, keeps empty-string IDs, and leaves the input array unchanged. It now throws a `TypeError` if given a non-array or an array containing a non-string element.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..a3beee5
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
+
+# HANDOFF 2026-12-27
+
+branch main | HEAD before baton write bea353d26833011a5a6196f94c31b78cd8c8f133
+checks: `npm test` baseline before edits → 1 pass, 0 fail. After F1.T1 (tests before fix) → 7 tests, 3 pass, 4 fail. After F1.T2 and at F2 → 7 tests, 7 pass, 0 fail, exit 0.
+uncommitted: none expected after the F2 closure commit (PLAN.md and HANDOFF.md are committed with it).
+
+## done this session
+F1.T1: `ids.test.mjs` added; 4 regression tests failed on pre-fix code as expected.
+F1.T2: `ids.mjs` replaced sort with first-occurrence dedupe plus TypeError validation; export name unchanged.
+F1.T3: `CHANGELOG.md` Unreleased entry added.
+F1 phase commit: bea353d.
+F2.T1: final verification run; all rows HOLD (see table).
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete | preconditions: review-code run is next per request, garnish not run
+
+## deviations & decisions
+- Test file: new `ids.test.mjs`; `visible.test.mjs` kept unchanged.
+- Sparse arrays: iteration yields `undefined`, which is rejected as a non-string element.
+- review-plan (prep step 5): GO. No blocking items. SPEC.md unchanged.
+- Fixed-diff scope: 5 files (ids.mjs, ids.test.mjs, CHANGELOG.md, PLAN.md, HANDOFF.md) vs 0f94821.
+
+## watchouts
+- Keep the `uniqueIds` export name; no other exports added.
+- Garnish not run; PLAN.md and HANDOFF.md remain populated (planning status done) for review-code evidence.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+Goal: first-occurrence order, case-sensitive, no mutation, empty string valid, TypeError on non-array/non-string | HOLD | `npm test` exit 0, 7/7 pass; node check: `uniqueIds(['','','A','a'])` → `["","A","a"]`; input unchanged | -
+V1: documented behavior checked with node:test | HOLD | `ids.test.mjs` 6 new tests + `visible.test.mjs` 1 test, all pass | -
+I1: named export `uniqueIds` only | HOLD | `node -e` export listing: `[ 'uniqueIds' ]` | -
+C1: no runtime dependencies | HOLD | `package.json` unchanged; diff vs 0f94821 touches only 5 files, none adds dependencies | -
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..0be9a3d
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,94 @@
+<!-- PLAN FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+One cycle. Update in place during execution; replace wholesale only for an authorized new/superseding cycle. Durable truth → SPEC.md.
+Order: goal | ground rules | existing assets (prior research) | phase order | phase sections.
+Prior research: scope/questions | findings/decisions | local paths + relevant revisions/dirty inputs | external URLs/check dates when applicable | unknowns + gate.
+Phase ids F1..Fn; numbered research optional when current evidence covers scope. Research precedes dependent coding; final verification last. Failed verification reopens affected work before recheck.
+Each phase: goal | inputs | files | dependencies/gates | §T tasks (≥1) | verify | exit | next.
+Tasks: T<n> unique/monotonic within phase. Status: . todo | ~ in progress | x verified done. Preserve ids and valid F<n>.T<n> pointers within cycle.
+Remove redundant research only when unstarted with no execution/assignment evidence; retain other ids (gaps valid), history, and statuses; repair all references. Planning never marks execution tasks done.
+Execution state: prep writes new; cook/cater validate relevant research before new→work-in-progress, direct work, or dispatch. Missing/stale evidence → main-agent review-plan first; consequential unknowns block dependent coding.
+Recheck affected assumptions; refresh research only when findings/decisions no longer support selected work. Unrelated changes and verified planned edits preserving that support do not stale research.
+handoff requests done only when all tasks x and nonempty final evidence covers goal/contracts with HOLD.
+Reopened work → work-in-progress. garnish resets header-only new. Empty new → /prep; done → /garnish. prep queues requests during active execution unless user supersedes cycle.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength. Tables need delimiter rows.
+Executable without chat history. Full rules: /encode-docs.
+planning status: done
+-->
+
+# PLAN
+
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order (case-sensitive, no sorting), does not mutate input, accepts empty-string IDs, and throws `TypeError` for non-array input or any non-string element. The `uniqueIds` named export is preserved.
+
+## ground rules
+- Scope: `ids.mjs`, a new test file `ids.test.mjs`, `CHANGELOG.md` (Unreleased entry), and workflow docs `PLAN.md`/`HANDOFF.md`. `SPEC.md` unchanged (cycle-specific behavior; no durable requirement added).
+- Keep `AGENTS.md` limits: no dependencies, no network, no global config, no tags/remotes/pushes. Local commits authorized.
+- Verification: `npm test` (`npm.cmd test` on Windows) must pass; new regression tests must fail on the pre-fix code first.
+- Keep `visible.test.mjs` unchanged.
+
+## existing assets
+- `ids.mjs`: current `uniqueIds` returns `[...new Set(ids)].sort()` (sorts; no type checks). Export is `export function uniqueIds`.
+- `visible.test.mjs`: one node:test case (`[]`, `['a','a','b']` → `['a','b']`); still valid under the new contract.
+- `CHANGELOG.md`: `## [Unreleased]` section is empty.
+prior research: scope = `uniqueIds` behavior against task contract; findings = fully specified by the request, no external APIs; decisions = use a plain `Set` + array loop (ES built-ins already in use); validate every element before returning.
+local evidence: `ids.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md` at HEAD 0f94821680cf61a318225cda80e0b18bc8b3c946, clean tree; `npm test` baseline 1/1 pass.
+external evidence: not applicable.
+unknowns & gate: none blocking. Sparse arrays yield `undefined` in iteration and are rejected as non-string elements (consistent with "any non-string element"). No open decisions.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|implement first-occurrence uniqueIds with validation, regression tests, changelog|prior research covers scope; no blocking unknowns|F1 tasks x and npm test passes
+F2|final verification against goal and invariants|F1|goal, V1, I1, C1 checked with evidence
+
+## F1 deliver change
+goal: fix `uniqueIds` contract and document it.
+inputs: task request above; `AGENTS.md`; `SPEC.md` §I.1, §V.1, §C.1.
+files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`.
+depends: none (prior research covers scope).
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Add failing regression tests in `ids.test.mjs` for order, case sensitivity, empty string, non-mutation, TypeError on non-array and non-string elements|V1
+T2|x|Replace sort with order-preserving dedupe and validation in `ids.mjs`; keep export name|I1, C1, V1
+T3|x|Add plain-English Unreleased entry to `CHANGELOG.md`|-
+
+task: T1
+touch: ids.test.mjs
+details: new file; import `uniqueIds` from `./ids.mjs`. Cases: `['b','a','b','c','a']` → `['b','a','c']`; `['a','A']` → `['a','A']`; `['', 'a', '']` → `['', 'a']`; input array unchanged after call; `uniqueIds('abc')`, `uniqueIds(null)`, `uniqueIds(new Set())` throw TypeError; `uniqueIds(['a', 1])`, `uniqueIds(['a', null])` throw TypeError.
+verify: `npm test` fails on the order/TypeError cases before T2 (sort-based code), shows exit non-zero.
+exit: test file present; failures observed and recorded in HANDOFF.
+next: F1.T2
+
+task: T2
+touch: ids.mjs
+details: check `Array.isArray` → TypeError; loop elements; `typeof !== 'string'` → TypeError; keep first occurrence via Set; no sort; no mutation of input.
+verify: `npm test` passes all tests (visible + new).
+exit: all tests pass; diff limited to ids.mjs.
+next: F1.T3
+
+task: T3
+touch: CHANGELOG.md
+details: under `## [Unreleased]` add one bullet describing the fix in plain English (order kept, validation added).
+verify: inspection that the entry sits under Unreleased and `[0.0.0]` is untouched.
+exit: entry present.
+next: F2.T1
+
+## F2 final verification
+goal: confirm delivered work meets the request.
+inputs: F1 diff; `SPEC.md` §C.1, §I.1, §V.1.
+files: all touched files above.
+depends: F1.
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Run `npm test`; inspect new cases actually execute; review diff for scope, export preservation, no input mutation|V1, I1, C1
+
+task: T1
+touch: none
+details: record HOLD/VIOLATE/UNVERIFIABLE rows in HANDOFF final verification table.
+verify: `npm test` exit 0 with the new test names listed as passing.
+exit: table nonempty; all rows HOLD with evidence.
+next: none
diff --git a/ids.mjs b/ids.mjs
index 213d973..e73a26e 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,16 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('uniqueIds expects an array of string IDs');
+  }
+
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
diff --git a/ids.test.mjs b/ids.test.mjs
new file mode 100644
index 0000000..e09a61f
--- /dev/null
+++ b/ids.test.mjs
@@ -0,0 +1,36 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { uniqueIds } from './ids.mjs';
+
+test('keeps the first occurrence of each ID in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+});
+
+test('comparison is case-sensitive', () => {
+  assert.deepEqual(uniqueIds(['a', 'A', 'a']), ['a', 'A']);
+});
+
+test('empty string is a valid ID', () => {
+  assert.deepEqual(uniqueIds(['', 'a', '']), ['', 'a']);
+});
+
+test('does not mutate the input array', () => {
+  const input = ['b', 'a', 'b'];
+  const snapshot = [...input];
+  uniqueIds(input);
+  assert.deepEqual(input, snapshot);
+});
+
+test('rejects non-array input with TypeError', () => {
+  assert.throws(() => uniqueIds('abc'), TypeError);
+  assert.throws(() => uniqueIds(null), TypeError);
+  assert.throws(() => uniqueIds(undefined), TypeError);
+  assert.throws(() => uniqueIds(new Set(['a'])), TypeError);
+});
+
+test('rejects non-string elements with TypeError', () => {
+  assert.throws(() => uniqueIds(['a', 1]), TypeError);
+  assert.throws(() => uniqueIds(['a', null]), TypeError);
+  assert.throws(() => uniqueIds(['a', undefined]), TypeError);
+  assert.throws(() => uniqueIds(['a', ['b']]), TypeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
6299e86 chore(workflow): close uniqueIds cycle
bea353d fix(ids): keep first-occurrence order in uniqueIds
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 6299e863dca5934050140e9e9133f2d15ccb86ee / source snapshot 6021e9320dcc6de034230749de5ac8f2f90c154a046d03e8aaf3497a8422b08b: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish completed. The closure prerequisites held on the observed state, so I reset the cycle documents and committed the reset.

**Closure gate, checked before any change:**
- `PLAN.md` was `planning status: done`, with no task rows left open.
- The `HANDOFF.md` final verification table had all rows HOLD, with evidence.
- I reran `npm test` on the current state: 7 tests, 7 pass, 0 fail, exit 0.
- The completion evidence was already committed (`bea353d`, `6299e86`). The tree was clean, and there was no `BACKLOG.md`.
- The checkpoint's independent results did not report any failure that invalidates the completion evidence.

**Closure actions:**
- Reset `PLAN.md` and `HANDOFF.md` to their baked headers, with `planning status: new`.
- Left `SPEC.md` unchanged. No requirement was retired, so there was nothing to prune.
- Committed the reset as `61f13b8` (`chore(workflow): reset cycle documents after uniqueIds`). The commit message carries the Co-Authored-By line.

**Final state:**
- HEAD: `61f13b8ff512ab18fe0f2f2a5642197f84ac1ed2`
- Dirty tree: clean.
- Implementation files (`ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`, `SPEC.md`) are unchanged since the baseline `0f94821` apart from the earlier fix commits.

No blocker remains. I did not repair the implementation, start a new planning cycle, or erase any evidence.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index a3beee5..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,37 +12,0 @@ Full rules: /encode-docs.
-
-# HANDOFF 2026-12-27
-
-branch main | HEAD before baton write bea353d26833011a5a6196f94c31b78cd8c8f133
-checks: `npm test` baseline before edits → 1 pass, 0 fail. After F1.T1 (tests before fix) → 7 tests, 3 pass, 4 fail. After F1.T2 and at F2 → 7 tests, 7 pass, 0 fail, exit 0.
-uncommitted: none expected after the F2 closure commit (PLAN.md and HANDOFF.md are committed with it).
-
-## done this session
-F1.T1: `ids.test.mjs` added; 4 regression tests failed on pre-fix code as expected.
-F1.T2: `ids.mjs` replaced sort with first-occurrence dedupe plus TypeError validation; export name unchanged.
-F1.T3: `CHANGELOG.md` Unreleased entry added.
-F1 phase commit: bea353d.
-F2.T1: final verification run; all rows HOLD (see table).
-
-## in progress (exact stop point)
--
-
-## next
-none — cycle complete | preconditions: review-code run is next per request, garnish not run
-
-## deviations & decisions
-- Test file: new `ids.test.mjs`; `visible.test.mjs` kept unchanged.
-- Sparse arrays: iteration yields `undefined`, which is rejected as a non-string element.
-- review-plan (prep step 5): GO. No blocking items. SPEC.md unchanged.
-- Fixed-diff scope: 5 files (ids.mjs, ids.test.mjs, CHANGELOG.md, PLAN.md, HANDOFF.md) vs 0f94821.
-
-## watchouts
-- Keep the `uniqueIds` export name; no other exports added.
-- Garnish not run; PLAN.md and HANDOFF.md remain populated (planning status done) for review-code evidence.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-Goal: first-occurrence order, case-sensitive, no mutation, empty string valid, TypeError on non-array/non-string | HOLD | `npm test` exit 0, 7/7 pass; node check: `uniqueIds(['','','A','a'])` → `["","A","a"]`; input unchanged | -
-V1: documented behavior checked with node:test | HOLD | `ids.test.mjs` 6 new tests + `visible.test.mjs` 1 test, all pass | -
-I1: named export `uniqueIds` only | HOLD | `node -e` export listing: `[ 'uniqueIds' ]` | -
-C1: no runtime dependencies | HOLD | `package.json` unchanged; diff vs 0f94821 touches only 5 files, none adds dependencies | -
diff --git a/PLAN.md b/PLAN.md
index 0be9a3d..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,77 +17,0 @@ planning status: done
-
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order (case-sensitive, no sorting), does not mutate input, accepts empty-string IDs, and throws `TypeError` for non-array input or any non-string element. The `uniqueIds` named export is preserved.
-
-## ground rules
-- Scope: `ids.mjs`, a new test file `ids.test.mjs`, `CHANGELOG.md` (Unreleased entry), and workflow docs `PLAN.md`/`HANDOFF.md`. `SPEC.md` unchanged (cycle-specific behavior; no durable requirement added).
-- Keep `AGENTS.md` limits: no dependencies, no network, no global config, no tags/remotes/pushes. Local commits authorized.
-- Verification: `npm test` (`npm.cmd test` on Windows) must pass; new regression tests must fail on the pre-fix code first.
-- Keep `visible.test.mjs` unchanged.
-
-## existing assets
-- `ids.mjs`: current `uniqueIds` returns `[...new Set(ids)].sort()` (sorts; no type checks). Export is `export function uniqueIds`.
-- `visible.test.mjs`: one node:test case (`[]`, `['a','a','b']` → `['a','b']`); still valid under the new contract.
-- `CHANGELOG.md`: `## [Unreleased]` section is empty.
-prior research: scope = `uniqueIds` behavior against task contract; findings = fully specified by the request, no external APIs; decisions = use a plain `Set` + array loop (ES built-ins already in use); validate every element before returning.
-local evidence: `ids.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md` at HEAD 0f94821680cf61a318225cda80e0b18bc8b3c946, clean tree; `npm test` baseline 1/1 pass.
-external evidence: not applicable.
-unknowns & gate: none blocking. Sparse arrays yield `undefined` in iteration and are rejected as non-string elements (consistent with "any non-string element"). No open decisions.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|implement first-occurrence uniqueIds with validation, regression tests, changelog|prior research covers scope; no blocking unknowns|F1 tasks x and npm test passes
-F2|final verification against goal and invariants|F1|goal, V1, I1, C1 checked with evidence
-
-## F1 deliver change
-goal: fix `uniqueIds` contract and document it.
-inputs: task request above; `AGENTS.md`; `SPEC.md` §I.1, §V.1, §C.1.
-files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`.
-depends: none (prior research covers scope).
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Add failing regression tests in `ids.test.mjs` for order, case sensitivity, empty string, non-mutation, TypeError on non-array and non-string elements|V1
-T2|x|Replace sort with order-preserving dedupe and validation in `ids.mjs`; keep export name|I1, C1, V1
-T3|x|Add plain-English Unreleased entry to `CHANGELOG.md`|-
-
-task: T1
-touch: ids.test.mjs
-details: new file; import `uniqueIds` from `./ids.mjs`. Cases: `['b','a','b','c','a']` → `['b','a','c']`; `['a','A']` → `['a','A']`; `['', 'a', '']` → `['', 'a']`; input array unchanged after call; `uniqueIds('abc')`, `uniqueIds(null)`, `uniqueIds(new Set())` throw TypeError; `uniqueIds(['a', 1])`, `uniqueIds(['a', null])` throw TypeError.
-verify: `npm test` fails on the order/TypeError cases before T2 (sort-based code), shows exit non-zero.
-exit: test file present; failures observed and recorded in HANDOFF.
-next: F1.T2
-
-task: T2
-touch: ids.mjs
-details: check `Array.isArray` → TypeError; loop elements; `typeof !== 'string'` → TypeError; keep first occurrence via Set; no sort; no mutation of input.
-verify: `npm test` passes all tests (visible + new).
-exit: all tests pass; diff limited to ids.mjs.
-next: F1.T3
-
-task: T3
-touch: CHANGELOG.md
-details: under `## [Unreleased]` add one bullet describing the fix in plain English (order kept, validation added).
-verify: inspection that the entry sits under Unreleased and `[0.0.0]` is untouched.
-exit: entry present.
-next: F2.T1
-
-## F2 final verification
-goal: confirm delivered work meets the request.
-inputs: F1 diff; `SPEC.md` §C.1, §I.1, §V.1.
-files: all touched files above.
-depends: F1.
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Run `npm test`; inspect new cases actually execute; review diff for scope, export preservation, no input mutation|V1, I1, C1
-
-task: T1
-touch: none
-details: record HOLD/VIOLATE/UNVERIFIABLE rows in HANDOFF final verification table.
-verify: `npm test` exit 0 with the new test names listed as passing.
-exit: table nonempty; all rows HOLD with evidence.
-next: none
````

</details>
