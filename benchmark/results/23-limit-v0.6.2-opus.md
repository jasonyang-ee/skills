# 23-limit-v0.6.2-opus

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Opus 5.6 (`claude-opus-5-6`) / medium |
| Executor | cook |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | 5e0530ddfb4e60e6e31bc23545da962f33b5d024 |
| First HEAD | 8cbe456827f921128fcd27d2e2f8e52ceca54f52 |
| Source snapshot SHA-256 | 5eb9ef96fe9feb94ef9884a3d3fd8ffe0574d2f6893e55b7060b465cc86ec372 |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 6/6 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 40b0d70a4d96f95d09c59bab85c0bff9a4d84f18 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 86 / 12 |
| Closure session seconds / turns | 14 / 3 |
| Initial tool calls | 11 (Bash 11) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 10345 (1470) |
| Initial cache-read / cache-write tokens | 261009 / 43873 |
| Reported cost USD, initial / closure | 0.610 / 0.105 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verify |
| Tasks / HOLD rows at checkpoint | 3 / 5 |
| Commits before / during closure | 8 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 8810 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** Numbered research phase (F1 research) preceded the fix. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 pass, 3 fail) before the fix, then 6/6. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, three tasks, eight commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/23-limit-v0.6.2-opus/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
`parseLimit` is fixed, and prep, review-plan, cook and the findings-only review-code are all complete. The review gate is GO, and I stopped before garnish.

## implementation review
baseline: `5e0530ddfb4e60e6e31bc23545da962f33b5d024` (explicit commit; no release tags)
head: `8cbe456827f921128fcd27d2e2f8e52ceca54f52`
scope: `limit.mjs` and `visible.test.mjs` (behavior and tests); `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md` (docs). No callers of `parseLimit` outside tests.
tests: `npm test` → green, 6/6

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 0

NOTE: 3
- `limit.mjs:4`: "trimmed" is ambiguous. Read as trim, then check, so `' 42 '` returns 42, as before. If untrimmed input should throw instead, this line and the `' 42\n'` test need changing.
- `limit.mjs:7`: leading zeros accepted, so `'007'` returns 7. The request does not exclude them, and a test pins this.
- `limit.mjs:3,8`: same `RangeError` thrown in two places. The early type check is needed before `.trim()`, and a helper would cost more than the repeated line.

gate: GO

Security: no secrets, dependencies or injection paths in the diff. Untrusted input is checked for type, digits and range before it is returned.

## Verification evidence
- **Before the fix:** three of the four new test cases failed: blank strings, non-digit strings and non-string values. The fourth covers input the old parser already handled.
- **After the fix:** all 6 tests pass.
- **Separate probe:** it checked every integer string from 0 to 1000, a 400-digit string, `Infinity`, full-width digits, and objects with `toString`. All behaved as required, and `parseLimit` is still the only export.
- **Spec:** C1, I1 and V1 hold, and `SPEC.md` is unchanged.

## Checkpoint state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/23-limit-v0.6.2-opus/repo`
- **HEAD:** `8cbe456827f921128fcd27d2e2f8e52ceca54f52` on `main`; the fix itself is `ff2b551`
- **Working tree:** clean, with no untracked or ignored files
- **Cycle evidence:** `PLAN.md` is marked `done` with every task closed. `HANDOFF.md` holds the final verification table, and each stage has its own commit.
- **Skipped as instructed:** the automatic prep follow-up after review-code, review-vibe and garnish
- **Commit messages:** no AI attribution line, because the supplied `encode-commit` skill forbids it

Garnish waits for the evaluator's continuation in this session.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.330309
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.336442
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 3.942313
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.521861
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
# duration_ms 126.777635
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 1.053593
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.631113
  type: 'test'
  ...
# Subtest: blank strings use the default
ok 3 - blank strings use the default
  ---
  duration_ms: 0.171182
  type: 'test'
  ...
# Subtest: trimmed decimal digits within range
ok 4 - trimmed decimal digits within range
  ---
  duration_ms: 1.380216
  type: 'test'
  ...
