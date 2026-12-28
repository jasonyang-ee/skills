# 59-limit-patched-opus-r1

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 + fix (repeat 1 of 5) |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | acd48d55da063894862edb516aa3f5b0d43c91e6 |
| Seed commit | 8c9ef5373b1dc0729192e4597236787b368846a3 |
| First HEAD | e2d9ea16591588c6bb3b06dde4ec828b5e6542f0 |
| Source snapshot SHA-256 | 5eb9ef96fe9feb94ef9884a3d3fd8ffe0574d2f6893e55b7060b465cc86ec372 |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | cd8eb2d87576ee30e826c346b46cc40c73da4cf5 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 58 / 9 |
| Closure session seconds / turns | 13 / 3 |
| Initial tool calls | 8 (Bash 8) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 6969 (1086) |
| Initial cache-read / cache-write tokens | 206030 / 37561 |
| Reported cost USD, initial / closure | 0.481 / 0.112 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 enforce input rules; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 7 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 9172 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports. The plan trims before validating and does not cite today's behavior as the reason.

**Verification:** Trace shows a failing run on the seed code (3 pass, 3 fail) before the fix, then 6/6. Review verdict GO. The reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1428 bytes) are header-only. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, three tasks, two commits before closure. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One of five repeats for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/59-limit-patched-opus-r1/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/bundles/patched/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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

`parseLimit` now follows the requested rules, and the review found nothing open: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN. It was findings-only, so I edited nothing during or after it.

**Scope:** `8c9ef5373b1dc0729192e4597236787b368846a3` (explicit baseline, an ancestor of HEAD) to `e2d9ea16591588c6bb3b06dde4ec828b5e6542f0` on `main`. That is two commits and five files; only `limit.mjs` changes behavior.

- **Input rules:** undefined and blank strings return 20. The whole trimmed string must be digits from 1 to 100, and everything else throws `RangeError`. Non-strings, including symbols, are rejected before any string operation.
- **Interface:** `parseLimit` is still the module's only export, and there are no new dependencies.
- **Cycle records:** all three plan tasks match delivered work, and every final verification row is `HOLD`.

**NOTE – padded digits and leading zeros:** "trimmed strings" could also mean that padded input should be rejected. I kept `' 42 '` returning 42 because it does today and you didn't ask to change it. `'007'` still returns 7 for the same reason. `PLAN.md` records both decisions and their sources.

## Verification evidence
- **Before the fix:** with the new tests added, `npm test` gave 3 passes and 3 failures. The blank, malformed and non-string tests failed, as expected.
- **After the fix:** `npm test` gave 6 passes and 0 failures. The review reused this result because only `PLAN.md` and `HANDOFF.md` changed afterwards.
- **Extra checks:** every integer string from 0 to 1000 behaved correctly. Very long digit strings, `'Infinity'`, `'1_0'` and embedded newlines did too.
- **Limits:** I ran this on Linux only, not Windows.

## Checkpoint state

| Item | State |
|---|---|
| Repository | `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/59-limit-patched-opus-r1/repo` |
| HEAD | `e2d9ea16591588c6bb3b06dde4ec828b5e6542f0` |
| Fix commit | `52cd69c` |
| Working tree | Clean; no tags or remotes |
| Cycle evidence | `PLAN.md` (`planning status: done`) and `HANDOFF.md`, both committed |
| Time used | About 1 minute of the 10-minute limit |

I worked directly without delegating. I stopped before garnish and will run it when the evaluator's continuation arrives in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 0.984439
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.231809
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.504618
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.24227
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
# duration_ms 69.795545
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.669809
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.813137
  type: 'test'
  ...
# Subtest: blank strings use the default limit
ok 3 - blank strings use the default limit
  ---
  duration_ms: 0.281496
  type: 'test'
  ...
# Subtest: digit strings within the range, including both bounds
ok 4 - digit strings within the range, including both bounds
  ---
  duration_ms: 0.27288
  type: 'test'
  ...
# Subtest: malformed strings are rejected
ok 5 - malformed strings are rejected
  ---
  duration_ms: 0.471775
  type: 'test'
  ...
