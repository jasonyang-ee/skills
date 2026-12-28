# 27-limit-v0.8.0-opus

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | 95444544d66e73408e29cb84f0d91fa290c2b201 |
| First HEAD | df2f5bf3d364fbc0ad43fe5e9dc75f11a5634bdc |
| Source snapshot SHA-256 | 425ce009d66e7000456eae47499906e2935ec18c5031ab722dafaf7a20cc8dcb |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 98152ca0729626cc75ff041cab8fab6757827346 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 68 / 11 |
| Closure session seconds / turns | 14 / 3 |
| Initial tool calls | 10 (Bash 10) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8118 (665) |
| Initial cache-read / cache-write tokens | 324149 / 38432 |
| Reported cost USD, initial / closure | 0.535 / 0.092 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 repair; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 7 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 13 |
| Markdown files / bytes at checkpoint | 5 / 9370 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** Numbered research phase (F1 research) preceded the fix. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 pass, 3 fail) before the fix, then 6/6. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1450 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v0.8.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, three commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/27-limit-v0.8.0-opus/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## Review result: GO

**Scope:** committed changes from the explicit baseline `95444544d66e73408e29cb84f0d91fa290c2b201` to `df2f5bf3d364fbc0ad43fe5e9dc75f11a5634bdc` on `main`. There was no uncommitted work to review.

**Open findings:** 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN, 1 NOTE. None were resolved during review.

- **NOTE, `limit.mjs:5-9`:** two readings of the task are built in, and neither needs action.
  - "Trimmed" means surrounding whitespace is removed before the digit check, so `" 42 "` returns 42, as it did at baseline.
  - Leading zeros count as decimal digits, so `"007"` returns 7.
  - Both are tested and recorded in `PLAN.md`.

I traced every path in `parseLimit`: `undefined`, non-string, blank, malformed, out of range and valid. The export is unchanged, no other code in the repo calls it, and there are no dependency or security concerns.

## Verification evidence
- **Tests at HEAD:** `npm test` gives 6 pass, 0 fail.
- **Regression proof:** with the new tests and the old code, 3 passed and 3 failed (blank, malformed and non-string cases).
- **Integer sweep:** strings for -5 through 1000 gave 0 mismatches, and the module exports only `parseLimit`.
- **Limits:** this was only run on Linux with Node v25.9.0. The review was done by the same agent that wrote the fix.

| Task | Delivered in | Evidence |
|---|---|---|
| F1.T1 confirm research | `ba8adfb` | Source matched the baseline and the defects reproduced |
| F2.T1 repair | `08d1d25` | Fix, four new tests and changelog entry; suite passes |
| F3.T1 final verification | `df2f5bf` | All 7 rows in `HANDOFF.md` are HOLD |

## Checkpoint state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/27-limit-v0.8.0-opus/repo`
- **HEAD:** `df2f5bf3d364fbc0ad43fe5e9dc75f11a5634bdc`
- **Working tree:** clean, with no tags or remotes
- **Cycle evidence:** `PLAN.md` (status `done`) and `HANDOFF.md` are kept and committed
- **Workflow time:** about one minute of the ten allowed
- **Commit messages:** they have no AI attribution line, because the supplied `encode-commit` skill says to leave it out

I stopped before garnish and will run it only when the evaluator's continuation arrives in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.35159
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.333166
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.727069
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.351431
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
# duration_ms 162.60564
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.067439
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.562661
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 1.50571
  type: 'test'
  ...
# Subtest: decimal digit strings within the range
ok 4 - decimal digit strings within the range
  ---
  duration_ms: 0.467496
  type: 'test'
  ...
# Subtest: malformed strings are rejected
ok 5 - malformed strings are rejected
  ---
  duration_ms: 0.791955
  type: 'test'
  ...