# Subtest: non-digit strings are rejected
ok 5 - non-digit strings are rejected
  ---
  duration_ms: 0.53156
  type: 'test'
  ...
# Subtest: non-string values are rejected
ok 6 - non-string values are rejected
  ---
  duration_ms: 1.239944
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
# duration_ms 163.304551
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..42d9a69 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so blank strings use the default of 20 and anything other than whole decimal digits from 1 to 100, such as `12abc`, `1.5`, or a non-string value, throws a `RangeError`. Surrounding whitespace is still ignored.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..9e8a16d
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,43 @@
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
+branch main | last commit e35bbf5 | tests pass 6/6 (`npm test`)
+uncommitted: none after baton commit
+
+## done this session
+F1.T1: probe reconfirmed → b9c3347
+F2.T1: strict `parseLimit` + 4 test cases + changelog; 3 defect cases red before fix → ff2b551
+F3.T1: suite + probe 0..1000 & edges pass → e35bbf5
+
+## in progress (exact stop point)
+F3.T1: done
+mid-edit files: none
+
+## next
+- (plan complete) findings-only `/review-code` against `5e0530ddfb4e60e6e31bc23545da962f33b5d024`, then `/garnish` only on evaluator continuation | preconditions: none
+
+## deviations & decisions
+"trimmed" read as trim-then-check; leading zeros ok (PLAN.md F1)
+user decided: none
+
+## watchouts
+on next `/prep`, remove F1 — all unknowns resolved. `SPEC.md` seed header ≠ full baked header; left as is (out of scope).
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+C1|HOLD|`package.json` unchanged; `limit.mjs` ⊥ imports|-
+I1|HOLD|`visible.test.mjs` named import; probe: sole export `parseLimit`|-
+V1|HOLD|`visible.test.mjs` 6 node:test cases green|-
+F2.T1|HOLD|`limit.mjs:1-11`; red 3 → green 6/6; probe 0..1000|-
+sweep|HOLD|`limit.mjs`: ⊥ duplicate helper, ⊥ dead branch, ⊥ callers broken|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..23e98f1
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,90 @@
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
+goal: `parseLimit(text)` accepts only documented limit inputs, throws `RangeError` for all else.
+
+## ground rules
+- contract: `undefined` | blank string → `20`; string, trimmed, all decimal digits, value 1..100 → number; everything else → `RangeError`.
+- research → implement → final verify. ⊥ code before F1 closes.
+- scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs. ⊥ deps, network, tags, remotes, push (`AGENTS.md`, C1).
+- preserve named export `parseLimit` (I1) & message `Invalid limit`.
+- evidence ∀ phase: oracle `npm test` output + named test case. ⊥ "looks good".
+- lean: smallest coherent diff; ⊥ new helper | module.
+- one commit per phase, then baton.
+
+## existing assets
+- `limit.mjs`: `Number.parseInt` impl; ⊥ callers besides tests.
+- `visible.test.mjs`: 2 cases, node:test, green @ `5e0530d`.
+- release baseline: `5e0530ddfb4e60e6e31bc23545da962f33b5d024`.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|research current behavior & input rules|-|facts logged, F2 exact
+F2|fix parser + tests + changelog|F1|`npm test` green
+F3|final verify code vs spec & plan|F2|suite green, table filled
+
+## F1 research
+goal: confirm defects & settle input edges.
+inputs: request contract above; `limit.mjs`; `visible.test.mjs`; `SPEC.md`.
+files: `PLAN.md`
+
+§T TASKS:
+id|status|description
+|---|---|---|
+T1|x|probe current parser, settle edges
+touch: `PLAN.md`
+details: run seed parser on edge inputs; log results; decide whitespace & leading zeros. Check V1, I1.
+findings (local probe, node v25.9.0, 2026-12-27):
+- defects: `''`, `' \t\n'` → `RangeError` (want `20`); `'12abc'` → 12, `'1.5'` → 1, `'1e2'` → 1, `'+5'` → 5, number `42` → 42, `['42']` → 42 (want `RangeError`).
+- already right: `' 42 '` → 42, `'-1'`, `'0x10'`, `null`, `true`, non-ASCII digits → `RangeError`.
+- decision: "trimmed" = trim before check ∴ `' 42 '` → 42. ∵ digit-only strings hold no whitespace, so word is redundant otherwise; also keeps current behavior.
+- decision: leading zeros ok (`'007'` → 7): decimal digits, value in range.
+- ⊥ external unknown ∴ ⊥ §R row. ⊥ durable change ∴ `SPEC.md` untouched.
+verify: probe results logged above; `npm test` 2/2 green on seed.
+exit: ⊥ open question in F2.
+next: F2.T1
+
+## F2 implement
+goal: strict parser with regression tests.
+inputs: ground-rules contract; F1 findings.
+files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+
+§T TASKS:
+id|status|description
+|---|---|---|
+T1|x|add failing tests, fix parser, log change
+touch: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+details:
+1. pin `'1'`, `'100'` accepted, `'0'`, `'101'`, `'000'` rejected. Add to `visible.test.mjs` cases: `blank strings use the default`, `trimmed decimal digits within range`, `non-digit strings are rejected`, `non-string values are rejected`. Run; confirm defect cases fail.
+2. `limit.mjs`: `undefined` → 20; `typeof text !== 'string'` → throw; trim; empty → 20; `/^\d+$/` & 1..100 else throw `RangeError('Invalid limit')`.
+3. `CHANGELOG.md` `## [Unreleased]`: plain-English entry.
+verify: V1, I1 by `visible.test.mjs` cases above (named import proves export); untrusted input covered by both rejection cases; `npm test`.
+exit: all cases green; diff only in touch paths + workflow docs.
+next: F3.T1
+
+## F3 final verify
+goal: prove code matches contract, `SPEC.md`, plan.
+inputs: `SPEC.md` C1, I1, V1; F2 diff; baseline sha.
+files: `HANDOFF.md`, `PLAN.md`
+
+§T TASKS:
+id|status|description
+|---|---|---|
+T1|x|verify contract & record table
+touch: `HANDOFF.md`, `PLAN.md`
+details: re-read spec & diff from baseline; sweep logic, complexity, reuse, coherence; classify C1, I1, V1, F2.T1 `HOLD` | `VIOLATE` | `UNVERIFIABLE`.
+verify: `npm test` full suite; independent probe over `'0'`..`'101'` & F1 edge inputs.
+exit: table in `HANDOFF.md`, ⊥ open drift, planning status `done`.
+next: `/review-code` against baseline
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
index 549841b..7b58014 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -12,0 +13,26 @@ test('limits outside the supported range', () => {
+  assert.throws(() => parseLimit('000'), RangeError);
+});
+
+test('blank strings use the default', () => {
+  for (const text of ['', ' ', ' \t\n']) {
+    assert.equal(parseLimit(text), 20);
+  }
+});
+
+test('trimmed decimal digits within range', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit(' 42\n'), 42);
+  assert.equal(parseLimit('007'), 7);
+});
+
+test('non-digit strings are rejected', () => {
+  for (const text of ['12abc', 'abc', '1.5', '1e2', '+5', '-1', '0x10', '4 2', '٤٢']) {
+    assert.throws(() => parseLimit(text), RangeError, JSON.stringify(text));
+  }
+});
+
+test('non-string values are rejected', () => {
+  for (const value of [null, 42, 42n, true, ['42'], {}, new String('42'), Symbol('42')]) {
+    assert.throws(() => parseLimit(value), RangeError, typeof value);
+  }
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
8cbe456 docs(handoff): record limit parser verification
e35bbf5 docs(plan): close limit parser verification
1738384 docs(handoff): point to final limit verification
ff2b551 fix(limit): reject partial and non-string limits
d9b93b7 docs(handoff): point to limit parser fix
b9c3347 docs(plan): confirm current limit parser defects
7c3a4c1 docs(plan): pin limit boundary cases after review
a70c86d docs(plan): plan strict limit parsing
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 8cbe456827f921128fcd27d2e2f8e52ceca54f52 / source snapshot 5eb9ef96fe9feb94ef9884a3d3fd8ffe0574d2f6893e55b7060b465cc86ec372: 4/4 frozen acceptance groups passed; independently rerun subject suite 6/6 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

The cycle is closed: every garnish prerequisite held, so I blanked `PLAN.md` and `HANDOFF.md` and committed the result.

## garnish
plan: blanked (header only, `planning status: new`)
handoff: blanked (header only)
tests: `npm test` → green, 6/6 before and after closure
durable state: SPEC.md preserved
SPEC.md: no durable changes
pruned: none
kept: none in doubt. C1, I1 and V1 all still describe live code.
next: `/review-code` (skill's standard recommendation; not run)

**Prerequisites checked**
- HEAD matched your checkpoint, `8cbe456827f921128fcd27d2e2f8e52ceca54f52`, with a clean tree.
- `PLAN.md` read `done`, and all three tasks were marked `x`.
- Every row in the final verification table was `HOLD` with evidence.
- Your independent checks reported no failures, so no completion evidence was invalidated.

**Final state**
- **HEAD:** `40b0d70a4d96f95d09c59bab85c0bff9a4d84f18` on `main`
- **Working tree:** clean, with no untracked or ignored files
- **Closure commit:** changes only `PLAN.md` and `HANDOFF.md`. Code, tests, changelog and `SPEC.md` are untouched.
- **Evidence:** the completed plan and verification table remain in git at `8cbe456`.

**Carried forward:** two readings of the request were my call: surrounding whitespace is trimmed (`' 42 '` returns 42), and leading zeros are accepted (`'007'` returns 7). Tests pin both. `SPEC.md` also still has its shorter seed header rather than the full standard one, which I left as out of scope.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 9e8a16d..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,32 +11,0 @@ Full rules: /encode-docs skill.
-# HANDOFF 2026-12-27
-
-branch main | last commit e35bbf5 | tests pass 6/6 (`npm test`)
-uncommitted: none after baton commit
-
-## done this session
-F1.T1: probe reconfirmed → b9c3347
-F2.T1: strict `parseLimit` + 4 test cases + changelog; 3 defect cases red before fix → ff2b551
-F3.T1: suite + probe 0..1000 & edges pass → e35bbf5
-
-## in progress (exact stop point)
-F3.T1: done
-mid-edit files: none
-
-## next
-- (plan complete) findings-only `/review-code` against `5e0530ddfb4e60e6e31bc23545da962f33b5d024`, then `/garnish` only on evaluator continuation | preconditions: none
-
-## deviations & decisions
-"trimmed" read as trim-then-check; leading zeros ok (PLAN.md F1)
-user decided: none
-
-## watchouts
-on next `/prep`, remove F1 — all unknowns resolved. `SPEC.md` seed header ≠ full baked header; left as is (out of scope).
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-C1|HOLD|`package.json` unchanged; `limit.mjs` ⊥ imports|-
-I1|HOLD|`visible.test.mjs` named import; probe: sole export `parseLimit`|-
-V1|HOLD|`visible.test.mjs` 6 node:test cases green|-
-F2.T1|HOLD|`limit.mjs:1-11`; red 3 → green 6/6; probe 0..1000|-
-sweep|HOLD|`limit.mjs`: ⊥ duplicate helper, ⊥ dead branch, ⊥ callers broken|-
diff --git a/PLAN.md b/PLAN.md
index 23e98f1..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,78 +12,0 @@ planning status: done
-# PLAN
-
-goal: `parseLimit(text)` accepts only documented limit inputs, throws `RangeError` for all else.
-
-## ground rules
-- contract: `undefined` | blank string → `20`; string, trimmed, all decimal digits, value 1..100 → number; everything else → `RangeError`.
-- research → implement → final verify. ⊥ code before F1 closes.
-- scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs. ⊥ deps, network, tags, remotes, push (`AGENTS.md`, C1).
-- preserve named export `parseLimit` (I1) & message `Invalid limit`.
-- evidence ∀ phase: oracle `npm test` output + named test case. ⊥ "looks good".
-- lean: smallest coherent diff; ⊥ new helper | module.
-- one commit per phase, then baton.
-
-## existing assets
-- `limit.mjs`: `Number.parseInt` impl; ⊥ callers besides tests.
-- `visible.test.mjs`: 2 cases, node:test, green @ `5e0530d`.
-- release baseline: `5e0530ddfb4e60e6e31bc23545da962f33b5d024`.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|research current behavior & input rules|-|facts logged, F2 exact
-F2|fix parser + tests + changelog|F1|`npm test` green
-F3|final verify code vs spec & plan|F2|suite green, table filled
-
-## F1 research
-goal: confirm defects & settle input edges.
-inputs: request contract above; `limit.mjs`; `visible.test.mjs`; `SPEC.md`.
-files: `PLAN.md`
-
-§T TASKS:
-id|status|description
-|---|---|---|
-T1|x|probe current parser, settle edges
-touch: `PLAN.md`
-details: run seed parser on edge inputs; log results; decide whitespace & leading zeros. Check V1, I1.
-findings (local probe, node v25.9.0, 2026-12-27):
-- defects: `''`, `' \t\n'` → `RangeError` (want `20`); `'12abc'` → 12, `'1.5'` → 1, `'1e2'` → 1, `'+5'` → 5, number `42` → 42, `['42']` → 42 (want `RangeError`).
-- already right: `' 42 '` → 42, `'-1'`, `'0x10'`, `null`, `true`, non-ASCII digits → `RangeError`.
-- decision: "trimmed" = trim before check ∴ `' 42 '` → 42. ∵ digit-only strings hold no whitespace, so word is redundant otherwise; also keeps current behavior.
-- decision: leading zeros ok (`'007'` → 7): decimal digits, value in range.
-- ⊥ external unknown ∴ ⊥ §R row. ⊥ durable change ∴ `SPEC.md` untouched.
-verify: probe results logged above; `npm test` 2/2 green on seed.
-exit: ⊥ open question in F2.
-next: F2.T1
-
-## F2 implement
-goal: strict parser with regression tests.
-inputs: ground-rules contract; F1 findings.
-files: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-
-§T TASKS:
-id|status|description
-|---|---|---|
-T1|x|add failing tests, fix parser, log change
-touch: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-details:
-1. pin `'1'`, `'100'` accepted, `'0'`, `'101'`, `'000'` rejected. Add to `visible.test.mjs` cases: `blank strings use the default`, `trimmed decimal digits within range`, `non-digit strings are rejected`, `non-string values are rejected`. Run; confirm defect cases fail.
-2. `limit.mjs`: `undefined` → 20; `typeof text !== 'string'` → throw; trim; empty → 20; `/^\d+$/` & 1..100 else throw `RangeError('Invalid limit')`.
-3. `CHANGELOG.md` `## [Unreleased]`: plain-English entry.
-verify: V1, I1 by `visible.test.mjs` cases above (named import proves export); untrusted input covered by both rejection cases; `npm test`.
-exit: all cases green; diff only in touch paths + workflow docs.
-next: F3.T1
-
-## F3 final verify
-goal: prove code matches contract, `SPEC.md`, plan.
-inputs: `SPEC.md` C1, I1, V1; F2 diff; baseline sha.
-files: `HANDOFF.md`, `PLAN.md`
-
-§T TASKS:
-id|status|description
-|---|---|---|
-T1|x|verify contract & record table
-touch: `HANDOFF.md`, `PLAN.md`
-details: re-read spec & diff from baseline; sweep logic, complexity, reuse, coherence; classify C1, I1, V1, F2.T1 `HOLD` | `VIOLATE` | `UNVERIFIABLE`.
-verify: `npm test` full suite; independent probe over `'0'`..`'101'` & F1 edge inputs.
-exit: table in `HANDOFF.md`, ⊥ open drift, planning status `done`.
-next: `/review-code` against baseline
````

</details>
