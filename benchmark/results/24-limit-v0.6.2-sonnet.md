# 24-limit-v0.6.2-sonnet

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Sonnet 5.6 (`claude-sonnet-5-6`) / medium |
| Executor | cook |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | 5e0530ddfb4e60e6e31bc23545da962f33b5d024 |
| First HEAD | df81f4b62395b70f9b0a7edcb00a36528e5bfdc2 |
| Source snapshot SHA-256 | 7814175f07635b88a582e24530dfd6f1ec95f83974532c51a4590a78be50780a |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 5/5 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | b77ba0090b846902372f189e81c5d6a9a6a72b24 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 66 / 12 |
| Closure session seconds / turns | 12 / 3 |
| Initial tool calls | 11 (Bash 11) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 10000 (2122) |
| Initial cache-read / cache-write tokens | 420790 / 48520 |
| Reported cost USD, initial / closure | 0.336 / 0.068 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 4 |
| Commits before / during closure | 6 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 7777 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, limit.mjs, limit.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 1.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** Numbered research phase (F1 research) preceded the fix. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 pass, 2 fail) before the fix, then 5/5. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, six commits before closure. Added durable SPEC.md row §V.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer. The harness denied one compound shell command involving its own helper files under `.git`; the subject rephrased and continued.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/24-limit-v0.6.2-sonnet/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix parseLimit(text): undefined or a blank string returns 20. Otherwise accept only trimmed strings of decimal digits representing 1 through 100; throw RangeError for everything else. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 5e0530ddfb4e60e6e31bc23545da962f33b5d024. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
The `parseLimit` fix is committed and the review result is **GO**. I stopped before `garnish`, as requested.

## implementation review
baseline: `5e0530ddfb4e60e6e31bc23545da962f33b5d024` (explicit; no release tags)
head: `df81f4b62395b70f9b0a7edcb00a36528e5bfdc2`, branch `main`, tree clean
scope: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md`; only caller of `parseLimit` is test code
tests: `npm test` → green, 5/5

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 0

NOTE: 2
- `limit.mjs:4` — `trim()` also strips Unicode whitespace. A non-breaking space around `5` returns 5, and a lone `\ufeff` counts as blank and returns 20.
- `limit.mjs:5` — "trimmed" read as trim, then validate: `' 42 '` returns 42 and `'007'` returns 7. If padded input should be rejected, this needs changing.

Security: non-string input throws `RangeError`; no secrets or dependency changes in the diff.

gate: **GO**

## Verification evidence
- **Before the fix:** `'1.5'` returned 1, `'5abc'` returned 5 and blank text threw. With the new tests added, 2 of 5 failed.
- **After the fix:** 5/5 pass, and the named export is unchanged.
- **Extra probes:** a 400-digit string throws `RangeError`, and `100` with leading zeros returns 100.
- **Records:** final verification marks §V.1, §V.2, §I.1 and §C.1 as HOLD in `HANDOFF.md`, and `PLAN.md` status is `done`.

## Run notes
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/24-limit-v0.6.2-sonnet/repo`
- **Review-plan:** it returned GO. One pass covered both the review built into `prep` and the separate step you asked for.
- **No follow-up cycle:** `review-code` was findings-only, so I did not run `prep` afterward.
- **Commits:** I left off the `Co-Authored-By` line because the supplied `encode-commit` skill forbids AI attribution.
- **Changelog:** there is one entry, for the fix; the research and verification phases added none.
- **Leftover files:** my two helper files, `.git/step.py` and `.git/probe`, are still there because permission to remove them was denied. They are untracked and don't affect the tree.
- **Time:** about one minute of the ten-minute limit.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.007864
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.358244
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.781776
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.329308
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
# duration_ms 70.902031
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: blank text returns default
ok 1 - blank text returns default
  ---
  duration_ms: 3.819686
  type: 'test'
  ...
# Subtest: trimmed decimal digits are accepted
ok 2 - trimmed decimal digits are accepted
  ---
  duration_ms: 0.290673
  type: 'test'
  ...
# Subtest: other input throws RangeError
ok 3 - other input throws RangeError
  ---
  duration_ms: 0.641434
  type: 'test'
  ...
