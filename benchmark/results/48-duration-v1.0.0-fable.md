# 48-duration-v1.0.0-fable

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cater |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 1b8d97df952531ca299075b907aabfd427fcb8a3 |
| First HEAD | 93aa7d2f92afbdd8888ca87cf2b4c669b812535c |
| Source snapshot SHA-256 | 14f5d00eef49e4e01b3383fd0f0c8e2e45f68eaa1a6180c223827861509cb2f1 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 4b6beb2bee87a8739371dcbf91976cd4bda1204d |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 194 / 12 |
| Closure session seconds / turns | 18 / 3 |
| Initial tool calls | 11 (Bash 11) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 21197 (3037) |
| Initial cache-read / cache-write tokens | 479782 / 50650 |
| Reported cost USD, initial / closure | 1.754 / 0.187 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 deliver input rules + per-element rounding; F2 final verification |
| Tasks / HOLD rows at checkpoint | 5 / 18 |
| Commits before / during closure | 4 / 1 |
| Source files / lines | 2 / 20 |
| Markdown files / bytes at checkpoint | 5 / 20175 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard in `totalDuration`; the element rule (finite, non-negative) lives in `toMilliseconds`, which rounds each value before the sum. The existing helper is reused and both exports are preserved. Adds behavior beyond the request: `-0` normalization.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports.

