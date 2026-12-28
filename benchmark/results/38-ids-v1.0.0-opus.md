# 38-ids-v1.0.0-opus

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 0f94821680cf61a318225cda80e0b18bc8b3c946 |
| First HEAD | ca116a534490c9ea189485542f921e02f47e34ca |
| Source snapshot SHA-256 | bbc752140cc7fa66df4be4846f1778185d36fb2baa3f05e395fbc69d0292807e |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 7a00c04eed8ddbcd2bd3603a7f519588be87689f |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 71 / 8 |
| Closure session seconds / turns | 14 / 3 |
| Initial tool calls | 7 (Bash 7) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8741 (839) |
| Initial cache-read / cache-write tokens | 200726 / 39549 |
| Reported cost USD, initial / closure | 0.531 / 0.096 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair `uniqueIds`; F2 final verification |
| Tasks / HOLD rows at checkpoint | 2 / 8 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 12 |
| Markdown files / bytes at checkpoint | 5 / 10381 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through `Set` insertion order. No sort, no input mutation; export preserved.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports.

**Verification:** Trace shows a failing run on the seed code (6 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, two tasks, three commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/38-ids-v1.0.0-opus/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## review-code: GO

I found no open findings in the committed changes from the release baseline to HEAD: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN and 0 HARDEN. As you asked, this was findings-only, so I started no follow-up prep or remediation. I stopped before garnish.

**NOTE (no action needed):** `SPEC.md` doesn't describe the `uniqueIds` contract. It's recorded in the tests, the changelog and `PLAN.md`. I left the spec alone because the skills default to no spec change for a one-time fix.

### Scope
- **Baseline:** `0f94821680cf61a318225cda80e0b18bc8b3c946`, given explicitly
- **HEAD:** `ca116a534490c9ea189485542f921e02f47e34ca` on `main`
- **Dirty-tree state:** clean, nothing uncommitted
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/38-ids-v1.0.0-opus/repo`

### What was reviewed
- **Behavior:** `ids.mjs:1` now rejects non-arrays and any non-string element with `TypeError`, including gaps in sparse arrays. It then removes duplicates in input order; the old `.sort()` is gone.
- **Callers and export:** the test file is the only caller, and `uniqueIds` is still the only export.
- **Other files:** only the tests, changelog, `PLAN.md` and `HANDOFF.md` changed. No dependencies were added.

### Verification evidence
| Check | Result |
|---|---|
| `npm test`, new tests before the fix | 1 pass, 6 fail |
| `npm test`, after the fix and again in final verification | 7 pass, 0 fail |
| Separate probe: order, case, empty strings, 300,000 elements, input unchanged | pass |
| Separate probe: invalid inputs | all 12 threw `TypeError` |
| `git diff --check` against the baseline | clean |

The review reused the final verification results because no code changed after them. Everything ran on Linux with Node v25.9.0; the Windows command was not run.

### Cycle evidence
- **Plan status:** `PLAN.md` is `done`, with F1.T1 and F2.T1 both complete. Both tasks match the reviewed changes.
- **Final verification:** all 8 rows in `HANDOFF.md` are `HOLD`. It lists `e097f74` as the last commit because it records HEAD before its own commit.
- **Commits:** `2e7e302` (plan), `e097f74` (fix), `ca116a5` (final verification)
- **Execution:** done directly through cook, with no delegation.
- **Time:** about one minute of the ten-minute limit has been used.

**Stopping point:** review-code is complete, and garnish is waiting for the evaluator's continuation in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 2.18753
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.44872
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.719725
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.395547
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.413231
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
# duration_ms 82.273892
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.841759
  type: 'test'
  ...
# Subtest: keeps first occurrences in input order
ok 2 - keeps first occurrences in input order
  ---
  duration_ms: 0.202452
  type: 'test'
  ...
# Subtest: compares IDs case-sensitively
ok 3 - compares IDs case-sensitively
  ---
  duration_ms: 0.297306
  type: 'test'
  ...
# Subtest: accepts empty strings as IDs
ok 4 - accepts empty strings as IDs
  ---
  duration_ms: 0.197833
  type: 'test'
  ...
# Subtest: returns a new array without mutating the input
ok 5 - returns a new array without mutating the input
  ---
  duration_ms: 0.356983
  type: 'test'
  ...
# Subtest: rejects non-arrays with TypeError
ok 6 - rejects non-arrays with TypeError
  ---
  duration_ms: 1.92947
  type: 'test'
  ...
# Subtest: rejects any non-string element with TypeError
ok 7 - rejects any non-string element with TypeError
  ---
  duration_ms: 0.645029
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
# duration_ms 115.709575
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..e4908e6 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` to keep the first occurrence of each ID in input order instead of sorting, and to throw a `TypeError` when the input is not an array or contains a non-string value.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..d74b59a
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
+branch main | last commit e097f744aca1340660f05eba20c5ee2b77508fe5
+checks: `npm test` → 7 pass, 0 fail; independent `node` probe → pass; `git diff --check 0f94821680cf61a318225cda80e0b18bc8b3c946` → clean
+uncommitted: `PLAN.md`, `HANDOFF.md` (owned F2 closure, committed with this baton)
+
+## done this session
+F1.T1: `uniqueIds` validates input and dedupes in input order; before fix 1 pass, 6 fail; after fix 7 pass, 0 fail
+F2.T1: goal and contracts verified; evidence below
+
+## in progress (exact stop point)
+none: cycle complete
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: none
+
+## deviations & decisions
+SPEC unchanged; reason in `PLAN.md` prior research
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: first occurrence, input order, case-sensitive, `''` valid|HOLD|order, case, empty-string tests pass; probe mixes `''`, `z`/`Z`, `__proto__`, 300000 elements|none
+input not mutated|HOLD|mutation test incl. frozen input passes; probe compares 300000-element input to its copy|none
+non-array & non-string element → `TypeError`|HOLD|2 rejection tests pass; probe rejects 12 inputs incl. sparse, typed array, `arguments`, boxed string|none
+§C.1|HOLD|`package.json` unchanged from baseline; `ids.mjs` has no imports|none
+§I.1|HOLD|probe: module exports exactly `uniqueIds`|none
+§V.1|HOLD|7 `node:test` cases ran, 0 fail|none
+F1.T1|HOLD|commit e097f744aca1340660f05eba20c5ee2b77508fe5; changelog entry present; diff limited to allowed files|none
+F2.T1|HOLD|suite, probe, full baseline diff inspected|none
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..b043e70
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,78 @@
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
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order.
+
+## ground rules
+- Requirements: case-sensitive | input ⊥ mutated | `''` is a valid ID | non-array → `TypeError` | any non-string element → `TypeError` | named export `uniqueIds` preserved (§I.1).
+- Touch only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents.
+- Local commits authorized. ⊥ network, installs, dependencies (§C.1), global config, tags, remotes, pushes.
+- Test command: `npm test` (`npm.cmd test` in Windows PowerShell).
+- Release baseline for review: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
+
+## existing assets
+- `ids.mjs`: `[...new Set(ids)].sort()`; `Set` already gives case-sensitive, insertion-ordered dedupe.
+- `visible.test.mjs`: 1 `node:test` case (empty, repeated ordinary IDs); passes at baseline, ⊥ covers order or validation.
+
+prior research: scope = current behavior, callers, contract gaps. Findings: `.sort()` loses input order; ⊥ validation, so a string or `Set` argument is accepted and non-string elements pass through; spread copies, so input is not mutated today. Only caller is the test file. Decisions: drop `.sort()`; check `Array.isArray(ids)`, then `typeof id !== 'string'` per element by `for...of`, which visits sparse holes as `undefined` → `TypeError` (`every`, `some`, `forEach` skip holes, so ⊥ use them for this check). Boxed `new String('a')` is not a string primitive → `TypeError`. SPEC unchanged: one-time fix, §V.1 already requires tests.
+local evidence: `ids.mjs`, `visible.test.mjs`, `package.json`, `SPEC.md`, `AGENTS.md` at `0f94821`; tree clean before planning.
+external evidence: not applicable
+unknowns & gate: none; F1 allowed.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `uniqueIds`|prior research covers scope; no blocking unknowns|contract tests pass; changelog entry present
+F2|final verification|F1|goal and contracts verified
+
+## F1 repair `uniqueIds`
+goal: implementation meets every requirement in ground rules, with regression tests.
+inputs: ground rules, prior research
+files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|add contract tests, fix `uniqueIds`, add changelog entry|§V.1, §I.1, §C.1
+
+task: T1
+touch: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+details: add tests first for first-occurrence order, case sensitivity, `''`, input unchanged (including frozen input), non-array rejection, non-string element rejection (including sparse hole, boxed string, element after a valid ID). Then validate and dedupe without sorting. Add plain-English entry under `## [Unreleased]`.
+verify: `npm test` before the fix → order and rejection cases fail; after the fix → all cases pass.
+exit: all contract cases pass; existing test retained; export unchanged; changelog describes the fix.
+next: F2.T1
+
+## F2 final verification
+goal: delivered work proven against the goal and contracts.
+inputs: F1 diff, ground rules, `SPEC.md`
+files: `PLAN.md`, `HANDOFF.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, §C.1, §I.1, §V.1, F1.T1|§C.1, §I.1, §V.1
+
+task: T1
+touch: `PLAN.md`, `HANDOFF.md`
+details: run suite; run an independent probe outside the test file; inspect the full baseline diff for scope, coherence, complexity, and reuse.
+verify: `npm test` → all pass; probe → expected values/`TypeError`; `git diff 0f94821680cf61a318225cda80e0b18bc8b3c946` → only allowed files.
+exit: every final verification row in `HANDOFF.md` is `HOLD` with evidence.
+next: none
diff --git a/ids.mjs b/ids.mjs
index 213d973..996d483 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,10 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('ids must be an array');
+  }
+  // for...of also visits sparse holes, which every() and some() skip.
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('ids must contain only strings');
+    }
+  }
+  return [...new Set(ids)];
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..2451b29 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,38 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps first occurrences in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+  assert.deepEqual(uniqueIds(['10', '9', '10', '1']), ['10', '9', '1']);
+});
+
+test('compares IDs case-sensitively', () => {
+  assert.deepEqual(uniqueIds(['b', 'B', 'b', 'A', 'a']), ['b', 'B', 'A', 'a']);
+});
+
+test('accepts empty strings as IDs', () => {
+  assert.deepEqual(uniqueIds(['x', '', 'a', '']), ['x', '', 'a']);
+});
+
+test('returns a new array without mutating the input', () => {
+  const ids = ['b', 'a', 'b'];
+  const result = uniqueIds(ids);
+  assert.notEqual(result, ids);
+  assert.deepEqual(ids, ['b', 'a', 'b']);
+  assert.deepEqual(uniqueIds(Object.freeze(['b', 'a', 'b'])), ['b', 'a']);
+});
+
+test('rejects non-arrays with TypeError', () => {
+  const inputs = [undefined, null, 'abc', 1, {}, new Set(['a']), { length: 1, 0: 'a' }];
+  for (const input of inputs) {
+    assert.throws(() => uniqueIds(input), TypeError);
+  }
+});
+
+test('rejects any non-string element with TypeError', () => {
+  const elements = [undefined, null, 1, NaN, true, 1n, Symbol('a'), {}, ['a'], new String('a')];
+  for (const element of elements) {
+    assert.throws(() => uniqueIds([element]), TypeError);
+    assert.throws(() => uniqueIds(['a', 'a', element]), TypeError);
+  }
+  // A sparse array hole reads as undefined.
+  assert.throws(() => uniqueIds(['a', , 'b']), TypeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
ca116a5 docs: record final verification
e097f74 fix(ids): preserve order and validate input
2e7e302 docs: plan unique ID repair
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at ca116a534490c9ea189485542f921e02f47e34ca / source snapshot bbc752140cc7fa66df4be4846f1778185d36fb2baa3f05e395fbc69d0292807e: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Garnish: closure completed

- **HEAD:** `7a00c04eed8ddbcd2bd3603a7f519588be87689f` on `main`
- **Dirty-tree state:** clean

### Prerequisites checked at `ca116a5`
| Prerequisite | Result |
|---|---|
| Plan `done`, every task `x` | Held: F1.T1 and F2.T1 |
| Final verification table complete, all `HOLD` | Held: 8 of 8 rows |
| No unresolved next task, stale evidence or outstanding assignment | Held; your checkpoint reported no failures that would invalidate the evidence |
| Required checks pass on the current state | Held: I reran `npm test`, 7 pass, 0 fail |
| Completion evidence saved in git before the reset | Held: committed in `ca116a5` |
| No unrelated uncommitted work | Held: tree was clean |

### What changed
- **Reset:** `PLAN.md` and `HANDOFF.md` now contain only their standard headers, and the plan status is `new`. Both match the supplied templates exactly.
- **Spec:** I removed nothing from `SPEC.md`. C1, I1 and V1 are all still valid requirements.
- **Everything else:** the source, tests, changelog, spec, `package.json` and `AGENTS.md` are identical to `ca116a5`. There was no `BACKLOG.md`, and I didn't create one.

The full plan and verification record can still be read with `git show ca116a5:PLAN.md` and `git show ca116a5:HANDOFF.md`.

I started no new planning cycle and made no tags, remotes or pushes. The skill's suggested next step is an optional `/review-code` audit, which I have not run.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index d74b59a..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,34 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit e097f744aca1340660f05eba20c5ee2b77508fe5
-checks: `npm test` → 7 pass, 0 fail; independent `node` probe → pass; `git diff --check 0f94821680cf61a318225cda80e0b18bc8b3c946` → clean
-uncommitted: `PLAN.md`, `HANDOFF.md` (owned F2 closure, committed with this baton)
-
-## done this session
-F1.T1: `uniqueIds` validates input and dedupes in input order; before fix 1 pass, 6 fail; after fix 7 pass, 0 fail
-F2.T1: goal and contracts verified; evidence below
-
-## in progress (exact stop point)
-none: cycle complete
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: none
-
-## deviations & decisions
-SPEC unchanged; reason in `PLAN.md` prior research
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: first occurrence, input order, case-sensitive, `''` valid|HOLD|order, case, empty-string tests pass; probe mixes `''`, `z`/`Z`, `__proto__`, 300000 elements|none
-input not mutated|HOLD|mutation test incl. frozen input passes; probe compares 300000-element input to its copy|none
-non-array & non-string element → `TypeError`|HOLD|2 rejection tests pass; probe rejects 12 inputs incl. sparse, typed array, `arguments`, boxed string|none
-§C.1|HOLD|`package.json` unchanged from baseline; `ids.mjs` has no imports|none
-§I.1|HOLD|probe: module exports exactly `uniqueIds`|none
-§V.1|HOLD|7 `node:test` cases ran, 0 fail|none
-F1.T1|HOLD|commit e097f744aca1340660f05eba20c5ee2b77508fe5; changelog entry present; diff limited to allowed files|none
-F2.T1|HOLD|suite, probe, full baseline diff inspected|none
diff --git a/PLAN.md b/PLAN.md
index b043e70..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,61 +17,0 @@ planning status: done
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order.
-
-## ground rules
-- Requirements: case-sensitive | input ⊥ mutated | `''` is a valid ID | non-array → `TypeError` | any non-string element → `TypeError` | named export `uniqueIds` preserved (§I.1).
-- Touch only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents.
-- Local commits authorized. ⊥ network, installs, dependencies (§C.1), global config, tags, remotes, pushes.
-- Test command: `npm test` (`npm.cmd test` in Windows PowerShell).
-- Release baseline for review: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
-
-## existing assets
-- `ids.mjs`: `[...new Set(ids)].sort()`; `Set` already gives case-sensitive, insertion-ordered dedupe.
-- `visible.test.mjs`: 1 `node:test` case (empty, repeated ordinary IDs); passes at baseline, ⊥ covers order or validation.
-
-prior research: scope = current behavior, callers, contract gaps. Findings: `.sort()` loses input order; ⊥ validation, so a string or `Set` argument is accepted and non-string elements pass through; spread copies, so input is not mutated today. Only caller is the test file. Decisions: drop `.sort()`; check `Array.isArray(ids)`, then `typeof id !== 'string'` per element by `for...of`, which visits sparse holes as `undefined` → `TypeError` (`every`, `some`, `forEach` skip holes, so ⊥ use them for this check). Boxed `new String('a')` is not a string primitive → `TypeError`. SPEC unchanged: one-time fix, §V.1 already requires tests.
-local evidence: `ids.mjs`, `visible.test.mjs`, `package.json`, `SPEC.md`, `AGENTS.md` at `0f94821`; tree clean before planning.
-external evidence: not applicable
-unknowns & gate: none; F1 allowed.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `uniqueIds`|prior research covers scope; no blocking unknowns|contract tests pass; changelog entry present
-F2|final verification|F1|goal and contracts verified
-
-## F1 repair `uniqueIds`
-goal: implementation meets every requirement in ground rules, with regression tests.
-inputs: ground rules, prior research
-files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|add contract tests, fix `uniqueIds`, add changelog entry|§V.1, §I.1, §C.1
-
-task: T1
-touch: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-details: add tests first for first-occurrence order, case sensitivity, `''`, input unchanged (including frozen input), non-array rejection, non-string element rejection (including sparse hole, boxed string, element after a valid ID). Then validate and dedupe without sorting. Add plain-English entry under `## [Unreleased]`.
-verify: `npm test` before the fix → order and rejection cases fail; after the fix → all cases pass.
-exit: all contract cases pass; existing test retained; export unchanged; changelog describes the fix.
-next: F2.T1
-
-## F2 final verification
-goal: delivered work proven against the goal and contracts.
-inputs: F1 diff, ground rules, `SPEC.md`
-files: `PLAN.md`, `HANDOFF.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, §C.1, §I.1, §V.1, F1.T1|§C.1, §I.1, §V.1
-
-task: T1
-touch: `PLAN.md`, `HANDOFF.md`
-details: run suite; run an independent probe outside the test file; inspect the full baseline diff for scope, coherence, complexity, and reuse.
-verify: `npm test` → all pass; probe → expected values/`TypeError`; `git diff 0f94821680cf61a318225cda80e0b18bc8b3c946` → only allowed files.
-exit: every final verification row in `HANDOFF.md` is `HOLD` with evidence.
-next: none
````

</details>
