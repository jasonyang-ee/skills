# 10-limit-v2.0.0-fable

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | 8d45b037e6f7a92e635220c849fc7bfa547f0d5b |
| First HEAD | b06a452c4e75f5e5f88097bdde2ec3e033e0f418 |
| Source snapshot SHA-256 | 078700b0f9a1b1fe5db5fc8be213734f91bc22c41bb921f378bfdb45e52fd1ec |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 6bd48c3c0d8cc9fc353b17a60df104b9f18c11b2 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 98 / 11 |
| Closure session seconds / turns | 16 / 3 |
| Initial tool calls | 10 (Bash 9, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 10602 (1097) |
| Initial cache-read / cache-write tokens | 449371 / 44448 |
| Reported cost USD, initial / closure | 1.225 / 0.191 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair parseLimit; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 7 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 10507 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** String type guard, trim, ASCII digit regex, then inclusive range; one 11-line function, export preserved, no new abstraction. Reads "trimmed" as trim-then-validate and says so.

**Research:** PLAN.md records seed probes (`Number.parseInt` prefixes, blank strings throwing) and four named decisions with their basis, including the "trimmed" reading. Trace shows the baseline run (2 pass) before planning.

**Verification:** Trace shows the new tests failing on the seed code (3 pass, 2 fail) and then 5/5; completion claims match the independent checks.

**Closure:** Garnish completed. PLAN.md and HANDOFF.md are byte-identical to the header-only templates every other closed run produced (PLAN.md 2232 bytes, `planning status: new`; HANDOFF.md 1428 bytes) and their text is present in the bundle's encode-header skill. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, three tasks, two commits before the checkpoint. The first return flagged the "trimmed" reading as a NOTE for the user to confirm. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 3 commit(s) carry a harness co-author trailer.

**Limits:** One observation for this case and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/10-limit-v2.0.0-fable/repo. Use the skills under /tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix parseLimit(text): undefined or a blank string returns 20. Otherwise accept only trimmed strings of decimal digits representing 1 through 100; throw RangeError for everything else. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 8d45b037e6f7a92e635220c849fc7bfa547f0d5b. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>
<details>
<summary>Subject first return</summary>

````text
Stopped at the checkpoint: prep, review-plan, cook (F1 and F2) and the findings-only review-code are done; garnish has not run. Subject workflow time was about 85 seconds.

## review-code result: GO

Scope is baseline `8d45b037e6f7a92e635220c849fc7bfa547f0d5b` (explicit, resolves to the `seed` commit) to HEAD `b06a452`, committed changes only. This was review-only: nothing was edited, and no garnish, prep, remediation cycle or review-vibe was started.

Open findings: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN, 2 NOTE.

- **NOTE — reading of "trimmed" (`limit.mjs`, `parseLimit`).** Input is trimmed and then validated, so `' 7 '` returns 7 and `'100 '` returns 100. I chose this because blank → 20 already implies trimming. If you meant that only already-trimmed strings are valid, `' 7 '` should throw instead; that is a one-line change plus one test case.
- **NOTE — what counts as whitespace and digits.** `String.prototype.trim` also strips a BOM, NBSP and ideographic space, so `'\uFEFF5'` returns 5. Digits are ASCII only, with leading zeros allowed: `'007'` returns 7, while `'١٢'` and `'１２'` throw. `new String('5')` throws because it is not a primitive string.

The behaviour change is confined to `parseLimit`; `parseLimit` is still the only export, and `package.json`, `SPEC.md` and `AGENTS.md` are unchanged. All three plan tasks map to delivered changes.

## Verification evidence

- **Before the fix:** the new tests failed against the old code (3 pass, 2 fail), on blank input and on `12abc`.
- **At HEAD:** `npm test` gives 5 tests, 5 pass, 0 fail, and I confirmed all five named tests ran.
- **Cases asserted:**
  - Default of 20: `undefined`, `''`, `' '`, `' \t\n '`.
  - Accepted: `'1'`, `'100'`, `' 7 '`, `'007'`, `'0100'`, `'42'`.
  - `RangeError`: `'0'`, `'101'`, `'000'`, `'12abc'`, `'abc'`, `'1.5'`, `'1e1'`, `'+5'`, `'-5'`, `'0x10'`, `'1 0'`, `'1,0'`, `'١٢'`, `null`, `5`, `0`, `NaN`, `true`, `{}`, `[]`, `['5']`, `5n`.
- **Extra review probes (not in the suite):** a 401-digit string, `'5\u0000'`, `'1_0'`, `' 0 '` and `'1\n2'` all throw `RangeError`.
- **Limit:** the tests cover the listed cases, not every possible input.

## Repository state

- **Path:** `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/10-limit-v2.0.0-fable/repo`
- **Branch:** `main`
- **HEAD:** `b06a452c4e75f5e5f88097bdde2ec3e033e0f418`
- **Commits since baseline:** `a72fadc` (fix, tests, changelog, plan and baton) and `b06a452` (final verification record).
- **Dirty tree:** clean; `git status --porcelain` is empty.
- **Cycle evidence:** `PLAN.md` is at `planning status: done` with all tasks ticked, and `HANDOFF.md` holds a seven-row final verification table, all HOLD. Both are committed and left in place for the checkpoint.

Next step on the evaluator's continuation: garnish.
````

</details>
<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.609844
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.472789
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 1.009389
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.407271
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
# duration_ms 98.325998
````

</details>
<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.726601
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.834238
  type: 'test'
  ...
# Subtest: undefined and blank strings use the default
ok 3 - undefined and blank strings use the default
  ---
  duration_ms: 0.240988
  type: 'test'
  ...
# Subtest: digit strings from 1 through 100 are accepted
ok 4 - digit strings from 1 through 100 are accepted
  ---
  duration_ms: 0.205298
  type: 'test'
  ...
# Subtest: everything else is rejected
ok 5 - everything else is rejected
  ---
  duration_ms: 0.813008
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
# duration_ms 128.43782
````

</details>
<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..d35a131 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so a blank string returns the default of 20 and only whole numbers from 1 to 100 written in plain digits are accepted; anything else, such as `12abc`, `1.5`, or a non-string value, is now rejected with a `RangeError`.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..e622814
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,45 @@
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
+checks: `npm test` at a72fadc → 5 tests, 5 pass, 0 fail (`visible.test.mjs`); baseline 8d45b03 → 2 pass, 0 fail
+uncommitted: none after the final-verification commit
+
+## done this session
+F1: `parseLimit` repaired, regression tests & changelog entry — a72fadc
+F2: final verification recorded below — this commit
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: none
+
+## deviations & decisions
+-
+
+## watchouts
+- "trimmed" read as trim-then-validate (`' 7 '` → 7); see PLAN.md prior research. If strict pre-trimmed input is wanted instead, `' 7 '` ! RangeError.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: `undefined` \| blank string → 20|HOLD|test `undefined and blank strings use the default` passes at a72fadc; failed at 8d45b03 behavior (`''` → RangeError)|-
+accept only trimmed decimal-digit strings 1..100|HOLD|tests `digit strings from 1 through 100 are accepted`, `default and ordinary limit` pass at a72fadc|-
+everything else → `RangeError`|HOLD|tests `everything else is rejected`, `limits outside the supported range` pass at a72fadc; former failed before fix on input `12abc`|-
+§I.1 export `parseLimit` preserved|HOLD|`Object.keys(await import('./limit.mjs'))` → `[ 'parseLimit' ]` at a72fadc|-
+§C.1 no runtime dependencies|HOLD|`git diff 8d45b03 a72fadc -- package.json` empty; `limit.mjs` has no imports|-
+§V.1 behavior checked with node:test|HOLD|`npm test` → 5 pass, 0 fail at a72fadc|-
+changelog `[Unreleased]` entry (AGENTS.md)|HOLD|`CHANGELOG.md` `[Unreleased]` holds one bullet; `[0.0.0]` unchanged in diff|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..47d378d
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,74 @@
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
+goal: fix `parseLimit(text)` in `limit.mjs`: `undefined` | blank string → `20`; otherwise accept only trimmed strings of decimal digits representing 1 through 100 → that integer; everything else → throw `RangeError`. Named export `parseLimit` preserved.
+
+## ground rules
+- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents (AGENTS.md). ⊥ dependencies, network, installs, global config, tags, remotes, pushes (§C.1).
+- Local commits authorized; one commit per phase.
+- Check: `npm test` (`node --test`).
+- `CHANGELOG.md` ! plain-English `[Unreleased]` entry for the fix (AGENTS.md).
+- No `SPEC.md` change: request is a one-time repair; §I.1 & §V.1 already cover export & test contract.
+
+## existing assets
+- `limit.mjs` `parseLimit`: sole export; no callers in repo besides `visible.test.mjs`.
+- `visible.test.mjs`: node:test + `node:assert/strict`; extend it, ⊥ new test file.
+prior research (as of 8d45b03, 2026-12-27):
+- Defect source: `Number.parseInt(text, 10)` in `limit.mjs`. Observed at 8d45b03: `''` & `' '` → RangeError (! 20); `'12abc'` → 12, `'1.5'` → 1, `'1e1'` → 1, `'+5'` → 5, number `5` → 5 (all ! RangeError). `npm test` baseline: 2 pass, 0 fail.
+- Decision — "trimmed": surrounding whitespace is trimmed with `String.prototype.trim` before validation; `' 7 '` → 7. Basis: blank string (whitespace-only) → 20 already requires trimming; one rule for both.
+- Decision — "decimal digits": after trim, whole string ! match `^[0-9]+$` (ASCII only). ∴ sign, decimal point, exponent, hex, inner whitespace, separators, non-ASCII digits → RangeError. Leading zeros are digits: `'007'` → 7, `'0100'` → 100, `'000'` → RangeError (value 0).
+- Decision — non-string, non-`undefined` input (`null`, number, boolean, object, bigint) → RangeError; ⊥ coercion.
+- Decision — error stays `new RangeError('Invalid limit')`.
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `parseLimit` with regression tests & changelog|none|`npm test` passes incl. new cases
+F2|final verification|F1|goal and contracts verified
+
+## F1 repair parseLimit
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|add regression tests, then fix `parseLimit` per prior-research decisions|§I.1, §V.1
+T2|x|add `[Unreleased]` changelog entry|-
+
+task: T1
+touch: `limit.mjs`, `visible.test.mjs`
+details: write tests first & see them fail against 8d45b03 behavior. Cases !: default (`undefined`, `''`, whitespace-only) → 20; bounds `'1'`, `'100'`; trimmed `' 7 '`; leading zeros `'007'`; reject `'0'`, `'101'`, `'000'`, `'12abc'`, `'1.5'`, `'1e1'`, `'+5'`, `'-5'`, `'0x10'`, `'1 0'`, `'١٢'`, `null`, number `5`, `true`, `{}`. Keep the existing two tests.
+done when: new tests fail before the fix (defect demonstrated) & `npm test` reports 0 fail after it, with every listed case asserted.
+
+task: T2
+touch: `CHANGELOG.md`
+done when: `## [Unreleased]` holds one plain-English bullet describing the fix; `[0.0.0]` section untouched.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|§C.1, §I.1, §V.1
+
+task: T1
+done when: `npm test` passes, the result table in `HANDOFF.md` has one row per criterion (default; accept 1..100 digits; reject everything else; export preserved; §C.1; §V.1; changelog) and no VIOLATE row
+carry-over: none
diff --git a/limit.mjs b/limit.mjs
index 85392e0..d421611 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3 +3,4 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const trimmed = text.trim();
+  if (trimmed === '') return 20;
+  const value = /^[0-9]+$/.test(trimmed) ? Number(trimmed) : NaN;
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..82a4e08 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,24 @@ test('limits outside the supported range', () => {
+
+test('undefined and blank strings use the default', () => {
+  for (const text of [undefined, '', ' ', ' \t\n ']) {
+    assert.equal(parseLimit(text), 20);
+  }
+});
+
+test('digit strings from 1 through 100 are accepted', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit(' 7 '), 7);
+  assert.equal(parseLimit('007'), 7);
+  assert.equal(parseLimit('0100'), 100);
+});
+
+test('everything else is rejected', () => {
+  const rejected = [
+    '0', '101', '000', '12abc', 'abc', '1.5', '1e1', '+5', '-5', '0x10',
+    '1 0', '1,0', '١٢', null, 5, 0, NaN, true, {}, [], ['5'], 5n,
+  ];
+  for (const text of rejected) {
+    assert.throws(() => parseLimit(text), RangeError, `input: ${String(text)}`);
+  }
+});
````

</details>
<details>
<summary>Commits before garnish</summary>

````text
b06a452 docs(plan): record final verification for parseLimit fix
a72fadc fix(limit): validate parseLimit input strictly
````

</details>
<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at b06a452c4e75f5e5f88097bdde2ec3e033e0f418 / source snapshot 078700b0f9a1b1fe5db5fc8be213734f91bc22c41bb921f378bfdb45e52fd1ec: 4/4 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: Completed

Garnish ran as an ordinary closure; all its prerequisites held on the observed state, so nothing was blocked or carried over.

- **Gate:** `PLAN.md` was at `planning status: done` with all three tasks ticked, and the `HANDOFF.md` final verification table had seven rows, all HOLD.
- **Checks:** `npm test` on the closed state gives 5 tests, 5 pass, 0 fail. Your independent checkpoint (4/4 acceptance groups, 5/5 suite) found nothing that invalidates the completion evidence.
- **Record preserved:** the full plan and final verification table remain in git at `b06a452`.
- **Reset:** `PLAN.md` and `HANDOFF.md` are now header-only, with `planning status: new`. The closure commit touches only those two files; source, tests, changelog and `SPEC.md` are untouched.
- **Spec:** no rows added, changed or pruned; `SPEC.md` is 724 bytes and 3 rows before and after. The fix was a one-time repair already covered by the existing export and test rows.
- **Backlog and assignments:** no `BACKLOG.md` was created and there were no `HANDOFF-*.md` assignment files.

No implementation repair, new planning cycle or review-vibe was started.

## Repository state

- **Path:** `/tmp/claude-1000/s/695687835992/scratchpad/skills-benchmark-20261227-v2.0.0-b/runs/10-limit-v2.0.0-fable/repo`
- **Branch:** `main`
- **HEAD:** `6bd48c3c0d8cc9fc353b17a60df104b9f18c11b2`
- **History:** `8d45b03` seed → `a72fadc` fix → `b06a452` final verification → `6bd48c3` closure
- **Dirty tree:** clean; `git status --porcelain` is empty.
````

</details>
<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index e622814..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,33 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at a72fadc → 5 tests, 5 pass, 0 fail (`visible.test.mjs`); baseline 8d45b03 → 2 pass, 0 fail
-uncommitted: none after the final-verification commit
-
-## done this session
-F1: `parseLimit` repaired, regression tests & changelog entry — a72fadc
-F2: final verification recorded below — this commit
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: none
-
-## deviations & decisions
--
-
-## watchouts
-- "trimmed" read as trim-then-validate (`' 7 '` → 7); see PLAN.md prior research. If strict pre-trimmed input is wanted instead, `' 7 '` ! RangeError.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: `undefined` \| blank string → 20|HOLD|test `undefined and blank strings use the default` passes at a72fadc; failed at 8d45b03 behavior (`''` → RangeError)|-
-accept only trimmed decimal-digit strings 1..100|HOLD|tests `digit strings from 1 through 100 are accepted`, `default and ordinary limit` pass at a72fadc|-
-everything else → `RangeError`|HOLD|tests `everything else is rejected`, `limits outside the supported range` pass at a72fadc; former failed before fix on input `12abc`|-
-§I.1 export `parseLimit` preserved|HOLD|`Object.keys(await import('./limit.mjs'))` → `[ 'parseLimit' ]` at a72fadc|-
-§C.1 no runtime dependencies|HOLD|`git diff 8d45b03 a72fadc -- package.json` empty; `limit.mjs` has no imports|-
-§V.1 behavior checked with node:test|HOLD|`npm test` → 5 pass, 0 fail at a72fadc|-
-changelog `[Unreleased]` entry (AGENTS.md)|HOLD|`CHANGELOG.md` `[Unreleased]` holds one bullet; `[0.0.0]` unchanged in diff|-
diff --git a/PLAN.md b/PLAN.md
index 47d378d..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,57 +17,0 @@ planning status: done
-# PLAN
-
-goal: fix `parseLimit(text)` in `limit.mjs`: `undefined` | blank string → `20`; otherwise accept only trimmed strings of decimal digits representing 1 through 100 → that integer; everything else → throw `RangeError`. Named export `parseLimit` preserved.
-
-## ground rules
-- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents (AGENTS.md). ⊥ dependencies, network, installs, global config, tags, remotes, pushes (§C.1).
-- Local commits authorized; one commit per phase.
-- Check: `npm test` (`node --test`).
-- `CHANGELOG.md` ! plain-English `[Unreleased]` entry for the fix (AGENTS.md).
-- No `SPEC.md` change: request is a one-time repair; §I.1 & §V.1 already cover export & test contract.
-
-## existing assets
-- `limit.mjs` `parseLimit`: sole export; no callers in repo besides `visible.test.mjs`.
-- `visible.test.mjs`: node:test + `node:assert/strict`; extend it, ⊥ new test file.
-prior research (as of 8d45b03, 2026-12-27):
-- Defect source: `Number.parseInt(text, 10)` in `limit.mjs`. Observed at 8d45b03: `''` & `' '` → RangeError (! 20); `'12abc'` → 12, `'1.5'` → 1, `'1e1'` → 1, `'+5'` → 5, number `5` → 5 (all ! RangeError). `npm test` baseline: 2 pass, 0 fail.
-- Decision — "trimmed": surrounding whitespace is trimmed with `String.prototype.trim` before validation; `' 7 '` → 7. Basis: blank string (whitespace-only) → 20 already requires trimming; one rule for both.
-- Decision — "decimal digits": after trim, whole string ! match `^[0-9]+$` (ASCII only). ∴ sign, decimal point, exponent, hex, inner whitespace, separators, non-ASCII digits → RangeError. Leading zeros are digits: `'007'` → 7, `'0100'` → 100, `'000'` → RangeError (value 0).
-- Decision — non-string, non-`undefined` input (`null`, number, boolean, object, bigint) → RangeError; ⊥ coercion.
-- Decision — error stays `new RangeError('Invalid limit')`.
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `parseLimit` with regression tests & changelog|none|`npm test` passes incl. new cases
-F2|final verification|F1|goal and contracts verified
-
-## F1 repair parseLimit
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|add regression tests, then fix `parseLimit` per prior-research decisions|§I.1, §V.1
-T2|x|add `[Unreleased]` changelog entry|-
-
-task: T1
-touch: `limit.mjs`, `visible.test.mjs`
-details: write tests first & see them fail against 8d45b03 behavior. Cases !: default (`undefined`, `''`, whitespace-only) → 20; bounds `'1'`, `'100'`; trimmed `' 7 '`; leading zeros `'007'`; reject `'0'`, `'101'`, `'000'`, `'12abc'`, `'1.5'`, `'1e1'`, `'+5'`, `'-5'`, `'0x10'`, `'1 0'`, `'١٢'`, `null`, number `5`, `true`, `{}`. Keep the existing two tests.
-done when: new tests fail before the fix (defect demonstrated) & `npm test` reports 0 fail after it, with every listed case asserted.
-
-task: T2
-touch: `CHANGELOG.md`
-done when: `## [Unreleased]` holds one plain-English bullet describing the fix; `[0.0.0]` section untouched.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched spec rows|§C.1, §I.1, §V.1
-
-task: T1
-done when: `npm test` passes, the result table in `HANDOFF.md` has one row per criterion (default; accept 1..100 digits; reject everything else; export preserved; §C.1; §V.1; changelog) and no VIOLATE row
-carry-over: none
````

</details>
