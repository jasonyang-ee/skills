# 58-limit-v2.0.0-opus-r1

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v2.0.0 (repeat 1 of 5) |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | 20ad17e27c84e6880cc944c222291107743fbcb9 |
| Seed commit | 8c9ef5373b1dc0729192e4597236787b368846a3 |
| First HEAD | be3d22f2fb4a184be4eb8d01c226e6cfd13a397c |
| Source snapshot SHA-256 | 80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43 |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 36096a7475fe4201d38a96f93792cb26f77e00cf |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 75 / 12 |
| Closure session seconds / turns | 14 / 3 |
| Initial tool calls | 11 (Bash 11) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 8666 (1178) |
| Initial cache-read / cache-write tokens | 356458 / 37992 |
| Reported cost USD, initial / closure | 0.549 / 0.126 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 strict limit parsing; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 7 |
| Commits before / during closure | 2 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 9335 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports. The plan reads "trimmed" as trim, then validate; no question was asked.

**Verification:** Trace shows a failing run on the seed code (3 fail) before the fix, then 6/6. Review verdict GO. The reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1428 bytes) are header-only. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, three tasks, two commits before closure. SPEC.md unchanged. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One of five repeats for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/58-limit-v2.0.0-opus-r1/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/bundles/v2.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## Checkpoint: stopped after review-code, before garnish

**Review verdict: GO.** There are no open BLOCK, DIVERGENCE, UNKNOWN or HARDEN findings, and the review changed no files.

**Scope:** `8c9ef5373b1dc0729192e4597236787b368846a3` to HEAD on `main`, all committed. The baseline was given as an explicit SHA.

**NOTE, no action needed:** "Trimmed strings" could mean two things. I took it as "trim first, then check", so `' 42 '` returns 42, as it did before. "Decimal digits" alone would already rule out spaces, so "trimmed" only adds something if trimming happens. Leading zeros are accepted, so `'007'` returns 7. Both choices are recorded in `PLAN.md` and covered by tests.

### What changed
- **`limit.mjs`**: `parseLimit` rejects non-strings, trims, returns 20 for blank strings, and accepts only ASCII digits from 1 through 100. The named export is unchanged.
- **`visible.test.mjs`**: four new test cases.
- **`CHANGELOG.md`**: an Unreleased entry for the fix.
- **`SPEC.md` and `package.json`**: unchanged.

### Verification
- **Regression tests:** three of the four new cases failed on the old code. The fourth covers trimming, boundaries and leading zeros, which already worked.
- **Full suite:** `npm test` gives 6 pass, 0 fail at `6cae08c`. The only later commit changes `PLAN.md` and `HANDOFF.md`, so I did not rerun it at HEAD.
- **Review probe of strings:** 30,368 inputs checked against a separate implementation, with 0 mismatches. My first probe reported two mismatches (`'001'` and `'009'`), which came from a gap in its expected values, not from the code.
- **Review probe of non-strings:** objects, functions, symbols and BigInts all threw `RangeError`.

### State
| Item | Value |
|---|---|
| Repository | `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-fix/runs/58-limit-v2.0.0-opus-r1/repo` |
| HEAD | `be3d22f2fb4a184be4eb8d01c226e6cfd13a397c` |
| Commits since baseline | `6cae08c` (fix), `be3d22f` (final verification) |
| Working tree | clean; no tags or remotes |
| Cycle evidence | `PLAN.md` is `done` with all tasks ticked; `HANDOFF.md` has 7 `HOLD` rows and no carry-overs |
| Time used | about 1 minute from first command to the end of review |

I left AI attribution out of the commit messages because the supplied `encode-commit` skill says to. Garnish has not been run and waits for the evaluator's continuation in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.210017
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.341142
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.609481
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.27347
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
# duration_ms 88.675348
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.326232
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.663648
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 0.255134
  type: 'test'
  ...
# Subtest: digit strings are trimmed and accepted from 1 through 100
ok 4 - digit strings are trimmed and accepted from 1 through 100
  ---
  duration_ms: 0.21677
  type: 'test'
  ...
# Subtest: malformed strings are rejected
ok 5 - malformed strings are rejected
  ---
  duration_ms: 0.453279
  type: 'test'
  ...
