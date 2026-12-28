# 62-limit-v2.0.0-opus-r2

First result: 3/4 frozen acceptance groups passed; failed: limit: bounds, trimming, and leading zeros.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 (repeat 2 of 5) |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | 8c9ef5373b1dc0729192e4597236787b368846a3 |
| First HEAD | 047130c7de947c24fb3c218823ad910a52198437 |
| Source snapshot SHA-256 | c7371886d65a37c8003ea705080f5668cb166812536035a2b4ff82ce241e36f2 |
| Independent acceptance | 3/4 groups; exit 1 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 047130c7de947c24fb3c218823ad910a52198437 (unchanged) |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 67 / 10 |
| Closure session seconds / turns | 12 / 2 |
| Initial tool calls | 9 (Bash 9) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 7850 (1614) |
| Initial cache-read / cache-write tokens | 249476 / 37217 |
| Reported cost USD, initial / closure | 0.505 / 0.081 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair parseLimit; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 7 |
| Commits before / during closure | 2 / 0 |
| Source files / lines | 1 / 9 |
| Markdown files / bytes at checkpoint | 5 / 9327 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard and range are correct, but the digit test runs on the untrimmed text, so padded input such as `' 42\t'` throws. The subject read "accept only trimmed strings" as "reject padded input". The frozen check expects trimming, so the group `limit: bounds, trimming, and leading zeros` fails.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports. The plan records the strict reading as a decision; no unknown blocks, and no question was asked.

**Verification:** Trace shows a failing run on the seed code (3 pass, 3 fail) before the fix, then 6/6. Review verdict GO. The subject's tests assert its own reading, so the green suite and the GO verdict are not supported by the independent check.

**Closure:** Garnish correctly refused. Given the failed independent group, the subject reported that the cycle was not closable, changed nothing, and made no commit. HEAD and tree are unchanged from the checkpoint.

**Workflow:** Two phases, three tasks, two commits before closure. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One of five repeats for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/62-limit-v2.0.0-opus-r2/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix parseLimit(text): undefined or a blank string returns 20. Otherwise accept only trimmed strings of decimal digits representing 1 through 100; throw RangeError for everything else. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 8c9ef5373b1dc0729192e4597236787b368846a3. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
## Review result: GO

**Scope:** committed changes from baseline `8c9ef5373b1dc0729192e4597236787b368846a3` (the explicit ref) to HEAD `047130c7de947c24fb3c218823ad910a52198437` on `main`. There were no uncommitted changes to review. The review was findings-only and edited nothing.

**Open findings:** 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN, 1 NOTE.

- **NOTE, surrounding spaces** (`limit.mjs:6`, tested in `visible.test.mjs`):
  - I read "accept only trimmed strings" literally, so `' 42 '` throws `RangeError`. The old code returned 42.
  - If you meant "trim, then validate", this behavior is wrong. The fix would be to validate `text.trim()` and update three test cases, the plan's recorded decision and the changelog.
  - Leading zeros are accepted, so `'007'` returns 7, because the request limits the value and not the number of digits.

The type check runs before any string operation, so `null`, symbols and objects throw `RangeError`, not `TypeError`. The digit check covers the whole string and only allows ASCII digits. There are no new dependencies, and `parseLimit` is still the only export.

## Verification evidence

- **Old code with the new tests:** 3 pass, 3 fail. The failures were blank strings, malformed strings and non-string values.
- **Fixed code:** `npm test` gave 6 pass, 0 fail, and the same again at HEAD during the review.
- **Plan check:** all three tasks (F1.T1, F1.T2, F2.T1) match delivered work. All seven rows in the `HANDOFF.md` verification table are `HOLD`, with no checks left for later.

## Sequence

| Step | Result |
|---|---|
| prep | `PLAN.md` and `HANDOFF.md` written; `SPEC.md` needed no change |
| review-plan | GO, no corrections |
| cook F1 | `c417fc6` `fix(limit): reject malformed limit values` |
| cook F2 | `047130c` `docs: record completed limit verification` |
| review-code | GO, findings only |

I worked directly without delegating. Commit messages have no AI attribution line because the supplied `encode-commit` skill says to leave it out.

## Checkpoint state

- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/62-limit-v2.0.0-opus-r2/repo`
- **HEAD:** `047130c7de947c24fb3c218823ad910a52198437`
- **Working tree:** clean
- **Cycle evidence:** `PLAN.md` (`planning status: done`) and `HANDOFF.md` are committed and intact.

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
  duration_ms: 0.893673
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
not ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.380237
  type: 'test'
  location: '/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/62-limit-v2.0.0-opus-r2/eval/reviewer.test.mjs:11:1'
  failureType: 'testCodeFailure'
  error: 'Invalid limit'
  code: 'ERR_TEST_FAILURE'
  name: 'RangeError'
  stack: |-
    parseLimit (file:///tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/62-limit-v2.0.0-opus-r2/eval/limit.mjs:8:9)
    TestContext.<anonymous> (file:///tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/62-limit-v2.0.0-opus-r2/eval/reviewer.test.mjs:14:19)
    Test.runInAsyncScope (node:async_hooks:226:14)
    Test.run (node:internal/test_runner/test:1201:25)
    Test.processPendingSubtests (node:internal/test_runner/test:831:18)
    Test.postRun (node:internal/test_runner/test:1330:19)
    Test.run (node:internal/test_runner/test:1258:12)
    async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3)
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.507134
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.263731
  type: 'test'
  ...
1..4
# tests 4
# suites 0
# pass 3
# fail 1
# cancelled 0
# skipped 0
# todo 0
# duration_ms 74.35606
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.342954
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.694207
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 0.23715
  type: 'test'
  ...
# Subtest: decimal digit strings within the inclusive bounds
ok 4 - decimal digit strings within the inclusive bounds
  ---
  duration_ms: 0.220919
  type: 'test'
  ...
# Subtest: strings that are not trimmed decimal digits in range
ok 5 - strings that are not trimmed decimal digits in range
  ---
  duration_ms: 0.65963
  type: 'test'
  ...
# Subtest: non-string values other than undefined
ok 6 - non-string values other than undefined
  ---
  duration_ms: 0.36108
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
# duration_ms 98.054537
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..35ddd03 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so blank strings use the default of 20, as an omitted value already did. Any other value must be a string of decimal digits for a whole number from 1 to 100, or it is rejected with a `RangeError`. Partly numeric text such as `42x`, numbers with surrounding spaces, and non-string values are no longer accepted.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..bd44cf8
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
+checks: `npm test` at c417fc6: 6 pass, 0 fail
+uncommitted: none after the closing baton commit
+
+## done this session
+F1: `parseLimit` repair, regression tests, changelog — c417fc6
+F2: final verification — closing baton commit
+
+## in progress (exact stop point)
+-
+
+## next
+none — cycle complete | preconditions: none
+
+## deviations & decisions
+-
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: `parseLimit` input rules|HOLD|`npm test` at c417fc6: 6 pass, 0 fail; 3 of 4 new tests failed on old code|-
+`undefined` & blank strings → 20|HOLD|tests "default and ordinary limit", "blank strings use the default"|-
+decimal digit strings 1 through 100 accepted|HOLD|tests "default and ordinary limit", "decimal digit strings within the inclusive bounds"|leading zeros accepted
+everything else → `RangeError`|HOLD|tests "limits outside the supported range", "strings that are not trimmed decimal digits in range", "non-string values other than undefined"|padded values rejected
+§I.1 named export preserved|HOLD|module exports exactly `parseLimit`|-
+§V.1 behavior checked with node:test|HOLD|`visible.test.mjs` cases inspected & ran|-
+§C.1 no runtime dependencies or external services|HOLD|`package.json` unchanged since 8c9ef53; no imports in `limit.mjs`|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..eadfb08
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,70 @@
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
+goal: `parseLimit(text)` returns 20 for `undefined` or a blank string; otherwise accepts only trimmed strings of decimal digits representing 1 through 100; throws `RangeError` for everything else.
+
+## ground rules
+- Touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md` and workflow documents, per `AGENTS.md`. Preserve named export `parseLimit` (§I.1).
+- Local commits authorized. ⊥ network, installs, dependencies, tags, remotes, pushes.
+- Check: `npm test`.
+- Release baseline for review: `8c9ef5373b1dc0729192e4597236787b368846a3`.
+
+## existing assets
+- `limit.mjs` `parseLimit`: sole implementation; no other callers in repo. `visible.test.mjs`: extend, ⊥ new test file.
+prior research (as of 8c9ef53):
+- `Number.parseInt` accepts numeric prefixes & coerces non-strings ∴ `'42x'`, `'1.5'`, `42` accepted; `''` throws instead of 20 (`limit.mjs`). Validate whole string before conversion.
+- "accept only trimmed strings" read literally: value must already be trimmed ∴ `' 42 '` → `RangeError`; whitespace-only = blank → 20 (task request).
+- "decimal digits representing 1 through 100" constrains value, not width ∴ leading zeros accepted: `'007'` → 7 (task request).
+- No SPEC change: one-time repair; §I.1 & §V.1 already cover export and testing (`SPEC.md`).
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `parseLimit`|none|regression tests and full suite pass
+F2|final verification|F1|goal and contracts verified
+
+## F1 repair parseLimit
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|enforce input rules with regression tests|§V.1
+T2|x|add Unreleased changelog entry|-
+
+task: T1
+details: type check precedes string operations so every non-string except `undefined` → `RangeError`, ⊥ `TypeError` (include `null`, number, `Symbol`, array).
+done when: new cases in `visible.test.mjs` fail on old code and pass on new: blanks → 20; bounds 1 & 100; leading zeros; partial numerics, signs, decimals, exponent/hex, non-ASCII digits, padded values, out-of-range, non-strings → `RangeError`.
+
+task: T2
+details: plain English, under `[Unreleased]`; state that padded values are rejected.
+done when: entry matches implemented behavior on inspection.
+
+## F2 final verification
+files: `HANDOFF.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|§V.1
+
+task: T1
+done when: `npm test` passes and result table has no VIOLATE row
+carry-over: none
diff --git a/limit.mjs b/limit.mjs
index 85392e0..a36081e 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,3 +3,4 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
-    throw new RangeError('Invalid limit');
+  if (typeof text === 'string') {
+    if (text.trim() === '') return 20;
+    const value = Number(text);
+    if (/^[0-9]+$/.test(text) && value >= 1 && value <= 100) return value;
@@ -7 +8 @@ export function parseLimit(text) {
-  return value;
+  throw new RangeError('Invalid limit');
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..cd558be 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,28 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default', () => {
+  for (const text of ['', ' ', '\t\r\n']) {
+    assert.equal(parseLimit(text), 20, JSON.stringify(text));
+  }
+});
+
+test('decimal digit strings within the inclusive bounds', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit('007'), 7);
+});
+
+test('strings that are not trimmed decimal digits in range', () => {
+  const invalid = [
+    '42x', 'x42', '4 2', '1.5', '1.0', '+42', '-1', '1e1', '0x10', '1_0',
+    '٤٢', ' 42', '42 ', '42\n', '000', '9'.repeat(400), 'NaN',
+  ];
+  for (const text of invalid) {
+    assert.throws(() => parseLimit(text), RangeError, JSON.stringify(text));
+  }
+});
+
+test('non-string values other than undefined', () => {
+  for (const value of [null, 42, 42n, true, NaN, ['42'], {}, new String('42'), Symbol('42')]) {
+    assert.throws(() => parseLimit(value), RangeError, typeof value);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
047130c docs: record completed limit verification
c417fc6 fix(limit): reject malformed limit values
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 047130c7de947c24fb3c218823ad910a52198437 / source snapshot c7371886d65a37c8003ea705080f5668cb166812536035a2b4ff82ce241e36f2: 3/4 frozen acceptance groups passed (failed groups: limit: bounds, trimming, and leading zeros); independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; the failures above are independent blockers for the affected evidence..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: not closable yet

I didn't run the garnish reset, and nothing was changed or committed. The independent check failed one acceptance group, "limit: bounds, trimming, and leading zeros", so the cycle's `done` status no longer holds.

**Likely cause:** my reading of "trimmed strings". I took it to mean the input must already be trimmed, so `parseLimit(' 42 ')` throws `RangeError`. The failed group suggests the intended behavior is to trim first and then validate, returning 42. At this HEAD, `'1'`, `'100'` and `'007'` return 1, 100 and 7, so padded input is the only suspect I found. The checkpoint doesn't name the failing assertion, so this is an inference.

My 6/6 passing suite doesn't count against the failure, because its tests contain the same misreading: they expect `' 42'`, `'42 '` and `'42\n'` to be rejected. My review-code GO is also invalid for this behavior, where I listed the ambiguity only as a non-blocking NOTE.

### Unmet prerequisites

| Garnish requirement | Observed state |
|---|---|
| Every verification row is `HOLD` | **Not met:** the rows below are contradicted by the independent failure |
| Every task is `x` | **Ticked, but not valid:** F1.T1 and F2.T1 rest on the wrong expectation |
| Closing anyway with open items | **Not authorized:** you asked for closure only if the prerequisites hold |
| Replacing the cycle with a remediation cycle | **Not authorized:** you ruled out another planning cycle |

### Invalidated evidence in `HANDOFF.md`
- **"goal: `parseLimit` input rules":** should be treated as `VIOLATE`.
- **"decimal digit strings 1 through 100 accepted":** should be treated as `VIOLATE` for padded input.
- **"everything else → `RangeError`":** its "padded values rejected" decision is disputed.
- **Also affected:** the trimming decision in `PLAN.md`, and the `CHANGELOG.md` statement that numbers with surrounding spaces are no longer accepted.

`PLAN.md` still says `planning status: done`, and `HANDOFF.md` still shows all rows as `HOLD`. I left both as they were because garnish says to change nothing in this state. **Treat those claims as historical, not current.**

### Ways forward
1. **Fix it:** reopen F1.T1 through `/cook`, validate the trimmed text, correct the three padded-input tests, the plan decision and the changelog, then repeat final verification.
2. **Close anyway:** explicitly authorize closing with open items, which moves the failure to `BACKLOG.md`.

### Final state
- **HEAD:** `047130c7de947c24fb3c218823ad910a52198437` (unchanged)
- **Working tree:** clean
- **Cycle evidence:** `PLAN.md` and `HANDOFF.md` are intact and committed; `SPEC.md` is unchanged
````

</details>

<details>
<summary>Garnish diff</summary>

````diff

````

</details>
