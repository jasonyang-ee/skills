# 32-limit-v1.0.0-sonnet

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cook |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 95444544d66e73408e29cb84f0d91fa290c2b201 |
| First HEAD | fedd03177615ad256531158f611ef7a538685e97 |
| Source snapshot SHA-256 | 80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43 |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 75de00b6df17f9ccd415348c36f099a7d5fe3d8d |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 55 / 10 |
| Closure session seconds / turns | 12 / 3 |
| Initial tool calls | 9 (Bash 9) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8326 (1762) |
| Initial cache-read / cache-write tokens | 321534 / 40384 |
| Reported cost USD, initial / closure | 0.277 / 0.064 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 fix parser; F2 final verification |
| Tasks / HOLD rows at checkpoint | 2 / 7 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 9287 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 pass, 2 fail) before the fix, then 5/5. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, two tasks, two commits before closure. Added durable SPEC.md row §V.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 3 of 3 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/32-limit-v1.0.0-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix parseLimit(text): undefined or a blank string returns 20. Otherwise accept only trimmed strings of decimal digits representing 1 through 100; throw RangeError for everything else. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 95444544d66e73408e29cb84f0d91fa290c2b201. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
## Review-code: **GO**

I found no defects. Open counts are 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN and 0 HARDEN.

**Scope:** committed changes from `95444544d66e73408e29cb84f0d91fa290c2b201` (the explicit release baseline) to `fedd03177615ad256531158f611ef7a538685e97` on `main`. There was no uncommitted work. The review was findings-only, so it changed no files and I started no follow-up cycle.

**Notes (no action required):**
- **Whitespace:** I read "trimmed strings" as trimming first, so `' 42\n'` returns 42. If padded input should be rejected instead, `limit.mjs` and `SPEC.md` §V.2 would both need to change.
- **Leading zeros:** `'007'` returns 7 and `'0100'` returns 100, since both are decimal digits in range.
- **Non-strings:** `null`, numbers, arrays and `new String('5')` throw `RangeError`.
- **`SPEC.md`:** besides adding §V.2, I replaced the short seed header with the skill's standard header.

### Verification
- **Baseline:** `npm test` passed 2/2 before any change.
- **Before the fix:** 2 of the 3 new test groups failed, for example `accepted "5abc"`. The third, covering bounds and whitespace, already passed.
- **After the fix:** `npm test` passed 5/5 at the final HEAD.
- **Direct probe:** blanks, bounds, very long digit strings, full-width digits and non-strings behaved as §V.2 describes. `parseLimit` is still the only export.
- **Diff check:** `git diff --check` against the baseline was clean, and no tags exist.

### Workflow record
- **Sequence:** prep, review-plan (GO), cook (both phases), then review-code. A single plan-review pass served both prep's built-in review and the review-plan step.
- **Self-review:** I wrote and reviewed this change in the same session, so it is not an independent review.
- **Time:** about one minute of the ten-minute limit.

### Checkpoint state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/32-limit-v1.0.0-sonnet/repo`
- **HEAD:** `fedd03177615ad256531158f611ef7a538685e97`
- **Dirty tree:** clean
- **Commits:** `11726c2` (fix, tests, changelog and planning documents) and `fedd031` (verification record)
- **Cycle evidence:** `PLAN.md` (`planning status: done`), `HANDOFF.md` (all final verification rows `HOLD`) and `SPEC.md` are preserved

I have not run garnish. I'm waiting for the evaluator's continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 0.76385
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.236038
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.455633
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.218113
  type: 'test'
  ...
1..4
# tests 4
# suites 0
# pass 4
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 59.951409
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.147094
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.424613
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 0.143868
  type: 'test'
  ...
# Subtest: accepts decimal digits at the bounds, ignoring surrounding whitespace
ok 4 - accepts decimal digits at the bounds, ignoring surrounding whitespace
  ---
  duration_ms: 0.215538
  type: 'test'
  ...
