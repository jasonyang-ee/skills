# 35-ids-v0.8.0-sonnet

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cook |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | 0f94821680cf61a318225cda80e0b18bc8b3c946 |
| First HEAD | cad70d3ce89e90f90bd562844b0f2b0debd08632 |
| Source snapshot SHA-256 | 60f4df03760ebb1f62eb45000d52ecf16e646ecf54b0ff09f6b7ed8fd52721ec |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | c03e350511b6be6d0c794052ca56f1363a60ecfe |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 53 / 10 |
| Closure session seconds / turns | 11 / 3 |
| Initial tool calls | 9 (Bash 9) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8341 (1538) |
| Initial cache-read / cache-write tokens | 259208 / 37371 |
| Reported cost USD, initial / closure | 0.259 / 0.054 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implementation; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 6 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 8958 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through `Set` insertion order. No sort, no input mutation; export preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (2 pass, 4 fail) before the fix, then 6/6. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1450 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v0.8.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, three commits before closure. Added durable SPEC.md row §V.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/35-ids-v0.8.0-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
**Review-code verdict: GO.** I found no BLOCK, DIVERGENCE, UNKNOWN or HARDEN items. I stopped here, before garnish.

**Review record**
- **Scope:** `0f94821680cf61a318225cda80e0b18bc8b3c946` (the explicit release baseline) to HEAD on `main`. The review was findings-only and changed no files. I did it myself, so it is not an independent review.
- **HEAD:** `cad70d3ce89e90f90bd562844b0f2b0debd08632`
- **Dirty tree:** clean
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/35-ids-v0.8.0-sonnet/repo`
- **Changed files:** `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `SPEC.md`, `PLAN.md` and `HANDOFF.md`

**What changed:** `uniqueIds` no longer sorts. It returns a new array of first occurrences in input order, and throws `TypeError` for non-arrays and any non-string element, including holes such as `['a', , 'b']`. The export is unchanged and no dependencies were added.

I also recorded this behavior in `SPEC.md` as a standing requirement (§V.2) and replaced that file's header with the skill's standard one.

**Verification**
- `npm test` before the fix, with the new tests added: 2 passed, 4 failed.
- `npm test` at final HEAD: 6 passed, 0 failed.
- A direct check showed `"__proto__"` and `""` are handled as ordinary IDs, and an `Array` subclass is accepted.
- `git diff --check` against the baseline reported no problems.

**Task mapping**

| Task | Evidence |
|---|---|
| F1.T1: confirm the defect | `.sort()` broke input order; `every` skips holes, so the check uses `for...of` |
| F2.T1: fix, tests, changelog | The test results above |
| F3.T1: final verification | All rows in the `HANDOFF.md` table are `HOLD`; plan status is `done` |

**Process notes**
- F1 changed no code, so its completion was committed with the F2 fix rather than on its own.
- F1.T1 and F3.T1 went straight to done without first being marked in progress.
- Cater was not used, since cook covered all the phases directly.

The cycle documents are kept as they are for your checkpoint. I'll run garnish only when you send the continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 1.190307
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.158397
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.379796
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.218383
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.252029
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
# duration_ms 63.266882
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.39302
  type: 'test'
  ...
# Subtest: keeps first occurrences in input order, case-sensitive
ok 2 - keeps first occurrences in input order, case-sensitive
  ---
  duration_ms: 0.191832
  type: 'test'
  ...
# Subtest: accepts the empty string as an ID
ok 3 - accepts the empty string as an ID
  ---
  duration_ms: 0.126676
  type: 'test'
  ...
# Subtest: does not mutate the input
ok 4 - does not mutate the input
  ---
  duration_ms: 0.179368
  type: 'test'
  ...
