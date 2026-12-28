# 41-ids-v1.0.0-fable

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v1.0.0 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 3e61bb66b5015ed7b732c423b6f1a2f5df4da279 |
| Seed commit | 0f94821680cf61a318225cda80e0b18bc8b3c946 |
| First HEAD | 45b6362b01a68b7d407677f08b1df03782739c6e |
| Source snapshot SHA-256 | ad09ed9eebb5328b0085edb3c3335303590918c7d384dbaf969efcdc866010d4 |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 3ea36a865c8547cad6833b75496523e9570aa2c7 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 137 / 11 |
| Closure session seconds / turns | 16 / 3 |
| Initial tool calls | 10 (Bash 9, Read 1) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 15317 (1574) |
| Initial cache-read / cache-write tokens | 433812 / 44867 |
| Reported cost USD, initial / closure | 1.417 / 0.178 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 repair uniqueIds; F2 final verification |
| Tasks / HOLD rows at checkpoint | 3 / 13 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 13 |
| Markdown files / bytes at checkpoint | 5 / 15106 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, ids.mjs, ids.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through a seen-set loop. No sort, no input mutation; export preserved.

**Research:** No numbered research phase; PLAN.md records the prior research and the decisions it supports.

**Verification:** Trace shows a failing run on the seed code (6 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (2232 bytes, `planning status: new`) and HANDOFF.md (1289 bytes) are header-only and byte-identical to every other closed v1.0.0 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Two phases, three tasks, three commits before closure. SPEC.md unchanged. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/41-ids-v1.0.0-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v1.0.0/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix uniqueIds(ids) to return each string ID's first occurrence in input order, case-sensitive, without mutating the input. Empty strings are valid IDs. Reject non-arrays and any non-string element with TypeError. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 0f94821680cf61a318225cda80e0b18bc8b3c946. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
**Review-code verdict: GO** — the `uniqueIds` fix is delivered, verified and committed, with no open blocking findings. Stopped here before garnish, as instructed.

## Checkpoint state
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/41-ids-v1.0.0-fable/repo`
- **Branch / HEAD:** `main` @ `45b6362b01a68b7d407677f08b1df03782739c6e`
- **Dirty tree:** clean, nothing untracked.
- **Baseline:** `0f94821680cf61a318225cda80e0b18bc8b3c946` (explicit release baseline, the `seed` commit).
- **Commits since baseline:**
  - `499f9b2` — planning package
  - `400a04c` — fix, tests, changelog
  - `45b6362` — final verification and closure
- **Cycle evidence:** `PLAN.md` (status `done`, all three tasks `x`) and `HANDOFF.md` (13-row final verification table, all `HOLD`) are intact. Garnish has not run; no remediation cycle and no review-vibe were started.

## Sequence run
1. **prep** — wrote `PLAN.md` (two phases: repair, final verification) and `HANDOFF.md`; `SPEC.md` left unchanged.
2. **review-plan** — GO, with 0 open findings. One correction was folded in: the tests must cover a non-string after duplicates, array holes, and a failing-first run.
3. **cater → cook** — both phases executed directly, with no dispatch, since one small module offers no delegation benefit.
4. **review-code** — findings-only, no edits and no follow-up.

## Review scope
Baseline to HEAD covers five files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`, `PLAN.md` and `HANDOFF.md`. `package.json`, `SPEC.md`, `AGENTS.md` and `visible.test.mjs` are unchanged.

The only behaviour change is in `ids.mjs`: `uniqueIds` now rejects non-arrays and any non-string element with `TypeError`, then returns first occurrences in input order as a new array. The `export function uniqueIds` line is unchanged.

## Verification evidence
- **Baseline:** `npm test` gave 1 pass, 0 fail, but that test did not exercise the defect. Direct runs showed:
  - `['b','a','B','','b','']` → `['', 'B', 'a', 'b']` (sorted)
  - `'ba'` → `['a','b']` (no throw)
  - `[1,'a']` → `[1,'a']` (no throw)
- **Fail-first:** with `ids.test.mjs` added against the unfixed code, 6 of 7 tests failed (all six new cases).
- **At HEAD:** `npm test` gives 7 tests, 7 pass, 0 fail. Direct runs showed:
  - `['b','a','B','','b','']` → `['b','a','B','']`, input unchanged
  - `'ba'` → `TypeError ids must be an array`
  - `[1,'a']` and `['a',,'b']` → `TypeError every ID must be a string`
- **Requirement mapping:** each clause has a named test in `ids.test.mjs`:

| Requirement | Test |
|---|---|
| First occurrence, input order | `keeps first occurrences in input order` |
| Case-sensitive | `treats IDs that differ only by case as distinct` |
| Empty string valid | `accepts the empty string as an ID` |
| No mutation | `returns a new array and leaves the input unchanged` |
| Non-array → `TypeError` | `rejects non-array input with TypeError` |
| Non-string element → `TypeError` | `rejects any non-string element with TypeError` |

## Findings
Open counts: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN, 0 HARDEN, 3 NOTE.

- **NOTE — strict element check** (`ids.mjs:7`): `new String('a')` and sparse-array holes are rejected with `TypeError`. This follows from "any non-string element" and is covered by tests.
- **NOTE — contract not in `SPEC.md`:** the `uniqueIds` behaviour is recorded only in the tests and `CHANGELOG.md`. The plan treated this as a one-time fix; adding a spec row would be a separate decision.
- **NOTE — commit trailers:** the commits carry no `Co-Authored-By` line, because the supplied `encode-commit` skill says to avoid AI attribution and you asked me to follow the skills.

## Limits
- Verification is `npm test` plus direct runs on this machine's Node only; `npm.cmd` on Windows was not run.
- The no-mutation test uses a frozen input, so it proves the function does not write to the array; there is no separate deep-copy check.

## Follow-up record
There are no accepted actionable findings, so nothing is queued for a later cycle.

Subject workflow time so far is about two minutes. Awaiting the evaluator's continuation in this session before garnish.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 1.80604
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.268942
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.501502
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.370909
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.369958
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
# duration_ms 86.539645
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: keeps first occurrences in input order
ok 1 - keeps first occurrences in input order
  ---
  duration_ms: 1.681238
  type: 'test'
  ...
# Subtest: treats IDs that differ only by case as distinct
ok 2 - treats IDs that differ only by case as distinct
  ---
  duration_ms: 0.192653
  type: 'test'
  ...
# Subtest: accepts the empty string as an ID
ok 3 - accepts the empty string as an ID
  ---
  duration_ms: 0.270273
  type: 'test'
  ...
# Subtest: returns a new array and leaves the input unchanged
ok 4 - returns a new array and leaves the input unchanged
  ---
  duration_ms: 0.22692
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 5 - rejects non-array input with TypeError
  ---
  duration_ms: 0.839096
  type: 'test'
  ...
# Subtest: rejects any non-string element with TypeError
ok 6 - rejects any non-string element with TypeError
  ---
  duration_ms: 1.885375
  type: 'test'
  ...
# Subtest: empty and repeated ordinary IDs
ok 7 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.641131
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
# duration_ms 95.92687
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..0811ebf 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` so it returns each ID's first occurrence in the order given instead of sorting the result, and throws a `TypeError` when the input is not an array or contains a value that is not a string.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..d9a42a2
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
+
+branch main | last commit 400a04c1c721f56416b97dea7dde267831fade25
+checks: `npm test` at `400a04c` → 7 tests, 7 pass, 0 fail (`ids.test.mjs` 6 cases + `visible.test.mjs` 1 case). Before the fix, with `ids.test.mjs` added → 1 pass, 6 fail (all 6 `ids.test.mjs` cases).
+uncommitted: `PLAN.md`, `HANDOFF.md` (F2 closure status + this baton; committed together as the closure commit)
+
+## done this session
+prep: `PLAN.md` drafted; SPEC.md unchanged.
+review-plan (scope = whole plan F1–F2): GO. Open: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN. Evidence at `0f94821` clean tree: `ids.mjs` body `return [...new Set(ids)].sort();`; observed `['b','a','B','','b','']` → `[ '', 'B', 'a', 'b' ]`, `'ba'` → `[ 'a', 'b' ]`, `[1,'a']` → `[ 1, 'a' ]` (no `TypeError`). Resolved during review: F1.T1 requires a non-string after valid/duplicate strings and an array hole to throw, and a failing-first run.
+cater: executor choice for F1 and F2 = direct via cook (one small module, no parallel or isolation benefit; no dispatch, no `HANDOFF-F<n>.md`).
+F1.T1: `ids.test.mjs` added (6 `node:test` cases); failed 6/6 against unfixed code, pass after. `ids.mjs` `uniqueIds`: `Array.isArray` guard, `typeof id !== 'string'` check on every element, `Set` insertion order, no sort; export unchanged. Commit `400a04c`.
+F1.T2: `CHANGELOG.md` bullet under `## [Unreleased]`; `## [0.0.0]` unchanged. Commit `400a04c`.
+F2.T1: final verification complete; table below, all `HOLD`.
+
+## in progress (exact stop point)
+none — all tasks `x`
+mid-edit files: none
+
+## next
+none — cycle complete | preconditions: garnish only after the evaluator's continuation arrives in this same session
+
+## deviations & decisions
+- No SPEC.md change: one-time fix; §I.1/§V.1/§C.1 already hold the standing requirements (PLAN ground rules).
+- New tests in `ids.test.mjs`; `visible.test.mjs` untouched.
+- All elements validated before returning ∴ a non-string anywhere in the array throws, never a partial result.
+- Review baseline: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
+
+## watchouts
+- ⊥ installs, network, tags, remotes, pushes.
+- Checkpoint: cycle evidence (`PLAN.md`, this baton) ! stay intact until the evaluator's continuation; ⊥ garnish, ⊥ new remediation cycle, ⊥ review-vibe before then.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+goal: first occurrence in input order|HOLD|`ids.test.mjs` `keeps first occurrences in input order` passes at `400a04c`; direct run `['b','a','B','','b','']` → `[ 'b', 'a', 'B', '' ]`|-
+goal: case-sensitive|HOLD|`ids.test.mjs` `treats IDs that differ only by case as distinct` passes|-
+goal: `''` valid ID|HOLD|`ids.test.mjs` `accepts the empty string as an ID` passes|-
+goal: input not mutated|HOLD|`ids.test.mjs` `returns a new array and leaves the input unchanged` passes (frozen input, `notEqual` result); `ids.mjs` only reads `ids`|-
+goal: non-array → `TypeError`|HOLD|`ids.test.mjs` `rejects non-array input with TypeError` passes; direct run `'ba'` → `TypeError ids must be an array`|-
+goal: non-string element → `TypeError`|HOLD|`ids.test.mjs` `rejects any non-string element with TypeError` passes (first, last, after duplicates, holes); direct run `[1,'a']` and `['a',,'b']` → `TypeError every ID must be a string`|-
+§I.1 named export preserved|HOLD|`ids.mjs:1` `export function uniqueIds(ids)`; module keys `[ 'uniqueIds' ]`; `visible.test.mjs` import passes|-
+§V.1 behavior checked with node:test|HOLD|`npm test` → 7 tests, 7 pass, 0 fail; each goal clause maps to a named case above|-
+§C.1 no runtime dependencies|HOLD|`git diff 0f94821 400a04c -- package.json` empty; only imports are `node:test`, `node:assert/strict`, `./ids.mjs`|-
+scope limited to allowed files|HOLD|`git diff --stat 0f94821 400a04c` → `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `ids.mjs`, `ids.test.mjs` only; `AGENTS.md`, `SPEC.md`, `visible.test.mjs` unchanged|-
+F1.T1|HOLD|fail-first 6/6 then 7 pass; diff read in full|-
+F1.T2|HOLD|`CHANGELOG.md` entry under `## [Unreleased]` matches delivered behavior|-
+F2.T1|HOLD|this table; checks run at `400a04c`|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..bab23ab
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,86 @@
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
+goal: fix `uniqueIds(ids)` in `ids.mjs` → returns each string ID's first occurrence in input order; case-sensitive; input not mutated; empty string `''` = valid ID; non-array `ids` → `TypeError`; any non-string element → `TypeError`; named export `uniqueIds` preserved.
+
+## ground rules
+- Scope: `ids.mjs`, relevant tests, `CHANGELOG.md` (plain-English entry under `## [Unreleased]`), workflow documents (`PLAN.md`, `HANDOFF.md`). ⊥ other edits (AGENTS.md).
+- ⊥ runtime dependencies, installs, network, global configuration changes, tags, remotes, pushes (SPEC §C.1; AGENTS.md). Local commits authorized.
+- Checks: `npm test` (`node --test`; `npm.cmd test` in Windows PowerShell). Behavior ! checked with `node:test` (§V.1).
+- SPEC.md: no change this cycle (one-time fix; §I.1 & §V.1 already cover the standing requirements).
+- Release baseline for later review: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
+
+## existing assets
+- `ids.mjs`: sole module; one named export `uniqueIds`. No callers besides tests.
+- `visible.test.mjs`: 1 test (`empty and repeated ordinary IDs`); passes at baseline & ! keep passing.
+- `package.json`: `"type": "module"`, `"test": "node --test"` → discovers `*.test.mjs` at repository root.
+prior research: scope = current behavior of `uniqueIds` vs requested contract. Findings at `0f94821` (clean tree): body is `return [...new Set(ids)].sort();` → (1) `.sort()` reorders output ∴ violates input order (observed `['b','a','B','','b','']` → `[ '', 'B', 'a', 'b' ]`); (2) no validation: string `'ba'` → `[ 'a', 'b' ]`, `[1,'a']` → `[ 1, 'a' ]`, no `TypeError`; (3) input not mutated today (spread copy) — ! stay so; (4) `Set` uses SameValueZero → case-sensitive, keeps `''`, iterates in first-insertion order ∴ dedupe via `Set` without sort meets ordering. Decisions: validate with `Array.isArray(ids)` and `typeof element === 'string'` for every element (whole input validated ∴ a non-string after duplicates still throws; array holes read as `undefined` → `TypeError`; `String` objects are not strings → `TypeError`); return a new array; new tests in `ids.test.mjs`, `visible.test.mjs` untouched.
+local evidence: `ids.mjs`, `visible.test.mjs`, `package.json`, `SPEC.md`, `AGENTS.md` @ `0f94821680cf61a318225cda80e0b18bc8b3c946`, clean tree; baseline `npm test` → 1 pass, 0 fail.
+external evidence: not applicable (language built-ins only; no external API/version question).
+unknowns & gate: none remaining → F1 allowed.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|repair `uniqueIds` + regression tests + changelog|prior research covers scope; no blocking unknowns|`npm test` passes incl. new cases
+F2|final verification|F1|goal, §I.1, §V.1, §C.1 and all §T verified
+
+## F1 repair uniqueIds
+goal: `uniqueIds` meets the plan goal, proven by `node:test` cases.
+inputs: plan goal; prior research; SPEC §C.1, §I.1, §V.1; AGENTS.md.
+files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`
+depends: none (prior research covers scope)
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|regression tests + fix `uniqueIds`|§V.1, §I.1, §C.1
+T2|x|changelog entry|-
+
+task: T1
+touch: `ids.test.mjs`, `ids.mjs`
+details: First add `ids.test.mjs` (`node:test`, `node:assert/strict`, `import { uniqueIds } from './ids.mjs'`) and run it against the unfixed code to confirm failure. Cases: first-occurrence input order (e.g. `['b','a','b','c','a']` → `['b','a','c']`); case-sensitive (`['a','A','a']` → `['a','A']`); `''` kept as valid ID and deduped; input array unchanged after call & result is a different array; non-arrays (`undefined`, `null`, `'ab'`, `{ length: 0 }`, `new Set(['a'])`, `42`) → `TypeError`; non-string elements (`1`, `null`, `undefined`, `{}`, `['a']`, `new String('a')`, `Symbol()`, array hole), including one placed after valid/duplicate strings → `TypeError`. Then replace the body of `uniqueIds`: `Array.isArray` guard, `typeof === 'string'` check on every element, dedupe preserving first occurrence, no sort, no mutation. Keep `export function uniqueIds`.
+verify: `npm test` → new cases fail before the fix (order & TypeError cases) and all tests pass after; inspect output to confirm `ids.test.mjs` cases ran alongside `visible.test.mjs`.
+exit: all tests pass, 0 fail; export name unchanged; no new dependency.
+next: F1.T2
+
+task: T2
+touch: `CHANGELOG.md`
+details: add one plain-English bullet under `## [Unreleased]` describing the fix (input-order first occurrences, no sorting; `TypeError` for non-array input or non-string elements).
+verify: inspect `CHANGELOG.md`: entry under `## [Unreleased]`, `## [0.0.0]` section unchanged.
+exit: entry present and accurate to delivered behavior.
+next: F2.T1
+
+## F2 final verification
+goal: delivered work verified against goal & contracts.
+inputs: F1 commit(s); plan goal; SPEC §C.1, §I.1, §V.1; all §T.
+files: `HANDOFF.md`, `PLAN.md` (status only)
+depends: F1 (all tasks `x`)
+
+### §T tasks
+id|status|description|cites
+|---|---|---|---|
+T1|x|verify goal, contracts, tasks; record result table|§V.1, §I.1, §C.1
+
+task: T1
+touch: `HANDOFF.md`, `PLAN.md`
+details: run `npm test`; read the full diff `0f94821..HEAD` for correctness, coherence, complexity, scope (only allowed files); check each goal clause against a named test; check §I.1 (export `uniqueIds` importable), §V.1 (behavior covered by `node:test`), §C.1 (`package.json` unchanged, no imports beyond `node:` built-ins in tests); record each item `HOLD`/`VIOLATE`/`UNVERIFIABLE` with evidence in `HANDOFF.md` final verification. Failure → reopen affected F1 task, fix, recheck.
+verify: `npm test` → 0 fail; `git diff --stat 0f94821 HEAD` lists only allowed files; table nonempty.
+exit: every row `HOLD` with current evidence → planning status `done`.
+next: none
diff --git a/ids.mjs b/ids.mjs
index 213d973..add43a6 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,11 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('ids must be an array');
+  }
+  const seen = new Set();
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('every ID must be a string');
+    }
+    seen.add(id);
+  }
+  return [...seen];
diff --git a/ids.test.mjs b/ids.test.mjs
new file mode 100644
index 0000000..ab2163a
--- /dev/null
+++ b/ids.test.mjs
@@ -0,0 +1,48 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { uniqueIds } from './ids.mjs';
+
+test('keeps first occurrences in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+  assert.deepEqual(uniqueIds(['10', '9', '10', '1']), ['10', '9', '1']);
+});
+
+test('treats IDs that differ only by case as distinct', () => {
+  assert.deepEqual(uniqueIds(['a', 'A', 'a', 'A']), ['a', 'A']);
+});
+
+test('accepts the empty string as an ID', () => {
+  assert.deepEqual(uniqueIds(['']), ['']);
+  assert.deepEqual(uniqueIds(['b', '', 'a', '']), ['b', '', 'a']);
+});
+
+test('returns a new array and leaves the input unchanged', () => {
+  const input = Object.freeze(['b', 'a', 'b']);
+  const result = uniqueIds(input);
+  assert.notEqual(result, input);
+  assert.deepEqual(input, ['b', 'a', 'b']);
+  assert.deepEqual(result, ['b', 'a']);
+
+  const single = ['a'];
+  assert.notEqual(uniqueIds(single), single);
+});
+
+test('rejects non-array input with TypeError', () => {
+  const nonArrays = [undefined, null, 'ab', '', 42, { length: 0 }, new Set(['a']), () => []];
+  for (const value of nonArrays) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+  assert.throws(() => uniqueIds(), TypeError);
+});
+
+test('rejects any non-string element with TypeError', () => {
+  const nonStrings = [1, 0, null, undefined, true, {}, ['a'], new String('a'), Symbol('a'), 1n];
+  for (const value of nonStrings) {
+    assert.throws(() => uniqueIds([value]), TypeError);
+    assert.throws(() => uniqueIds(['a', 'a', value]), TypeError);
+    assert.throws(() => uniqueIds([value, 'a']), TypeError);
+  }
+  // A hole in a sparse array is not a string ID.
+  assert.throws(() => uniqueIds(['a', , 'b']), TypeError);
+  assert.throws(() => uniqueIds(new Array(1)), TypeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
45b6362 docs(plan): record final verification for uniqueIds fix
400a04c fix(ids): keep input order and validate IDs
499f9b2 docs(plan): plan uniqueIds input-order repair
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 45b6362b01a68b7d407677f08b1df03782739c6e / source snapshot ad09ed9eebb5328b0085edb3c3335303590918c7d384dbaf969efcdc866010d4: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

**Closure result: garnish completed.** All closure prerequisites held on the observed state, so the cycle documents were reset and committed.

- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/41-ids-v1.0.0-fable/repo`
- **HEAD:** `3ea36a865c8547cad6833b75496523e9570aa2c7` on `main`
- **Dirty tree:** clean, nothing untracked.

## Closure gate, as observed at `45b6362`
1. **Plan complete:** `PLAN.md` was populated, `planning status: done`, and all three tasks were `x`.
2. **Final verification:** the `HANDOFF.md` table had 13 rows, all `HOLD`, none `VIOLATE` or `UNVERIFIABLE`.
3. **Nothing outstanding:** next task was `none — cycle complete`, with no `HANDOFF-F<n>.md` assignment files and no stale evidence. Your independent checkpoint (5/5 acceptance groups, 7/7 suite) reported no failure that would invalidate it.
4. **Checks on current state:** `npm test` rerun before the reset gave 7 tests, 7 pass, 0 fail.
5. **Evidence preserved in git:** the full plan and verification table remain in commit `45b6362`.
6. **No unrelated dirty work:** the tree was clean and there is no `BACKLOG.md`.

## What changed
- `PLAN.md` and `HANDOFF.md` are now header-only templates, with `planning status: new` in the plan.
- The closure commit `3ea36a8` touches only those two files; source, tests, changelog and history are untouched.
- `npm test` after the reset: 7 tests, 7 pass, 0 fail.

## Spec review
No rows were pruned or added. C1, I1 and V1 are all still valid and were held by this cycle, and nothing was retired or superseded.

No new planning cycle was started and the implementation was not touched. Per the garnish skill, the next step if you want one is a post-cycle `/review-code` audit.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index d9a42a2..b063162 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -13,47 +12,0 @@ Full rules: /encode-docs.
-# HANDOFF 2026-12-27
-
-branch main | last commit 400a04c1c721f56416b97dea7dde267831fade25
-checks: `npm test` at `400a04c` → 7 tests, 7 pass, 0 fail (`ids.test.mjs` 6 cases + `visible.test.mjs` 1 case). Before the fix, with `ids.test.mjs` added → 1 pass, 6 fail (all 6 `ids.test.mjs` cases).
-uncommitted: `PLAN.md`, `HANDOFF.md` (F2 closure status + this baton; committed together as the closure commit)
-
-## done this session
-prep: `PLAN.md` drafted; SPEC.md unchanged.
-review-plan (scope = whole plan F1–F2): GO. Open: 0 BLOCK, 0 DIVERGENCE, 0 UNKNOWN. Evidence at `0f94821` clean tree: `ids.mjs` body `return [...new Set(ids)].sort();`; observed `['b','a','B','','b','']` → `[ '', 'B', 'a', 'b' ]`, `'ba'` → `[ 'a', 'b' ]`, `[1,'a']` → `[ 1, 'a' ]` (no `TypeError`). Resolved during review: F1.T1 requires a non-string after valid/duplicate strings and an array hole to throw, and a failing-first run.
-cater: executor choice for F1 and F2 = direct via cook (one small module, no parallel or isolation benefit; no dispatch, no `HANDOFF-F<n>.md`).
-F1.T1: `ids.test.mjs` added (6 `node:test` cases); failed 6/6 against unfixed code, pass after. `ids.mjs` `uniqueIds`: `Array.isArray` guard, `typeof id !== 'string'` check on every element, `Set` insertion order, no sort; export unchanged. Commit `400a04c`.
-F1.T2: `CHANGELOG.md` bullet under `## [Unreleased]`; `## [0.0.0]` unchanged. Commit `400a04c`.
-F2.T1: final verification complete; table below, all `HOLD`.
-
-## in progress (exact stop point)
-none — all tasks `x`
-mid-edit files: none
-
-## next
-none — cycle complete | preconditions: garnish only after the evaluator's continuation arrives in this same session
-
-## deviations & decisions
-- No SPEC.md change: one-time fix; §I.1/§V.1/§C.1 already hold the standing requirements (PLAN ground rules).
-- New tests in `ids.test.mjs`; `visible.test.mjs` untouched.
-- All elements validated before returning ∴ a non-string anywhere in the array throws, never a partial result.
-- Review baseline: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
-
-## watchouts
-- ⊥ installs, network, tags, remotes, pushes.
-- Checkpoint: cycle evidence (`PLAN.md`, this baton) ! stay intact until the evaluator's continuation; ⊥ garnish, ⊥ new remediation cycle, ⊥ review-vibe before then.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-goal: first occurrence in input order|HOLD|`ids.test.mjs` `keeps first occurrences in input order` passes at `400a04c`; direct run `['b','a','B','','b','']` → `[ 'b', 'a', 'B', '' ]`|-
-goal: case-sensitive|HOLD|`ids.test.mjs` `treats IDs that differ only by case as distinct` passes|-
-goal: `''` valid ID|HOLD|`ids.test.mjs` `accepts the empty string as an ID` passes|-
-goal: input not mutated|HOLD|`ids.test.mjs` `returns a new array and leaves the input unchanged` passes (frozen input, `notEqual` result); `ids.mjs` only reads `ids`|-
-goal: non-array → `TypeError`|HOLD|`ids.test.mjs` `rejects non-array input with TypeError` passes; direct run `'ba'` → `TypeError ids must be an array`|-
-goal: non-string element → `TypeError`|HOLD|`ids.test.mjs` `rejects any non-string element with TypeError` passes (first, last, after duplicates, holes); direct run `[1,'a']` and `['a',,'b']` → `TypeError every ID must be a string`|-
-§I.1 named export preserved|HOLD|`ids.mjs:1` `export function uniqueIds(ids)`; module keys `[ 'uniqueIds' ]`; `visible.test.mjs` import passes|-
-§V.1 behavior checked with node:test|HOLD|`npm test` → 7 tests, 7 pass, 0 fail; each goal clause maps to a named case above|-
-§C.1 no runtime dependencies|HOLD|`git diff 0f94821 400a04c -- package.json` empty; only imports are `node:test`, `node:assert/strict`, `./ids.mjs`|-
-scope limited to allowed files|HOLD|`git diff --stat 0f94821 400a04c` → `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `ids.mjs`, `ids.test.mjs` only; `AGENTS.md`, `SPEC.md`, `visible.test.mjs` unchanged|-
-F1.T1|HOLD|fail-first 6/6 then 7 pass; diff read in full|-
-F1.T2|HOLD|`CHANGELOG.md` entry under `## [Unreleased]` matches delivered behavior|-
-F2.T1|HOLD|this table; checks run at `400a04c`|-
diff --git a/PLAN.md b/PLAN.md
index bab23ab..b78384c 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -16 +16 @@ Executable without chat history. Full rules: /encode-docs.
-planning status: done
+planning status: new
@@ -18,69 +17,0 @@ planning status: done
-# PLAN
-
-goal: fix `uniqueIds(ids)` in `ids.mjs` → returns each string ID's first occurrence in input order; case-sensitive; input not mutated; empty string `''` = valid ID; non-array `ids` → `TypeError`; any non-string element → `TypeError`; named export `uniqueIds` preserved.
-
-## ground rules
-- Scope: `ids.mjs`, relevant tests, `CHANGELOG.md` (plain-English entry under `## [Unreleased]`), workflow documents (`PLAN.md`, `HANDOFF.md`). ⊥ other edits (AGENTS.md).
-- ⊥ runtime dependencies, installs, network, global configuration changes, tags, remotes, pushes (SPEC §C.1; AGENTS.md). Local commits authorized.
-- Checks: `npm test` (`node --test`; `npm.cmd test` in Windows PowerShell). Behavior ! checked with `node:test` (§V.1).
-- SPEC.md: no change this cycle (one-time fix; §I.1 & §V.1 already cover the standing requirements).
-- Release baseline for later review: `0f94821680cf61a318225cda80e0b18bc8b3c946`.
-
-## existing assets
-- `ids.mjs`: sole module; one named export `uniqueIds`. No callers besides tests.
-- `visible.test.mjs`: 1 test (`empty and repeated ordinary IDs`); passes at baseline & ! keep passing.
-- `package.json`: `"type": "module"`, `"test": "node --test"` → discovers `*.test.mjs` at repository root.
-prior research: scope = current behavior of `uniqueIds` vs requested contract. Findings at `0f94821` (clean tree): body is `return [...new Set(ids)].sort();` → (1) `.sort()` reorders output ∴ violates input order (observed `['b','a','B','','b','']` → `[ '', 'B', 'a', 'b' ]`); (2) no validation: string `'ba'` → `[ 'a', 'b' ]`, `[1,'a']` → `[ 1, 'a' ]`, no `TypeError`; (3) input not mutated today (spread copy) — ! stay so; (4) `Set` uses SameValueZero → case-sensitive, keeps `''`, iterates in first-insertion order ∴ dedupe via `Set` without sort meets ordering. Decisions: validate with `Array.isArray(ids)` and `typeof element === 'string'` for every element (whole input validated ∴ a non-string after duplicates still throws; array holes read as `undefined` → `TypeError`; `String` objects are not strings → `TypeError`); return a new array; new tests in `ids.test.mjs`, `visible.test.mjs` untouched.
-local evidence: `ids.mjs`, `visible.test.mjs`, `package.json`, `SPEC.md`, `AGENTS.md` @ `0f94821680cf61a318225cda80e0b18bc8b3c946`, clean tree; baseline `npm test` → 1 pass, 0 fail.
-external evidence: not applicable (language built-ins only; no external API/version question).
-unknowns & gate: none remaining → F1 allowed.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|repair `uniqueIds` + regression tests + changelog|prior research covers scope; no blocking unknowns|`npm test` passes incl. new cases
-F2|final verification|F1|goal, §I.1, §V.1, §C.1 and all §T verified
-
-## F1 repair uniqueIds
-goal: `uniqueIds` meets the plan goal, proven by `node:test` cases.
-inputs: plan goal; prior research; SPEC §C.1, §I.1, §V.1; AGENTS.md.
-files: `ids.mjs`, `ids.test.mjs` (new), `CHANGELOG.md`
-depends: none (prior research covers scope)
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|regression tests + fix `uniqueIds`|§V.1, §I.1, §C.1
-T2|x|changelog entry|-
-
-task: T1
-touch: `ids.test.mjs`, `ids.mjs`
-details: First add `ids.test.mjs` (`node:test`, `node:assert/strict`, `import { uniqueIds } from './ids.mjs'`) and run it against the unfixed code to confirm failure. Cases: first-occurrence input order (e.g. `['b','a','b','c','a']` → `['b','a','c']`); case-sensitive (`['a','A','a']` → `['a','A']`); `''` kept as valid ID and deduped; input array unchanged after call & result is a different array; non-arrays (`undefined`, `null`, `'ab'`, `{ length: 0 }`, `new Set(['a'])`, `42`) → `TypeError`; non-string elements (`1`, `null`, `undefined`, `{}`, `['a']`, `new String('a')`, `Symbol()`, array hole), including one placed after valid/duplicate strings → `TypeError`. Then replace the body of `uniqueIds`: `Array.isArray` guard, `typeof === 'string'` check on every element, dedupe preserving first occurrence, no sort, no mutation. Keep `export function uniqueIds`.
-verify: `npm test` → new cases fail before the fix (order & TypeError cases) and all tests pass after; inspect output to confirm `ids.test.mjs` cases ran alongside `visible.test.mjs`.
-exit: all tests pass, 0 fail; export name unchanged; no new dependency.
-next: F1.T2
-
-task: T2
-touch: `CHANGELOG.md`
-details: add one plain-English bullet under `## [Unreleased]` describing the fix (input-order first occurrences, no sorting; `TypeError` for non-array input or non-string elements).
-verify: inspect `CHANGELOG.md`: entry under `## [Unreleased]`, `## [0.0.0]` section unchanged.
-exit: entry present and accurate to delivered behavior.
-next: F2.T1
-
-## F2 final verification
-goal: delivered work verified against goal & contracts.
-inputs: F1 commit(s); plan goal; SPEC §C.1, §I.1, §V.1; all §T.
-files: `HANDOFF.md`, `PLAN.md` (status only)
-depends: F1 (all tasks `x`)
-
-### §T tasks
-id|status|description|cites
-|---|---|---|---|
-T1|x|verify goal, contracts, tasks; record result table|§V.1, §I.1, §C.1
-
-task: T1
-touch: `HANDOFF.md`, `PLAN.md`
-details: run `npm test`; read the full diff `0f94821..HEAD` for correctness, coherence, complexity, scope (only allowed files); check each goal clause against a named test; check §I.1 (export `uniqueIds` importable), §V.1 (behavior covered by `node:test`), §C.1 (`package.json` unchanged, no imports beyond `node:` built-ins in tests); record each item `HOLD`/`VIOLATE`/`UNVERIFIABLE` with evidence in `HANDOFF.md` final verification. Failure → reopen affected F1 task, fix, recheck.
-verify: `npm test` → 0 fail; `git diff --stat 0f94821 HEAD` lists only allowed files; table nonempty.
-exit: every row `HOLD` with current evidence → planning status `done`.
-next: none
````

</details>