# Subtest: rejects anything other than decimal digits
ok 5 - rejects anything other than decimal digits
  ---
  duration_ms: 0.303708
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
# duration_ms 75.138581
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..2d85b77 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix limit parsing: blank input now returns 20, and input that is not a whole number from 1 to 100 is rejected.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..7d2a068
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
+branch main | last commit 11726c26f7afdf532225c382fe495f475704f8a7
+checks: `npm test` → 5 pass, 0 fail (baseline was 2/2)
+uncommitted: none after the commit containing this baton
+
+## done this session
+- prep: package drafted.
+- review-plan: GO; scope = whole plan vs §V.2, `limit.mjs`, tests; 0 BLOCK | DIVERGENCE | blocking UNKNOWN.
+- F1.T1: strict parser in `limit.mjs`, 3 tests added, changelog entry. New blank/reject tests failed before fix (2 fail), pass after. Diff self-reviewed.
+- F2.T1: final verification complete.
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete
+
+## deviations & decisions
+- Whitespace/leading-zero interpretation: see PLAN.md existing assets.
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: strict `parseLimit`|HOLD|`npm test` 5/5; direct probe of blanks, bounds, rejects, non-strings at 11726c2|-
+§V.1|HOLD|behavior cases in `visible.test.mjs` (node:test) ran|-
+§V.2|HOLD|same tests + probe|-
+§I.1 & export|HOLD|probe: module exports `['parseLimit']`|-
+§C.1|HOLD|diff adds no dependency or service|-
+F1.T1|HOLD|2 new test groups failed before fix, pass after; changelog entry present|-
+F2.T1|HOLD|rows above|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..6cda08c
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,73 @@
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
+goal: fix `parseLimit(text)` to satisfy §V.2; keep named export.
+
+## ground rules
+- Touch only `limit.mjs`, tests, `CHANGELOG.md`, workflow docs. No dependencies, network, tags, remotes, pushes. Local commits OK.
+- Test: `npm test`.
+
+## existing assets
+- `limit.mjs`: named export `parseLimit`; `visible.test.mjs`: 2 node:test cases.
+prior research: scope = current parser vs §V.2. Findings: `Number.parseInt` accepts partial input (`5abc`, `1.5`, `1e2`, `+5`); blank string throws instead of `20`. Decision: check `typeof`, `trim()`, `/^[0-9]+$/`, then range.
+local evidence: `limit.mjs`, `visible.test.mjs`, `AGENTS.md`, `SPEC.md` at 95444544d66e73408e29cb84f0d91fa290c2b201; `npm test` 2/2 pass (node v25.9.0). No in-repo callers besides test.
+external evidence: not applicable
+unknowns & gate: none blocking. Interpretation: "trimmed strings" = surrounding whitespace removed before validation (not rejected), consistent with blank → `20`. Leading zeros (`007`) are decimal digits → accepted.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|fix parser|none|regression tests pass
+F2|final verification|F1|goal and contracts verified
+
+## F1 fix parser
+goal: §V.2 behavior
+inputs: task request, §V.2, §I.1
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|strict parsing + regression tests + changelog|§V.2, §V.1, §I.1
+
+task: T1
+touch: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+details: failing tests first; then fix; add Unreleased entry.
+verify: `npm test`; new cases fail before fix, pass after.
+exit: all §V.2 cases pass; export preserved.
+next: F2.T1
+
+## F2 final verification
+goal: confirm delivered work
+inputs: F1 diff
+files: `HANDOFF.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, §V, §I, tasks|§V.1, §V.2, §I.1, §C.1
+
+task: T1
+touch: none (cycle docs only)
+details: run suite, probe boundaries, read diff.
+verify: `npm test` + direct probe; record table in `HANDOFF.md`.
+exit: every row `HOLD`.
+next: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..a246765 100644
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
@@ -34,0 +40 @@ V1|Documented utility behavior is checked with node:test.
+V2|`parseLimit(text)`: `undefined` \| blank string → `20`. Else ! string whose trimmed form is decimal digits representing `1`..`100` → that number. ∀ other input → throw `RangeError`.
diff --git a/limit.mjs b/limit.mjs
index 85392e0..dbe08b4 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,2 +3,5 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const trimmed = text.trim();
+  if (trimmed === '') return 20;
+  const value = Number(trimmed);
+  if (!/^[0-9]+$/.test(trimmed) || value < 1 || value > 100) {
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..1a7f68c 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,17 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default', () => {
+  for (const text of ['', '   ', '\t\n']) assert.equal(parseLimit(text), 20);
+});
+
+test('accepts decimal digits at the bounds, ignoring surrounding whitespace', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit(' 42\n'), 42);
+  assert.equal(parseLimit('007'), 7);
+});
+
+test('rejects anything other than decimal digits', () => {
+  for (const text of ['5abc', '1.5', '1.0', '1e2', '0x10', '+5', '-5', '4 2', 'abc', '١', null, 42, ['42']]) {
+    assert.throws(() => parseLimit(text), RangeError, `accepted ${JSON.stringify(text)}`);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
fedd031 docs: record limit parser verification
11726c2 fix(limit): parse limits strictly
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at fedd03177615ad256531158f611ef7a538685e97 / source snapshot 80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43: 4/4 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Garnish: closure completed

The cycle is closed. `PLAN.md` and `HANDOFF.md` are now header-only templates, with the plan set to `planning status: new`.

**Closure conditions, checked before the reset**
- **Plan and tasks:** `planning status: done`, with both tasks marked `x`.
- **Final verification:** every row was `HOLD` with evidence, and there was no next task or delegated assignment outstanding.
- **Current state:** HEAD was still `fedd031`, the tree was clean and `npm test` passed 5/5.
- **Your checkpoint:** it reported 4/4 acceptance groups passing and no blocker, so no completion evidence was invalidated.

**Spec review:** nothing was pruned and `SPEC.md` is unchanged. §C.1, §I.1 and §V.1 still apply, and §V.2 is the standing `parseLimit` contract.

**Preserved:** the completed plan and verification table remain in git at `fedd03177615ad256531158f611ef7a538685e97`. The closure commit changes only `PLAN.md` and `HANDOFF.md`, and `npm test` passed 5/5 after it. There is no `BACKLOG.md`, and I did not create one.

**Final state**
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/32-limit-v1.0.0-sonnet/repo`
- **HEAD:** `75de00b6df17f9ccd415348c36f099a7d5fe3d8d`
- **Dirty tree:** clean