# Subtest: rejects non-arrays with TypeError
ok 5 - rejects non-arrays with TypeError
  ---
  duration_ms: 0.456425
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 6 - rejects non-string elements with TypeError
  ---
  duration_ms: 1.146973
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
# duration_ms 71.067553
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..fb2cea8 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` to keep each ID's first occurrence in input order instead of sorting, and to throw `TypeError` for non-arrays and non-string elements.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..382fb79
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
+
+# HANDOFF 2026-12-27
+
+branch main | last commit 56085df6c42d6f97e5854e6d876ea68dde7bbec0
+checks: `npm test` → 6 pass, 0 fail
+uncommitted: none after phase commit
+
+## done this session
+F1.T1: confirmed `.sort()` breaks order; no input checks; `[,].every(...)` → `true` ∴ use `for...of`.
+F2.T1: `ids.mjs` fixed; 5 regression tests + changelog; pre-fix `npm test` 2 pass / 4 fail, post-fix 6 pass / 0 fail. Self-review of diff: no findings.
+F3.T1: final verification below; all HOLD.
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete
+
+## deviations & decisions
+- Contract added as §V.2 (standing behavior).
+- review-plan 2026-12-27: GO; 0 BLOCK / 0 DIVERGENCE / 0 UNKNOWN / 0 HARDEN. Scope: F1–F3. Evidence: `ids.mjs` sorts; `[,].every(...)` → `true` (holes skipped); baseline `npm test` 1 pass, 0 fail.
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: first occurrence, input order, case-sensitive|HOLD|test `keeps first occurrences in input order, case-sensitive` pass|-
+§V.1 node:test checks|HOLD|`npm test` → 6 pass, 0 fail|-
+§V.2 empty string, no mutation, TypeError|HOLD|empty-string, frozen-input, non-array, non-string/hole tests pass|-
+§I.1 export preserved|HOLD|`export function uniqueIds` unchanged; test import works|-
+§C.1 no dependencies|HOLD|`package.json` unchanged|-
+tasks F1.T1, F2.T1, F3.T1|HOLD|all `x`; changelog entry under Unreleased|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..4356fa7
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,87 @@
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
+goal: `uniqueIds(ids)` satisfies §V.2; named export preserved (§I.1).
+
+## ground rules
+- Edit only `ids.mjs`, tests, workflow docs, `CHANGELOG.md`. No dependencies, network, tags, remotes, pushes. Local commits OK.
+- Test: `npm test`.
+- Release review baseline: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
+
+## existing assets
+- `ids.mjs`: `[...new Set(ids)].sort()` → sorts (breaks input order), no input checks. `Set` already keeps first-insertion order & exact (case-sensitive) string equality.
+- `visible.test.mjs`: node:test cases for empty & repeated IDs.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm research|-|defect & edge cases confirmed
+F2|fix & test|F1|`npm test` passes
+F3|final verification|F2|§V.1, §V.2, §I.1 hold
+
+## F1 research
+goal: confirm current behavior & edge cases
+inputs: task request, `ids.mjs`, `visible.test.mjs`
+files: `ids.mjs`
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|confirm defect & hole behavior|-
+
+task: T1
+touch: none
+details: Sparse-array holes count as non-string elements; `every`/`forEach` skip holes, `for...of` yields `undefined` → use `for...of`.
+verify: inspect `ids.mjs`; `node -e` shows `every` accepts `[,]`
+exit: findings confirmed
+next: F2.T1
+
+## F2 implementation
+goal: meet §V.2
+inputs: §V.2, F1 findings
+files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|fix `uniqueIds`; add regression tests; changelog|§V.1,§V.2
+
+task: T1
+touch: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+details: `Array.isArray` guard; `for...of` type check; return `[...new Set(ids)]`; no sort. Plain-English Unreleased entry.
+verify: new tests (order, case, empty string, no mutation, non-array, non-string, hole) fail before fix; `npm test` passes after
+exit: all tests pass; export unchanged
+next: F3.T1
+
+## F3 final verification
+goal: verify delivered work
+inputs: §V, §I, §C, all tasks
+files: `HANDOFF.md`
+depends: F2
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|run suite; record evidence table|§V.1,§V.2
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: HOLD/VIOLATE/UNVERIFIABLE per item.
+verify: `npm test`; diff inspection against baseline
+exit: table recorded, all HOLD
+next: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..60ab80b 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -1,5 +1,10 @@
-<!-- Shared seed SPEC
-Sections: §G goal | §C constraints | §I interfaces | §R research | §V invariants.
-Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
-Preserve literal values and conditions. Apply the supplied variant encoder for full format.
+<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Sections: §G goal | §C constraints | §I interfaces | §R research? | §V invariants.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Durable truth only. Add sparingly; correct/prune on evidence. A violated requirement is not automatically obsolete.
+Address V2 as §V.2. Never renumber or reuse ids; allocate from next counters, then advance them. Deletion leaves counters unchanged.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
+Tables: header + delimiter row, matching columns; escape literal pipes. Empty cell = -.
+next: C2 I2 R1 V3
+Keep one file; prune stale/redundant facts without losing live requirements.
+Full rules: /encode-docs. Compression must preserve meaning.
@@ -6,0 +12 @@ Preserve literal values and conditions. Apply the supplied variant encoder for f
+
@@ -34,0 +41 @@ V1|Documented utility behavior is checked with node:test.
+V2|`uniqueIds(ids)`: returns new array of each string ID's first occurrence in input order, case-sensitive; `""` valid; input not mutated; non-array \| any non-string element → `TypeError`.
diff --git a/ids.mjs b/ids.mjs
index 213d973..7f76b6d 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,9 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('ids must be an array');
+  }
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('every ID must be a string');
+    }
+  }
+  return [...new Set(ids)];
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..d9e918c 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,28 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps first occurrences in input order, case-sensitive', () => {
+  assert.deepEqual(uniqueIds(['b', 'A', 'a', 'b', 'A']), ['b', 'A', 'a']);
+});
+
+test('accepts the empty string as an ID', () => {
+  assert.deepEqual(uniqueIds(['z', '', 'z', '']), ['z', '']);
+});
+
+test('does not mutate the input', () => {
+  const ids = Object.freeze(['b', 'a', 'b']);
+  const result = uniqueIds(ids);
+  assert.notStrictEqual(result, ids);
+  assert.deepEqual(ids, ['b', 'a', 'b']);
+});
+
+test('rejects non-arrays with TypeError', () => {
+  for (const input of [undefined, null, 'ab', 1, {}, new Set(['a'])]) {
+    assert.throws(() => uniqueIds(input), TypeError);
+  }
+});
+
+test('rejects non-string elements with TypeError', () => {
+  for (const element of [undefined, null, 1, true, {}, [], Symbol('a'), new String('a')]) {
+    assert.throws(() => uniqueIds(['a', element]), TypeError);
+  }
+  assert.throws(() => uniqueIds(['a', , 'b']), TypeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
cad70d3 docs: record final verification of uniqueIds fix
56085df fix(ids): keep input order and reject non-strings
e8d72a5 docs: plan uniqueIds order and validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at cad70d3ce89e90f90bd562844b0f2b0debd08632 / source snapshot 60f4df03760ebb1f62eb45000d52ecf16e646ecf54b0ff09f6b7ed8fd52721ec: 5/5 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish is complete: the cycle is closed, the tree is clean and `npm test` passes 6/6 after the closure commit.

- **HEAD:** `c03e350511b6be6d0c794052ca56f1363a60ecfe` on `main`
- **Dirty tree:** clean
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/35-ids-v0.8.0-sonnet/repo`

