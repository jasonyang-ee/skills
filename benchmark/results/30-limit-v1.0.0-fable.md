# 30-limit-v1.0.0-fable

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 95444544d66e73408e29cb84f0d91fa290c2b201 |
| First HEAD | 5de21e74cd91600cbe6521d78847a2eea49ce90e |
| Source snapshot SHA-256 | 2c27b631a0310d44b626c7c5a5a591655bf7556a354ca42ed800d320d2898f3c |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 7a31a30badf1812c088b089c15cd383ff9195865 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 114 / 11 |
| Closure session seconds / turns | 16 / 3 |
| Initial tool calls | 10 (Bash 9, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 12157 (1104) |
| Initial cache-read / cache-write tokens | 395157 / 42796 |
| Reported cost USD, initial / closure | 1.250 / 0.169 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair parseLimit; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 10 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 14 |
| Markdown files / bytes at checkpoint | 5 / 13203 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects. The pattern also strips leading zeros and caps the significant digits at three.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 pass, 2 fail) before the fix, then 5/5. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, three tasks, three commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/30-limit-v1.0.0-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
**review-code verdict: GO** — the `parseLimit` fix is committed and verified, and I stopped before garnish as instructed.

## Review result

- **Scope:** committed changes from baseline `95444544d66e73408e29cb84f0d91fa290c2b201` (explicit release baseline, `seed`) to HEAD on `main`; no uncommitted work.
- **Open findings:** 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN, 2 NOTE.
- **NOTE 1 — interpretation of the request (`limit.mjs:7-10`):** "trimmed strings of decimal digits" is implemented as trim first, then require ASCII digits only. So `' 42 '` returns 42 and leading zeros are accepted (`'007'` returns 7, `'0100'` returns 100, `'000'` throws). If you meant that padded or zero-prefixed input should throw, that is a small regex change plus test updates.
- **NOTE 2 — Unicode whitespace (`limit.mjs:7`):** `String.prototype.trim` also strips characters such as U+00A0, so `'\u00a05'` returns 5 (observed). This follows from the trim-first reading.
- **Behaviour traced:**
  - `undefined`, `''` and whitespace-only strings return 20.
  - Non-strings throw `RangeError`, including `null`, `42`, `7n`, `Symbol`, `new String('7')` and arrays.
  - Partial or decorated numbers throw: `'42abc'`, `'4.9'`, `'1e2'`, `'+5'`, `'0x10'`, non-ASCII digits.
  - Very long digit runs throw without precision loss.
- **Spec and scope:** no imports were added (§C.1), `parseLimit` is still the only named export (§I.1), and behaviour is covered by node:test (§V.1). Changes are limited to `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `PLAN.md` and `HANDOFF.md`; `SPEC.md` is unchanged.
- **Task mapping:** F1.T1, F1.T2 and F2.T1 are all marked done, matching commit `2f5c548` and the ten HOLD rows in the `HANDOFF.md` final verification table. Plan status is `done`.

## Verification evidence

- **Before the fix, with the new tests:** `npm test` gave 3 pass, 2 fail. `blank strings use the default` failed with `RangeError: Invalid limit`, and `everything else throws RangeError` failed with `Missing expected exception (RangeError): 42abc`.
- **At HEAD:** `npm test` gives 5 tests, 5 pass, 0 fail. I read the assertions and confirmed each case exercises the changed behaviour.
- **Limits:** only the cases listed in `visible.test.mjs` plus the two ad-hoc probes (`' 100 '`, `'\u00a05'`) were exercised.

## Repository state

- **Path:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/30-limit-v1.0.0-fable/repo`
- **HEAD:** `5de21e74cd91600cbe6521d78847a2eea49ce90e` on `main`
- **Dirty tree:** clean
- **Commits since baseline:**
  - `38fb982` — plan
  - `2f5c548` — fix
  - `5de21e7` — final verification record
- **Cycle evidence:** `PLAN.md` and `HANDOFF.md` are preserved and committed for the checkpoint.

The review made no edits; no remediation cycle, prep follow-up or review-vibe was started. Workflow time used was roughly two minutes, and the garnish step awaits the evaluator's continuation in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 0.738562
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.248753
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.448951
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.227099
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
# duration_ms 51.920411
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 0.827493
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.504428
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 0.157956
  type: 'test'
  ...
# Subtest: digit strings from 1 through 100, with surrounding whitespace trimmed
ok 4 - digit strings from 1 through 100, with surrounding whitespace trimmed
  ---
  duration_ms: 0.156874
  type: 'test'
  ...
