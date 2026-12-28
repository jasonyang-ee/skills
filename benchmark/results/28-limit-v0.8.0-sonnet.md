# 28-limit-v0.8.0-sonnet

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cook |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | 95444544d66e73408e29cb84f0d91fa290c2b201 |
| First HEAD | ff486595a0cf68d41e34bbb8543659f9dc7575c8 |
| Source snapshot SHA-256 | 7814175f07635b88a582e24530dfd6f1ec95f83974532c51a4590a78be50780a |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | dba67d8072da3eda9dc83a515a148eb014ba4c37 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 57 / 10 |
| Closure session seconds / turns | 10 / 3 |
| Initial tool calls | 9 (Bash 9) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8964 (1481) |
| Initial cache-read / cache-write tokens | 264549 / 37035 |
| Reported cost USD, initial / closure | 0.264 / 0.063 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 fix; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 6 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 9065 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, limit.mjs, limit.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** Numbered research phase (F1 research) preceded the fix. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 pass, 2 fail) before the fix, then 5/5. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1450 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v0.8.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, three commits before closure. Added durable SPEC.md row §V.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/28-limit-v0.8.0-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
**Review result: GO.** I found no BLOCK, DIVERGENCE or blocking UNKNOWN, and nothing I'd recommend hardening. All remaining phases (F1–F3) are complete, and I stopped before garnish.

**Scope:** `95444544d66e73408e29cb84f0d91fa290c2b201..ff486595a0cf68d41e34bbb8543659f9dc7575c8` on `main`, covering committed changes only. The review was findings-only, so I changed nothing during it. It is a self-review by the agent that wrote the fix.

**The fix:** `parseLimit` in `limit.mjs` now returns 20 for `undefined` or a blank string. It accepts only trimmed digit strings from 1 to 100 and throws `RangeError` for everything else. The export is unchanged.

**Notes (no action required):**
- **Whitespace:** input is trimmed before the digits check, so `' 42 '` returns 42. Trimming also removes Unicode spaces such as a non-breaking space.
- **Other inputs:** `'007'` returns 7. Non-strings other than `undefined`, including `null` and `42`, throw `RangeError`.
- **Spec:** I added the input rule to `SPEC.md` as V2 and replaced its header with the skill's standard one.
- **Plan review:** it was a brief inline check with no corrections. I wrote its GO line into `HANDOFF.md` before I reproduced the defect; the reproduction then matched the plan.

**Verification:**
- **Before the fix:** the 2 original tests passed. I reproduced `''` throwing, `'12abc'` returning 12 and `'1.5'` returning 1. With the new tests added, 2 of 5 failed.
- **After the fix:** `npm test` gave 5 passed, 0 failed, including after the final commit.
- **Extra probes:** a very long zero-padded `5` returned 5. A very long run of 9s, `'1\n2'` and `new String('5')` threw `RangeError`.

**Task and evidence mapping:** F1.T1, F2.T1 and F3.T1 are marked done. The final verification table in `HANDOFF.md` shows HOLD on every row, and the plan status is `done`.