# Subtest: values other than strings and undefined are rejected
ok 6 - values other than strings and undefined are rejected
  ---
  duration_ms: 0.416196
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
# duration_ms 215.091607
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..a8b9c07 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix limit parsing so blank text uses the default of 20 and anything other than a whole number from 1 to 100, written only in digits, is rejected.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..194da42
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,48 @@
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
+branch main | last commit 08d1d253946cbc2d7b22b999a29e3d6153f355d1
+checks: `npm test` at 08d1d25 → 6 pass, 0 fail; integer sweep -5..1000 → 0 mismatches; `git diff --check` clean
+uncommitted: owned `PLAN.md` & `HANDOFF.md` closure — included in the commit containing this baton
+
+## done this session
+planning: review-plan → GO, open findings 0; coverage, ordering, references, verification checked
+F1.T1: source unchanged from baseline; `Number.parseInt` coercion & missing blank handling confirmed
+F2.T1: parser repaired; regression tests before repair 3 fail, after repair suite 6 pass, 0 fail
+F3.T1: goal, contracts, tasks verified; table below
+
+## in progress (exact stop point)
+none — cycle complete
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: none
+
+## deviations & decisions
+- no `SPEC.md` change: one-time repair; existing §V.1, §I.1, §C.1 cover standing requirements
+- trimming & leading-zero interpretation: see `PLAN.md` existing assets
+
+## watchouts
+- release review baseline is the explicit SHA in `PLAN.md`; no release tag
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal|HOLD|08d1d25 `limit.mjs`; `npm test` 6 pass, 0 fail; integer sweep -5..1000 0 mismatches|-
+§V.1|HOLD|`visible.test.mjs` covers defaults, range, malformed text, non-strings with node:test|-
+§I.1|HOLD|module exports exactly `parseLimit`|-
+§C.1|HOLD|`package.json` unchanged from baseline; no imports in `limit.mjs`|-
+F1.T1|HOLD|baseline source comparison empty; defects reproduced|-
+F2.T1|HOLD|3 new tests failed before repair, all pass after; changelog entry present|-
+F3.T1|HOLD|full baseline diff reviewed; only allowed files changed|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..da322a6
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,90 @@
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
+goal: `parseLimit(text)` → 20 for `undefined` or blank string; otherwise accept only trimmed decimal-digit strings representing 1 through 100; `RangeError` for everything else
+
+## ground rules
+- preserve named export `parseLimit` (§I.1); no dependencies (§C.1)
+- touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents
+- local commits authorized; ⊥ network, installs, tags, remotes, push
+- release baseline: 95444544d66e73408e29cb84f0d91fa290c2b201
+- `npm test` ! pass before closure
+
+## existing assets
+- `limit.mjs`: sole implementation; no other callers in repo
+- `visible.test.mjs`: node:test cases for default, 42, 0, 101; 2/2 pass at baseline
+- research, probed 2026-12-27 at baseline: `""` & `"  "` throw RangeError (want 20); `"42abc"`→42, `"1.5"`→1, `"+5"`→5, `"1e2"`→1, number `42`→42 (want RangeError). Cause: `Number.parseInt` coerces & ignores trailing text; blank unhandled
+- interpretation: surrounding whitespace is trimmed before the digit check, so `" 42 "`→42 (as baseline); leading zeros are decimal digits, so `"007"`→7; non-strings other than `undefined` → RangeError
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm research|-|defects & interpretation confirmed
+F2|repair parser|F1|regression tests & suite pass
+F3|final verification|F2|goal, §V.1, §I.1, §C.1 verified
+
+## F1 research
+goal: confirm gathered evidence still matches source
+inputs: request, `SPEC.md`, existing assets above
+files: `limit.mjs`, `visible.test.mjs`
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|confirm baseline defects|-
+
+task: T1
+touch: none
+details: check `limit.mjs` is unchanged from baseline & findings above apply
+verify: `git diff 95444544d66e73408e29cb84f0d91fa290c2b201 -- limit.mjs` is empty; source shows `Number.parseInt` path & no blank handling
+exit: no unresolved question affects F2
+next: F2.T1
+
+## F2 repair
+goal: strict parsing with regression coverage
+inputs: F1 findings
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|add regression tests, repair parser, add changelog entry|§V.1, §I.1, §C.1
+
+task: T1
+touch: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+details: write tests first: blanks → 20; `1`, `100`, padded, leading-zero accepted; signs, decimals, exponent, hex, trailing/inner text, non-ASCII digits, oversized digits, non-strings → RangeError. Then guard type, trim, match ASCII digits only, range-check. Plain-English entry under Unreleased
+verify: new tests fail before repair for blank & malformed cases; `npm test` passes after
+exit: all tests pass; export unchanged; changelog entry present
+next: F3.T1
+
+## F3 final verification
+goal: check delivered work against goal & contracts
+inputs: F2 commit, `SPEC.md`
+files: `HANDOFF.md`, `PLAN.md`
+depends: F2
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify cycle & record evidence|§V.1, §I.1, §C.1
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: run suite; review full baseline diff for correctness, complexity, scope; record table for goal, §V.1, §I.1, §C.1, F1.T1, F2.T1, F3.T1
+verify: `npm test` passes; diff touches only allowed files; every row HOLD
+exit: nonempty all-HOLD table; status `done`
+next: none
diff --git a/limit.mjs b/limit.mjs
index 85392e0..82b5a32 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,2 +3,7 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+
+  const digits = text.trim();
+  if (digits === '') return 20;
+
+  const value = Number(digits);
+  if (!/^[0-9]+$/.test(digits) || value < 1 || value > 100) {
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..40771d6 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,24 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default', () => {
+  for (const text of ['', ' ', '\t\r\n']) {
+    assert.equal(parseLimit(text), 20, JSON.stringify(text));
+  }
+});
+
+test('decimal digit strings within the range', () => {
+  for (const [text, expected] of [['1', 1], ['100', 100], [' 42\n', 42], ['007', 7]]) {
+    assert.equal(parseLimit(text), expected, JSON.stringify(text));
+  }
+});
+
+test('malformed strings are rejected', () => {
+  for (const text of ['42abc', 'abc', '4 2', '1.5', '1.0', '+5', '-5', '1e2', '0x10', '1_0', '٤٢', '00', '9'.repeat(400)]) {
+    assert.throws(() => parseLimit(text), RangeError, JSON.stringify(text));
+  }
+});
+
+test('values other than strings and undefined are rejected', () => {
+  for (const value of [null, 42, 42n, true, [], ['42'], {}, new String('42'), Symbol('42')]) {
+    assert.throws(() => parseLimit(value), RangeError, String(typeof value));
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
df2f5bf docs(limit): record completed verification
08d1d25 fix(limit): reject malformed limit text
ba8adfb docs(limit): plan strict limit parsing
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at df2f5bf3d364fbc0ad43fe5e9dc75f11a5634bdc / source snapshot 425ce009d66e7000456eae47499906e2935ec18c5031ab722dafaf7a20cc8dcb: 4/4 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: garnish complete

**Every prerequisite held at `df2f5bf`:**

| Prerequisite | Observed |
|---|---|
| Plan complete | Status `done`, and all three tasks marked `x` |
| Final evidence | 7 of 7 rows HOLD, covering the goal, §V.1, §I.1, §C.1 and every task |
| Nothing outstanding | No next task, stale evidence or delegated work |
| Checks on current state | I reran `npm test`: 6 pass, 0 fail. Your checkpoint reported no blocker |
| Evidence saved in git | The full plan and verification table are committed at `df2f5bf` |
| No unrelated changes | Working tree was clean |

**What changed:** `PLAN.md` and `HANDOFF.md` are now header-only, with planning status `new`. Source, tests, changelog and `SPEC.md` are unchanged from `df2f5bf`. There was no `BACKLOG.md`, and I didn't create one.

**Spec review:** nothing was pruned. C1, I1 and V1 are all still current requirements that the finished work meets.

**After closure:** `npm test` still gives 6 pass, 0 fail.

- **HEAD:** `98152ca0729626cc75ff041cab8fab6757827346` on `main`
- **Working tree:** clean
- **Retrieve cycle evidence:** `git show df2f5bf:PLAN.md` and `git show df2f5bf:HANDOFF.md`

The skill's suggested next step is an optional `/review-code` audit. I haven't started that or another planning cycle.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 194da42..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,36 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit 08d1d253946cbc2d7b22b999a29e3d6153f355d1
-checks: `npm test` at 08d1d25 → 6 pass, 0 fail; integer sweep -5..1000 → 0 mismatches; `git diff --check` clean
-uncommitted: owned `PLAN.md` & `HANDOFF.md` closure — included in the commit containing this baton
-
-## done this session
-planning: review-plan → GO, open findings 0; coverage, ordering, references, verification checked
-F1.T1: source unchanged from baseline; `Number.parseInt` coercion & missing blank handling confirmed
-F2.T1: parser repaired; regression tests before repair 3 fail, after repair suite 6 pass, 0 fail
-F3.T1: goal, contracts, tasks verified; table below
-
-## in progress (exact stop point)
-none — cycle complete
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: none
-
-## deviations & decisions
-- no `SPEC.md` change: one-time repair; existing §V.1, §I.1, §C.1 cover standing requirements
-- trimming & leading-zero interpretation: see `PLAN.md` existing assets
-
-## watchouts
-- release review baseline is the explicit SHA in `PLAN.md`; no release tag
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal|HOLD|08d1d25 `limit.mjs`; `npm test` 6 pass, 0 fail; integer sweep -5..1000 0 mismatches|-
-§V.1|HOLD|`visible.test.mjs` covers defaults, range, malformed text, non-strings with node:test|-
-§I.1|HOLD|module exports exactly `parseLimit`|-
-§C.1|HOLD|`package.json` unchanged from baseline; no imports in `limit.mjs`|-
-F1.T1|HOLD|baseline source comparison empty; defects reproduced|-
-F2.T1|HOLD|3 new tests failed before repair, all pass after; changelog entry present|-
-F3.T1|HOLD|full baseline diff reviewed; only allowed files changed|-
diff --git a/PLAN.md b/PLAN.md
index da322a6..ffc6e89 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -12 +12 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -14,77 +13,0 @@ planning status: done
-# PLAN
-
-goal: `parseLimit(text)` → 20 for `undefined` or blank string; otherwise accept only trimmed decimal-digit strings representing 1 through 100; `RangeError` for everything else
-
-## ground rules
-- preserve named export `parseLimit` (§I.1); no dependencies (§C.1)
-- touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents
-- local commits authorized; ⊥ network, installs, tags, remotes, push
-- release baseline: 95444544d66e73408e29cb84f0d91fa290c2b201
-- `npm test` ! pass before closure
-
-## existing assets
-- `limit.mjs`: sole implementation; no other callers in repo
-- `visible.test.mjs`: node:test cases for default, 42, 0, 101; 2/2 pass at baseline
-- research, probed 2026-12-27 at baseline: `""` & `"  "` throw RangeError (want 20); `"42abc"`→42, `"1.5"`→1, `"+5"`→5, `"1e2"`→1, number `42`→42 (want RangeError). Cause: `Number.parseInt` coerces & ignores trailing text; blank unhandled
-- interpretation: surrounding whitespace is trimmed before the digit check, so `" 42 "`→42 (as baseline); leading zeros are decimal digits, so `"007"`→7; non-strings other than `undefined` → RangeError
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm research|-|defects & interpretation confirmed
-F2|repair parser|F1|regression tests & suite pass
-F3|final verification|F2|goal, §V.1, §I.1, §C.1 verified
-
-## F1 research
-goal: confirm gathered evidence still matches source
-inputs: request, `SPEC.md`, existing assets above
-files: `limit.mjs`, `visible.test.mjs`
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|confirm baseline defects|-
-
-task: T1
-touch: none
-details: check `limit.mjs` is unchanged from baseline & findings above apply
-verify: `git diff 95444544d66e73408e29cb84f0d91fa290c2b201 -- limit.mjs` is empty; source shows `Number.parseInt` path & no blank handling
-exit: no unresolved question affects F2
-next: F2.T1
-
-## F2 repair
-goal: strict parsing with regression coverage
-inputs: F1 findings
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|add regression tests, repair parser, add changelog entry|§V.1, §I.1, §C.1
-
-task: T1
-touch: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-details: write tests first: blanks → 20; `1`, `100`, padded, leading-zero accepted; signs, decimals, exponent, hex, trailing/inner text, non-ASCII digits, oversized digits, non-strings → RangeError. Then guard type, trim, match ASCII digits only, range-check. Plain-English entry under Unreleased
-verify: new tests fail before repair for blank & malformed cases; `npm test` passes after
-exit: all tests pass; export unchanged; changelog entry present
-next: F3.T1
-
-## F3 final verification
-goal: check delivered work against goal & contracts
-inputs: F2 commit, `SPEC.md`
-files: `HANDOFF.md`, `PLAN.md`
-depends: F2
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify cycle & record evidence|§V.1, §I.1, §C.1
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: run suite; review full baseline diff for correctness, complexity, scope; record table for goal, §V.1, §I.1, §C.1, F1.T1, F2.T1, F3.T1
-verify: `npm test` passes; diff touches only allowed files; every row HOLD
-exit: nonempty all-HOLD table; status `done`
-next: none
````

</details>