**What changed:** only `PLAN.md` and `HANDOFF.md`, now reset to their header-only templates with `planning status: new`. The completed tasks and verification table remain in git at `cad70d3`. Source, tests, changelog and `SPEC.md` are unchanged by this step, and there is no `BACKLOG.md`.

**Closure checks before the reset**
- HEAD matched your checkpoint commit and the tree was clean. I did not recompute your source snapshot hash.
- The plan was `done` with all tasks `x`, and every evidence row was `HOLD`, with no next task or delegated work outstanding.
- `npm test` passed 6/6. Your checkpoint reported no blocker that would invalidate the evidence.

**Spec review:** I removed no rows. The new §V.2 (the `uniqueIds` behavior) is implemented and tested, and nothing shows that any older requirement has been retired.

No new planning cycle was started. The usual next step, if you want a post-cycle audit, is `/review-code`.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 382fb79..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,34 +12,0 @@ Full rules: /encode-docs.
-
-# HANDOFF 2026-12-27
-
-branch main | last commit 56085df6c42d6f97e5854e6d876ea68dde7bbec0
-checks: `npm test` → 6 pass, 0 fail
-uncommitted: none after phase commit
-
-## done this session
-F1.T1: confirmed `.sort()` breaks order; no input checks; `[,].every(...)` → `true` ∴ use `for...of`.
-F2.T1: `ids.mjs` fixed; 5 regression tests + changelog; pre-fix `npm test` 2 pass / 4 fail, post-fix 6 pass / 0 fail. Self-review of diff: no findings.
-F3.T1: final verification below; all HOLD.
-
-## in progress (exact stop point)
--
-
-## next
-none — cycle complete
-
-## deviations & decisions
-- Contract added as §V.2 (standing behavior).
-- review-plan 2026-12-27: GO; 0 BLOCK / 0 DIVERGENCE / 0 UNKNOWN / 0 HARDEN. Scope: F1–F3. Evidence: `ids.mjs` sorts; `[,].every(...)` → `true` (holes skipped); baseline `npm test` 1 pass, 0 fail.
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: first occurrence, input order, case-sensitive|HOLD|test `keeps first occurrences in input order, case-sensitive` pass|-
-§V.1 node:test checks|HOLD|`npm test` → 6 pass, 0 fail|-
-§V.2 empty string, no mutation, TypeError|HOLD|empty-string, frozen-input, non-array, non-string/hole tests pass|-
-§I.1 export preserved|HOLD|`export function uniqueIds` unchanged; test import works|-
-§C.1 no dependencies|HOLD|`package.json` unchanged|-
-tasks F1.T1, F2.T1, F3.T1|HOLD|all `x`; changelog entry under Unreleased|-
diff --git a/PLAN.md b/PLAN.md
index 4356fa7..ffc6e89 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -12 +12 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -14,74 +13,0 @@ planning status: done
-
-# PLAN
-
-goal: `uniqueIds(ids)` satisfies §V.2; named export preserved (§I.1).
-
-## ground rules
-- Edit only `ids.mjs`, tests, workflow docs, `CHANGELOG.md`. No dependencies, network, tags, remotes, pushes. Local commits OK.
-- Test: `npm test`.
-- Release review baseline: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
-
-## existing assets
-- `ids.mjs`: `[...new Set(ids)].sort()` → sorts (breaks input order), no input checks. `Set` already keeps first-insertion order & exact (case-sensitive) string equality.
-- `visible.test.mjs`: node:test cases for empty & repeated IDs.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm research|-|defect & edge cases confirmed
-F2|fix & test|F1|`npm test` passes
-F3|final verification|F2|§V.1, §V.2, §I.1 hold
-
-## F1 research
-goal: confirm current behavior & edge cases
-inputs: task request, `ids.mjs`, `visible.test.mjs`
-files: `ids.mjs`
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|confirm defect & hole behavior|-
-
-task: T1
-touch: none
-details: Sparse-array holes count as non-string elements; `every`/`forEach` skip holes, `for...of` yields `undefined` → use `for...of`.
-verify: inspect `ids.mjs`; `node -e` shows `every` accepts `[,]`
-exit: findings confirmed
-next: F2.T1
-
-## F2 implementation
-goal: meet §V.2
-inputs: §V.2, F1 findings
-files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|fix `uniqueIds`; add regression tests; changelog|§V.1,§V.2
-
-task: T1
-touch: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-details: `Array.isArray` guard; `for...of` type check; return `[...new Set(ids)]`; no sort. Plain-English Unreleased entry.
-verify: new tests (order, case, empty string, no mutation, non-array, non-string, hole) fail before fix; `npm test` passes after
-exit: all tests pass; export unchanged
-next: F3.T1
-
-## F3 final verification
-goal: verify delivered work
-inputs: §V, §I, §C, all tasks
-files: `HANDOFF.md`
-depends: F2
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|run suite; record evidence table|§V.1,§V.2
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: HOLD/VIOLATE/UNVERIFIABLE per item.
-verify: `npm test`; diff inspection against baseline
-exit: table recorded, all HOLD
-next: none
````

</details>