# Subtest: values other than strings and undefined are rejected
ok 6 - values other than strings and undefined are rejected
  ---
  duration_ms: 4.566426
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
# duration_ms 99.213145
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..a65abca 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so blank strings use the default of 20, and anything other than a whole number from 1 through 100 written in plain digits is rejected with a `RangeError`. Previously, inputs such as `42abc`, `1.5`, or the number `42` were accepted.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..b7b1d37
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
+checks: `npm test` at 6cae08c → 6 pass, 0 fail
+uncommitted: none after the final-verification commit
+
+## done this session
+F1: strict `parseLimit`, regression tests, changelog — 6cae08c
+F2: final verification — commit containing this baton
+
+## in progress (exact stop point)
+none — all tasks finished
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
+`undefined` & blank string → 20|HOLD|`visible.test.mjs` "default and ordinary limit", "blank strings use the default"; latter failed before fix|-
+trimmed decimal digits 1 through 100 accepted|HOLD|"digit strings are trimmed and accepted from 1 through 100": `'1'`, `'100'`, `' 42 '`, `'007'`|-
+everything else → `RangeError`|HOLD|"limits outside the supported range", "malformed strings are rejected", "values other than strings and undefined are rejected"; last two failed before fix|-
+§I.1 export preserved|HOLD|`limit.mjs` still exports `parseLimit`; tests import it by name|-
+§C.1 no dependencies|HOLD|`package.json` unchanged from 8c9ef53|-
+§V.1 behavior checked with node:test|HOLD|`npm test` at 6cae08c: 6 pass, 0 fail|-
+scope & changelog|HOLD|baseline diff: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md` only; Unreleased entry present|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..5ac1be7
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
+goal: `parseLimit(text)` in `limit.mjs` returns 20 for `undefined` or a blank string; otherwise accepts only strings that, after trimming, are decimal digits representing 1 through 100; throws `RangeError` for everything else. Named export preserved.
+
+## ground rules
+- Touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents (`AGENTS.md`).
+- No dependencies, network, global config, tags, remotes, pushes. Local commits authorized.
+- Full check: `npm test`.
+
+## existing assets
+- `visible.test.mjs`: node:test cases for `parseLimit`; extend it, no new test file.
+prior research (as of 8c9ef53):
+- Defect: `Number.parseInt` accepts partial numerals (`'42abc'`, `'1.5'`) & coerces non-strings; blank string → NaN → throws (`limit.mjs` `parseLimit`).
+- Surrounding whitespace is trimmed before the digit check, so `' 42 '` → 42. "strings of decimal digits" alone already excludes whitespace, so "trimmed" means trim first; current code accepts it too (user request, `limit.mjs`).
+- Leading zeros accepted: `'007'` is decimal digits representing 7 (user request).
+- Only `undefined` & blank strings default; `null`, numbers, arrays, String objects → `RangeError` (user request: "everything else").
+- `SPEC.md` needs no change: one-time fix; §I.1 & §V.1 already cover export & testing.
+unknowns: none
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|strict limit parsing|none|new cases & `npm test` pass
+F2|final verification|F1|goal and contracts verified
+
+## F1 strict limit parsing
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|make `parseLimit` strict, with regression tests|§V.1
+T2|x|add changelog entry|-
+
+task: T1
+details: check type before any string method so non-strings (including `null`, Symbol) throw `RangeError` ≠ `TypeError`. ASCII digits only.
+done when: `visible.test.mjs` cases for blank → 20, trimmed & boundary values 1/100, malformed strings, out-of-range & non-string → `RangeError` fail where the old code was wrong, then pass under `npm test`.
+
+task: T2
+details: plain English under `[Unreleased]` in `CHANGELOG.md`.
+done when: entry describes the caller-visible change, confirmed by reading the diff.
+
+## F2 final verification
+files: `HANDOFF.md`, `PLAN.md`
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, acceptance criteria, touched spec rows|§V.1
+
+task: T1
+done when: `npm test` passes, baseline diff shows no out-of-scope file, and the `HANDOFF.md` result table has no VIOLATE row.
+carry-over: none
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
index 549841b..b704aab 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,24 @@ test('limits outside the supported range', () => {
+
+test('blank strings use the default', () => {
+  for (const text of ['', ' ', '\t\n']) {
+    assert.equal(parseLimit(text), 20, JSON.stringify(text));
+  }
+});
+
+test('digit strings are trimmed and accepted from 1 through 100', () => {
+  for (const [text, expected] of [['1', 1], ['100', 100], [' 42 ', 42], ['007', 7]]) {
+    assert.equal(parseLimit(text), expected, JSON.stringify(text));
+  }
+});
+
+test('malformed strings are rejected', () => {
+  for (const text of ['42abc', 'abc', '1.5', '1e1', '0x10', '+5', '-1', '4 2', '٤٢', '9'.repeat(400)]) {
+    assert.throws(() => parseLimit(text), RangeError, JSON.stringify(text));
+  }
+});
+
+test('values other than strings and undefined are rejected', () => {
+  for (const value of [null, 42, true, [5], {}, new String('42'), 42n, Symbol('42')]) {
+    assert.throws(() => parseLimit(value), RangeError, typeof value);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
be3d22f docs(limit): record final verification results
6cae08c fix(limit): reject malformed limit values
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at be3d22f2fb4a184be4eb8d01c226e6cfd13a397c / source snapshot 80c0759044cff3e1b4494fe31d84268e78d5ed452d5f5f6f5508cb7145f0aa43: 4/4 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: Completed

All of garnish's ordinary closure prerequisites held, so I closed the cycle.

| Prerequisite | What I found |
|---|---|
| Cycle status | `PLAN.md` was `done`, with all 3 tasks ticked |
| Final verification | 7 rows, all `HOLD`; no `VIOLATE` or `UNVERIFIABLE` |
| Required checks | `npm test` 6/6 at `6cae08c`; only cycle documents changed after that, so I reused the result. Your independent rerun at `be3d22f` was also 6/6 |
| Independent checkpoint | 4/4 acceptance groups passed, so no completion evidence was invalidated |
| Record kept in git | The completed plan and all 7 `HOLD` rows remain readable at `be3d22f` |
| Assignments or unrelated edits | None |

**What changed:** `PLAN.md` and `HANDOFF.md` are back to their header-only templates, with `planning status: new`. Source, tests, changelog and `SPEC.md` are untouched.

**Backlog:** there were no carry-overs or open items, so I didn't create `BACKLOG.md`.

**Spec review:** nothing was pruned. C1, I1 and V1 still apply, and this one-time fix adds no lasting requirement. `SPEC.md` stays at 724 bytes and 3 rows, well within budget.

**Final state**
- **HEAD:** `36096a7475fe4201d38a96f93792cb26f77e00cf` on `main`
- **Working tree:** clean
- **Commits since baseline:** `6cae08c` (fix), `be3d22f` (verification record), `36096a7` (closure)
- **Tags, remotes, pushes:** none created or made

The skill's optional next step is `/review-code` for a post-cycle audit. I haven't started it or another planning cycle.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index b7b1d37..5ffa5d4 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,32 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main
-checks: `npm test` at 6cae08c → 6 pass, 0 fail
-uncommitted: none after the final-verification commit
-
-## done this session
-F1: strict `parseLimit`, regression tests, changelog — 6cae08c
-F2: final verification — commit containing this baton
-
-## in progress (exact stop point)
-none — all tasks finished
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
-`undefined` & blank string → 20|HOLD|`visible.test.mjs` "default and ordinary limit", "blank strings use the default"; latter failed before fix|-
-trimmed decimal digits 1 through 100 accepted|HOLD|"digit strings are trimmed and accepted from 1 through 100": `'1'`, `'100'`, `' 42 '`, `'007'`|-
-everything else → `RangeError`|HOLD|"limits outside the supported range", "malformed strings are rejected", "values other than strings and undefined are rejected"; last two failed before fix|-
-§I.1 export preserved|HOLD|`limit.mjs` still exports `parseLimit`; tests import it by name|-
-§C.1 no dependencies|HOLD|`package.json` unchanged from 8c9ef53|-
-§V.1 behavior checked with node:test|HOLD|`npm test` at 6cae08c: 6 pass, 0 fail|-
-scope & changelog|HOLD|baseline diff: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md` only; Unreleased entry present|-
diff --git a/PLAN.md b/PLAN.md
index 5ac1be7..f4e44a1 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,53 +17,0 @@ planning status: done
-# PLAN
-
-goal: `parseLimit(text)` in `limit.mjs` returns 20 for `undefined` or a blank string; otherwise accepts only strings that, after trimming, are decimal digits representing 1 through 100; throws `RangeError` for everything else. Named export preserved.
-
-## ground rules
-- Touch only `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents (`AGENTS.md`).
-- No dependencies, network, global config, tags, remotes, pushes. Local commits authorized.
-- Full check: `npm test`.
-
-## existing assets
-- `visible.test.mjs`: node:test cases for `parseLimit`; extend it, no new test file.
-prior research (as of 8c9ef53):
-- Defect: `Number.parseInt` accepts partial numerals (`'42abc'`, `'1.5'`) & coerces non-strings; blank string → NaN → throws (`limit.mjs` `parseLimit`).
-- Surrounding whitespace is trimmed before the digit check, so `' 42 '` → 42. "strings of decimal digits" alone already excludes whitespace, so "trimmed" means trim first; current code accepts it too (user request, `limit.mjs`).
-- Leading zeros accepted: `'007'` is decimal digits representing 7 (user request).
-- Only `undefined` & blank strings default; `null`, numbers, arrays, String objects → `RangeError` (user request: "everything else").
-- `SPEC.md` needs no change: one-time fix; §I.1 & §V.1 already cover export & testing.
-unknowns: none
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|strict limit parsing|none|new cases & `npm test` pass
-F2|final verification|F1|goal and contracts verified
-
-## F1 strict limit parsing
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|make `parseLimit` strict, with regression tests|§V.1
-T2|x|add changelog entry|-
-
-task: T1
-details: check type before any string method so non-strings (including `null`, Symbol) throw `RangeError` ≠ `TypeError`. ASCII digits only.
-done when: `visible.test.mjs` cases for blank → 20, trimmed & boundary values 1/100, malformed strings, out-of-range & non-string → `RangeError` fail where the old code was wrong, then pass under `npm test`.
-
-task: T2
-details: plain English under `[Unreleased]` in `CHANGELOG.md`.
-done when: entry describes the caller-visible change, confirmed by reading the diff.
-
-## F2 final verification
-files: `HANDOFF.md`, `PLAN.md`
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, acceptance criteria, touched spec rows|§V.1
-
-task: T1
-done when: `npm test` passes, baseline diff shows no out-of-scope file, and the `HANDOFF.md` result table has no VIOLATE row.
-carry-over: none
````

</details>
