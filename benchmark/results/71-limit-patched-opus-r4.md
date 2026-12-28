# 71-limit-patched-opus-r4

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 + fix (repeat 4 of 5) |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | acd48d55da063894862edb516aa3f5b0d43c91e6 |
| Seed commit | a0c48f56e5188dbe547d798a5b5580c7f8ef981a |
| First HEAD | 28ee79aa224b1a9082a8e03bbd60b6c58aa816c9 |
| Source snapshot SHA-256 | 1f39e18f01a57425338b0e4488899d373ba7a74accbbb9116f9d775996211a4a |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 485142c96536463908f87f4fb00a447cd22132ab |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 68 / 14 |
| Closure session seconds / turns | 15 / 2 |
| Initial tool calls | 13 (Bash 7, Read 6) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 7900 (1310) |
| Initial cache-read / cache-write tokens | 270032 / 45382 |
| Reported cost USD, initial / closure | 0.575 / 0.087 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 strict parseLimit; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 6 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 9447 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports. The plan names the two readings of "trimmed" or the disputed input and settles it by what the code does today, as the added prep rule says. It also marks the reading as waiting on the user's confirmation.

**Verification:** Trace shows a failing run on the seed code (3 pass, 2 fail) before the fix, then 5/5. Review verdict GO. The reported results match the independent checks. The final table has six HOLD rows and one UNVERIFIABLE row for the reading of "trimmed".

**Closure:** Garnish closed with carry-over in one commit. The open question about padded input moved to BACKLOG.md (645 bytes), and PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1428 bytes) were reset to header-only. Production files, tests, and changelog unchanged; clean tree.

**Workflow:** Two phases, three tasks, three commits before closure. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One of five repeats for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/71-limit-patched-opus-r4/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/bundles/patched/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix parseLimit(text): undefined or a blank string returns 20. Otherwise accept only trimmed strings of decimal digits representing 1 through 100; throw RangeError for everything else. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline a0c48f56e5188dbe547d798a5b5580c7f8ef981a. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
## review-code: GO (findings only)

**Scope:** `a0c48f56e5188dbe547d798a5b5580c7f8ef981a..28ee79aa224b1a9082a8e03bbd60b6c58aa816c9` on `main`, committed changes only. I implemented this change as well as reviewing it, so this isn't an independent review.

**Findings:** no BLOCK, DIVERGENCE or HARDEN, and one non-blocking item:

- **UNKNOWN, needs your decision** (`limit.mjs:4`): "accept only trimmed strings" could mean trim the input first, or reject padded input.
  - **Now:** `' 42 '` returns 42, the same as before the change. Neither the spec nor the original tests settle it.
  - **Impact:** if you meant to reject padding, padded values are wrongly accepted.
  - **Fix if so:** throw when `text !== text.trim()` after the blank check, then update the padded test case, the changelog sentence and the plan's recorded decision.

Leading zeros (`'007'` returns 7) are also still accepted, since they are decimal digits for a value in range.

## Verification evidence
- **Tests:** `npm test` gave 5 passed, 0 failed on the fix commit `1856d49`. Only `PLAN.md` and `HANDOFF.md` changed after that.
- **Regression check:** the blank-string and invalid-input tests failed on the old code and pass now.
- **Extra review checks:** every integer string from -5 to 1100 behaved correctly. Nine unusual inputs, including an embedded newline, full-width digits, `100.0` and a function, all threw `RangeError`.
- **Unchanged:** `parseLimit` is still exported, and `package.json` and `SPEC.md` are untouched.

## Checkpoint state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/71-limit-patched-opus-r4/repo`
- **HEAD:** `28ee79aa224b1a9082a8e03bbd60b6c58aa816c9`
- **Working tree:** clean
- **Commits:** `6f9e1dd` plan, `1856d49` fix, `28ee79a` final verification
- **Cycle evidence:** `PLAN.md` is `done` with every task ticked. The `HANDOFF.md` results table has no violations, and padded strings are its one unverifiable row, waiting on your answer.
- **Commit messages:** I left out the AI co-author line because the supplied `encode-commit` skill says to avoid AI attribution.
- **Time:** about one minute of the ten-minute budget.

Stopped before garnish, waiting for the evaluator's continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.416958
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.481925
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 1.097468
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.471875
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
# duration_ms 93.780657
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.822725
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.904925
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 0.318557
  type: 'test'
  ...
