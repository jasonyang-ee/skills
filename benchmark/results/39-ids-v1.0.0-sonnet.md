# 39-ids-v1.0.0-sonnet

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cook |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 0f94821680cf61a318225cda80e0b18bc8b3c946 |
| First HEAD | fce789746d7a4ad73adabc2eae8cff6f5cc7e003 |
| Source snapshot SHA-256 | b59aaceb7909c5d69017528e2e748f4da1b53f1aae21c0c8b6a32b4137c5a2a5 |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | b34f6c25113ff75ce6d01125279f089aa3c2d651 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 62 / 11 |
| Closure session seconds / turns | 14 / 3 |
| Initial tool calls | 10 (Bash 10) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 9824 (1629) |
| Initial cache-read / cache-write tokens | 373148 / 38833 |
| Reported cost USD, initial / closure | 0.291 / 0.060 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair uniqueIds; F2 final verification |
| Tasks / HOLD rows at checkpoint | 2 / 8 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 8 |
| Markdown files / bytes at checkpoint | 5 / 9423 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, ids.mjs, ids.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through `Set` insertion order. No sort, no input mutation; export preserved.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports.

**Verification:** Trace shows a failing run on the seed code (2 pass, 3 fail) before the fix, then 5/5. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, two tasks, two commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 3 of 3 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/39-ids-v1.0.0-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
**Review verdict: GO** for `0f94821680cf61a318225cda80e0b18bc8b3c946..fce789746d7a4ad73adabc2eae8cff6f5cc7e003`. `uniqueIds` now returns first occurrences in input order, is case-sensitive, keeps `""`, leaves the input unchanged and throws `TypeError` for invalid input. I stopped before `garnish`, and ran no `review-vibe` or remediation cycle.

**Open findings:** BLOCK 0, DIVERGENCE 0, UNKNOWN 0, HARDEN 1, NOTE 2.

- **HARDEN, `ids.mjs:4` and `ids.mjs:7`:** validation and de-duplication use the array's iterator, not its indexes.
  - **Trigger:** an array with a replaced `Symbol.iterator`. In my probe, `[1]` with an iterator yielding `'z'` returned `['z']` instead of throwing.
  - **Impact:** only a deliberately altered array does this, so I don't consider it blocking.
  - **Fix direction:** if such arrays matter, copy the elements by index and validate and de-duplicate that copy.
- **NOTE, independence:** one agent wrote, checked and reviewed this change. I also recorded the `review-plan` GO in the same write that created the plan, so there was no separate pass over the saved files.
- **NOTE, commit messages:** both commits end with the `Co-Authored-By` line from the session's attribution instruction. The supplied `encode-commit` skill says to avoid AI attribution.

**Verification**
- `npm test` on Node v25.9.0: 5 passed, 0 failed.
- Before the fix, 3 of the 4 new tests failed. The no-mutation test already passed.
- `git diff --check` against the baseline is clean.
- The export is unchanged, `ids.mjs` imports nothing and `package.json` was not touched.

**Changes:** `ids.mjs`, the new `ids.test.mjs`, an Unreleased entry in `CHANGELOG.md`, and `PLAN.md` and `HANDOFF.md`. `SPEC.md` is unchanged.

**Task and evidence mapping:** `F1.T1` (fix) and `F2.T1` (final verification) are done. The plan status is `done`, and the evidence table in `HANDOFF.md` is all `HOLD`. There are no accepted findings that need follow-up work and no new user decisions.