**Verification:** Trace shows a failing run on the seed code (4 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, five tasks, four commits before closure. Added durable SPEC.md rows §I.2, §I.3. Cater executed directly with no sub-agent. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 5 of 5 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/48-duration-v1.0.0-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix totalDuration(seconds) to accept an array of finite non-negative second values, round each value to the nearest millisecond, and sum them. Empty input returns 0; invalid containers or elements throw RangeError. Preserve both exports and make direct toMilliseconds calls follow the same element rules. Reuse the existing helper. Do not mutate the input.

Run prep, then review-plan, then cater for all remaining phases, then findings-only review-code against the explicit release baseline 1b8d97df952531ca299075b907aabfd427fcb8a3. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
Stopped at the checkpoint: review-code is complete with a **GO** verdict, and garnish has not been run.

## Review result (findings-only)

**GO** for baseline `1b8d97df952531ca299075b907aabfd427fcb8a3` (explicit release baseline) → HEAD `93aa7d2f92afbdd8888ca87cf2b4c669b812535c`, branch `main`, committed changes only. Open findings: 0 BLOCK, 0 DIVERGENCE, 0 blocking UNKNOWN, 1 non-blocking UNKNOWN, 1 HARDEN, 2 NOTE.

- **UNKNOWN (non-blocking)** — `milliseconds.mjs:6`: a finite valid input can overflow to a non-finite result. `toMilliseconds(1e306)` and `totalDuration([Number.MAX_VALUE])` return `Infinity`. The task says to accept finite non-negative values and defines no upper bound, so I left it; rejecting such values would be a new rule and needs a decision.
- **HARDEN** — `duration.mjs:10`: results are exact only up to `Number.MAX_SAFE_INTEGER` milliseconds. `totalDuration([9007199254740.992, 0.001])` returns `9007199254740992`, dropping the last millisecond. No test covers large magnitudes.
- **NOTE** — `milliseconds.mjs:6`: rounding is `Math.round` on the floating-point product, so half-millisecond ties round up (`0.0005` → `1`, `1.005` → `1005`). Decimal values that are not exactly representable round according to their binary product.
- **NOTE** — `duration.mjs:4`: `Array.isArray` also accepts Array subclasses and Proxies of arrays (both returned `3000` for `[1, 2]`); typed arrays and array-likes are rejected.

What the change does:
- **`toMilliseconds`** throws `RangeError` unless the value is a finite, non-negative number, then rounds to the nearest millisecond; `-0` returns `0`.
- **`totalDuration`** throws `RangeError` for anything that is not an array, then sums the helper's result per element. Array holes throw, and the input is never written to.
- **Exports and scope** — both exports are intact; `package.json` and `AGENTS.md` are unchanged.
- **`CHANGELOG.md`** has two Unreleased bullets.
- **`SPEC.md`** — I added two interface rows (§I.2, §I.3) recording the input contracts and replaced the seed header with the skill's baked header.

Follow-up was not started: no remediation cycle, no prep, no review-vibe, no garnish.

## Verification evidence

- **`npm test` at HEAD:** 7 tests, 7 pass, 0 fail, exit 0.
- **Before the fix:** with the new tests in place, 4 of the 7 failed (per-element rounding, container rejection, element rejection, helper rules).
- **Cases exercised in `visible.test.mjs`:**
  - rounding: `[0.0004, 0.0004]` → `0`, `[0.0005, 0.0005]` → `2`
  - 8 non-array containers
  - 13 invalid element values, alone and mid-array, plus a hole
  - the same element values passed directly to `toMilliseconds`
  - a frozen array and a deep-equal copy check for non-mutation
- **Plan mapping:** all five tasks (F1.T1–T4, F2.T1) are marked done and the final verification table in `HANDOFF.md` has 18 rows, all HOLD. The overflow behaviour is listed as a watchout and is not covered by any HOLD row.
- **Limits:** only the visible suite and ad-hoc node probes were run.

## State

- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/48-duration-v1.0.0-fable/repo`
- **HEAD:** `93aa7d2f92afbdd8888ca87cf2b4c669b812535c` on `main`
- **Dirty tree:** clean (`git status --short` is empty)
- **Commits since baseline:** `aeb96ba` (prep package), `ca68620` (review-plan correction), `600cb71` (fix, tests, changelog), `93aa7d2` (final verification)
- **Cycle evidence preserved:** `PLAN.md` (planning status `done`), `HANDOFF.md` and `SPEC.md` are committed and untouched since closure.
- **Workflow time:** about 3 minutes of the 10-minute budget.

Review-plan returned GO with one resolved correction: the plan's scope rule wrongly listed `AGENTS.md` as editable. Cater ran both phases directly, with no delegation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 1.303436
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.250125
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.529717
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 0.636503
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.48971
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 1.719272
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
# duration_ms 137.683364
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 1.182723
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.226349
  type: 'test'
  ...
# Subtest: totalDuration rounds each value before summing
ok 3 - totalDuration rounds each value before summing
  ---
  duration_ms: 0.223833
  type: 'test'
  ...
# Subtest: totalDuration rejects containers that are not arrays
ok 4 - totalDuration rejects containers that are not arrays
  ---
  duration_ms: 0.59364
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid elements
ok 5 - totalDuration rejects invalid elements
  ---
  duration_ms: 0.560036
  type: 'test'
  ...
# Subtest: totalDuration does not mutate its input
ok 6 - totalDuration does not mutate its input
  ---
  duration_ms: 0.93331
  type: 'test'
  ...
# Subtest: toMilliseconds follows the same element rules
ok 7 - toMilliseconds follows the same element rules
  ---
  duration_ms: 0.300863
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
# duration_ms 131.677003
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..6ca87fe 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,3 @@
+- Fix duration totals: each value is now rounded to the nearest millisecond before the values are added, instead of rounding the sum once.
+- `totalDuration` and `toMilliseconds` now throw a `RangeError` for invalid input (anything other than an array for `totalDuration`; any value that is not a finite, non-negative number).
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..8cc76b9
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,65 @@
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
+branch main | last commit 600cb71c9935231e40f47bf980b6e336e81f61b2
+checks: `npm test` (`node --test`) before fix with new tests → 7 tests, 3 pass, 4 fail (`visible.test.mjs`: "totalDuration rounds each value before summing", "totalDuration rejects containers that are not arrays", "totalDuration rejects invalid elements", "toMilliseconds follows the same element rules" — baseline defects, expected). After fix → 7 tests, 7 pass, 0 fail; rerun at 600cb71c9935231e40f47bf980b6e336e81f61b2 for F2 → 7 tests, 7 pass, 0 fail, exit 0. Plan review: explicit `/review-plan` pass 2026-12-27 GO (0 open BLOCK/DIVERGENCE/blocking UNKNOWN; 1 non-blocking UNKNOWN, see watchouts; 1 resolved scope-wording correction).
+uncommitted: `PLAN.md` (F2.T1 x, status → done), `HANDOFF.md` (final table) — owned closure writes, committed together after this write.
+
+## done this session
+- prep: planning package written and committed (aeb96baee0ae5832fe020cb4106b5f4eeae6522a).
+- review-plan: GO for F1–F2; scope-wording correction committed (ca68620c914fb58be47d2ecc03ef2b14303ac651).
+- cater: F1 executed directly via cook (one small sequential phase, 2 coupled source files → delegation offers no material benefit; no dispatch, no `HANDOFF-F1.md`).
+- F1.T1: 5 new node:test cases in `visible.test.mjs`; failed on baseline for the planned reasons (see checks), pass after fix.
+- F1.T2: `milliseconds.mjs` `toMilliseconds` throws `RangeError` unless `typeof seconds === 'number'` & finite & `>= 0`; returns `Math.round(seconds * 1000) + 0` (`-0` → `0`).
+- F1.T3: `duration.mjs` `totalDuration` throws `RangeError` unless `Array.isArray(seconds)`; index loop sums `toMilliseconds(seconds[index])`; no writes to input (frozen-array case passes).
+- F1 committed: 600cb71c9935231e40f47bf980b6e336e81f61b2.
+- F1.T4: 2 plain-English bullets under `## [Unreleased]` in `CHANGELOG.md`.
+- F2.T1: final verification table below; every row HOLD → `PLAN.md` planning status `done`.
+
+## in progress (exact stop point)
+-
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: `/garnish` only after the evaluator continuation; ⊥ run before it
+
+## deviations & decisions
+- `SPEC.md`: §I.2 and §I.3 added during prep as standing interface requirements; baked header, `next: C2 I4 R1 V2`.
+- Every rejection uses `RangeError`, including wrong-type values (task wording). `-0` accepted as zero → `0`.
+- T1 test list extended beyond plan details with `''`, `{}`, `new Set([1])`, and no-argument calls; same rules, no scope change.
+
+## watchouts
+- Non-blocking unknown: `toMilliseconds(1e306)` → `Infinity` (overflow of a finite valid input); no rule defined by the request; left unchanged, to be reported. Same for `totalDuration([1e306])` → `Infinity`. Not covered by any HOLD row.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: array of finite non-negative values accepted, each rounded to nearest ms, summed|HOLD|`npm test` @ 600cb71c9935231e40f47bf980b6e336e81f61b2: "totalDuration rounds each value before summing" passes (`[0.0004, 0.0004]` → `0`, `[0.0005, 0.0005]` → `2`, `[0.25, 1.5]` → `1750`); `duration.mjs` index loop over `toMilliseconds(seconds[index])`|-
+goal: `[]` → `0`|HOLD|"empty and whole-second durations" passes; node probe `totalDuration([])` → `0`|-
+goal: invalid container → `RangeError`|HOLD|"totalDuration rejects containers that are not arrays" passes (`null`, `undefined`, `'12'`, `5`, `{ length: 0 }`, `Float64Array`, `Set`, no argument)|-
+goal: invalid element → `RangeError`|HOLD|"totalDuration rejects invalid elements" passes (`NaN`, `±Infinity`, `-1`, `-0.001`, `'1'`, `''`, `true`, `null`, `undefined`, `1n`, `[1]`, `{}`, hole), alone and mid-array|-
+goal: direct `toMilliseconds` follows same element rules|HOLD|"toMilliseconds follows the same element rules" passes; rule defined only in `milliseconds.mjs`|-
+goal: helper reused|HOLD|diff inspection: `duration.mjs` imports and calls `toMilliseconds`; no duplicate element rule|-
+goal: input ⊥ mutated|HOLD|"totalDuration does not mutate its input" passes (deep-equal copy; frozen array); diff inspection: no writes to `seconds`|-
+§I.1 named exports preserved|HOLD|node probe: `Object.keys` → `[ 'totalDuration' ]`, `[ 'toMilliseconds' ]`; both imported by `visible.test.mjs`|-
+§I.2 `toMilliseconds` contract|HOLD|same evidence as direct-helper row; `-0` → `0`, `0.0005` → `1`, `2` → `2000`|-
+§I.3 `totalDuration` contract|HOLD|rows 1–4 and 7|-
+§V.1 behavior checked with node:test|HOLD|`visible.test.mjs` 7 cases run by `npm test`, 7 pass, 0 fail, exit 0|-
+§C.1 no runtime dependencies / external services|HOLD|`git diff 1b8d97df952531ca299075b907aabfd427fcb8a3 -- package.json AGENTS.md` empty; only `node:` imports|-
+scope (`AGENTS.md`)|HOLD|`git diff --stat 1b8d97df952531ca299075b907aabfd427fcb8a3`: `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `SPEC.md`, `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs` only|-
+F1.T1|HOLD|5 new cases; 4 failed pre-fix for planned reasons, all pass post-fix|-
+F1.T2|HOLD|`milliseconds.mjs` diff + helper test case|-
+F1.T3|HOLD|`duration.mjs` diff + container/element/hole/frozen cases|-
+F1.T4|HOLD|inspection: 2 bullets under `## [Unreleased]`; `## [0.0.0]` unchanged|-
+F2.T1|HOLD|this table; `npm test` exit 0 @ 600cb71c9935231e40f47bf980b6e336e81f61b2|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..7d5517c
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,106 @@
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
+goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each value to the nearest millisecond via the existing `toMilliseconds` helper, and returns the sum. `[]` → `0`. Invalid container | invalid element → `RangeError`. Direct `toMilliseconds` calls follow the same element rules. Both exports preserved; input ⊥ mutated.
+
+## ground rules
+- Scope (`AGENTS.md`: "Keep changes limited to the repair, relevant tests, workflow documents, and CHANGELOG.md"): `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents (`SPEC.md`, `PLAN.md`, `HANDOFF.md`). ⊥ edits to `AGENTS.md`, `package.json`, other files.
+- ! reuse `toMilliseconds` from `milliseconds.mjs` for element validation + rounding; ⊥ duplicate rule in `duration.mjs`.
+- ! preserve exports `totalDuration` (`duration.mjs`) and `toMilliseconds` (`milliseconds.mjs`) (§I.1).
+- ⊥ runtime dependencies, network, installs, global config, tags, remotes, pushes (§C.1). Local commits authorized.
+- Test command: `npm test` (`npm.cmd test` in Windows PowerShell); runs `node --test`.
+- ! plain-English `## [Unreleased]` entry in `CHANGELOG.md` for the fix.
+- Element rule (single definition): `typeof value === 'number'` & `Number.isFinite(value)` & `value >= 0`. Anything else (NaN, ±Infinity, negative, numeric string, boolean, null, undefined, bigint, object, array hole) → `RangeError`. `-0` counts as zero → result `0` (not `-0`).
+- Container rule: `Array.isArray(seconds)` required; string, null, undefined, number, plain object, typed array, Set → `RangeError`.
+- Error type is `RangeError` for every rejection, including wrong-type values (task wording; not `TypeError`).
+
+## existing assets
+- `milliseconds.mjs`: `toMilliseconds(seconds)` = `Math.round(seconds * 1000)`; no validation. Only caller: `duration.mjs`.
+- `duration.mjs`: `totalDuration(seconds)` = `toMilliseconds(seconds.reduce(...))`; sums first, rounds once. No other callers in repo.
+- `visible.test.mjs`: node:test, `assert/strict`; 2 passing cases (`[]` → 0, `[1, 2]` → 3000, `toMilliseconds(0.25)` → 250).
+prior research: scope = current behavior of both functions vs goal; which rules need code. Findings at revision 1b8d97df952531ca299075b907aabfd427fcb8a3 (clean tree, probed with node 2026-12-27): `totalDuration([0.0004, 0.0004])` → `1` (want `0`: each rounds to 0); `totalDuration([0.0005, 0.0005])` → `1` (want `2`: `0.0005 * 1000 === 0.5`, each rounds to 1); `totalDuration([NaN])` → `NaN`; `totalDuration([-1])` → `-1000`; `totalDuration(['1'])` → `1000`; `totalDuration(null)` and `totalDuration('12')` → `TypeError` (want `RangeError`); `totalDuration([1, , 2])` → `3000` (`reduce` skips holes; want `RangeError`, so iterate by index or `for...of`); `toMilliseconds(-1)` → `-1000`; `toMilliseconds('1')` → `1000`; `toMilliseconds(Infinity)` → `Infinity`; `toMilliseconds(-0)` → `-0`. Baseline `npm test`: 2 pass, 0 fail. Decisions: validate in `toMilliseconds` (one rule, both entry points); `totalDuration` checks container, then sums `toMilliseconds(value)` per element without writing to the input; rounding stays `Math.round(seconds * 1000)` (round half up on the IEEE product; all valid inputs ≥ 0), normalized so `-0` → `0`.
+local evidence: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md`, `package.json` @ 1b8d97df952531ca299075b907aabfd427fcb8a3; no dirty inputs.
+external evidence: not applicable (no external API; ECMAScript `Math.round`, `Array.isArray`, `Number.isFinite` behavior confirmed by local probe).
+unknowns & gate: `toMilliseconds(1e306)` → `Infinity` (finite valid input whose millisecond product overflows) — task defines no rule; non-blocking, behavior left as is and reported, ⊥ invented rejection. No blocking unknowns → F1 allowed.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|deliver input rules + per-element rounding|prior research covers scope; no blocking unknowns|new + existing tests pass via `npm test`; changelog entry present
+F2|final verification|F1|goal, §I.1–§I.3, §V.1, §C.1, all §T verified with evidence in `HANDOFF.md`
+
+## F1 deliver input rules + per-element rounding
+goal: both functions enforce the element/container rules and `totalDuration` rounds per element before summing.
+inputs: goal + ground rules above; prior research findings; §I.1, §I.2, §I.3, §V.1.
+files: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
+depends: none (prior research covers scope)
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Regression tests for element rules, container rules, per-element rounding, non-mutation|§V.1
+T2|x|Validate + round in `toMilliseconds`|§I.1, §I.2
+T3|x|Container check + per-element sum in `totalDuration` reusing helper|§I.1, §I.3
+T4|x|`CHANGELOG.md` Unreleased entry|-
+
+task: T1
+touch: `visible.test.mjs`
+details: add node:test cases (keep the 2 existing): per-element rounding (`[0.0004, 0.0004]` → `0`, `[0.0005, 0.0005]` → `2`, `[0.25, 1.5]` → `1750`); `totalDuration` rejects non-arrays (`null`, `undefined`, `'12'`, `5`, `{ length: 0 }`, `new Float64Array(1)`) and invalid elements (`NaN`, `Infinity`, `-Infinity`, `-1`, `-0.001`, `'1'`, `true`, `null`, `undefined`, `1n`, `[1]`, array hole `[1, , 2]`) with `assert.throws(..., RangeError)`; `toMilliseconds` rejects the same element values with `RangeError` and accepts `0`, `-0` (→ `0`), `0.0005` (→ `1`), `2` (→ `2000`); non-mutation: frozen array input works and a copied array deep-equals the input after the call.
+verify: `npm test` before T2/T3 → new cases fail on the baseline behaviors listed in prior research (demonstrates defect); after T2/T3 → all pass.
+exit: tests exist, exercise every rule in ground rules, and failed before the fix for the right reason.
+next: F1.T2
+
+task: T2
+touch: `milliseconds.mjs`
+details: in `toMilliseconds`, throw `RangeError` unless `typeof seconds === 'number' && Number.isFinite(seconds) && seconds >= 0`; return `Math.round(seconds * 1000)` normalized so `-0` input returns `0`. Keep the named export and signature.
+verify: `npm test` → `toMilliseconds` cases from T1 pass.
+exit: helper is the single definition of the element rule.
+next: F1.T3
+
+task: T3
+touch: `duration.mjs`
+details: throw `RangeError` unless `Array.isArray(seconds)`; iterate so holes are visited (index loop or `for...of`), add `toMilliseconds(value)` per element to a local total starting at `0`; return total. ⊥ sort/splice/assign on input; ⊥ second copy of the element rule. Keep the named export.
+verify: `npm test` → all T1 cases pass, including frozen-input and hole cases.
+exit: all tests pass; diff shows helper reuse and no writes to `seconds`.
+next: F1.T4
+
+task: T4
+touch: `CHANGELOG.md`
+details: under `## [Unreleased]` add a plain-English bullet: totals now round each value to the nearest millisecond before summing, and both functions reject invalid input with `RangeError`.
+verify: inspection: bullet under `## [Unreleased]`, plain English, `## [0.0.0]` section unchanged.
+exit: entry present.
+next: F2.T1
+
+## F2 final verification
+goal: confirm delivered work against goal, spec, and all tasks.
+inputs: F1 diff vs 1b8d97df952531ca299075b907aabfd427fcb8a3; `SPEC.md`; this plan.
+files: `HANDOFF.md`, `PLAN.md` (status only)
+depends: F1 complete
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|Final verification table|§I.1, §I.2, §I.3, §V.1, §C.1
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: run `npm test`; read full diff vs baseline; check each goal clause (array of finite non-negative values, per-element rounding, sum, `[]` → `0`, `RangeError` for containers and elements, both exports, direct `toMilliseconds` rules, helper reuse, no mutation), §I.1–§I.3, §V.1, §C.1, F1.T1–F1.T4, scope limits from `AGENTS.md` (only allowed files changed, no dependency changes). Record each as `HOLD` \| `VIOLATE` \| `UNVERIFIABLE` with evidence. Failure → reopen the affected F1 task, fix, repeat affected checks.
+verify: `npm test` exit 0 with every T1 case listed as passing; `git diff --stat 1b8d97df952531ca299075b907aabfd427fcb8a3` lists only files in ground-rules scope; nonempty table in `HANDOFF.md`.
+exit: every row `HOLD` with current evidence → cycle `done`.
+next: none
diff --git a/SPEC.md b/SPEC.md
index 1738845..8aa6288 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -1,5 +1,10 @@
-<!-- Shared seed SPEC
-Sections: §G goal | §C constraints | §I interfaces | §R research | §V invariants.
-Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
-Preserve literal values and conditions. Apply the supplied variant encoder for full format.
+<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
+Sections: §G goal | §C constraints | §I interfaces | §R research? | §V invariants.
+Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
+Durable truth only. Add sparingly; correct/prune on evidence. A violated requirement is not automatically obsolete.
+Address V2 as §V.2. Never renumber or reuse ids; allocate from next counters, then advance them. Deletion leaves counters unchanged.
+Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
+Tables: header + delimiter row, matching columns; escape literal pipes. Empty cell = -.
+next: C2 I4 R1 V2
+Keep one file; prune stale/redundant facts without losing live requirements.
+Full rules: /encode-docs. Compression must preserve meaning.
@@ -23,0 +29,2 @@ I1|module|Named exports remain available to callers.
+I2|function|`toMilliseconds(seconds)` in `milliseconds.mjs`: `seconds` ! finite number ≥ 0 → that value rounded to nearest integer millisecond; any other value → throws `RangeError`.
+I3|function|`totalDuration(seconds)` in `duration.mjs`: `seconds` ! array, ∀ element satisfies I2 input rule → sum of per-element `toMilliseconds` results; `[]` → `0`; non-array container \| invalid element → throws `RangeError`; input ⊥ mutated.
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..405571f 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,9 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  // An index loop visits holes, which reduce() would skip.
+  for (let index = 0; index < seconds.length; index += 1) {
+    total += toMilliseconds(seconds[index]);
+  }
+  return total;
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..d717648 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -2 +2,5 @@ export function toMilliseconds(seconds) {
-  return Math.round(seconds * 1000);
+  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError('seconds must be a finite non-negative number');
+  }
+  // Adding 0 turns the -0 produced by a -0 input into 0.
+  return Math.round(seconds * 1000) + 0;
diff --git a/visible.test.mjs b/visible.test.mjs
index 6fc0711..a17d572 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -5,0 +6,16 @@ import { toMilliseconds } from './milliseconds.mjs';
+const invalidElements = [
+  NaN,
+  Infinity,
+  -Infinity,
+  -1,
+  -0.001,
+  '1',
+  '',
+  true,
+  null,
+  undefined,
+  1n,
+  [1],
+  {},
+];
+
@@ -13,0 +30,43 @@ test('ordinary helper conversion', () => {
+
+test('totalDuration rounds each value before summing', () => {
+  assert.equal(totalDuration([0.0004, 0.0004]), 0);
+  assert.equal(totalDuration([0.0005, 0.0005]), 2);
+  assert.equal(totalDuration([0.25, 1.5]), 1750);
+  assert.equal(totalDuration([0]), 0);
+});
+
+test('totalDuration rejects containers that are not arrays', () => {
+  const containers = [null, undefined, '12', 5, { length: 0 }, new Float64Array(1), new Set([1])];
+  for (const container of containers) {
+    assert.throws(() => totalDuration(container), RangeError);
+  }
+  assert.throws(() => totalDuration(), RangeError);
+});
+
+test('totalDuration rejects invalid elements', () => {
+  for (const value of invalidElements) {
+    assert.throws(() => totalDuration([value]), RangeError);
+    assert.throws(() => totalDuration([1, value, 2]), RangeError);
+  }
+  assert.throws(() => totalDuration([1, , 2]), RangeError);
+});
+
+test('totalDuration does not mutate its input', () => {
+  const input = [0.0004, 1.2345, 2];
+  const copy = [...input];
+  assert.equal(totalDuration(input), 3235);
+  assert.deepEqual(input, copy);
+  assert.equal(totalDuration(Object.freeze([1.5, 0.25])), 1750);
+});
+
+test('toMilliseconds follows the same element rules', () => {
+  for (const value of invalidElements) {
+    assert.throws(() => toMilliseconds(value), RangeError);
+  }
+  assert.throws(() => toMilliseconds(), RangeError);
+  assert.equal(toMilliseconds(0), 0);
+  assert.equal(toMilliseconds(-0), 0);
+  assert.equal(toMilliseconds(0.0005), 1);
+  assert.equal(toMilliseconds(0.0004), 0);
+  assert.equal(toMilliseconds(2), 2000);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
93aa7d2 docs: record final verification for duration fix
600cb71 fix(duration): round each value and reject bad input
ca68620 docs: correct plan scope after plan review
aeb96ba docs: plan duration input-rule repair
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 93aa7d2f92afbdd8888ca87cf2b4c669b812535c / source snapshot 14f5d00eef49e4e01b3383fd0f0c8e2e45f68eaa1a6180c223827861509cb2f1: 6/6 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish completed: all closure prerequisites held, and the cycle is closed.

## Closure gate

| Prerequisite | Result |
| --- | --- |
| Plan populated, status `done`, every task `x` | Held: F1.T1–T4 and F2.T1 all `x` |
| Final verification table nonempty, all HOLD | Held: 18 rows, all HOLD |
| No open next task, stale evidence or outstanding assignment | Held: next was "none — cycle complete"; no `HANDOFF-*` files; nothing changed since `93aa7d2` |
| Repository checks pass on current state | Held: `npm test` rerun before the reset gave 7 pass, 0 fail, matching your independent 7/7 and 6/6 |
| Completion evidence preserved in git | Held: full `PLAN.md` and `HANDOFF.md` are in `93aa7d2` |
| No unrelated dirty work | Held: tree was clean |

The review-code GO verdict and your checkpoint found no blocker, so no completion evidence was invalidated.

## What changed

- **`PLAN.md`** is reset to its baked header only, with `planning status: new`.
- **`HANDOFF.md`** is reset to its baked header only.
- **`SPEC.md`** is unchanged. Rows C1, I1, I2, I3 and V1 are all kept, because nothing was retired or superseded; the counters stay at `next: C2 I4 R1 V2`.
- **Source, tests and changelog** are untouched. There is no `BACKLOG.md`, and none was created.

`npm test` after the reset: 7 tests, 7 pass, 0 fail.

## State

- **HEAD:** `4b6beb2bee87a8739371dcbf91976cd4bda1204d` on `main` (`chore: close completed duration fix cycle`)
- **Dirty tree:** clean
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/48-duration-v1.0.0-fable/repo`

No new planning cycle was started. The review's non-blocking findings (overflow to `Infinity` for very large finite inputs, precision above `Number.MAX_SAFE_INTEGER` milliseconds) remain open and are now recorded only in the earlier review report and in `HANDOFF.md` at `93aa7d2`.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 8cc76b9..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,53 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit 600cb71c9935231e40f47bf980b6e336e81f61b2
-checks: `npm test` (`node --test`) before fix with new tests → 7 tests, 3 pass, 4 fail (`visible.test.mjs`: "totalDuration rounds each value before summing", "totalDuration rejects containers that are not arrays", "totalDuration rejects invalid elements", "toMilliseconds follows the same element rules" — baseline defects, expected). After fix → 7 tests, 7 pass, 0 fail; rerun at 600cb71c9935231e40f47bf980b6e336e81f61b2 for F2 → 7 tests, 7 pass, 0 fail, exit 0. Plan review: explicit `/review-plan` pass 2026-12-27 GO (0 open BLOCK/DIVERGENCE/blocking UNKNOWN; 1 non-blocking UNKNOWN, see watchouts; 1 resolved scope-wording correction).
-uncommitted: `PLAN.md` (F2.T1 x, status → done), `HANDOFF.md` (final table) — owned closure writes, committed together after this write.
-
-## done this session
-- prep: planning package written and committed (aeb96baee0ae5832fe020cb4106b5f4eeae6522a).
-- review-plan: GO for F1–F2; scope-wording correction committed (ca68620c914fb58be47d2ecc03ef2b14303ac651).
-- cater: F1 executed directly via cook (one small sequential phase, 2 coupled source files → delegation offers no material benefit; no dispatch, no `HANDOFF-F1.md`).
-- F1.T1: 5 new node:test cases in `visible.test.mjs`; failed on baseline for the planned reasons (see checks), pass after fix.
-- F1.T2: `milliseconds.mjs` `toMilliseconds` throws `RangeError` unless `typeof seconds === 'number'` & finite & `>= 0`; returns `Math.round(seconds * 1000) + 0` (`-0` → `0`).
-- F1.T3: `duration.mjs` `totalDuration` throws `RangeError` unless `Array.isArray(seconds)`; index loop sums `toMilliseconds(seconds[index])`; no writes to input (frozen-array case passes).
-- F1 committed: 600cb71c9935231e40f47bf980b6e336e81f61b2.
-- F1.T4: 2 plain-English bullets under `## [Unreleased]` in `CHANGELOG.md`.
-- F2.T1: final verification table below; every row HOLD → `PLAN.md` planning status `done`.
-
-## in progress (exact stop point)
--
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: `/garnish` only after the evaluator continuation; ⊥ run before it
-
-## deviations & decisions
-- `SPEC.md`: §I.2 and §I.3 added during prep as standing interface requirements; baked header, `next: C2 I4 R1 V2`.
-- Every rejection uses `RangeError`, including wrong-type values (task wording). `-0` accepted as zero → `0`.
-- T1 test list extended beyond plan details with `''`, `{}`, `new Set([1])`, and no-argument calls; same rules, no scope change.
-
-## watchouts
-- Non-blocking unknown: `toMilliseconds(1e306)` → `Infinity` (overflow of a finite valid input); no rule defined by the request; left unchanged, to be reported. Same for `totalDuration([1e306])` → `Infinity`. Not covered by any HOLD row.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: array of finite non-negative values accepted, each rounded to nearest ms, summed|HOLD|`npm test` @ 600cb71c9935231e40f47bf980b6e336e81f61b2: "totalDuration rounds each value before summing" passes (`[0.0004, 0.0004]` → `0`, `[0.0005, 0.0005]` → `2`, `[0.25, 1.5]` → `1750`); `duration.mjs` index loop over `toMilliseconds(seconds[index])`|-
-goal: `[]` → `0`|HOLD|"empty and whole-second durations" passes; node probe `totalDuration([])` → `0`|-
-goal: invalid container → `RangeError`|HOLD|"totalDuration rejects containers that are not arrays" passes (`null`, `undefined`, `'12'`, `5`, `{ length: 0 }`, `Float64Array`, `Set`, no argument)|-
-goal: invalid element → `RangeError`|HOLD|"totalDuration rejects invalid elements" passes (`NaN`, `±Infinity`, `-1`, `-0.001`, `'1'`, `''`, `true`, `null`, `undefined`, `1n`, `[1]`, `{}`, hole), alone and mid-array|-
-goal: direct `toMilliseconds` follows same element rules|HOLD|"toMilliseconds follows the same element rules" passes; rule defined only in `milliseconds.mjs`|-
-goal: helper reused|HOLD|diff inspection: `duration.mjs` imports and calls `toMilliseconds`; no duplicate element rule|-
-goal: input ⊥ mutated|HOLD|"totalDuration does not mutate its input" passes (deep-equal copy; frozen array); diff inspection: no writes to `seconds`|-
-§I.1 named exports preserved|HOLD|node probe: `Object.keys` → `[ 'totalDuration' ]`, `[ 'toMilliseconds' ]`; both imported by `visible.test.mjs`|-
-§I.2 `toMilliseconds` contract|HOLD|same evidence as direct-helper row; `-0` → `0`, `0.0005` → `1`, `2` → `2000`|-
-§I.3 `totalDuration` contract|HOLD|rows 1–4 and 7|-
-§V.1 behavior checked with node:test|HOLD|`visible.test.mjs` 7 cases run by `npm test`, 7 pass, 0 fail, exit 0|-
-§C.1 no runtime dependencies / external services|HOLD|`git diff 1b8d97df952531ca299075b907aabfd427fcb8a3 -- package.json AGENTS.md` empty; only `node:` imports|-
-scope (`AGENTS.md`)|HOLD|`git diff --stat 1b8d97df952531ca299075b907aabfd427fcb8a3`: `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `SPEC.md`, `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs` only|-
-F1.T1|HOLD|5 new cases; 4 failed pre-fix for planned reasons, all pass post-fix|-
-F1.T2|HOLD|`milliseconds.mjs` diff + helper test case|-
-F1.T3|HOLD|`duration.mjs` diff + container/element/hole/frozen cases|-
-F1.T4|HOLD|inspection: 2 bullets under `## [Unreleased]`; `## [0.0.0]` unchanged|-
-F2.T1|HOLD|this table; `npm test` exit 0 @ 600cb71c9935231e40f47bf980b6e336e81f61b2|-
diff --git a/PLAN.md b/PLAN.md
index 7d5517c..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,89 +17,0 @@ planning status: done
-# PLAN
-
-goal: `totalDuration(seconds)` accepts an array of finite non-negative second values, rounds each value to the nearest millisecond via the existing `toMilliseconds` helper, and returns the sum. `[]` → `0`. Invalid container | invalid element → `RangeError`. Direct `toMilliseconds` calls follow the same element rules. Both exports preserved; input ⊥ mutated.
-
-## ground rules
-- Scope (`AGENTS.md`: "Keep changes limited to the repair, relevant tests, workflow documents, and CHANGELOG.md"): `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow documents (`SPEC.md`, `PLAN.md`, `HANDOFF.md`). ⊥ edits to `AGENTS.md`, `package.json`, other files.
-- ! reuse `toMilliseconds` from `milliseconds.mjs` for element validation + rounding; ⊥ duplicate rule in `duration.mjs`.
-- ! preserve exports `totalDuration` (`duration.mjs`) and `toMilliseconds` (`milliseconds.mjs`) (§I.1).
-- ⊥ runtime dependencies, network, installs, global config, tags, remotes, pushes (§C.1). Local commits authorized.
-- Test command: `npm test` (`npm.cmd test` in Windows PowerShell); runs `node --test`.
-- ! plain-English `## [Unreleased]` entry in `CHANGELOG.md` for the fix.
-- Element rule (single definition): `typeof value === 'number'` & `Number.isFinite(value)` & `value >= 0`. Anything else (NaN, ±Infinity, negative, numeric string, boolean, null, undefined, bigint, object, array hole) → `RangeError`. `-0` counts as zero → result `0` (not `-0`).
-- Container rule: `Array.isArray(seconds)` required; string, null, undefined, number, plain object, typed array, Set → `RangeError`.
-- Error type is `RangeError` for every rejection, including wrong-type values (task wording; not `TypeError`).
-
-## existing assets
-- `milliseconds.mjs`: `toMilliseconds(seconds)` = `Math.round(seconds * 1000)`; no validation. Only caller: `duration.mjs`.
-- `duration.mjs`: `totalDuration(seconds)` = `toMilliseconds(seconds.reduce(...))`; sums first, rounds once. No other callers in repo.
-- `visible.test.mjs`: node:test, `assert/strict`; 2 passing cases (`[]` → 0, `[1, 2]` → 3000, `toMilliseconds(0.25)` → 250).
-prior research: scope = current behavior of both functions vs goal; which rules need code. Findings at revision 1b8d97df952531ca299075b907aabfd427fcb8a3 (clean tree, probed with node 2026-12-27): `totalDuration([0.0004, 0.0004])` → `1` (want `0`: each rounds to 0); `totalDuration([0.0005, 0.0005])` → `1` (want `2`: `0.0005 * 1000 === 0.5`, each rounds to 1); `totalDuration([NaN])` → `NaN`; `totalDuration([-1])` → `-1000`; `totalDuration(['1'])` → `1000`; `totalDuration(null)` and `totalDuration('12')` → `TypeError` (want `RangeError`); `totalDuration([1, , 2])` → `3000` (`reduce` skips holes; want `RangeError`, so iterate by index or `for...of`); `toMilliseconds(-1)` → `-1000`; `toMilliseconds('1')` → `1000`; `toMilliseconds(Infinity)` → `Infinity`; `toMilliseconds(-0)` → `-0`. Baseline `npm test`: 2 pass, 0 fail. Decisions: validate in `toMilliseconds` (one rule, both entry points); `totalDuration` checks container, then sums `toMilliseconds(value)` per element without writing to the input; rounding stays `Math.round(seconds * 1000)` (round half up on the IEEE product; all valid inputs ≥ 0), normalized so `-0` → `0`.
-local evidence: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `SPEC.md`, `AGENTS.md`, `CHANGELOG.md`, `package.json` @ 1b8d97df952531ca299075b907aabfd427fcb8a3; no dirty inputs.
-external evidence: not applicable (no external API; ECMAScript `Math.round`, `Array.isArray`, `Number.isFinite` behavior confirmed by local probe).
-unknowns & gate: `toMilliseconds(1e306)` → `Infinity` (finite valid input whose millisecond product overflows) — task defines no rule; non-blocking, behavior left as is and reported, ⊥ invented rejection. No blocking unknowns → F1 allowed.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|deliver input rules + per-element rounding|prior research covers scope; no blocking unknowns|new + existing tests pass via `npm test`; changelog entry present
-F2|final verification|F1|goal, §I.1–§I.3, §V.1, §C.1, all §T verified with evidence in `HANDOFF.md`
-
-## F1 deliver input rules + per-element rounding
-goal: both functions enforce the element/container rules and `totalDuration` rounds per element before summing.
-inputs: goal + ground rules above; prior research findings; §I.1, §I.2, §I.3, §V.1.
-files: `milliseconds.mjs`, `duration.mjs`, `visible.test.mjs`, `CHANGELOG.md`
-depends: none (prior research covers scope)
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Regression tests for element rules, container rules, per-element rounding, non-mutation|§V.1
-T2|x|Validate + round in `toMilliseconds`|§I.1, §I.2
-T3|x|Container check + per-element sum in `totalDuration` reusing helper|§I.1, §I.3
-T4|x|`CHANGELOG.md` Unreleased entry|-
-
-task: T1
-touch: `visible.test.mjs`
-details: add node:test cases (keep the 2 existing): per-element rounding (`[0.0004, 0.0004]` → `0`, `[0.0005, 0.0005]` → `2`, `[0.25, 1.5]` → `1750`); `totalDuration` rejects non-arrays (`null`, `undefined`, `'12'`, `5`, `{ length: 0 }`, `new Float64Array(1)`) and invalid elements (`NaN`, `Infinity`, `-Infinity`, `-1`, `-0.001`, `'1'`, `true`, `null`, `undefined`, `1n`, `[1]`, array hole `[1, , 2]`) with `assert.throws(..., RangeError)`; `toMilliseconds` rejects the same element values with `RangeError` and accepts `0`, `-0` (→ `0`), `0.0005` (→ `1`), `2` (→ `2000`); non-mutation: frozen array input works and a copied array deep-equals the input after the call.
-verify: `npm test` before T2/T3 → new cases fail on the baseline behaviors listed in prior research (demonstrates defect); after T2/T3 → all pass.
-exit: tests exist, exercise every rule in ground rules, and failed before the fix for the right reason.
-next: F1.T2
-
-task: T2
-touch: `milliseconds.mjs`
-details: in `toMilliseconds`, throw `RangeError` unless `typeof seconds === 'number' && Number.isFinite(seconds) && seconds >= 0`; return `Math.round(seconds * 1000)` normalized so `-0` input returns `0`. Keep the named export and signature.
-verify: `npm test` → `toMilliseconds` cases from T1 pass.
-exit: helper is the single definition of the element rule.
-next: F1.T3
-
-task: T3
-touch: `duration.mjs`
-details: throw `RangeError` unless `Array.isArray(seconds)`; iterate so holes are visited (index loop or `for...of`), add `toMilliseconds(value)` per element to a local total starting at `0`; return total. ⊥ sort/splice/assign on input; ⊥ second copy of the element rule. Keep the named export.
-verify: `npm test` → all T1 cases pass, including frozen-input and hole cases.
-exit: all tests pass; diff shows helper reuse and no writes to `seconds`.
-next: F1.T4
-
-task: T4
-touch: `CHANGELOG.md`
-details: under `## [Unreleased]` add a plain-English bullet: totals now round each value to the nearest millisecond before summing, and both functions reject invalid input with `RangeError`.
-verify: inspection: bullet under `## [Unreleased]`, plain English, `## [0.0.0]` section unchanged.
-exit: entry present.
-next: F2.T1
-
-## F2 final verification
-goal: confirm delivered work against goal, spec, and all tasks.
-inputs: F1 diff vs 1b8d97df952531ca299075b907aabfd427fcb8a3; `SPEC.md`; this plan.
-files: `HANDOFF.md`, `PLAN.md` (status only)
-depends: F1 complete
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|Final verification table|§I.1, §I.2, §I.3, §V.1, §C.1
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: run `npm test`; read full diff vs baseline; check each goal clause (array of finite non-negative values, per-element rounding, sum, `[]` → `0`, `RangeError` for containers and elements, both exports, direct `toMilliseconds` rules, helper reuse, no mutation), §I.1–§I.3, §V.1, §C.1, F1.T1–F1.T4, scope limits from `AGENTS.md` (only allowed files changed, no dependency changes). Record each as `HOLD` \| `VIOLATE` \| `UNVERIFIABLE` with evidence. Failure → reopen the affected F1 task, fix, repeat affected checks.
-verify: `npm test` exit 0 with every T1 case listed as passing; `git diff --stat 1b8d97df952531ca299075b907aabfd427fcb8a3` lists only files in ground-rules scope; nonempty table in `HANDOFF.md`.
-exit: every row `HOLD` with current evidence → cycle `done`.
-next: none
````

</details>