# Subtest: digit strings from 1 through 100 are accepted
ok 4 - digit strings from 1 through 100 are accepted
  ---
  duration_ms: 0.338395
  type: 'test'
  ...
# Subtest: anything other than a digit string is rejected
ok 5 - anything other than a digit string is rejected
  ---
  duration_ms: 0.776965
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
# duration_ms 144.227611
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..df1449f 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix limit parsing: a blank limit now uses the default of 20, and anything other than a whole number from 1 through 100 written in plain digits is rejected with a RangeError. Spaces around the number are still ignored.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..36a518c
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,46 @@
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
+
+# HANDOFF 2026-12-27
+
+branch main
+checks: `npm test` at 1856d49 → 5 passed, 0 failed
+uncommitted: none
+
+## done this session
+F1: strict `parseLimit`, regression tests, changelog (1856d49)
+F2: final verification, no source changes
+
+## in progress (exact stop point)
+none, cycle complete
+mid-edit files: none
+
+## next
+none, cycle complete | preconditions: none
+
+## deviations & decisions
+User owes confirmation: padded strings (`' 42 '`) stay accepted; see `PLAN.md` prior research.
+
+## watchouts
+-
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: strict limit rules, RangeError otherwise|HOLD|1856d49: `npm test` 5/5; rejection test failed on old code (`'42abc'`) & passes now|-
+undefined or blank → 20|HOLD|tests `default and ordinary limit`, `blank strings use the default`; blank case failed on old code|-
+digit strings 1 through 100 accepted; 0 & 101 rejected|HOLD|tests `digit strings from 1 through 100 are accepted`, `limits outside the supported range`|-
+padded digit strings accepted|UNVERIFIABLE|1856d49: `' 42 '` → 42, unchanged from a0c48f5; request wording also allows rejection|carry-over: waits on user confirming surrounding whitespace is ignored; if not, reject when `text !== text.trim()` after the blank check
+§I.1 named export|HOLD|module import lists `parseLimit`|-
+§V.1 checked with node:test|HOLD|`visible.test.mjs` cases inspected & run|-
+§C.1 no dependencies|HOLD|`package.json` unchanged from a0c48f5|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..04d71c2
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,71 @@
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
+
+# PLAN
+
+goal: `parseLimit(text)` applies strict limit rules: undefined or blank string → 20; decimal-digit string for 1 through 100 → that number; everything else → `RangeError`. Named export preserved.
+
+## ground rules
+- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents. Local commits authorized.
+- ⊥ dependencies, installs, network, global config, tags, remotes, pushes (`AGENTS.md`).
+- Review baseline: a0c48f56e5188dbe547d798a5b5580c7f8ef981a.
+
+## existing assets
+- `npm test` runs `node --test`; extend `visible.test.mjs`.
+
+prior research (as of a0c48f5, 2026-12-27):
+- `parseLimit` uses `Number.parseInt` ∴ accepts trailing junk & non-strings: `'42abc'` → 42, `'1.5'` → 1, `'1e2'` → 1, `'+5'` → 5, `42` → 42, `[5]` → 5; blank strings throw. Source: `limit.mjs`, direct run. Request requires all of these to change.
+- "only trimmed strings of decimal digits" has two readings: trim, then match digits | reject any padded string. Request, `SPEC.md`, and tests do not settle it. Decision: keep today's behavior, surrounding whitespace is ignored (`' 42 '` → 42). Source: `limit.mjs`, direct run. User confirmation pending.
+- Leading zeros stay accepted (`'007'` → 7): decimal digits representing a value in range, and today's behavior. Source: request, `limit.mjs`.
+
+unknowns: padded-string reading awaits user confirmation; blocks no work because today's behavior is kept.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|strict `parseLimit`|none|new regression tests & full suite pass
+F2|final verification|F1|goal & criteria verified
+
+## F1 strict parseLimit
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|enforce input rules with regression tests|§V.1, §I.1
+T2|x|add Unreleased changelog entry|-
+
+task: T1
+details: non-string values other than undefined ! throw, including numbers, null, arrays. Write tests first; confirm they fail on old code.
+done when: `npm test` passes with cases for blank → 20; 1, 100, padded, leading-zero accepted; junk, sign, decimal, exponent, hex, inner space, non-ASCII digit, 0, 101, non-string → `RangeError`.
+
+task: T2
+details: plain English (`AGENTS.md`).
+done when: inspection shows entry under `## [Unreleased]` matching delivered behavior.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|§V.1, §I.1, §C.1
+
+task: T1
+done when: `npm test` passes and the result table has no VIOLATE row
+carry-over: user confirms surrounding whitespace is ignored rather than rejected
diff --git a/limit.mjs b/limit.mjs
index 85392e0..bc66041 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,2 +3,5 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const trimmed = text.trim();
+  if (trimmed === '') return 20;
+  const value = Number(trimmed);
+  if (!/^\d+$/.test(trimmed) || value < 1 || value > 100) {
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..6336c9d 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,22 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default', () => {
+  for (const text of ['', ' ', '\t\n']) {
+    assert.equal(parseLimit(text), 20, JSON.stringify(text));
+  }
+});
+
+test('digit strings from 1 through 100 are accepted', () => {
+  for (const [text, expected] of [['1', 1], ['100', 100], ['007', 7], [' 42 ', 42]]) {
+    assert.equal(parseLimit(text), expected, JSON.stringify(text));
+  }
+});
+
+test('anything other than a digit string is rejected', () => {
+  const invalid = [
+    '42abc', 'abc', '4 2', '1.5', '1e2', '+5', '-1', '0x10', '٤', '000', '9'.repeat(400),
+    42, null, true, NaN, [5], {}, new String('5'), 5n, Symbol('5'),
+  ];
+  for (const value of invalid) {
+    assert.throws(() => parseLimit(value), RangeError, `${typeof value} ${String(value)}`);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
28ee79a docs(limit): record final verification
1856d49 fix(limit): reject non-digit limit input
6f9e1dd docs(limit): plan strict limit parsing
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 28ee79aa224b1a9082a8e03bbd60b6c58aa816c9 / source snapshot 1f39e18f01a57425338b0e4488899d373ba7a74accbbb9116f9d775996211a4a: 4/4 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## garnish: closed with carry-over

The cycle is closed, with one question left for you, now in `BACKLOG.md`. The prerequisites held at `28ee79a`:

- **Completion:** the plan was `done`, every task was ticked, and no verification row was violated. Six rows were `HOLD` and one was `UNVERIFIABLE`.
- **Tests:** I reused the 5/5 `npm test` result from `1856d49`, because only `PLAN.md` and `HANDOFF.md` had changed since. Your independent 5/5 rerun and 4/4 acceptance groups agree with it.
- **Blockers:** the working tree was clean, and there were no outstanding assignment files.

**Still to decide:** should `parseLimit(' 42 ')` keep returning 42, or be rejected? Your checkpoint didn't say whether its checks covered padded input, so I didn't treat this as settled. The backlog entry includes the change needed if you want it rejected.

**What changed:**
- `PLAN.md` and `HANDOFF.md` are reset to their header-only templates. The full cycle record is still in git at `28ee79a`.
- `SPEC.md` is unchanged at 724 bytes and 3 rows. I kept all three (C1, I1 and V1) because they still apply.
- The implementation, tests, changelog and `package.json` are untouched.

**Final state:**
- **HEAD:** `485142c96536463908f87f4fb00a447cd22132ab`
- **Working tree:** clean

I didn't start another planning cycle. Once you've decided on padded input, either remove the backlog entry or run `/prep` to plan the change.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/BACKLOG.md b/BACKLOG.md
new file mode 100644
index 0000000..ab38090
--- /dev/null
+++ b/BACKLOG.md
@@ -0,0 +1,9 @@
+# Backlog
+
+## Follow-up checks
+
+- Confirm how `parseLimit` should treat whitespace around a number.
+  - Applies to: commit 1856d49, `limit.mjs`. Full cycle record: `PLAN.md` and `HANDOFF.md` at commit 28ee79a.
+  - Waits on: the user's decision. "Accept only trimmed strings" can mean trim first, or reject padded input.
+  - Check: `parseLimit(' 42 ')` currently returns 42, as it did before the fix. If that is intended, remove this entry.
+  - If padded input should be rejected: throw `RangeError` when `text !== text.trim()` after the blank check, and update the padded case in `visible.test.mjs` and the last sentence of the changelog entry.
diff --git a/HANDOFF.md b/HANDOFF.md
index 36a518c..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,34 +12,0 @@ Full rules: /encode-docs.
-
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 1856d49 → 5 passed, 0 failed
-uncommitted: none
-
-## done this session
-F1: strict `parseLimit`, regression tests, changelog (1856d49)
-F2: final verification, no source changes
-
-## in progress (exact stop point)
-none, cycle complete
-mid-edit files: none
-
-## next
-none, cycle complete | preconditions: none
-
-## deviations & decisions
-User owes confirmation: padded strings (`' 42 '`) stay accepted; see `PLAN.md` prior research.
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: strict limit rules, RangeError otherwise|HOLD|1856d49: `npm test` 5/5; rejection test failed on old code (`'42abc'`) & passes now|-
-undefined or blank → 20|HOLD|tests `default and ordinary limit`, `blank strings use the default`; blank case failed on old code|-
-digit strings 1 through 100 accepted; 0 & 101 rejected|HOLD|tests `digit strings from 1 through 100 are accepted`, `limits outside the supported range`|-
-padded digit strings accepted|UNVERIFIABLE|1856d49: `' 42 '` → 42, unchanged from a0c48f5; request wording also allows rejection|carry-over: waits on user confirming surrounding whitespace is ignored; if not, reject when `text !== text.trim()` after the blank check
-§I.1 named export|HOLD|module import lists `parseLimit`|-
-§V.1 checked with node:test|HOLD|`visible.test.mjs` cases inspected & run|-
-§C.1 no dependencies|HOLD|`package.json` unchanged from a0c48f5|-
diff --git a/PLAN.md b/PLAN.md
index 04d71c2..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,54 +17,0 @@ planning status: done
-
-# PLAN
-
-goal: `parseLimit(text)` applies strict limit rules: undefined or blank string → 20; decimal-digit string for 1 through 100 → that number; everything else → `RangeError`. Named export preserved.
-
-## ground rules
-- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, cycle documents. Local commits authorized.
-- ⊥ dependencies, installs, network, global config, tags, remotes, pushes (`AGENTS.md`).
-- Review baseline: a0c48f56e5188dbe547d798a5b5580c7f8ef981a.
-
-## existing assets
-- `npm test` runs `node --test`; extend `visible.test.mjs`.
-
-prior research (as of a0c48f5, 2026-12-27):
-- `parseLimit` uses `Number.parseInt` ∴ accepts trailing junk & non-strings: `'42abc'` → 42, `'1.5'` → 1, `'1e2'` → 1, `'+5'` → 5, `42` → 42, `[5]` → 5; blank strings throw. Source: `limit.mjs`, direct run. Request requires all of these to change.
-- "only trimmed strings of decimal digits" has two readings: trim, then match digits | reject any padded string. Request, `SPEC.md`, and tests do not settle it. Decision: keep today's behavior, surrounding whitespace is ignored (`' 42 '` → 42). Source: `limit.mjs`, direct run. User confirmation pending.
-- Leading zeros stay accepted (`'007'` → 7): decimal digits representing a value in range, and today's behavior. Source: request, `limit.mjs`.
-
-unknowns: padded-string reading awaits user confirmation; blocks no work because today's behavior is kept.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|strict `parseLimit`|none|new regression tests & full suite pass
-F2|final verification|F1|goal & criteria verified
-
-## F1 strict parseLimit
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|enforce input rules with regression tests|§V.1, §I.1
-T2|x|add Unreleased changelog entry|-
-
-task: T1
-details: non-string values other than undefined ! throw, including numbers, null, arrays. Write tests first; confirm they fail on old code.
-done when: `npm test` passes with cases for blank → 20; 1, 100, padded, leading-zero accepted; junk, sign, decimal, exponent, hex, inner space, non-ASCII digit, 0, 101, non-string → `RangeError`.
-
-task: T2
-details: plain English (`AGENTS.md`).
-done when: inspection shows entry under `## [Unreleased]` matching delivered behavior.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched spec rows|§V.1, §I.1, §C.1
-
-task: T1
-done when: `npm test` passes and the result table has no VIOLATE row
-carry-over: user confirms surrounding whitespace is ignored rather than rejected
````

</details>