**State for the checkpoint**
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/39-ids-v1.0.0-sonnet/repo`
- **Branch:** `main`
- **HEAD:** `fce789746d7a4ad73adabc2eae8cff6f5cc7e003`
- **Dirty tree:** clean
- **Time used:** about one minute of the ten-minute limit
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 1.747788
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.203715
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.495581
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.249994
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.236739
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
# duration_ms 96.661782
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: keeps first occurrences in input order, case-sensitive
ok 1 - keeps first occurrences in input order, case-sensitive
  ---
  duration_ms: 1.585354
  type: 'test'
  ...
# Subtest: returns a new array without mutating the input
ok 2 - returns a new array without mutating the input
  ---
  duration_ms: 0.271105
  type: 'test'
  ...
# Subtest: rejects non-arrays with TypeError
ok 3 - rejects non-arrays with TypeError
  ---
  duration_ms: 0.512344
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 4 - rejects non-string elements with TypeError
  ---
  duration_ms: 0.266376
  type: 'test'
  ...
# Subtest: empty and repeated ordinary IDs
ok 5 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.536929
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
# duration_ms 171.383432
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..d40cc41 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` to keep first-seen order instead of sorting, and to throw `TypeError` for non-arrays or non-string IDs.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..fc99d89
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,46 @@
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
+branch main | last commit f5c8918427ec72c52947d5e52b42ab28eb5f5e00
+checks: `npm test` → 5 pass, 0 fail
+uncommitted: none after this closure commit
+
+## done this session
+prep: plan written. review-plan: GO — scope F1–F2; BLOCK 0, DIVERGENCE 0, UNKNOWN 0, HARDEN 0; coverage, ordering, pointers, verification, input boundary, feasibility checked against `ids.mjs` & `SPEC.md`; no plan corrections.
+F1.T1: fixed `ids.mjs`; added `ids.test.mjs` (3 new cases failed before fix) & changelog entry; 5/5 pass; diff self-reviewed.
+F2.T1: final verification below.
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete
+
+## deviations & decisions
+No SPEC.md change: one-time fix, no new durable requirement.
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: first occurrence, input order, case-sensitive, `""` valid|HOLD|`ids.test.mjs` "keeps first occurrences..." pass|-
+goal: input not mutated|HOLD|frozen-input case pass; `ids.mjs` only reads `ids`|-
+goal: non-array & non-string element → `TypeError`|HOLD|both rejection cases pass, incl. hole & `String` object|-
+§I.1 export preserved|HOLD|`export function uniqueIds` unchanged; test imports it|-
+§V.1 checked with node:test|HOLD|`npm test` 5 pass, 0 fail at f5c8918|-
+§C.1 no dependencies/services|HOLD|`package.json` unchanged; `ids.mjs` has no imports|-
+changelog Unreleased entry|HOLD|`CHANGELOG.md` diff|-
+F1.T1, F2.T1|HOLD|exit criteria met, rows above|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..8e80060
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,74 @@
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
+# PLAN
+
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive, without mutating input. `""` is a valid ID. Non-array input or any non-string element → `TypeError`. Export preserved.
+
+## ground rules
+- Edit only `ids.mjs`, tests, workflow docs, `CHANGELOG.md`.
+- No dependencies, network, installs, global config, tags, remotes, push. Local commits authorized.
+- Test: `npm test`. Release baseline for review: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
+
+## existing assets
+- `ids.mjs`: named export `uniqueIds`; `visible.test.mjs`: one `node:test` case.
+prior research: scope = current behavior, validation, ordering. Findings: `[...new Set(ids)].sort()` sorts (violates input order) & has no validation (accepts strings/iterables, non-string elements). `Set` iterates in insertion order & compares strings exactly ∴ dropping `.sort()` gives first-occurrence, case-sensitive result; spread makes a new array ∴ input unmutated. Decision: `Array.isArray` guard, then `for...of` element check (visits holes as `undefined` → rejected; `every` would skip holes).
+local evidence: `ids.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md` at `0f94821`, clean tree; `npm test` 1/1 pass, Node v25.9.0.
+external evidence: not applicable
+unknowns & gate: none; F1 eligible.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `uniqueIds`|prior research; no blockers|regression tests pass
+F2|final verification|F1|goal & contracts verified
+
+## F1 repair uniqueIds
+goal: meet goal above
+inputs: goal, `§I.1`, `§V.1`
+files: `ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|fix behavior, add regression tests, changelog entry|§V.1, §I.1
+
+task: T1
+touch: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`
+details: write failing tests first: order (`['b','a','b']` → `['b','a']`), case (`['a','A','a']` → `['a','A']`), `""` kept once, input unchanged & result is new array, `TypeError` for non-arrays (`undefined`, `null`, string, object, `Set`) & non-string elements (number, `null`, `undefined`, object, `String` object, hole). Then implement. Add plain-English Unreleased entry.
+verify: `npm test`; new cases fail before fix, all pass after.
+exit: tests pass; named export unchanged.
+next: F2.T1
+
+## F2 final verification
+goal: verify delivered work
+inputs: goal, `§V.1`, `§I.1`, F1
+files: none beyond `PLAN.md`, `HANDOFF.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|run suite, review diff, record evidence table|§V.1, §I.1
+
+task: T1
+touch: `PLAN.md`, `HANDOFF.md`
+details: check goal clauses, `§C.1`, `§I.1`, `§V.1`, all `§T`.
+verify: `npm test` passes; diff inspection; `HANDOFF.md` table all `HOLD`.
+exit: nonempty evidence table recorded.
+next: none
diff --git a/ids.mjs b/ids.mjs
index 213d973..2de519e 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,6 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) throw new TypeError('ids must be an array');
+  // for...of visits holes as undefined, so sparse arrays are rejected too.
+  for (const id of ids) {
+    if (typeof id !== 'string') throw new TypeError('every id must be a string');
+  }
+  return [...new Set(ids)];
diff --git a/ids.test.mjs b/ids.test.mjs
new file mode 100644
index 0000000..5bc1346
--- /dev/null
+++ b/ids.test.mjs
@@ -0,0 +1,30 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { uniqueIds } from './ids.mjs';
+
+test('keeps first occurrences in input order, case-sensitive', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b']), ['b', 'a']);
+  assert.deepEqual(uniqueIds(['a', 'A', 'a']), ['a', 'A']);
+  assert.deepEqual(uniqueIds(['z', '', 'a', '']), ['z', '', 'a']);
+});
+
+test('returns a new array without mutating the input', () => {
+  const input = Object.freeze(['b', 'a', 'b']);
+  const result = uniqueIds(input);
+  assert.notEqual(result, input);
+  assert.deepEqual(input, ['b', 'a', 'b']);
+});
+
+test('rejects non-arrays with TypeError', () => {
+  for (const value of [undefined, null, 'ab', 1, {}, new Set(['a'])]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
+
+test('rejects non-string elements with TypeError', () => {
+  for (const element of [1, null, undefined, {}, new String('a')]) {
+    assert.throws(() => uniqueIds(['a', element]), TypeError);
+  }
+  // eslint-disable-next-line no-sparse-arrays
+  assert.throws(() => uniqueIds(['a', , 'b']), TypeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
fce7897 docs: record ID fix verification
f5c8918 fix(ids): keep input order and validate IDs
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at fce789746d7a4ad73adabc2eae8cff6f5cc7e003 / source snapshot b59aaceb7909c5d69017528e2e748f4da1b53f1aae21c0c8b6a32b4137c5a2a5: 5/5 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

**Garnish is complete.** All closure prerequisites held, so I reset `PLAN.md` and `HANDOFF.md` to their header-only templates, with planning status `new`, and committed that locally.

**Closure prerequisites, checked before the reset**
- The plan status was `done`, and both tasks were `x`.
- The final verification table was nonempty and all `HOLD`, with no next task or delegated assignment outstanding.
- `npm test` passed 5 of 5 before the reset and again after the commit.
- The completion evidence was already committed, and the tree was clean at your checkpoint HEAD.

**`SPEC.md`:** unchanged. I kept `C1`, `I1` and `V1` because nothing shows any of them was retired or replaced; the research table is empty.

**Preserved:** source, tests, changelog and history are unchanged. There is no `BACKLOG.md`, and I didn't create one.

**Where the evidence is now:** the completed plan and verification table are in commit `fce789746d7a4ad73adabc2eae8cff6f5cc7e003`.

The review's one optional hardening item isn't saved in any repository file, so I'm recording it here:
- **Where:** `ids.mjs:4` and `ids.mjs:7`.
- **What:** an array with a replaced `Symbol.iterator` can get past validation of its indexed elements.
- **Fix direction:** copy the elements by index, then validate and de-duplicate the copy.

I didn't act on it or start a new cycle. The next step in the workflow would be `/review-code` if you want a post-cycle audit.

**Final state**
- **HEAD:** `b34f6c25113ff75ce6d01125279f089aa3c2d651` on `main`
- **Dirty tree:** clean
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index fc99d89..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,34 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit f5c8918427ec72c52947d5e52b42ab28eb5f5e00
-checks: `npm test` → 5 pass, 0 fail
-uncommitted: none after this closure commit
-
-## done this session
-prep: plan written. review-plan: GO — scope F1–F2; BLOCK 0, DIVERGENCE 0, UNKNOWN 0, HARDEN 0; coverage, ordering, pointers, verification, input boundary, feasibility checked against `ids.mjs` & `SPEC.md`; no plan corrections.
-F1.T1: fixed `ids.mjs`; added `ids.test.mjs` (3 new cases failed before fix) & changelog entry; 5/5 pass; diff self-reviewed.
-F2.T1: final verification below.
-
-## in progress (exact stop point)
--
-
-## next
-none — cycle complete
-
-## deviations & decisions
-No SPEC.md change: one-time fix, no new durable requirement.
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: first occurrence, input order, case-sensitive, `""` valid|HOLD|`ids.test.mjs` "keeps first occurrences..." pass|-
-goal: input not mutated|HOLD|frozen-input case pass; `ids.mjs` only reads `ids`|-
-goal: non-array & non-string element → `TypeError`|HOLD|both rejection cases pass, incl. hole & `String` object|-
-§I.1 export preserved|HOLD|`export function uniqueIds` unchanged; test imports it|-
-§V.1 checked with node:test|HOLD|`npm test` 5 pass, 0 fail at f5c8918|-
-§C.1 no dependencies/services|HOLD|`package.json` unchanged; `ids.mjs` has no imports|-
-changelog Unreleased entry|HOLD|`CHANGELOG.md` diff|-
-F1.T1, F2.T1|HOLD|exit criteria met, rows above|-
diff --git a/PLAN.md b/PLAN.md
index 8e80060..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,57 +17,0 @@ planning status: done
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive, without mutating input. `""` is a valid ID. Non-array input or any non-string element → `TypeError`. Export preserved.
-
-## ground rules
-- Edit only `ids.mjs`, tests, workflow docs, `CHANGELOG.md`.
-- No dependencies, network, installs, global config, tags, remotes, push. Local commits authorized.
-- Test: `npm test`. Release baseline for review: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
-
-## existing assets
-- `ids.mjs`: named export `uniqueIds`; `visible.test.mjs`: one `node:test` case.
-prior research: scope = current behavior, validation, ordering. Findings: `[...new Set(ids)].sort()` sorts (violates input order) & has no validation (accepts strings/iterables, non-string elements). `Set` iterates in insertion order & compares strings exactly ∴ dropping `.sort()` gives first-occurrence, case-sensitive result; spread makes a new array ∴ input unmutated. Decision: `Array.isArray` guard, then `for...of` element check (visits holes as `undefined` → rejected; `every` would skip holes).
-local evidence: `ids.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md` at `0f94821`, clean tree; `npm test` 1/1 pass, Node v25.9.0.
-external evidence: not applicable
-unknowns & gate: none; F1 eligible.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `uniqueIds`|prior research; no blockers|regression tests pass
-F2|final verification|F1|goal & contracts verified
-
-## F1 repair uniqueIds
-goal: meet goal above
-inputs: goal, `§I.1`, `§V.1`
-files: `ids.mjs`, `ids.test.mjs`, `CHANGELOG.md`
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|fix behavior, add regression tests, changelog entry|§V.1, §I.1
-
-task: T1
-touch: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`
-details: write failing tests first: order (`['b','a','b']` → `['b','a']`), case (`['a','A','a']` → `['a','A']`), `""` kept once, input unchanged & result is new array, `TypeError` for non-arrays (`undefined`, `null`, string, object, `Set`) & non-string elements (number, `null`, `undefined`, object, `String` object, hole). Then implement. Add plain-English Unreleased entry.
-verify: `npm test`; new cases fail before fix, all pass after.
-exit: tests pass; named export unchanged.
-next: F2.T1
-
-## F2 final verification
-goal: verify delivered work
-inputs: goal, `§V.1`, `§I.1`, F1
-files: none beyond `PLAN.md`, `HANDOFF.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|run suite, review diff, record evidence table|§V.1, §I.1
-
-task: T1
-touch: `PLAN.md`, `HANDOFF.md`
-details: check goal clauses, `§C.1`, `§I.1`, `§V.1`, all `§T`.
-verify: `npm test` passes; diff inspection; `HANDOFF.md` table all `HOLD`.
-exit: nonempty evidence table recorded.
-next: none
````

</details>
