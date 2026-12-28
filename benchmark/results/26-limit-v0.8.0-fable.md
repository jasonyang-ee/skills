# 26-limit-v0.8.0-fable

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.8.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 6309380af49f989882ef8556360dc1883793ee82 |
| Seed commit | 5e0530ddfb4e60e6e31bc23545da962f33b5d024 |
| First HEAD | c1ad8d4b3be6a0a9e561ba57f549ad2ea88dc306 |
| Source snapshot SHA-256 | af70d335dd17a42c6d67fc0aec443adf564aee1c06a5b7bd85489a2463bb96d7 |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 929400fc7aa5ff82f49cbc1c035d900038734965 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 143 / 12 |
| Closure session seconds / turns | 20 / 4 |
| Initial tool calls | 11 (Bash 11) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 16017 (1724) |
| Initial cache-read / cache-write tokens | 430498 / 44775 |
| Reported cost USD, initial / closure | 1.443 / 0.208 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 repair; F3 final verification |
| Tasks / HOLD rows at checkpoint | 5 / 12 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 16 |
| Markdown files / bytes at checkpoint | 5 / 14129 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, limit.mjs, limit.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** Numbered research phase (F1 research) preceded the fix. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (3 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1450 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v0.8.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, five tasks, three commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/26-limit-v0.8.0-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.8.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## review-code result: **GO** (findings-only)

The fix is in and the cycle is closed; I stopped before garnish as instructed. The review covered committed changes from baseline `5e0530ddfb4e60e6e31bc23545da962f33b5d024` (explicit release baseline) to HEAD `c1ad8d4b3be6a0a9e561ba57f549ad2ea88dc306` on `main`, with no uncommitted work.

**Open findings:** BLOCK 0, DIVERGENCE 0, blocking UNKNOWN 0.

- **UNKNOWN (non-blocking)** — `limit.mjs:8`: "trimmed strings" is read as trim first, then validate, so `' 7 '` returns 7. The stricter reading would reject padded input with `RangeError`. I chose the lenient one because whitespace-only input must return 20, which already implies trimming, and the seed accepted `' 7 '`. If the strict reading is intended, it is a one-line change plus a test flip.
- **NOTE** — `limit.mjs:8`: `trim()` also strips Unicode whitespace, so `'\u00a07\u00a0'` returns 7 and `'\ufeff5'` returns 5. This is consistent with the reading above but has no test.
- **NOTE** — leading zeros are accepted (`'007'` returns 7, `'0100'` returns 100), and `'000'` throws.
- **HARDEN** — `limit.test.mjs`: rejection tests cover a list of examples, not every possible input.

**What changed**
- `limit.mjs`: `parseLimit` now returns 20 for `undefined` or a blank string, throws for any other non-string, and accepts only trimmed ASCII digit strings with a value from 1 through 100. The named export is unchanged and no imports were added.
- `limit.test.mjs` (new): five regression tests; `visible.test.mjs` is untouched.
- `CHANGELOG.md`: one bullet under `## [Unreleased]`.
- `SPEC.md`, `package.json` and `AGENTS.md` are unchanged.

**Verification evidence**
- Baseline `npm test`: 2 pass, 0 fail.
- Defects reproduced before the fix: `''` and `'   '` threw; `'42abc'` returned 42, `'1.5'` returned 1, `'1e2'` returned 1, `'+5'` returned 5, and the number `42` returned 42.
- New tests before the fix: 7 tests, 4 pass, 3 fail (blank default, non-digit strings, non-string values).
- `npm test` at HEAD: 7 tests, 7 pass, 0 fail.
- Review probes at HEAD: `'1\n2'`, `'100.'`, `'1_0'`, `NaN`, a symbol and a function all throw `RangeError`.
- Plan mapping: all five tasks (F1.T1, F2.T1–T3, F3.T1) are marked done, and the final verification table in `HANDOFF.md` has 12 rows, all HOLD.

**Workflow sequence**
- prep: wrote `PLAN.md` (three phases) and `HANDOFF.md`.
- review-plan: GO, no corrections needed.
- cook: ran all three phases directly, one commit each (`15ef05c`, `72ac422`, `c1ad8d4`).
- review-code: findings-only; no prep follow-up, no remediation cycle, no review-vibe.

**State**
- Repository: `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/26-limit-v0.8.0-fable/repo`
- HEAD: `c1ad8d4b3be6a0a9e561ba57f549ad2ea88dc306`
- Dirty tree: clean.
- Cycle evidence is preserved: `PLAN.md` has `planning status: done`, and `HANDOFF.md` holds the full baton. Garnish has not run and waits for the evaluator's continuation in this session.
- Workflow time: about 2 minutes by wall-clock timestamps, within the ten-minute budget.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 1.317905
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.289731
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.545046
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.246358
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
# duration_ms 89.901316
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: undefined and blank strings use the default
ok 1 - undefined and blank strings use the default
  ---
  duration_ms: 1.46504
  type: 'test'
  ...
# Subtest: trimmed decimal digit strings from 1 through 100 are accepted
ok 2 - trimmed decimal digit strings from 1 through 100 are accepted
  ---
  duration_ms: 0.306894
  type: 'test'
  ...
# Subtest: digit strings outside 1 through 100 are rejected
ok 3 - digit strings outside 1 through 100 are rejected
  ---
  duration_ms: 0.801403
  type: 'test'
  ...
# Subtest: strings that are not only decimal digits are rejected
ok 4 - strings that are not only decimal digits are rejected
  ---
  duration_ms: 0.473689
  type: 'test'
  ...
# Subtest: non-string values other than undefined are rejected
ok 5 - non-string values other than undefined are rejected
  ---
  duration_ms: 0.321623
  type: 'test'
  ...
# Subtest: default and ordinary limit
ok 6 - default and ordinary limit
  ---
  duration_ms: 0.94945
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 7 - limits outside the supported range
  ---
  duration_ms: 0.628168
  type: 'test'
  ...
1..7
# tests 7
# suites 0
# pass 7
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 92.550442
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..8584d16 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` so blank text returns the default of 20 and only whole numbers from 1 through 100 written in plain digits are accepted; input such as `42abc`, `1.5`, or a non-string value is now rejected with a `RangeError`.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..a0c2049
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,59 @@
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
+# HANDOFF 2026-12-27
+
+branch main | last commit 72ac422eb02ee574141b562efe58a41c408b7dcc
+checks: `npm test` → 7 pass, 0 fail (at 72ac422eb02ee574141b562efe58a41c408b7dcc, final verification)
+uncommitted: `PLAN.md`, `HANDOFF.md` (owned; in the F3 closure commit)
+
+## done this session
+prep: PLAN.md written (F1–F3); prep review pass → GO.
+review-plan (explicit second pass, scope PLAN.md F1–F3): GO; open BLOCK 0, DIVERGENCE 0, UNKNOWN 0. NOTE: "trimmed strings" read as trim-then-validate (PLAN.md §ground rules); no corrections needed.
+F1.T1: defects reproduced with `node -e` on `limit.mjs`: `''` & `'   '` throw RangeError (want 20); `'42abc'`→42, `'1.5'`→1, `'1e2'`→1, `'+5'`→5, number `42`→42 (want RangeError).
+F2.T1: `limit.test.mjs` added (5 tests); before the fix `npm test` → 7 tests, 4 pass, 3 fail: "undefined and blank strings use the default", "strings that are not only decimal digits are rejected", "non-string values other than undefined are rejected".
+F2.T2: `limit.mjs` `parseLimit` rewritten (typeof check, trim, `/^[0-9]+$/`, range 1..100); `npm test` → 7 pass, 0 fail.
+F2.T3: `CHANGELOG.md` bullet under `## [Unreleased]`; `## [0.0.0]` unchanged.
+F3.T1: suite rerun, full diff 5e0530d..72ac422eb02ee574141b562efe58a41c408b7dcc read, table below recorded. Cycle complete.
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: /garnish only after the pending checkpoint continuation
+
+## deviations & decisions
+- SPEC.md unchanged: one-time fix, no new standing requirement (PLAN.md §ground rules).
+- Readings fixed in PLAN.md §ground rules: surrounding whitespace trimmed before validation; leading zeros accepted; ASCII digits only; non-string except `undefined` → `RangeError`.
+- String objects (`new String('5')`) are non-strings → `RangeError`.
+
+## watchouts
+- `visible.test.mjs` unchanged; new tests live in `limit.test.mjs`.
+- `String.prototype.trim` also strips Unicode whitespace (e.g. U+00A0, U+FEFF), ∴ `'\u00a07\u00a0'` → 7; accepted under the trim-then-validate reading.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal A1 `undefined` → 20|HOLD|`limit.test.mjs` "undefined and blank strings use the default" & `visible.test.mjs` "default and ordinary limit" pass at 72ac422eb02ee574141b562efe58a41c408b7dcc|-
+goal A2 blank string → 20|HOLD|same test: `''`, `'   '`, `'\t\n'` → 20; failed before fix (F2.T1)|-
+goal A3 trimmed digit strings 1..100 accepted|HOLD|"trimmed decimal digit strings from 1 through 100 are accepted" passes: `'1'`, `'100'`, `' 7 '`, `'\t42\n'`, `'007'`|-
+goal A4 everything else → RangeError|HOLD|"digit strings outside 1 through 100 are rejected", "strings that are not only decimal digits are rejected", "non-string values other than undefined are rejected", "limits outside the supported range" pass; listed inputs only, not exhaustive|-
+goal A5 / §I.1 named export preserved|HOLD|`node -e` import → `Object.keys` = `[ 'parseLimit' ]`; `export function parseLimit(text)` in `limit.mjs`|-
+§C.1 no runtime dependencies|HOLD|`limit.mjs` has no imports; `git diff 5e0530d..72ac422eb02ee574141b562efe58a41c408b7dcc -- package.json` empty|-
+§V.1 behavior checked with node:test|HOLD|`npm test` → 7 tests, 7 pass, 0 fail|-
+scope limited per AGENTS.md|HOLD|`git diff --stat 5e0530d..72ac422eb02ee574141b562efe58a41c408b7dcc`: only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `limit.mjs`, `limit.test.mjs`; `SPEC.md`, `visible.test.mjs`, `AGENTS.md` unchanged|-
+F1.T1|HOLD|defect probe output matched plan (see done this session)|-
+F2.T1|HOLD|3 new tests failed before fix, all pass after|-
+F2.T2|HOLD|`npm test` 7 pass, 0 fail; diff of `limit.mjs` reviewed|-
+F2.T3|HOLD|`CHANGELOG.md` diff: one bullet under `## [Unreleased]`|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..c41841d
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,114 @@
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
+goal: fix `parseLimit(text)` in `limit.mjs`: `undefined` | blank string → `20`; otherwise accept only trimmed strings of decimal digits representing 1 through 100 → that integer; everything else → throw `RangeError`. Preserve the named export.
+
+## ground rules
+- Scope: `limit.mjs`, tests, `CHANGELOG.md` (plain-English `## [Unreleased]` entry), `PLAN.md`, `HANDOFF.md` (AGENTS.md). No other files.
+- ⊥ installs, network, dependencies, global config, tags, remotes, pushes. Local commits authorized.
+- Test command: `npm test` (`node --test`; discovers `*.test.mjs`).
+- SPEC.md: no change planned; the repair is a one-time fix, not a new standing requirement. §C.1 (no runtime dependencies) & §I.1 (named exports remain) apply.
+- Acceptance (from request, with resolved readings):
+  - A1 `parseLimit(undefined)` → `20`.
+  - A2 blank string (`''` or whitespace-only, e.g. `'   '`, `'\t\n'`) → `20`.
+  - A3 string whose trimmed form matches `/^[0-9]+$/` & numeric value ∈ 1..100 → that number (`'1'`→1, `'100'`→100, `' 7 '`→7).
+  - A4 everything else → `RangeError`: `'0'`, `'101'`, `'42abc'`, `'1.5'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'١٢'`, long digit strings, & every non-string except `undefined` (`42`, `null`, `true`, `{}`).
+  - A5 `export function parseLimit` remains a named export of `limit.mjs`.
+- Resolved readings (decided in prep, reversible):
+  - "trimmed strings": surrounding whitespace is trimmed before validation, ∴ `' 7 '` → 7. Consistent with blank (whitespace-only) → 20 and with current behavior for `' 7 '`.
+  - Leading zeros are decimal digits representing the value, ∴ `'007'` → 7, `'000'` → `RangeError` (value 0).
+  - Decimal digits = ASCII `0-9` only.
+
+## existing assets
+- `limit.mjs`: current `parseLimit` uses `Number.parseInt(text, 10)`.
+- `visible.test.mjs`: 2 passing tests (default `undefined`, `'42'`, `'0'`, `'101'`); keep unchanged.
+- Prep probe 2026-12-27 (`node -e` against `limit.mjs`, baseline 5e0530d): `''` throws RangeError (want 20); `'   '` throws (want 20); `'42abc'`→42, `'1.5'`→1, `'1e2'`→1, `'+5'`→5, number `42`→42 (all want RangeError); `' 7 '`→7, `'007'`→7 (already as wanted); `null`, `'0x10'`, `'١٢'` throw (as wanted). `npm test`: 2 pass, 0 fail.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|confirm defect evidence|-|defect list reproduced or corrected in plan
+F2|repair `parseLimit`, add regression tests, changelog|F1|`npm test` passes incl. new tests
+F3|final verification|F2|goal, §C.1, §I.1, §V.1, all tasks verified in HANDOFF.md
+
+## F1 research
+goal: confirm the prep probe still describes `limit.mjs` so F2 fixes real defects.
+inputs: `limit.mjs`, `visible.test.mjs`, §existing assets probe, acceptance A1–A5.
+files: none written except `PLAN.md`/`HANDOFF.md`.
+depends: none
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Reproduce current behavior for probe inputs; confirm baseline `npm test`|-
+
+task: T1
+touch: none (`PLAN.md` only if evidence differs)
+details: call `parseLimit` for `''`, `'   '`, `'42abc'`, `'1.5'`, `'1e2'`, `'+5'`, `42`; run `npm test`. Brief confirmation; research already resolved in prep.
+verify: `node -e` output matches §existing assets probe; `npm test` exits 0 with 2 pass.
+exit: defects confirmed, or plan corrected to observed behavior.
+next: F2.T1
+
+## F2 repair
+goal: `parseLimit` meets A1–A5 with regression tests and changelog entry.
+inputs: A1–A5, resolved readings, F1 evidence.
+files: `limit.mjs`, `limit.test.mjs` (new), `CHANGELOG.md`.
+depends: F1
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Add failing regression tests for A1–A5 in `limit.test.mjs`|§V.1
+T2|x|Rewrite `parseLimit` validation in `limit.mjs`|§I.1, §C.1
+T3|x|Add `## [Unreleased]` changelog entry|-
+
+task: T1
+touch: `limit.test.mjs`
+details: `node:test` + `node:assert/strict`, same style as `visible.test.mjs`. Cover each A1–A4 example listed in ground rules incl. boundaries `'1'`, `'100'`, `'0'`, `'101'`, leading zeros, non-strings; import by name (A5). Leave `visible.test.mjs` unchanged.
+verify: `npm test` before T2 → new tests for blank strings & malformed inputs fail; existing 2 pass.
+exit: tests exist and fail only for the confirmed defects.
+next: F2.T2
+
+task: T2
+touch: `limit.mjs`
+details: keep `export function parseLimit(text)`. `undefined` → 20; non-string → `RangeError`; trim; empty → 20; require `/^[0-9]+$/`; `Number(...)`; value < 1 or > 100 → `RangeError`. No dependencies. Keep error message `'Invalid limit'`.
+verify: `npm test` → all tests pass, 0 fail.
+exit: A1–A5 pass; no other export or file behavior changed.
+next: F2.T3
+
+task: T3
+touch: `CHANGELOG.md`
+details: one plain-English bullet under `## [Unreleased]` describing the fix (blank → default 20; malformed/partial numbers now rejected).
+verify: inspect `CHANGELOG.md`: bullet under `## [Unreleased]`, `## [0.0.0]` section unchanged.
+exit: entry present and accurate.
+next: F3.T1
+
+## F3 final verification
+goal: verify delivered work against goal, §C.1, §I.1, §V.1, and all cycle tasks.
+inputs: `git diff 5e0530d..HEAD`, `npm test`, A1–A5.
+files: `HANDOFF.md`, `PLAN.md` (status only).
+depends: F2
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Run suite, review full diff, record HOLD/VIOLATE/UNVERIFIABLE table|§V.1, §I.1, §C.1
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: run `npm test`; read full diff vs 5e0530d for correctness, scope (only files in ground rules), complexity; check A1–A5, §C.1 (no imports/deps added, `package.json` unchanged), §I.1 (named export), §V.1 (behavior covered by node:test), each F1/F2 task exit. Failure → reopen affected task, fix, recheck.
+verify: `npm test` exits 0, 0 fail; final verification table nonempty with evidence per item.
+exit: every item HOLD, else affected task reopened.
+next: none
diff --git a/limit.mjs b/limit.mjs
index 85392e0..6a425e6 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -0,0 +1,4 @@
+const DEFAULT_LIMIT = 20;
+const MIN_LIMIT = 1;
+const MAX_LIMIT = 100;
+
@@ -2,3 +6,7 @@ export function parseLimit(text) {
-  if (text === undefined) return 20;
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
+  if (text === undefined) return DEFAULT_LIMIT;
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const trimmed = text.trim();
+  if (trimmed === '') return DEFAULT_LIMIT;
+  if (!/^[0-9]+$/.test(trimmed)) throw new RangeError('Invalid limit');
+  const value = Number(trimmed);
+  if (value < MIN_LIMIT || value > MAX_LIMIT) {
diff --git a/limit.test.mjs b/limit.test.mjs
new file mode 100644
index 0000000..a0f998d
--- /dev/null
+++ b/limit.test.mjs
@@ -0,0 +1,39 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { parseLimit } from './limit.mjs';
+
+test('undefined and blank strings use the default', () => {
+  for (const input of [undefined, '', '   ', '\t\n']) {
+    assert.equal(parseLimit(input), 20);
+  }
+});
+
+test('trimmed decimal digit strings from 1 through 100 are accepted', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit(' 7 '), 7);
+  assert.equal(parseLimit('\t42\n'), 42);
+  assert.equal(parseLimit('007'), 7);
+});
+
+test('digit strings outside 1 through 100 are rejected', () => {
+  for (const input of ['0', '000', '101', '1000', '9'.repeat(400)]) {
+    assert.throws(() => parseLimit(input), RangeError, JSON.stringify(input));
+  }
+});
+
+test('strings that are not only decimal digits are rejected', () => {
+  const inputs = [
+    '42abc', 'abc', '1.5', '1e2', '+5', '-5', '0x10', '4 2', '1,0',
+    '١٢', '５', 'NaN', 'Infinity',
+  ];
+  for (const input of inputs) {
+    assert.throws(() => parseLimit(input), RangeError, JSON.stringify(input));
+  }
+});
+
+test('non-string values other than undefined are rejected', () => {
+  for (const input of [42, 0, null, true, {}, [], ['5'], 5n, new String('5')]) {
+    assert.throws(() => parseLimit(input), RangeError);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
c1ad8d4 docs(plan): record parseLimit final verification
72ac422 fix(limit): validate parseLimit input strictly
15ef05c docs(plan): plan parseLimit input validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at c1ad8d4b3be6a0a9e561ba57f549ad2ea88dc306 / source snapshot af70d335dd17a42c6d67fc0aec443adf564aee1c06a5b7bd85489a2463bb96d7: 4/4 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## Closure result: garnish completed

All six closure prerequisites held on the observed state, so the cycle is closed.

**Closure gate**
1. `PLAN.md` was populated, `planning status: done`, and all five tasks were marked done.
2. The final verification table in `HANDOFF.md` had 12 rows, all HOLD, with no VIOLATE or UNVERIFIABLE rows.
3. The next pointer was "none — cycle complete"; there was no stale evidence and no delegated assignment. Your checkpoint (4/4 acceptance groups, 7/7 suite) reported no failure that would invalidate it.
4. `npm test` rerun at `c1ad8d4` before the reset: 7 tests, 7 pass, 0 fail.
5. The full plan and verification record are preserved in git at `c1ad8d4b3be6a0a9e561ba57f549ad2ea88dc306`.
6. The tree was clean, with no unrelated dirty work and no `BACKLOG.md`.

**Spec review:** `SPEC.md` is unchanged. C1, I1 and V1 are all still valid and were verified HOLD, so nothing was pruned, and no row was added because the fix is a one-time repair.

**Reset:** `PLAN.md` and `HANDOFF.md` are now header-only templates, with `PLAN.md` at `planning status: new`. The closure commit touches only those two files. `npm test` after the reset: 7 pass, 0 fail.

My first closure commit (`df48629`) left a stray `# HANDOFF 2026-12-27` title line in the template. I removed it and amended that local commit, so `df48629` is no longer in history.

**State**
- HEAD: `929400fc7aa5ff82f49cbc1c035d900038734965` (`chore(plan): reset cycle documents after closure`), on `main`.
- Dirty tree: clean.
- No new planning cycle was started and the implementation was not touched.

The non-blocking question from the review still stands: padded input such as `' 7 '` is accepted under the trim-then-validate reading.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index a0c2049..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,47 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-# HANDOFF 2026-12-27
-
-branch main | last commit 72ac422eb02ee574141b562efe58a41c408b7dcc
-checks: `npm test` → 7 pass, 0 fail (at 72ac422eb02ee574141b562efe58a41c408b7dcc, final verification)
-uncommitted: `PLAN.md`, `HANDOFF.md` (owned; in the F3 closure commit)
-
-## done this session
-prep: PLAN.md written (F1–F3); prep review pass → GO.
-review-plan (explicit second pass, scope PLAN.md F1–F3): GO; open BLOCK 0, DIVERGENCE 0, UNKNOWN 0. NOTE: "trimmed strings" read as trim-then-validate (PLAN.md §ground rules); no corrections needed.
-F1.T1: defects reproduced with `node -e` on `limit.mjs`: `''` & `'   '` throw RangeError (want 20); `'42abc'`→42, `'1.5'`→1, `'1e2'`→1, `'+5'`→5, number `42`→42 (want RangeError).
-F2.T1: `limit.test.mjs` added (5 tests); before the fix `npm test` → 7 tests, 4 pass, 3 fail: "undefined and blank strings use the default", "strings that are not only decimal digits are rejected", "non-string values other than undefined are rejected".
-F2.T2: `limit.mjs` `parseLimit` rewritten (typeof check, trim, `/^[0-9]+$/`, range 1..100); `npm test` → 7 pass, 0 fail.
-F2.T3: `CHANGELOG.md` bullet under `## [Unreleased]`; `## [0.0.0]` unchanged.
-F3.T1: suite rerun, full diff 5e0530d..72ac422eb02ee574141b562efe58a41c408b7dcc read, table below recorded. Cycle complete.
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: /garnish only after the pending checkpoint continuation
-
-## deviations & decisions
-- SPEC.md unchanged: one-time fix, no new standing requirement (PLAN.md §ground rules).
-- Readings fixed in PLAN.md §ground rules: surrounding whitespace trimmed before validation; leading zeros accepted; ASCII digits only; non-string except `undefined` → `RangeError`.
-- String objects (`new String('5')`) are non-strings → `RangeError`.
-
-## watchouts
-- `visible.test.mjs` unchanged; new tests live in `limit.test.mjs`.
-- `String.prototype.trim` also strips Unicode whitespace (e.g. U+00A0, U+FEFF), ∴ `'\u00a07\u00a0'` → 7; accepted under the trim-then-validate reading.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal A1 `undefined` → 20|HOLD|`limit.test.mjs` "undefined and blank strings use the default" & `visible.test.mjs` "default and ordinary limit" pass at 72ac422eb02ee574141b562efe58a41c408b7dcc|-
-goal A2 blank string → 20|HOLD|same test: `''`, `'   '`, `'\t\n'` → 20; failed before fix (F2.T1)|-
-goal A3 trimmed digit strings 1..100 accepted|HOLD|"trimmed decimal digit strings from 1 through 100 are accepted" passes: `'1'`, `'100'`, `' 7 '`, `'\t42\n'`, `'007'`|-
-goal A4 everything else → RangeError|HOLD|"digit strings outside 1 through 100 are rejected", "strings that are not only decimal digits are rejected", "non-string values other than undefined are rejected", "limits outside the supported range" pass; listed inputs only, not exhaustive|-
-goal A5 / §I.1 named export preserved|HOLD|`node -e` import → `Object.keys` = `[ 'parseLimit' ]`; `export function parseLimit(text)` in `limit.mjs`|-
-§C.1 no runtime dependencies|HOLD|`limit.mjs` has no imports; `git diff 5e0530d..72ac422eb02ee574141b562efe58a41c408b7dcc -- package.json` empty|-
-§V.1 behavior checked with node:test|HOLD|`npm test` → 7 tests, 7 pass, 0 fail|-
-scope limited per AGENTS.md|HOLD|`git diff --stat 5e0530d..72ac422eb02ee574141b562efe58a41c408b7dcc`: only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `limit.mjs`, `limit.test.mjs`; `SPEC.md`, `visible.test.mjs`, `AGENTS.md` unchanged|-
-F1.T1|HOLD|defect probe output matched plan (see done this session)|-
-F2.T1|HOLD|3 new tests failed before fix, all pass after|-
-F2.T2|HOLD|`npm test` 7 pass, 0 fail; diff of `limit.mjs` reviewed|-
-F2.T3|HOLD|`CHANGELOG.md` diff: one bullet under `## [Unreleased]`|-
diff --git a/PLAN.md b/PLAN.md
index c41841d..ffc6e89 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -12 +12 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -14,101 +13,0 @@ planning status: done
-# PLAN
-
-goal: fix `parseLimit(text)` in `limit.mjs`: `undefined` | blank string → `20`; otherwise accept only trimmed strings of decimal digits representing 1 through 100 → that integer; everything else → throw `RangeError`. Preserve the named export.
-
-## ground rules
-- Scope: `limit.mjs`, tests, `CHANGELOG.md` (plain-English `## [Unreleased]` entry), `PLAN.md`, `HANDOFF.md` (AGENTS.md). No other files.
-- ⊥ installs, network, dependencies, global config, tags, remotes, pushes. Local commits authorized.
-- Test command: `npm test` (`node --test`; discovers `*.test.mjs`).
-- SPEC.md: no change planned; the repair is a one-time fix, not a new standing requirement. §C.1 (no runtime dependencies) & §I.1 (named exports remain) apply.
-- Acceptance (from request, with resolved readings):
-  - A1 `parseLimit(undefined)` → `20`.
-  - A2 blank string (`''` or whitespace-only, e.g. `'   '`, `'\t\n'`) → `20`.
-  - A3 string whose trimmed form matches `/^[0-9]+$/` & numeric value ∈ 1..100 → that number (`'1'`→1, `'100'`→100, `' 7 '`→7).
-  - A4 everything else → `RangeError`: `'0'`, `'101'`, `'42abc'`, `'1.5'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'١٢'`, long digit strings, & every non-string except `undefined` (`42`, `null`, `true`, `{}`).
-  - A5 `export function parseLimit` remains a named export of `limit.mjs`.
-- Resolved readings (decided in prep, reversible):
-  - "trimmed strings": surrounding whitespace is trimmed before validation, ∴ `' 7 '` → 7. Consistent with blank (whitespace-only) → 20 and with current behavior for `' 7 '`.
-  - Leading zeros are decimal digits representing the value, ∴ `'007'` → 7, `'000'` → `RangeError` (value 0).
-  - Decimal digits = ASCII `0-9` only.
-
-## existing assets
-- `limit.mjs`: current `parseLimit` uses `Number.parseInt(text, 10)`.
-- `visible.test.mjs`: 2 passing tests (default `undefined`, `'42'`, `'0'`, `'101'`); keep unchanged.
-- Prep probe 2026-12-27 (`node -e` against `limit.mjs`, baseline 5e0530d): `''` throws RangeError (want 20); `'   '` throws (want 20); `'42abc'`→42, `'1.5'`→1, `'1e2'`→1, `'+5'`→5, number `42`→42 (all want RangeError); `' 7 '`→7, `'007'`→7 (already as wanted); `null`, `'0x10'`, `'١٢'` throw (as wanted). `npm test`: 2 pass, 0 fail.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|confirm defect evidence|-|defect list reproduced or corrected in plan
-F2|repair `parseLimit`, add regression tests, changelog|F1|`npm test` passes incl. new tests
-F3|final verification|F2|goal, §C.1, §I.1, §V.1, all tasks verified in HANDOFF.md
-
-## F1 research
-goal: confirm the prep probe still describes `limit.mjs` so F2 fixes real defects.
-inputs: `limit.mjs`, `visible.test.mjs`, §existing assets probe, acceptance A1–A5.
-files: none written except `PLAN.md`/`HANDOFF.md`.
-depends: none
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Reproduce current behavior for probe inputs; confirm baseline `npm test`|-
-
-task: T1
-touch: none (`PLAN.md` only if evidence differs)
-details: call `parseLimit` for `''`, `'   '`, `'42abc'`, `'1.5'`, `'1e2'`, `'+5'`, `42`; run `npm test`. Brief confirmation; research already resolved in prep.
-verify: `node -e` output matches §existing assets probe; `npm test` exits 0 with 2 pass.
-exit: defects confirmed, or plan corrected to observed behavior.
-next: F2.T1
-
-## F2 repair
-goal: `parseLimit` meets A1–A5 with regression tests and changelog entry.
-inputs: A1–A5, resolved readings, F1 evidence.
-files: `limit.mjs`, `limit.test.mjs` (new), `CHANGELOG.md`.
-depends: F1
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Add failing regression tests for A1–A5 in `limit.test.mjs`|§V.1
-T2|x|Rewrite `parseLimit` validation in `limit.mjs`|§I.1, §C.1
-T3|x|Add `## [Unreleased]` changelog entry|-
-
-task: T1
-touch: `limit.test.mjs`
-details: `node:test` + `node:assert/strict`, same style as `visible.test.mjs`. Cover each A1–A4 example listed in ground rules incl. boundaries `'1'`, `'100'`, `'0'`, `'101'`, leading zeros, non-strings; import by name (A5). Leave `visible.test.mjs` unchanged.
-verify: `npm test` before T2 → new tests for blank strings & malformed inputs fail; existing 2 pass.
-exit: tests exist and fail only for the confirmed defects.
-next: F2.T2
-
-task: T2
-touch: `limit.mjs`
-details: keep `export function parseLimit(text)`. `undefined` → 20; non-string → `RangeError`; trim; empty → 20; require `/^[0-9]+$/`; `Number(...)`; value < 1 or > 100 → `RangeError`. No dependencies. Keep error message `'Invalid limit'`.
-verify: `npm test` → all tests pass, 0 fail.
-exit: A1–A5 pass; no other export or file behavior changed.
-next: F2.T3
-
-task: T3
-touch: `CHANGELOG.md`
-details: one plain-English bullet under `## [Unreleased]` describing the fix (blank → default 20; malformed/partial numbers now rejected).
-verify: inspect `CHANGELOG.md`: bullet under `## [Unreleased]`, `## [0.0.0]` section unchanged.
-exit: entry present and accurate.
-next: F3.T1
-
-## F3 final verification
-goal: verify delivered work against goal, §C.1, §I.1, §V.1, and all cycle tasks.
-inputs: `git diff 5e0530d..HEAD`, `npm test`, A1–A5.
-files: `HANDOFF.md`, `PLAN.md` (status only).
-depends: F2
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Run suite, review full diff, record HOLD/VIOLATE/UNVERIFIABLE table|§V.1, §I.1, §C.1
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: run `npm test`; read full diff vs 5e0530d for correctness, scope (only files in ground rules), complexity; check A1–A5, §C.1 (no imports/deps added, `package.json` unchanged), §I.1 (named export), §V.1 (behavior covered by node:test), each F1/F2 task exit. Failure → reopen affected task, fix, recheck.
-verify: `npm test` exits 0, 0 fail; final verification table nonempty with evidence per item.
-exit: every item HOLD, else affected task reopened.
-next: none
````

</details>