**Repository state:**
- **Path:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/28-limit-v0.8.0-sonnet/repo`
- **HEAD:** `ff486595a0cf68d41e34bbb8543659f9dc7575c8`
- **Dirty tree:** clean
- **Commits:** `2208212` (plan), `8e0c9d6` (fix), `ff48659` (verification record)

`PLAN.md`, `HANDOFF.md` and `SPEC.md` are preserved for your checkpoint. `HANDOFF.md` records `8e0c9d6` as its last commit because it was written just before the final commit. I'm waiting for your continuation before running garnish.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 0.944209
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.292276
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.525077
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.254825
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
# duration_ms 72.037214
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: blank strings use the default
ok 1 - blank strings use the default
  ---
  duration_ms: 1.216147
  type: 'test'
  ...
# Subtest: accepts trimmed decimal digits from 1 through 100
ok 2 - accepts trimmed decimal digits from 1 through 100
  ---
  duration_ms: 0.3146
  type: 'test'
  ...
# Subtest: rejects everything else
ok 3 - rejects everything else
  ---
  duration_ms: 0.677764
  type: 'test'
  ...
# Subtest: default and ordinary limit
ok 4 - default and ordinary limit
  ---
  duration_ms: 1.566648
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 5 - limits outside the supported range
  ---
  duration_ms: 0.85577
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
# duration_ms 127.597116
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..46fcab8 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix limit parsing: blank input now uses the default of 20, and anything other than a whole number from 1 to 100 written in digits is rejected.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..581c899
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,45 @@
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
+branch main | last commit 8e0c9d65e39e4c5fcf877cef075a17b9a4428172
+checks: `npm test` → 5 pass, 0 fail
+uncommitted: PLAN.md, HANDOFF.md (closure, committed with this baton)
+
+## done this session
+prep: plan package written. review-plan: GO (0 BLOCK, 0 DIVERGENCE, 0 blocking UNKNOWN); scope F1–F3.
+F1.T1: defect confirmed (`''` → RangeError; `12abc` → 12; `1.5` → 1).
+F2.T1: parser fixed; limit.test.mjs added (2 cases failed before fix; 5 pass after); changelog entry.
+F3.T1: final verification HOLD.
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete
+
+## deviations & decisions
+Interpretation: trim then ASCII digits; see PLAN.md F1.
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: parseLimit contract|HOLD|`limit.mjs` diff read; `npm test` 5 pass, 0 fail|-
+§V.1 behavior checked with node:test|HOLD|`limit.test.mjs`, `visible.test.mjs`|-
+§V.2 input contract|HOLD|blank, boundary, trimmed, malformed, non-string cases pass|-
+§I.1 named export preserved|HOLD|`export function parseLimit`; tests import it by name|-
+§C.1 no dependencies/services|HOLD|`package.json` unchanged, no imports in `limit.mjs`|-
+F1.T1, F2.T1, F3.T1|HOLD|PLAN.md rows `x`; evidence above|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..9a908c2
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,88 @@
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
+goal: fix `parseLimit(text)` in `limit.mjs` → `undefined` | blank string returns 20; else accept only trimmed strings of decimal digits representing 1 through 100; ∀ else throw `RangeError`. Preserve the export.
+
+## ground rules
+- Touch only `limit.mjs`, tests, workflow docs, `CHANGELOG.md`. Local commits authorized. ⊥ network, installs, dependencies, global config, tags, remotes, push.
+- Test: `npm test`.
+- Release baseline for review: `95444544d66e73408e29cb84f0d91fa290c2b201`.
+
+## existing assets
+- `limit.mjs`: named export `parseLimit`; uses `Number.parseInt` → accepts `12abc`, `1.5`; rejects blank (defect).
+- `visible.test.mjs`: node:test for default, `42`, `0`, `101`. Baseline: 2 pass, 0 fail.
+- `SPEC.md` §V.2 input contract.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm research|-|defect & interpretation recorded
+F2|fix parser + tests + changelog|F1|`npm test` passes
+F3|final verification|F2|goal & contracts HOLD
+
+## F1 research
+goal: confirm current behavior.
+inputs: request, `limit.mjs`, `visible.test.mjs`.
+files: none.
+depends: none.
+Decisions: trim surrounding whitespace first, then require ASCII digits only (`^[0-9]+$`); leading zeros (`007` → 7) accepted as decimal digits; non-string non-`undefined` values (e.g. `null`, `42`) → `RangeError`.
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|reproduce defect|§V.2
+
+task: T1
+touch: none
+details: call `parseLimit` with `''`, `'12abc'`, `'1.5'`.
+verify: observe `''` throws; `'12abc'` → 12; `'1.5'` → 1.
+exit: defect confirmed.
+next: F2.T1
+
+## F2 fix
+goal: implement contract.
+inputs: F1 decisions.
+files: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`.
+depends: F1.
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|regression tests, then fix, then changelog|§V.1, §V.2
+
+task: T1
+touch: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`
+details: add node:test cases for blank, trimmed, boundaries, malformed, non-string; see them fail; fix parser keeping `export function parseLimit`; add plain-English Unreleased entry.
+verify: new tests fail before fix, `npm test` passes after.
+exit: all tests pass, entry present.
+next: F3.T1
+
+## F3 final verification
+goal: check goal, §V.1, §V.2, §I.1, §C.1.
+inputs: delivered diff.
+files: `HANDOFF.md`, `PLAN.md`.
+depends: F2.
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify and record evidence table|§V.1, §V.2
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: run suite, read diff, record table.
+verify: `npm test` 0 fail; ∀ table rows HOLD.
+exit: table complete → status done.
+next: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..1b2284d 100644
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
+V2|`parseLimit(text)`: `undefined` or blank string → 20. Else accept only trimmed strings of decimal digits representing 1 through 100; ∀ else → `RangeError`.
diff --git a/limit.mjs b/limit.mjs
index 85392e0..667d3c4 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,2 +3,5 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const digits = text.trim();
+  if (digits === '') return 20;
+  const value = Number(digits);
+  if (!/^[0-9]+$/.test(digits) || value < 1 || value > 100) {
diff --git a/limit.test.mjs b/limit.test.mjs
new file mode 100644
index 0000000..d21f645
--- /dev/null
+++ b/limit.test.mjs
@@ -0,0 +1,21 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { parseLimit } from './limit.mjs';
+
+test('blank strings use the default', () => {
+  for (const text of ['', '   ', '\t\n']) assert.equal(parseLimit(text), 20);
+});
+
+test('accepts trimmed decimal digits from 1 through 100', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit(' 42\n'), 42);
+  assert.equal(parseLimit('007'), 7);
+});
+
+test('rejects everything else', () => {
+  const invalid = ['12abc', '1.5', '1.0', '+5', '-5', '1e2', '0x10', '4 2', '١٢', '0', '101', null, 42, ['5']];
+  for (const text of invalid) {
+    assert.throws(() => parseLimit(text), RangeError, String(text));
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
ff48659 docs: record limit parsing verification
8e0c9d6 fix(limit): reject malformed limit strings
2208212 docs: plan strict limit parsing
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at ff486595a0cf68d41e34bbb8543659f9dc7575c8 / source snapshot 7814175f07635b88a582e24530dfd6f1ec95f83974532c51a4590a78be50780a: 4/4 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

**Garnish is complete.** The closure commit is `dba67d8072da3eda9dc83a515a148eb014ba4c37` and the working tree is clean.

**Prerequisites, checked before cleanup:**
- The plan was `done`, with F1.T1, F2.T1 and F3.T1 all marked `x`.
- Every row in the final verification table was HOLD with evidence, and no task or delegated work was outstanding.
- HEAD was still `ff486595a0cf68d41e34bbb8543659f9dc7575c8`, the tree was clean, and `npm test` passed 5/5. Your checkpoint reported no blocker.

**What changed:**
- `PLAN.md` is reset to its header with `planning status: new`, and `HANDOFF.md` to its header only.
- The full plan and verification evidence remain in git at `ff48659`.
- `npm test` still passes 5/5 after the closure commit.

**Spec:** nothing was pruned or edited. The new V2 input rule and the existing rows (C1, I1, V1) are all still current. No `BACKLOG.md` exists, and source, tests and changelog are unchanged.

I started no new planning cycle. If you want a post-cycle audit, the next step is `/review-code`.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 581c899..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,33 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit 8e0c9d65e39e4c5fcf877cef075a17b9a4428172
-checks: `npm test` → 5 pass, 0 fail
-uncommitted: PLAN.md, HANDOFF.md (closure, committed with this baton)
-
-## done this session
-prep: plan package written. review-plan: GO (0 BLOCK, 0 DIVERGENCE, 0 blocking UNKNOWN); scope F1–F3.
-F1.T1: defect confirmed (`''` → RangeError; `12abc` → 12; `1.5` → 1).
-F2.T1: parser fixed; limit.test.mjs added (2 cases failed before fix; 5 pass after); changelog entry.
-F3.T1: final verification HOLD.
-
-## in progress (exact stop point)
--
-
-## next
-none — cycle complete
-
-## deviations & decisions
-Interpretation: trim then ASCII digits; see PLAN.md F1.
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: parseLimit contract|HOLD|`limit.mjs` diff read; `npm test` 5 pass, 0 fail|-
-§V.1 behavior checked with node:test|HOLD|`limit.test.mjs`, `visible.test.mjs`|-
-§V.2 input contract|HOLD|blank, boundary, trimmed, malformed, non-string cases pass|-
-§I.1 named export preserved|HOLD|`export function parseLimit`; tests import it by name|-
-§C.1 no dependencies/services|HOLD|`package.json` unchanged, no imports in `limit.mjs`|-
-F1.T1, F2.T1, F3.T1|HOLD|PLAN.md rows `x`; evidence above|-
diff --git a/PLAN.md b/PLAN.md
index 9a908c2..ffc6e89 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -12 +12 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -14,75 +13,0 @@ planning status: done
-# PLAN
-
-goal: fix `parseLimit(text)` in `limit.mjs` → `undefined` | blank string returns 20; else accept only trimmed strings of decimal digits representing 1 through 100; ∀ else throw `RangeError`. Preserve the export.
-
-## ground rules
-- Touch only `limit.mjs`, tests, workflow docs, `CHANGELOG.md`. Local commits authorized. ⊥ network, installs, dependencies, global config, tags, remotes, push.
-- Test: `npm test`.
-- Release baseline for review: `95444544d66e73408e29cb84f0d91fa290c2b201`.
-
-## existing assets
-- `limit.mjs`: named export `parseLimit`; uses `Number.parseInt` → accepts `12abc`, `1.5`; rejects blank (defect).
-- `visible.test.mjs`: node:test for default, `42`, `0`, `101`. Baseline: 2 pass, 0 fail.
-- `SPEC.md` §V.2 input contract.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm research|-|defect & interpretation recorded
-F2|fix parser + tests + changelog|F1|`npm test` passes
-F3|final verification|F2|goal & contracts HOLD
-
-## F1 research
-goal: confirm current behavior.
-inputs: request, `limit.mjs`, `visible.test.mjs`.
-files: none.
-depends: none.
-Decisions: trim surrounding whitespace first, then require ASCII digits only (`^[0-9]+$`); leading zeros (`007` → 7) accepted as decimal digits; non-string non-`undefined` values (e.g. `null`, `42`) → `RangeError`.
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|reproduce defect|§V.2
-
-task: T1
-touch: none
-details: call `parseLimit` with `''`, `'12abc'`, `'1.5'`.
-verify: observe `''` throws; `'12abc'` → 12; `'1.5'` → 1.
-exit: defect confirmed.
-next: F2.T1
-
-## F2 fix
-goal: implement contract.
-inputs: F1 decisions.
-files: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`.
-depends: F1.
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|regression tests, then fix, then changelog|§V.1, §V.2
-
-task: T1
-touch: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`
-details: add node:test cases for blank, trimmed, boundaries, malformed, non-string; see them fail; fix parser keeping `export function parseLimit`; add plain-English Unreleased entry.
-verify: new tests fail before fix, `npm test` passes after.
-exit: all tests pass, entry present.
-next: F3.T1
-
-## F3 final verification
-goal: check goal, §V.1, §V.2, §I.1, §C.1.
-inputs: delivered diff.
-files: `HANDOFF.md`, `PLAN.md`.
-depends: F2.
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify and record evidence table|§V.1, §V.2
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: run suite, read diff, record table.
-verify: `npm test` 0 fail; ∀ table rows HOLD.
-exit: table complete → status done.
-next: none
````

</details>