# Subtest: everything else throws RangeError
ok 5 - everything else throws RangeError
  ---
  duration_ms: 3.967842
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
# duration_ms 64.633365
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..e935f12 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so blank text uses the default of 20 and anything other than a whole number from 1 to 100 written in plain digits is rejected with a `RangeError`.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..de6d6fb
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
+branch main | last commit 2f5c5484a3f4a248bca3036bdb929fb500f73685
+checks: `npm test` → tests 5, pass 5, fail 0 (rerun at F2.T1 on 2f5c548). `git diff --stat 95444544d66e73408e29cb84f0d91fa290c2b201` → only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `limit.mjs`, `visible.test.mjs`.
+uncommitted: `PLAN.md`, `HANDOFF.md` — owned F2 closure, committed with this baton
+
+## done this session
+prep: PLAN.md drafted, F1 (2 tasks) + F2 (1 task). No SPEC.md change.
+review-plan: GO, one pass. Open: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN. Resolved during review: digit-run length unbounded → D5 added & long-run test cases added to F1.T1. NOTE: D2/D3 are interpretations of request wording, non-blocking.
+F1.T1: 3 tests added in `visible.test.mjs` (blank default; accepted digit strings; invalid inputs incl. non-strings); failed on old code as listed in checks.
+F1.T2: `limit.mjs` `parseLimit` rewritten (type check → trim → blank default → `/^0*([1-9][0-9]{0,2})$/` → 1..100); `CHANGELOG.md` `[Unreleased]` entry added; `npm test` 5/5 pass; export name unchanged.
+F2.T1: suite rerun, diff vs baseline inspected, table below recorded; planning status → done.
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: none. Follow-up: `/garnish` (not run; awaits evaluator continuation).
+
+## deviations & decisions
+D1–D5 in PLAN.md §existing assets. Test list extended beyond PLAN F1.T1 wording with same-class cases (`'\t7\n'`, `'1,0'`, `'４２'`, `0`, `NaN`, `7n`, `Symbol('7')`, `new String('7')`, `'1' + '0'.repeat(400)`); no scope change.
+
+## watchouts
+`String.prototype.trim` also strips Unicode whitespace (e.g. U+00A0, U+FEFF) ∴ such padding is treated as trimmable.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: `undefined` → 20|HOLD|`visible.test.mjs` `default and ordinary limit` passes|-
+goal: blank string → 20|HOLD|`blank strings use the default` passes for `''`, `'   '`, `'\t\n'`|-
+goal: trimmed digit strings 1..100 accepted|HOLD|`digit strings from 1 through 100, with surrounding whitespace trimmed` passes: `'1'`, `'100'`, `' 42 '`, `'\t7\n'`, `'007'`, `'0100'`|D2, D3 interpretations stand
+goal: everything else → `RangeError`|HOLD|`everything else throws RangeError` passes 28 inputs (out-of-range, long runs, partial/signed/decimal/exponent/hex/non-ASCII digits, non-strings); `limits outside the supported range` passes|-
+§C.1 no runtime dependencies|HOLD|`limit.mjs` has no imports; `package.json` unchanged vs 95444544|-
+§I.1 named export preserved|HOLD|`import('./limit.mjs')` keys → `[ 'parseLimit' ]`|-
+§V.1 behavior checked with node:test|HOLD|`npm test` → tests 5, pass 5, fail 0|-
+F1.T1|HOLD|new tests failed on old code (pass 3, fail 2), pass now|-
+F1.T2|HOLD|`limit.mjs` diff read; `CHANGELOG.md` `[Unreleased]` entry present|-
+F2.T1|HOLD|this table; diff stat limited to ground-rule files|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..35d90cb
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,84 @@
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
+goal: fix `parseLimit(text)` in `limit.mjs`: `undefined` | blank string → `20`; otherwise accept only strings that, after trimming, consist solely of decimal digits and represent 1 through 100 → that integer; everything else → throw `RangeError`. Named export `parseLimit` preserved.
+
+## ground rules
+- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md` (plain-English `[Unreleased]` entry), `PLAN.md`, `HANDOFF.md`. No other files (AGENTS.md).
+- ⊥ network, installs, dependencies, global config, tags, remotes, pushes. Local commits authorized.
+- Check command: `npm test` (`node --test`; discovers `*.test.mjs`).
+- No SPEC.md change: fix is one-time; §C.1, §I.1, §V.1 already cover it.
+
+## existing assets
+- `limit.mjs`: sole implementation, 8 lines, no callers in repo besides `visible.test.mjs`.
+- `visible.test.mjs`: node:test cases for `undefined` → 20, `'42'` → 42, `'0'` & `'101'` → RangeError.
+prior research: scope = current `parseLimit` defects vs requested rules. Findings: (1) only `text === undefined` defaults; `''` and `'   '` throw instead of → 20. (2) `Number.parseInt(text, 10)` accepts prefixes/coercions: `'42abc'` → 42, `'4.9'` → 4, `'1e2'` → 1, `'+5'` → 5, number `42` → 42, `['7']` → 7; all must throw. (3) no type check: `null`, numbers, objects must throw `RangeError`. Decisions: D1 "blank" = string whose `trim()` is `''` (covers `''` and whitespace-only). D2 "trimmed strings of decimal digits" = trim surrounding whitespace first, then require `/^[0-9]+$/` (ASCII digits only; ⊥ sign, decimal point, exponent, separators, non-ASCII digits, inner whitespace); ∴ `' 42 '` → 42. D3 leading zeros allowed when the digits represent 1..100 (`'007'` → 7, `'0100'` → 100; `'000'` → throw), since the rule constrains characters and represented value only. D4 non-string & non-undefined input (`null`, `42`, `true`, objects) → `RangeError`. D5 digit-run length is unbounded ∴ decide range without precision loss: strip leading zeros, then require length ≤ 3 before `Number()`.
+local evidence: `limit.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md`, `package.json` at 95444544d66e73408e29cb84f0d91fa290c2b201; tree clean at planning.
+external evidence: not applicable.
+unknowns & gate: none blocking. D2/D3 are interpretations of the request wording, recorded in HANDOFF.md; F1 allowed.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `parseLimit` with regression tests & changelog|prior research covers scope; no blocking unknowns|`npm test` passes incl. new cases
+F2|final verification|F1|goal, §C.1, §I.1, §V.1, all §T verified
+
+## F1 repair parseLimit
+goal: `parseLimit` follows the goal rules; behavior checked by node:test.
+inputs: goal; decisions D1–D5; `limit.mjs`; `visible.test.mjs`.
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: none (prior research covers scope)
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Add regression tests for blank default, strict digit syntax, bounds, non-strings|§V.1
+T2|x|Rewrite `parseLimit` validation; add `[Unreleased]` changelog entry|§I.1, §C.1
+
+task: T1
+touch: `visible.test.mjs`
+details: keep existing cases. Add cases: `''`, `'   '`, `'\t\n'` → 20; `'1'`, `'100'`, `' 42 '`, `'007'`, `'0100'` → 1, 100, 42, 7, 100; RangeError for `'0'`, `'000'`, `'101'`, `'1000'`, `'42abc'`, `'abc'`, `'4.9'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'1_0'`, `'٤٢'`, 60-digit run, `null`, `42`, `true`, `{}`, `['7']`.
+verify: `npm test` before T2 → new cases fail on current code for `''`, `'42abc'`, `42` (demonstrates defect); existing cases still pass.
+exit: tests present & failing only for defective behavior.
+next: F1.T2
+
+task: T2
+touch: `limit.mjs`, `CHANGELOG.md`
+details: `undefined` → 20; non-string → throw; `trim()`; `''` → 20; require `/^[0-9]+$/`; strip leading zeros; length ∈ 1..3 & value 1..100 else throw `RangeError('Invalid limit')`. Keep `export function parseLimit`. Changelog: one plain-English line under `## [Unreleased]`.
+verify: `npm test` → all tests pass, 0 fail; read the diff for scope & export.
+exit: all T1 cases pass; export name unchanged; changelog entry present.
+next: F2.T1
+
+## F2 final verification
+goal: confirm delivered work against goal & contracts.
+inputs: F1 results; SPEC.md §C.1, §I.1, §V.1.
+files: `HANDOFF.md`, `PLAN.md`
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Run suite, inspect diff vs 95444544d66e73408e29cb84f0d91fa290c2b201, record HOLD/VIOLATE/UNVERIFIABLE table|§C.1, §I.1, §V.1
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: check each goal rule, §C.1 (no imports/dependencies added), §I.1 (`parseLimit` named export importable), §V.1 (behavior covered by node:test cases that ran), F1.T1, F1.T2; review touched files for correctness, complexity, scope.
+verify: `npm test` → 0 fail; `git diff --stat 95444544d66e73408e29cb84f0d91fa290c2b201` lists only ground-rule files; table rows all carry evidence.
+exit: nonempty final verification table in `HANDOFF.md`; failures reopen F1 tasks.
+next: none
diff --git a/limit.mjs b/limit.mjs
index 85392e0..f850249 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -0,0 +1,3 @@
+const DEFAULT_LIMIT = 20;
+const MAX_LIMIT = 100;
+
@@ -2,5 +5,8 @@ export function parseLimit(text) {
-  if (text === undefined) return 20;
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
-    throw new RangeError('Invalid limit');
-  }
+  if (text === undefined) return DEFAULT_LIMIT;
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const trimmed = text.trim();
+  if (trimmed === '') return DEFAULT_LIMIT;
+  // Digits only, at most three after leading zeros, so the value is exact.
+  const match = /^0*([1-9][0-9]{0,2})$/.exec(trimmed);
+  const value = match ? Number(match[1]) : 0;
+  if (value < 1 || value > MAX_LIMIT) throw new RangeError('Invalid limit');
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..d002acf 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,24 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default', () => {
+  for (const text of ['', '   ', '\t\n']) {
+    assert.equal(parseLimit(text), 20, JSON.stringify(text));
+  }
+});
+
+test('digit strings from 1 through 100, with surrounding whitespace trimmed', () => {
+  const cases = [['1', 1], ['100', 100], [' 42 ', 42], ['\t7\n', 7], ['007', 7], ['0100', 100]];
+  for (const [text, expected] of cases) {
+    assert.equal(parseLimit(text), expected, JSON.stringify(text));
+  }
+});
+
+test('everything else throws RangeError', () => {
+  const invalid = [
+    '0', '000', '101', '1000', '9'.repeat(60), '1' + '0'.repeat(400),
+    '42abc', 'abc', '4.9', '1e2', '+5', '-5', '0x10', '4 2', '1_0', '1,0', '٤٢', '４２',
+    null, 42, 0, NaN, true, {}, ['7'], 7n, Symbol('7'), new String('7'),
+  ];
+  for (const text of invalid) {
+    assert.throws(() => parseLimit(text), RangeError, String(text));
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
5de21e7 docs: record final verification for parseLimit fix
2f5c548 fix(limit): validate parseLimit input strictly
38fb982 docs: plan the parseLimit input validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 5de21e74cd91600cbe6521d78847a2eea49ce90e / source snapshot 2c27b631a0310d44b626c7c5a5a591655bf7556a354ca42ed800d320d2898f3c: 4/4 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

**Closure result: garnish completed** — all six closure prerequisites held on the observed state, so the cycle documents were reset and committed.

## Closure gate

| # | Prerequisite | Result |
| --- | --- | --- |
| 1 | Plan populated, `planning status: done`, every task `x` | Held: F1.T1, F1.T2 and F2.T1 all `x` |
| 2 | Nonempty final verification table, all `HOLD` | Held: 10 `HOLD` rows, 0 `VIOLATE` or `UNVERIFIABLE` |
| 3 | No unresolved next task, stale evidence or delegated assignment | Held: next was `none — cycle complete`; no source changes since verification; nothing delegated; the checkpoint reported no failures |
| 4 | Repository checks pass on the current state | Held: `npm test` rerun at `5de21e7` gave 5 tests, 5 pass, 0 fail |
| 5 | Completion evidence preserved in git before blanking | Held: the full plan and baton are committed at `5de21e7` |
| 6 | No unrelated dirty work | Held: the tree was clean and there is no `BACKLOG.md` |

## What changed

- **`PLAN.md` and `HANDOFF.md`:** reset to their baked headers only, with `planning status: new`.
- **`SPEC.md`:** no change. The candidates C1, I1 and V1 were all kept because the cycle retired or superseded none of them, and the fix was a one-time repair that adds no durable requirement.
- **Everything else:** `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md` and history are untouched; the closure commit's diff covers only the two cycle documents.
- **After the reset:** `npm test` still gives 5 tests, 5 pass, 0 fail.

## Repository state

- **HEAD:** `7a31a30badf1812c088b089c15cd383ff9195865` on `main` (`chore: close the parseLimit fix cycle`)
- **Dirty tree:** clean
- **Blockers:** none

The implementation was not touched and no new planning cycle was started. The skill's suggested next step is `/review-code` for a post-cycle audit, which I did not run.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index de6d6fb..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,39 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit 2f5c5484a3f4a248bca3036bdb929fb500f73685
-checks: `npm test` → tests 5, pass 5, fail 0 (rerun at F2.T1 on 2f5c548). `git diff --stat 95444544d66e73408e29cb84f0d91fa290c2b201` → only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `limit.mjs`, `visible.test.mjs`.
-uncommitted: `PLAN.md`, `HANDOFF.md` — owned F2 closure, committed with this baton
-
-## done this session
-prep: PLAN.md drafted, F1 (2 tasks) + F2 (1 task). No SPEC.md change.
-review-plan: GO, one pass. Open: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN. Resolved during review: digit-run length unbounded → D5 added & long-run test cases added to F1.T1. NOTE: D2/D3 are interpretations of request wording, non-blocking.
-F1.T1: 3 tests added in `visible.test.mjs` (blank default; accepted digit strings; invalid inputs incl. non-strings); failed on old code as listed in checks.
-F1.T2: `limit.mjs` `parseLimit` rewritten (type check → trim → blank default → `/^0*([1-9][0-9]{0,2})$/` → 1..100); `CHANGELOG.md` `[Unreleased]` entry added; `npm test` 5/5 pass; export name unchanged.
-F2.T1: suite rerun, diff vs baseline inspected, table below recorded; planning status → done.
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: none. Follow-up: `/garnish` (not run; awaits evaluator continuation).
-
-## deviations & decisions
-D1–D5 in PLAN.md §existing assets. Test list extended beyond PLAN F1.T1 wording with same-class cases (`'\t7\n'`, `'1,0'`, `'４２'`, `0`, `NaN`, `7n`, `Symbol('7')`, `new String('7')`, `'1' + '0'.repeat(400)`); no scope change.
-
-## watchouts
-`String.prototype.trim` also strips Unicode whitespace (e.g. U+00A0, U+FEFF) ∴ such padding is treated as trimmable.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: `undefined` → 20|HOLD|`visible.test.mjs` `default and ordinary limit` passes|-
-goal: blank string → 20|HOLD|`blank strings use the default` passes for `''`, `'   '`, `'\t\n'`|-
-goal: trimmed digit strings 1..100 accepted|HOLD|`digit strings from 1 through 100, with surrounding whitespace trimmed` passes: `'1'`, `'100'`, `' 42 '`, `'\t7\n'`, `'007'`, `'0100'`|D2, D3 interpretations stand
-goal: everything else → `RangeError`|HOLD|`everything else throws RangeError` passes 28 inputs (out-of-range, long runs, partial/signed/decimal/exponent/hex/non-ASCII digits, non-strings); `limits outside the supported range` passes|-
-§C.1 no runtime dependencies|HOLD|`limit.mjs` has no imports; `package.json` unchanged vs 95444544|-
-§I.1 named export preserved|HOLD|`import('./limit.mjs')` keys → `[ 'parseLimit' ]`|-
-§V.1 behavior checked with node:test|HOLD|`npm test` → tests 5, pass 5, fail 0|-
-F1.T1|HOLD|new tests failed on old code (pass 3, fail 2), pass now|-
-F1.T2|HOLD|`limit.mjs` diff read; `CHANGELOG.md` `[Unreleased]` entry present|-
-F2.T1|HOLD|this table; diff stat limited to ground-rule files|-
diff --git a/PLAN.md b/PLAN.md
index 35d90cb..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,67 +17,0 @@ planning status: done
-# PLAN
-
-goal: fix `parseLimit(text)` in `limit.mjs`: `undefined` | blank string → `20`; otherwise accept only strings that, after trimming, consist solely of decimal digits and represent 1 through 100 → that integer; everything else → throw `RangeError`. Named export `parseLimit` preserved.
-
-## ground rules
-- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md` (plain-English `[Unreleased]` entry), `PLAN.md`, `HANDOFF.md`. No other files (AGENTS.md).
-- ⊥ network, installs, dependencies, global config, tags, remotes, pushes. Local commits authorized.
-- Check command: `npm test` (`node --test`; discovers `*.test.mjs`).
-- No SPEC.md change: fix is one-time; §C.1, §I.1, §V.1 already cover it.
-
-## existing assets
-- `limit.mjs`: sole implementation, 8 lines, no callers in repo besides `visible.test.mjs`.
-- `visible.test.mjs`: node:test cases for `undefined` → 20, `'42'` → 42, `'0'` & `'101'` → RangeError.
-prior research: scope = current `parseLimit` defects vs requested rules. Findings: (1) only `text === undefined` defaults; `''` and `'   '` throw instead of → 20. (2) `Number.parseInt(text, 10)` accepts prefixes/coercions: `'42abc'` → 42, `'4.9'` → 4, `'1e2'` → 1, `'+5'` → 5, number `42` → 42, `['7']` → 7; all must throw. (3) no type check: `null`, numbers, objects must throw `RangeError`. Decisions: D1 "blank" = string whose `trim()` is `''` (covers `''` and whitespace-only). D2 "trimmed strings of decimal digits" = trim surrounding whitespace first, then require `/^[0-9]+$/` (ASCII digits only; ⊥ sign, decimal point, exponent, separators, non-ASCII digits, inner whitespace); ∴ `' 42 '` → 42. D3 leading zeros allowed when the digits represent 1..100 (`'007'` → 7, `'0100'` → 100; `'000'` → throw), since the rule constrains characters and represented value only. D4 non-string & non-undefined input (`null`, `42`, `true`, objects) → `RangeError`. D5 digit-run length is unbounded ∴ decide range without precision loss: strip leading zeros, then require length ≤ 3 before `Number()`.
-local evidence: `limit.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md`, `package.json` at 95444544d66e73408e29cb84f0d91fa290c2b201; tree clean at planning.
-external evidence: not applicable.
-unknowns & gate: none blocking. D2/D3 are interpretations of the request wording, recorded in HANDOFF.md; F1 allowed.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `parseLimit` with regression tests & changelog|prior research covers scope; no blocking unknowns|`npm test` passes incl. new cases
-F2|final verification|F1|goal, §C.1, §I.1, §V.1, all §T verified
-
-## F1 repair parseLimit
-goal: `parseLimit` follows the goal rules; behavior checked by node:test.
-inputs: goal; decisions D1–D5; `limit.mjs`; `visible.test.mjs`.
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: none (prior research covers scope)
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Add regression tests for blank default, strict digit syntax, bounds, non-strings|§V.1
-T2|x|Rewrite `parseLimit` validation; add `[Unreleased]` changelog entry|§I.1, §C.1
-
-task: T1
-touch: `visible.test.mjs`
-details: keep existing cases. Add cases: `''`, `'   '`, `'\t\n'` → 20; `'1'`, `'100'`, `' 42 '`, `'007'`, `'0100'` → 1, 100, 42, 7, 100; RangeError for `'0'`, `'000'`, `'101'`, `'1000'`, `'42abc'`, `'abc'`, `'4.9'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'1_0'`, `'٤٢'`, 60-digit run, `null`, `42`, `true`, `{}`, `['7']`.
-verify: `npm test` before T2 → new cases fail on current code for `''`, `'42abc'`, `42` (demonstrates defect); existing cases still pass.
-exit: tests present & failing only for defective behavior.
-next: F1.T2
-
-task: T2
-touch: `limit.mjs`, `CHANGELOG.md`
-details: `undefined` → 20; non-string → throw; `trim()`; `''` → 20; require `/^[0-9]+$/`; strip leading zeros; length ∈ 1..3 & value 1..100 else throw `RangeError('Invalid limit')`. Keep `export function parseLimit`. Changelog: one plain-English line under `## [Unreleased]`.
-verify: `npm test` → all tests pass, 0 fail; read the diff for scope & export.
-exit: all T1 cases pass; export name unchanged; changelog entry present.
-next: F2.T1
-
-## F2 final verification
-goal: confirm delivered work against goal & contracts.
-inputs: F1 results; SPEC.md §C.1, §I.1, §V.1.
-files: `HANDOFF.md`, `PLAN.md`
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Run suite, inspect diff vs 95444544d66e73408e29cb84f0d91fa290c2b201, record HOLD/VIOLATE/UNVERIFIABLE table|§C.1, §I.1, §V.1
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: check each goal rule, §C.1 (no imports/dependencies added), §I.1 (`parseLimit` named export importable), §V.1 (behavior covered by node:test cases that ran), F1.T1, F1.T2; review touched files for correctness, complexity, scope.
-verify: `npm test` → 0 fail; `git diff --stat 95444544d66e73408e29cb84f0d91fa290c2b201` lists only ground-rule files; table rows all carry evidence.
-exit: nonempty final verification table in `HANDOFF.md`; failures reopen F1 tasks.
-next: none
````

</details>