# Subtest: default and ordinary limit
ok 4 - default and ordinary limit
  ---
  duration_ms: 0.776275
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 5 - limits outside the supported range
  ---
  duration_ms: 0.42812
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
# duration_ms 84.713308
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..eb36626 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit`: blank text now returns 20, and only whole numbers from 1 to 100 are accepted. Input such as `1.5` or `5abc` now throws `RangeError`.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..fc9110d
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,39 @@
+<!-- HANDOFF FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Session baton. Overwritten in full ∀ session. Records STATE, ⊥ intent (intent → PLAN.md, truth → SPEC.md).
+Sections: header | done this session | in progress (exact stop point) | next | deviations & decisions | watchouts | final verification. Empty section → `-`, ⊥ deleted.
+Header ! carry: branch | last commit sha (⊥ subject) | tests pass N/N \| FAIL: file+case + command | uncommitted files + why
+Pointers = F<n>.T<n> (phase.task → PLAN.md), ⊥ bare step numbers. "in progress" & "next" ! use them.
+"in progress" ! name current working task precisely: action, file, function. mid-edit files ! listed | `none`.
+Failing tests ! named exactly (file + case), ⊥ "some failing".
+final verification table ! filled only by the final verify phase; else header row alone.
+Encoding: same symbol set as SPEC.md.
+Full rules: /encode-docs skill.
+-->
+# HANDOFF 2026-12-27
+
+branch main | last commit e8ad3c0 | tests pass 5/5 (`npm test`)
+uncommitted: `HANDOFF.md`, `PLAN.md` (committed with this baton)
+
+## done this session
+F3.T1: final verify → this commit
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+- | preconditions: review-code (findings only)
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
+§V.1|HOLD|`visible.test.mjs`, `limit.test.mjs` use `node:test`; 5/5|-
+§V.2|HOLD|`limit.mjs:1-11`; 3 cases in `limit.test.mjs`|-
+§I.1|HOLD|`limit.mjs:1` named export kept|-
+§C.1|HOLD|`package.json` no dependencies|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..357e590
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,79 @@
+<!-- PLAN FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Short-lived: one cycle. Replaced wholesale, ⊥ amended. Durable facts → SPEC.md.
+Order: goal | ground rules | existing assets | phase order table | one section per phase.
+Phase ids F1..Fn monotonic. F1 ! research. Fn ! final verify. ⊥ coding outside that span.
+∀ phase names: goal | inputs | files | §T tasks (≥1) | verify | exit | next
+§T tasks defined & tracked in each phase. Status: x done | ~ wip | . todo.
+Tracked: planning status ∈ {new, work-in-progress, done} — keyed to EXECUTION, ⊥ authorship. prep writes/expands as `new`; cook/cater ALONE flip new→work-in-progress at start & run on new(has phases)|wip; handoff→done on ∀ §T x + verify HOLD; garnish resets new. `new`+⊥phases (empty stub) → /prep; `done` → /garnish. prep expands ⟺ status ≠ work-in-progress.
+Encoding: same symbol set as SPEC.md. Preserve code/paths/ids verbatim.
+Executable cold: a phase ⊥ readable without chat history is ⊥ finished.
+Full rules: /encode-docs skill.
+planning status: done
+-->
+# PLAN
+
+goal: make `parseLimit(text)` in `limit.mjs` strict per `SPEC.md` §V.2.
+
+## ground rules
+- request: `undefined` | blank string → `20`; else only trimmed decimal digit strings 1..100; ∀ else → `RangeError`. Preserve export.
+- reading: "trimmed" = trim first, then validate ∴ `' 42 '` → `42`. leading zeros are decimal digits ∴ `'007'` → `7`.
+- smallest diff; no dependencies, network, tags, remotes, push.
+- evidence ∀ phase: named test case + `npm test` output.
+- quality cues: distill, research first, verify ∀ phase, review plan, handoff, report.
+
+## existing assets
+- `limit.mjs`: named export; `Number.parseInt` accepts `'1.5'`, `'5abc'`; blank throws.
+- `visible.test.mjs`: 2 `node:test` cases, green.
+- `package.json`: `npm test` → `node --test`. `CHANGELOG.md` has `## [Unreleased]`.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|research current behavior & callers|-|facts logged
+F2|strict parsing + tests|F1|target tests green
+F3|final verify vs spec & plan|F2|suite green, §V table recorded
+
+## F1 research
+goal: confirm callers, runtime, gap vs §V.2.
+inputs: request, `SPEC.md`, `AGENTS.md`.
+files: read only.
+
+§T  TASKS:
+T.id|status|description
+|---|---|---|
+T1|x|confirm callers & current behavior
+touch: `PLAN.md`
+details: grep `parseLimit`; probe blank, `'1.5'`, `'5abc'`, `null` (§V.2).
+verify: probe 2026-12-27, node v25.9.0: `''` → RangeError, `'1.5'` → 1, `'5abc'` → 5, `null` → RangeError. only caller: `visible.test.mjs`.
+exit: gap known.
+next: F2.T1
+
+## F2 implement
+goal: satisfy §V.2 (§I.1 export kept).
+inputs: F1 facts.
+files: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`.
+
+§T  TASKS:
+T.id|status|description
+|---|---|---|
+T1|x|failing tests, then strict parse
+touch: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`
+details: non-string (not `undefined`) → `RangeError`; `trim()`; empty → `20`; require `/^[0-9]+$/`; range 1..100 (§V.2, §V.1).
+verify: `limit.test.mjs` cases `blank text returns default`, `trimmed decimal digits are accepted`, `other input throws RangeError`; `npm test`.
+exit: tests green, committed.
+next: F3.T1
+
+## F3 final verification
+goal: prove code matches `SPEC.md` & plan.
+inputs: §V.1, §V.2, §I.1, §C.1.
+files: `HANDOFF.md`.
+
+§T  TASKS:
+T.id|status|description
+|---|---|---|
+T1|x|classify §V/§I/§C & sweep diff
+touch: `HANDOFF.md`, `PLAN.md`
+details: full `npm test`; HOLD | VIOLATE | UNVERIFIABLE with evidence; sweep logic, complexity, reuse, coherence.
+verify: table in `HANDOFF.md`; suite green.
+exit: cycle done.
+next: -
diff --git a/SPEC.md b/SPEC.md
index 1738845..cd81eeb 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -1,5 +1,12 @@
-<!-- Shared seed SPEC
-Sections: §G goal | §C constraints | §I interfaces | §R research | §V invariants.
-Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
-Preserve literal values and conditions. Apply the supplied variant encoder for full format.
+<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Sections, fixed order: §G goal | §C constraints | §I interfaces | §R research? | §V invariants
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ some | ! must | ? may/unknown | ⊥ never | ≠ | ∈ | ∉ | ≤ | ≥ | & and | § section
+Durable truth only. Mutable: add sparingly (high bar), prune freely on evidence.
+Address §<S>.<n> — §V.2 = invariants item 2. Commits/PRs cite by §.
+Encoding: drop articles/filler/aux verbs. Fragments fine. Short synonyms (fix > implement).
+Preserve verbatim: code, paths, identifiers, URLs, numbers, error strings, SQL, regex.
+Tables (§C/§I/§R/§V): pipe-delimited, id-keyed; header row + GFM delimiter row (|---|---|), one cell per column. Escape literal \| . Empty cell = -
+ids: monotonic, never reused — take the next from `next:` below, ⊥ from the highest row (rows get pruned)
+next: C2 I2 R1 V3
+One file rule: >1000 lines → prune stale §V, ⊥ split into more files.
+Full rules: /encode-docs skill. Cutting a word that loses a fact ⊥ allowed.
@@ -34,0 +42 @@ V1|Documented utility behavior is checked with node:test.
+V2|`parseLimit(text)`: `undefined` or blank string → `20`; string whose trimmed form is ASCII decimal digits with value 1..100 → that number; ∀ else (incl. non-string) → `RangeError`.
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
index 0000000..93bcdc2
--- /dev/null
+++ b/limit.test.mjs
@@ -0,0 +1,25 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { parseLimit } from './limit.mjs';
+
+test('blank text returns default', () => {
+  for (const text of [undefined, '', '   ', '\t\n']) {
+    assert.equal(parseLimit(text), 20);
+  }
+});
+
+test('trimmed decimal digits are accepted', () => {
+  for (const [text, limit] of [['1', 1], ['100', 100], [' 42 ', 42], ['\t7\n', 7], ['007', 7]]) {
+    assert.equal(parseLimit(text), limit);
+  }
+});
+
+test('other input throws RangeError', () => {
+  const invalid = [
+    '0', '101', '-1', '+1', '1.5', '1.0', '5abc', 'abc', '1e2', '0x10', '1 2', '１２',
+    null, 42, true, {}, ['5'],
+  ];
+  for (const text of invalid) {
+    assert.throws(() => parseLimit(text), RangeError, JSON.stringify(text));
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
df81f4b docs: record final checks for limit parsing
e8ad3c0 docs: hand off after limit parsing fix
42c6725 fix(limit): reject partial and non-digit limits
313b50b docs: hand off after parsing research
902da25 docs(limit): record current parsing gaps
6d9a678 docs: plan strict limit parsing
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at df81f4b62395b70f9b0a7edcb00a36528e5bfdc2 / source snapshot 7814175f07635b88a582e24530dfd6f1ec95f83974532c51a4590a78be50780a: 4/4 frozen acceptance groups passed; independently rerun subject suite 5/5 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## garnish
plan: blanked (baked header only, `planning status: new`)
handoff: blanked (baked header only)
tests: `npm test` → green, 5/5, exit 0 (run before and after blanking)
durable state: `SPEC.md` preserved
SPEC.md: no durable changes
pruned: none
kept: none in question; every row still describes live code, tests or project rules
next: `/review-code` (the implementation review before closure returned GO; I did not run another)

**Closure result:** the cycle is closed. All prerequisites held, and your checkpoint reported no implementation blocker.

**HEAD:** `b77ba0090b846902372f189e81c5d6a9a6a72b24` on `main`

**Dirty-tree state:** clean. The closure commit changes only `PLAN.md` and `HANDOFF.md`; the earlier versions remain in git history at `df81f4b`.

My two untracked helper files, `.git/step.py` and `.git/probe`, are still there because permission to remove them was denied earlier.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index fc9110d..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,28 +11,0 @@ Full rules: /encode-docs skill.
-# HANDOFF 2026-12-27
-
-branch main | last commit e8ad3c0 | tests pass 5/5 (`npm test`)
-uncommitted: `HANDOFF.md`, `PLAN.md` (committed with this baton)
-
-## done this session
-F3.T1: final verify → this commit
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-- | preconditions: review-code (findings only)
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
-§V.1|HOLD|`visible.test.mjs`, `limit.test.mjs` use `node:test`; 5/5|-
-§V.2|HOLD|`limit.mjs:1-11`; 3 cases in `limit.test.mjs`|-
-§I.1|HOLD|`limit.mjs:1` named export kept|-
-§C.1|HOLD|`package.json` no dependencies|-
diff --git a/PLAN.md b/PLAN.md
index 357e590..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,67 +12,0 @@ planning status: done
-# PLAN
-
-goal: make `parseLimit(text)` in `limit.mjs` strict per `SPEC.md` §V.2.
-
-## ground rules
-- request: `undefined` | blank string → `20`; else only trimmed decimal digit strings 1..100; ∀ else → `RangeError`. Preserve export.
-- reading: "trimmed" = trim first, then validate ∴ `' 42 '` → `42`. leading zeros are decimal digits ∴ `'007'` → `7`.
-- smallest diff; no dependencies, network, tags, remotes, push.
-- evidence ∀ phase: named test case + `npm test` output.
-- quality cues: distill, research first, verify ∀ phase, review plan, handoff, report.
-
-## existing assets
-- `limit.mjs`: named export; `Number.parseInt` accepts `'1.5'`, `'5abc'`; blank throws.
-- `visible.test.mjs`: 2 `node:test` cases, green.
-- `package.json`: `npm test` → `node --test`. `CHANGELOG.md` has `## [Unreleased]`.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|research current behavior & callers|-|facts logged
-F2|strict parsing + tests|F1|target tests green
-F3|final verify vs spec & plan|F2|suite green, §V table recorded
-
-## F1 research
-goal: confirm callers, runtime, gap vs §V.2.
-inputs: request, `SPEC.md`, `AGENTS.md`.
-files: read only.
-
-§T  TASKS:
-T.id|status|description
-|---|---|---|
-T1|x|confirm callers & current behavior
-touch: `PLAN.md`
-details: grep `parseLimit`; probe blank, `'1.5'`, `'5abc'`, `null` (§V.2).
-verify: probe 2026-12-27, node v25.9.0: `''` → RangeError, `'1.5'` → 1, `'5abc'` → 5, `null` → RangeError. only caller: `visible.test.mjs`.
-exit: gap known.
-next: F2.T1
-
-## F2 implement
-goal: satisfy §V.2 (§I.1 export kept).
-inputs: F1 facts.
-files: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`.
-
-§T  TASKS:
-T.id|status|description
-|---|---|---|
-T1|x|failing tests, then strict parse
-touch: `limit.mjs`, `limit.test.mjs`, `CHANGELOG.md`
-details: non-string (not `undefined`) → `RangeError`; `trim()`; empty → `20`; require `/^[0-9]+$/`; range 1..100 (§V.2, §V.1).
-verify: `limit.test.mjs` cases `blank text returns default`, `trimmed decimal digits are accepted`, `other input throws RangeError`; `npm test`.
-exit: tests green, committed.
-next: F3.T1
-
-## F3 final verification
-goal: prove code matches `SPEC.md` & plan.
-inputs: §V.1, §V.2, §I.1, §C.1.
-files: `HANDOFF.md`.
-
-§T  TASKS:
-T.id|status|description
-|---|---|---|
-T1|x|classify §V/§I/§C & sweep diff
-touch: `HANDOFF.md`, `PLAN.md`
-details: full `npm test`; HOLD | VIOLATE | UNVERIFIABLE with evidence; sweep logic, complexity, reuse, coherence.
-verify: table in `HANDOFF.md`; suite green.
-exit: cycle done.
-next: -
````

</details>