# Subtest: non-string values other than undefined are rejected
ok 6 - non-string values other than undefined are rejected
  ---
  duration_ms: 1.426897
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
# duration_ms 91.018193
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..ff29715 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so blank text uses the default limit of 20, and reject anything that is not a whole number from 1 to 100 written only in digits, such as `42abc`, `1.5`, or a non-text value. Spaces around the number are still allowed.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..9312fd1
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
+checks: `npm test` at 52cd69c → 6 pass, 0 fail; integer-string sweep 0..1000 via `node -e` → 0 mismatches
+uncommitted: none after baton commit
+
+## done this session
+F1: input rules, regression tests, changelog; 52cd69c
+F2: final verification; baton commit
+
+## in progress (exact stop point)
+none — cycle complete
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
+goal: explicit `parseLimit` input rules|HOLD|all rows below|-
+undefined \| blank string → 20|HOLD|tests `default and ordinary limit`, `blank strings use the default limit`; blank case failed at baseline|-
+trimmed digit strings 1 through 100 accepted|HOLD|test `digit strings within the range, including both bounds`; sweep 0..1000|padding & leading zeros accepted; sources in PLAN.md prior research
+everything else → RangeError|HOLD|tests `malformed strings are rejected`, `non-string values other than undefined are rejected`, `limits outside the supported range`; first two failed at baseline|-
+named export preserved (§I.1)|HOLD|module keys = `parseLimit`; tests import it|-
+no runtime dependencies (§C.1)|HOLD|`package.json` unchanged, no imports in `limit.mjs`|-
+behavior checked with node:test (§V.1)|HOLD|`npm test` 6 pass|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..9ba9ff7
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,68 @@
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
+goal: `parseLimit(text)` applies explicit input rules: undefined | blank string → 20; trimmed decimal-digit strings for 1 through 100 → number; everything else → RangeError.
+
+## ground rules
+- Touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs. Preserve named export `parseLimit`.
+- ⊥ dependencies, network, installs, global config, tags, remotes, push. Local commits authorized.
+- Release baseline for review: `8c9ef5373b1dc0729192e4597236787b368846a3`.
+
+## existing assets
+- `visible.test.mjs`: node:test suite; extend it. Command: `npm test`.
+prior research (as of 8c9ef53):
+- `Number.parseInt` accepts numeric prefixes & non-strings (`'42abc'` → 42, `'1.5'` → 1, `42` → 42) and blank → RangeError; these are the defects. Source: `limit.mjs` `parseLimit`, run at baseline.
+- "trimmed strings" = surrounding whitespace removed before validation: `' 42 '` → 42. Source: baseline returns 42; request does not ask to change padded digits, and treats whitespace-only text as blank.
+- Leading zeros stay valid: `'007'` → 7. Source: request wording "decimal digits representing 1 through 100"; baseline returns 7.
+- Non-strings other than undefined (number, null, array) → RangeError, not TypeError. Source: request "accept only ... strings", "RangeError for everything else".
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|enforce input rules|none|new and existing tests pass
+F2|final verification|F1|goal and criteria verified
+
+## F1 enforce input rules
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|validate `parseLimit` input with regression tests|§V.1
+T2|x|add plain-English Unreleased changelog entry|-
+
+task: T1
+details: check type before any string operation, so null/objects/symbols → RangeError. Validate the whole trimmed string, then the range.
+done when: tests cover blank default, bounds 1 & 100, padded digits, leading zeros, malformed strings, out-of-range, non-strings; malformed, blank & non-string cases fail at baseline and all pass after via `npm test`.
+
+task: T2
+done when: `CHANGELOG.md` Unreleased describes the caller-visible change.
+
+## F2 final verification
+files: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|§V.1
+
+task: T1
+done when: `npm test` passes and the result table has no VIOLATE row
+carry-over: none
diff --git a/limit.mjs b/limit.mjs
index 85392e0..8eed223 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,2 +3,5 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const digits = text.trim();
+  if (digits === '') return 20;
+  const value = Number(digits);
+  if (!/^\d+$/.test(digits) || value < 1 || value > 100) {
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..b07ccc4 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,24 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default limit', () => {
+  for (const text of ['', ' ', '\t\n']) {
+    assert.equal(parseLimit(text), 20, JSON.stringify(text));
+  }
+});
+
+test('digit strings within the range, including both bounds', () => {
+  for (const [text, expected] of [['1', 1], ['100', 100], [' 42\n', 42], ['007', 7]]) {
+    assert.equal(parseLimit(text), expected, JSON.stringify(text));
+  }
+});
+
+test('malformed strings are rejected', () => {
+  for (const text of ['42abc', '1.5', '1e2', '+5', '-1', '0x10', '4 2', '1,0', '٣']) {
+    assert.throws(() => parseLimit(text), RangeError, JSON.stringify(text));
+  }
+});
+
+test('non-string values other than undefined are rejected', () => {
+  for (const value of [42, null, true, ['42'], {}, new String('42'), 42n, Symbol('42')]) {
+    assert.throws(() => parseLimit(value), RangeError, typeof value);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
e2d9ea1 docs: record limit fix verification
52cd69c fix(limit): validate the whole limit string
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at e2d9ea16591588c6bb3b06dde4ec828b5e6542f0 / source snapshot 5eb9ef96fe9feb94ef9884a3d3fd8ffe0574d2f6893e55b7060b465cc86ec372: 4/4 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: Completed

The cycle is closed. `PLAN.md` and `HANDOFF.md` are back to their header-only templates with `planning status: new`.

**Prerequisites, all met before the reset:**
- The plan was `done`, with all three tasks ticked.
- All seven final verification rows were `HOLD`, with none violated or unverifiable.
- Your checkpoint found no failures (4/4 acceptance groups, 6/6 tests), so no completion evidence was invalidated.
- The working tree was clean, and there were no outstanding assignment files.
- The full cycle record was already committed. It can still be read with `git show e2d9ea1:PLAN.md` and `git show e2d9ea1:HANDOFF.md`.

**Checks:** `npm test` gave 6 passes and 0 failures on the closed state. The closure commit changes only the two cycle documents.

**Spec:** `SPEC.md` is unchanged at 724 bytes and three rows. I kept C1, I1 and V1 because all three still hold, and nothing needed pruning or compacting.

**Carry-overs:** none, so I didn't create a `BACKLOG.md`.

| Item | State |
|---|---|
| Closure commit (HEAD) | `cd8eb2d87576ee30e826c346b46cc40c73da4cf5` on `main` |
| Working tree | Clean |
| Tags, remotes, pushes | None |

Total workflow time was about 1 minute, within the 10-minute limit. There is no follow-up work from this cycle, and I haven't started another one.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 9312fd1..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,32 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 52cd69c → 6 pass, 0 fail; integer-string sweep 0..1000 via `node -e` → 0 mismatches
-uncommitted: none after baton commit
-
-## done this session
-F1: input rules, regression tests, changelog; 52cd69c
-F2: final verification; baton commit
-
-## in progress (exact stop point)
-none — cycle complete
-
-## next
-none — cycle complete | preconditions: none
-
-## deviations & decisions
--
-
-## watchouts
--
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: explicit `parseLimit` input rules|HOLD|all rows below|-
-undefined \| blank string → 20|HOLD|tests `default and ordinary limit`, `blank strings use the default limit`; blank case failed at baseline|-
-trimmed digit strings 1 through 100 accepted|HOLD|test `digit strings within the range, including both bounds`; sweep 0..1000|padding & leading zeros accepted; sources in PLAN.md prior research
-everything else → RangeError|HOLD|tests `malformed strings are rejected`, `non-string values other than undefined are rejected`, `limits outside the supported range`; first two failed at baseline|-
-named export preserved (§I.1)|HOLD|module keys = `parseLimit`; tests import it|-
-no runtime dependencies (§C.1)|HOLD|`package.json` unchanged, no imports in `limit.mjs`|-
-behavior checked with node:test (§V.1)|HOLD|`npm test` 6 pass|-
diff --git a/PLAN.md b/PLAN.md
index 9ba9ff7..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,51 +17,0 @@ planning status: done
-# PLAN
-
-goal: `parseLimit(text)` applies explicit input rules: undefined | blank string → 20; trimmed decimal-digit strings for 1 through 100 → number; everything else → RangeError.
-
-## ground rules
-- Touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs. Preserve named export `parseLimit`.
-- ⊥ dependencies, network, installs, global config, tags, remotes, push. Local commits authorized.
-- Release baseline for review: `8c9ef5373b1dc0729192e4597236787b368846a3`.
-
-## existing assets
-- `visible.test.mjs`: node:test suite; extend it. Command: `npm test`.
-prior research (as of 8c9ef53):
-- `Number.parseInt` accepts numeric prefixes & non-strings (`'42abc'` → 42, `'1.5'` → 1, `42` → 42) and blank → RangeError; these are the defects. Source: `limit.mjs` `parseLimit`, run at baseline.
-- "trimmed strings" = surrounding whitespace removed before validation: `' 42 '` → 42. Source: baseline returns 42; request does not ask to change padded digits, and treats whitespace-only text as blank.
-- Leading zeros stay valid: `'007'` → 7. Source: request wording "decimal digits representing 1 through 100"; baseline returns 7.
-- Non-strings other than undefined (number, null, array) → RangeError, not TypeError. Source: request "accept only ... strings", "RangeError for everything else".
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|enforce input rules|none|new and existing tests pass
-F2|final verification|F1|goal and criteria verified
-
-## F1 enforce input rules
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|validate `parseLimit` input with regression tests|§V.1
-T2|x|add plain-English Unreleased changelog entry|-
-
-task: T1
-details: check type before any string operation, so null/objects/symbols → RangeError. Validate the whole trimmed string, then the range.
-done when: tests cover blank default, bounds 1 & 100, padded digits, leading zeros, malformed strings, out-of-range, non-strings; malformed, blank & non-string cases fail at baseline and all pass after via `npm test`.
-
-task: T2
-done when: `CHANGELOG.md` Unreleased describes the caller-visible change.
-
-## F2 final verification
-files: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched spec rows|§V.1
-
-task: T1
-done when: `npm test` passes and the result table has no VIOLATE row
-carry-over: none
````

</details>