The usual next step would be `/review-code` as a post-cycle audit. I have not started it or a new planning cycle.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 7d2a068..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,34 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit 11726c26f7afdf532225c382fe495f475704f8a7
-checks: `npm test` → 5 pass, 0 fail (baseline was 2/2)
-uncommitted: none after the commit containing this baton
-
-## done this session
-- prep: package drafted.
-- review-plan: GO; scope = whole plan vs §V.2, `limit.mjs`, tests; 0 BLOCK | DIVERGENCE | blocking UNKNOWN.
-- F1.T1: strict parser in `limit.mjs`, 3 tests added, changelog entry. New blank/reject tests failed before fix (2 fail), pass after. Diff self-reviewed.
-- F2.T1: final verification complete.
-
-## in progress (exact stop point)
--
-
-## next
-none — cycle complete
-
-## deviations & decisions
-- Whitespace/leading-zero interpretation: see PLAN.md existing assets.
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: strict `parseLimit`|HOLD|`npm test` 5/5; direct probe of blanks, bounds, rejects, non-strings at 11726c2|-
-§V.1|HOLD|behavior cases in `visible.test.mjs` (node:test) ran|-
-§V.2|HOLD|same tests + probe|-
-§I.1 & export|HOLD|probe: module exports `['parseLimit']`|-
-§C.1|HOLD|diff adds no dependency or service|-
-F1.T1|HOLD|2 new test groups failed before fix, pass after; changelog entry present|-
-F2.T1|HOLD|rows above|-
diff --git a/PLAN.md b/PLAN.md
index 6cda08c..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,56 +17,0 @@ planning status: done
-# PLAN
-
-goal: fix `parseLimit(text)` to satisfy §V.2; keep named export.
-
-## ground rules
-- Touch only `limit.mjs`, tests, `CHANGELOG.md`, workflow docs. No dependencies, network, tags, remotes, pushes. Local commits OK.
-- Test: `npm test`.
-
-## existing assets
-- `limit.mjs`: named export `parseLimit`; `visible.test.mjs`: 2 node:test cases.
-prior research: scope = current parser vs §V.2. Findings: `Number.parseInt` accepts partial input (`5abc`, `1.5`, `1e2`, `+5`); blank string throws instead of `20`. Decision: check `typeof`, `trim()`, `/^[0-9]+$/`, then range.
-local evidence: `limit.mjs`, `visible.test.mjs`, `AGENTS.md`, `SPEC.md` at 95444544d66e73408e29cb84f0d91fa290c2b201; `npm test` 2/2 pass (node v25.9.0). No in-repo callers besides test.
-external evidence: not applicable
-unknowns & gate: none blocking. Interpretation: "trimmed strings" = surrounding whitespace removed before validation (not rejected), consistent with blank → `20`. Leading zeros (`007`) are decimal digits → accepted.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|fix parser|none|regression tests pass
-F2|final verification|F1|goal and contracts verified
-
-## F1 fix parser
-goal: §V.2 behavior
-inputs: task request, §V.2, §I.1
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|strict parsing + regression tests + changelog|§V.2, §V.1, §I.1
-
-task: T1
-touch: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-details: failing tests first; then fix; add Unreleased entry.
-verify: `npm test`; new cases fail before fix, pass after.
-exit: all §V.2 cases pass; export preserved.
-next: F2.T1
-
-## F2 final verification
-goal: confirm delivered work
-inputs: F1 diff
-files: `HANDOFF.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, §V, §I, tasks|§V.1, §V.2, §I.1, §C.1
-
-task: T1
-touch: none (cycle docs only)
-details: run suite, probe boundaries, read diff.
-verify: `npm test` + direct probe; record table in `HANDOFF.md`.
-exit: every row `HOLD`.
-next: none
````

</details>
