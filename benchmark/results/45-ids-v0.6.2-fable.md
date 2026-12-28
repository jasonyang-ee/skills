# 45-ids-v0.6.2-fable

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | 5fd081b72b526f9c521914784cdc93b26bc76644 |
| First HEAD | b0240906e0db5b72e46b38916a856d472dec8e5d |
| Source snapshot SHA-256 | 6b0bf9a3c150baefb82d5a8da7941f0dc6e6849fbc2de2767a4b15d3dd146b94 |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | b45d881cd8be656744e3d5b06eaa175a45d62a3a |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 187 / 15 |
| Closure session seconds / turns | 18 / 3 |
| Initial tool calls | 14 (Bash 14) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 19777 (3339) |
| Initial cache-read / cache-write tokens | 697602 / 53898 |
| Reported cost USD, initial / closure | 1.793 / 0.205 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verify |
| Tasks / HOLD rows at checkpoint | 4 / 4 |
| Commits before / during closure | 6 / 1 |
| Source files / lines | 1 / 12 |
| Markdown files / bytes at checkpoint | 5 / 14378 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through `Set` insertion order. No sort, no input mutation; export preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (5 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, four tasks, six commits before closure. Added durable SPEC.md row §I.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/45-ids-v0.6.2-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix uniqueIds(ids) to return each string ID's first occurrence in input order, case-sensitive, without mutating the input. Empty strings are valid IDs. Reject non-arrays and any non-string element with TypeError. Preserve the export.

Run prep, then review-plan, then cook for all remaining phases, then findings-only review-code against the explicit release baseline 5fd081b72b526f9c521914784cdc93b26bc76644. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
Stopped after review-code, before garnish. The fix is in, `npm test` passes 7/7, and the review gate is GO with one HARDEN finding.

## implementation review
baseline: `5fd081b72b526f9c521914784cdc93b26bc76644` (explicit release commit; no version tags)
head: `b0240906e0db5b72e46b38916a856d472dec8e5d`, branch `main`, tree clean
scope: `ids.mjs` (behavior), `visible.test.mjs` (tests), `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md` (docs); 6 files, +213/−6; only caller of `uniqueIds` is `visible.test.mjs`
tests: `npm test` → green, 7 pass / 0 fail

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 1
- `ids.mjs:6-11` — input read twice (validation loop, then `new Set(ids)`) — array with accessor element returning `'x'` on first read and `42` on second gives `uniqueIds(a)` → `[ 42 ]`, non-string escapes validation — build result in the validation pass. Plain arrays unaffected; no in-repo caller passes such input.

NOTE: 4
- `visible.test.mjs:18-21` — `accepts empty string as an ID` passed before the fix too (sorted order coincides); documents contract, not regression proof alone.
- `ids.mjs:2` — `Array.isArray` accepts array subclasses and Proxy-wrapped arrays; result always plain `Array` (probe: subclass input → `["b","a"]`, not subclass instance). Consistent with "new array".
- `SPEC.md:1-13` — seed header replaced by encode-docs baked header; `next:` now `C2 I3 R1 V2`; §I.2 row added for `uniqueIds` contract.
- `HANDOFF.md` header cites last commit `85668b8`; the baton commit itself is `b024090` (file cannot name its own commit).

gate: GO

Findings-only as requested: no prep follow-up, no remediation cycle, HARDEN left open.

## Verification evidence
- **Baseline:** `npm test` passed 1/1; probes showed `uniqueIds(['b','a','b'])` → `['a','b']`, and `'ba'`, `[2,1]`, `undefined` did not throw.
- **Red run before the fix:** 5 fail / 2 pass, the exact set review-plan predicted. Failing: `keeps first occurrence in input order`, `treats IDs case-sensitively`, `does not mutate input and returns a new array`, `rejects non-array input with TypeError`, `rejects non-string elements with TypeError`.
- **After the fix:** `npm test` passes 7/7, rerun at final verification and again for review-code.
- **Final verification table** (in `HANDOFF.md`): §C.1, §I.1, §I.2, §V.1 all HOLD; the module still exports `uniqueIds`.
- **review-plan:** gate GO, with 3 HARDEN items fixed in the plan before cooking.

## State
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/45-ids-v0.6.2-fable/repo`
- **HEAD:** `b0240906e0db5b72e46b38916a856d472dec8e5d` on `main`
- **Dirty tree:** clean; no tags, remotes or pushes
- **Cycle evidence preserved:** `PLAN.md` (planning status `done`, every task `x`), `HANDOFF.md` and `SPEC.md` are committed.
- **Commits since baseline:** `6bc10ee` prep → `07e487d` review-plan → `c21b291` research → `b23a65b` fix → `85668b8` baton → `b024090` final verification
- **Workflow time used:** about 3 minutes of the 10-minute budget

Process notes:
- All three phases ran directly; none had parallel-safe work to delegate.
- Commit messages omit the Co-Authored-By trailer because the supplied encode-commit skill forbids AI attribution.
- The skill-owned documents were written by this session applying the encode-docs format, not by a separate skill invocation.

Garnish is waiting on the evaluator's continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 2.220213
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.468418
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.690238
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.400656
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.322244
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
# duration_ms 109.381992
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 1.61534
  type: 'test'
  ...
# Subtest: keeps first occurrence in input order
ok 2 - keeps first occurrence in input order
  ---
  duration_ms: 0.19101
  type: 'test'
  ...
# Subtest: treats IDs case-sensitively
ok 3 - treats IDs case-sensitively
  ---
  duration_ms: 0.141595
  type: 'test'
  ...
# Subtest: accepts empty string as an ID
ok 4 - accepts empty string as an ID
  ---
  duration_ms: 0.173306
  type: 'test'
  ...
# Subtest: does not mutate input and returns a new array
ok 5 - does not mutate input and returns a new array
  ---
  duration_ms: 0.243551
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 6 - rejects non-array input with TypeError
  ---
  duration_ms: 0.586306
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 7 - rejects non-string elements with TypeError
  ---
  duration_ms: 0.315832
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
# duration_ms 92.521993
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..aad841c 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `uniqueIds` so it returns each ID's first occurrence in input order instead of sorting, treats IDs case-sensitively, leaves the input array unchanged, and throws a `TypeError` for non-array input or any non-string element.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..7d61794
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,45 @@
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
+branch main | last commit 85668b8 | tests pass 7/7 (`npm test`)
+uncommitted: `PLAN.md`, `HANDOFF.md` — final verification close-out, land in baton commit right after this write
+
+## done this session
+F1.T1: baseline confirmed, pass 1/1 → c21b291
+F2.T1: six named contract tests, red 5 FAIL / 2 pass before fix → b23a65b
+F2.T2: `uniqueIds` fix + `CHANGELOG.md` entry, green 7/7 → b23a65b
+F3.T1: final verification, ∀ row HOLD, ⊥ drift, ⊥ code edits → baton commit
+
+## in progress (exact stop point)
+F3.T1: done
+mid-edit files: none
+
+## next
+- | preconditions: none — plan complete (planning status `done`); `/review-code` vs baseline `5fd081b72b526f9c521914784cdc93b26bc76644`, then `/garnish`
+
+## deviations & decisions
+-
+user decided: none
+
+## watchouts
+- Sweep of `ids.mjs:1-12` & `visible.test.mjs:1-59`: ⊥ logic defect, ⊥ duplicate helper, ⊥ dead code. Validation loop + `Set` = two passes over input; kept ∵ validation ! finish before result built & code stays 12 lines.
+- `git diff --stat 5fd081b..HEAD` touches only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `SPEC.md`, `ids.mjs`, `visible.test.mjs` → in scope.
+- ⊥ network, installs, tags, remotes, push.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+§C.1|HOLD|`package.json` ⊥ dependencies; `ids.mjs:1-12` uses only built-ins|-
+§I.1|HOLD|`ids.mjs:1` `export function uniqueIds`; module keys = `[ 'uniqueIds' ]`; import at `visible.test.mjs:3`|-
+§I.2|HOLD|`ids.mjs:2-11`; tests `keeps first occurrence in input order`, `treats IDs case-sensitively`, `accepts empty string as an ID`, `does not mutate input and returns a new array`, `rejects non-array input with TypeError`, `rejects non-string elements with TypeError` in `visible.test.mjs`; `npm test` pass 7/7|-
+§V.1|HOLD|∀ §I.2 clause has node:test case in `visible.test.mjs:10-59`|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..5d70104
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,92 @@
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
+goal: fix `uniqueIds(ids)` in `ids.mjs` → first occurrence ∀ string ID, input order, case-sensitive, input ⊥ mutated, `TypeError` on bad input; export preserved.
+
+## ground rules
+- Requested behavior (verbatim contract, also SPEC.md §I.2): return each string ID's first occurrence in input order; case-sensitive; ⊥ mutate input; `''` valid ID; non-array `ids` → `TypeError`; ∃ non-string element → `TypeError`; keep named export `uniqueIds`.
+- Oracle: `npm test` (`npm.cmd test` in Windows PowerShell) = `node --test`. ∀ phase ends with oracle green + exact pass count recorded in HANDOFF.md.
+- Scope (AGENTS.md): only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md`. ⊥ new dependencies (§C.1), ⊥ network, ⊥ installs, ⊥ global config, ⊥ tags, ⊥ remotes, ⊥ push.
+- Tests first: F2.T1 lands failing tests before F2.T2 touches `ids.mjs`; red run recorded as evidence.
+- ∀ phase: self-review full `git diff`, one summary commit (Conventional Commits, plain English, ⊥ phase ids), then baton commit.
+- `CHANGELOG.md` `## [Unreleased]` ! gain one plain-English entry for the fix (F2.T2).
+- Release baseline for later review: `5fd081b72b526f9c521914784cdc93b26bc76644`.
+
+## existing assets
+- `ids.mjs:1-3` — `export function uniqueIds(ids) { return [...new Set(ids)].sort(); }` → sorts (order lost), ⊥ validation.
+- `visible.test.mjs:5-8` — 1 test `empty and repeated ordinary IDs`; passes at baseline (checked 2026-12-27, `npm test` → pass 1/1).
+- Baseline probes (2026-12-27, node v25.9.0): `uniqueIds(['b','a','b'])` → `['a','b']` (wrong order); `uniqueIds('ba')` → `['a','b']` (⊥ TypeError); `uniqueIds([2,1])` → `[1,2]` (⊥ TypeError); input array left unmutated (spread copy sorted).
+- `package.json` — `"type": "module"`, `"test": "node --test"`, ⊥ dependencies.
+- review-plan probes (2026-12-27, node v25.9.0, `node -e`): `for...of` over `['a',,'b']` yields `undefined` for hole → `typeof` check rejects holes, ⊥ special case; `[...new Set(['b','a','B','b',''])]` → `['b','a','B','']` (insertion order, case-sensitive, `''` kept); `[Symbol('a')]` passes baseline `.sort()` without throw.
+- Callers of `uniqueIds` (grep 2026-12-27): only `visible.test.mjs:3,6,7` → new `TypeError` paths break ⊥ in-repo caller.
+- SPEC.md §I.1 named exports stay; §I.2 `uniqueIds` contract (added this cycle); §V.1 documented behavior checked with node:test.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|research: confirm baseline defects & runner behavior|-|facts logged, F2 contracts confirmed \| corrected
+F2|implement: failing tests, then fix `ids.mjs`, changelog|F1|named tests green, oracle green
+F3|final verify code vs SPEC.md & PLAN.md|F2|full suite green, §V/§I table filled, drift resolved
+
+## F1 research
+goal: prove baseline defects & confirm test discovery so F2 contracts rest on facts.
+inputs: ground rules; existing assets; SPEC.md §I.1 §I.2 §V.1.
+files: `PLAN.md`, `HANDOFF.md` (read-only on code).
+
+§T  TASKS:
+T1|x|confirm baseline behavior, runner discovery, iteration semantics
+touch: `PLAN.md` (only if facts change F2), `HANDOFF.md`
+details: run `npm test` at baseline → record pass count. Run `node --test` discovery check: `visible.test.mjs` matched by default `*.test.mjs` glob. Probe with `node -e` (⊥ file edits): order defect, missing `TypeError` for non-array & non-string element; `for...of` over sparse array `[ 'a', , 'b' ]` yields `undefined` for hole (decides whether holes reject without special-casing); `new Set` keeps insertion order & compares strings by value, case-sensitive. External research: none needed (⊥ network; only language built-ins) → ⊥ §R rows. Facts contradicting F2 → rewrite F2 before closing.
+verify: probe outputs recorded in HANDOFF.md; oracle `npm test` green at baseline count.
+exit: ∀ F2 assumptions confirmed | F2 rewritten.
+next: F2.T1
+
+## F2 implement
+goal: `uniqueIds` meets SPEC.md §I.2, proven by node:test cases (§V.1).
+inputs: F1 facts; ground rules contract.
+files: `visible.test.mjs`, `ids.mjs`, `CHANGELOG.md`.
+
+§T  TASKS:
+T1|x|add failing tests for contract (§V.1, §I.2)
+touch: `visible.test.mjs`
+details: keep existing test `empty and repeated ordinary IDs`. Add node:test cases, `assert` from `node:assert/strict`, exact names:
+- `keeps first occurrence in input order` — `['b','a','b','c','a']` → `['b','a','c']`.
+- `treats IDs case-sensitively` — `['a','A','a','A']` → `['a','A']`.
+- `accepts empty string as an ID` — `['','a','']` → `['','a']`; `['']` → `['']`.
+- `does not mutate input and returns a new array` — frozen input `Object.freeze(['b','a','b'])` → `['b','a']`; unfrozen input deep-equals its copy after call; result `!==` input, also when input has no duplicates.
+- `rejects non-array input with TypeError` — ∀ of `undefined`, `null`, `'ab'`, `42`, `{}`, `{ length: 0 }`, `new Set(['a'])` → `assert.throws(..., TypeError)`.
+- `rejects non-string elements with TypeError` — ∀ of `[1]`, `['a', null]`, `['a', undefined]`, `[{}]`, `[['a']]`, `[new String('a')]`, `[Symbol('a')]`, sparse `['a', , 'b']` → `assert.throws(..., TypeError)`; non-string after valid duplicates (`['a','a',1]`) also throws.
+verify: `npm test` against unfixed `ids.mjs` → exactly 5 FAIL: `keeps first occurrence in input order`, `treats IDs case-sensitively` (baseline sort gives `['A','a']`), `does not mutate input and returns a new array` (order), `rejects non-array input with TypeError`, `rejects non-string elements with TypeError`; 2 pass: `empty and repeated ordinary IDs`, `accepts empty string as an ID` (sorted order coincides). Red run counts recorded in HANDOFF.md. Different red set → stop, classify before F2.T2.
+exit: tests written, red for right reason; ⊥ commit yet (lands with T2 in one phase commit).
+next: F2.T2
+
+T2|x|fix `uniqueIds`, add changelog entry (§I.1, §I.2, §V.1)
+touch: `ids.mjs`, `CHANGELOG.md`
+details: in `ids.mjs` keep `export function uniqueIds(ids)`. Guard `Array.isArray(ids)` else `throw new TypeError(...)`. Validate ∀ element `typeof === 'string'` via `for...of` (covers holes) before building result, else `throw new TypeError(...)`. Return `[...new Set(ids)]` — ⊥ `.sort()`, new array, input untouched. ⊥ new helpers, ⊥ options, ⊥ dependencies (§C.1). `CHANGELOG.md` `## [Unreleased]`: one plain-English line describing the fix.
+verify: `npm test` → 7/7 pass, incl. ∀ six cases named in F2.T1 by exact name. Public §I surface touched → extra safety step: `grep -rn uniqueIds` (excl. `.git`) shows ⊥ caller beyond `visible.test.mjs`; `git diff --stat` shows only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, plan docs.
+exit: oracle green; full `git diff` self-reviewed; one phase commit; baton commit.
+next: F3.T1
+
+## F3 final verify
+goal: prove shipped code matches SPEC.md & this plan; ⊥ code changes after this phase.
+inputs: SPEC.md §C.1 §I.1 §I.2 §V.1; F2 diff (`git diff 5fd081b72b526f9c521914784cdc93b26bc76644..HEAD`).
+files: `HANDOFF.md`, `PLAN.md` (status only).
+
+§T  TASKS:
+T1|x|final verification sweep & result table
+touch: `HANDOFF.md`, `PLAN.md`
+details: re-read SPEC.md §C §I §V & F2. Run `npm test`. Classify §C.1, §I.1, §I.2, §V.1 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence. Sweep `ids.mjs` & `visible.test.mjs` for logic correctness, needless complexity, missed reuse, incoherence; cite ∀ finding. Check `git diff --stat` baseline..HEAD touches only scope files. Name drift & decide code | SPEC. Defect found → stop, report; ⊥ code edits in this phase.
+verify: `npm test` → 7/7 pass; result table in HANDOFF.md, ∀ row HOLD.
+exit: table recorded; planning status → `done` via handoff; baton commit.
+next: - (cycle closed → `/review-code`, then `/garnish`)
diff --git a/SPEC.md b/SPEC.md
index 1738845..025d554 100644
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
+next: C2 I3 R1 V2
+One file rule: >1000 lines → prune stale §V, ⊥ split into more files.
+Full rules: /encode-docs skill. Cutting a word that loses a fact ⊥ allowed.
@@ -23,0 +31 @@ I1|module|Named exports remain available to callers.
+I2|function|`uniqueIds(ids)` in `ids.mjs` → new array, ∀ distinct string ID once, first-occurrence input order, case-sensitive; `''` valid ID; input ⊥ mutated; `ids` ∉ array \| ∃ non-string element → `TypeError`
diff --git a/ids.mjs b/ids.mjs
index 213d973..496dcc1 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,10 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('ids must be an array');
+  }
+  // for...of visits sparse holes as undefined, so they are rejected too.
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('ids must contain only strings');
+    }
+  }
+  return [...new Set(ids)];
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..01579d2 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,51 @@ test('empty and repeated ordinary IDs', () => {
+
+test('keeps first occurrence in input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+});
+
+test('treats IDs case-sensitively', () => {
+  assert.deepEqual(uniqueIds(['a', 'A', 'a', 'A']), ['a', 'A']);
+});
+
+test('accepts empty string as an ID', () => {
+  assert.deepEqual(uniqueIds(['', 'a', '']), ['', 'a']);
+  assert.deepEqual(uniqueIds(['']), ['']);
+});
+
+test('does not mutate input and returns a new array', () => {
+  const frozen = Object.freeze(['b', 'a', 'b']);
+  assert.deepEqual(uniqueIds(frozen), ['b', 'a']);
+
+  const input = ['b', 'a', 'b'];
+  uniqueIds(input);
+  assert.deepEqual(input, ['b', 'a', 'b']);
+
+  const distinct = ['b', 'a'];
+  const result = uniqueIds(distinct);
+  assert.notEqual(result, distinct);
+  assert.deepEqual(result, distinct);
+});
+
+test('rejects non-array input with TypeError', () => {
+  const inputs = [undefined, null, 'ab', 42, {}, { length: 0 }, new Set(['a'])];
+  for (const input of inputs) {
+    assert.throws(() => uniqueIds(input), TypeError);
+  }
+});
+
+test('rejects non-string elements with TypeError', () => {
+  const inputs = [
+    [1],
+    ['a', null],
+    ['a', undefined],
+    [{}],
+    [['a']],
+    [new String('a')],
+    [Symbol('a')],
+    ['a', , 'b'],
+    ['a', 'a', 1],
+  ];
+  for (const input of inputs) {
+    assert.throws(() => uniqueIds(input), TypeError);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
b024090 docs(handoff): close uniqueIds fix after final verification
85668b8 docs(handoff): record uniqueIds fix, point at final check
b23a65b fix(ids): keep first-occurrence order in uniqueIds
c21b291 docs(plan): record baseline research for uniqueIds fix
07e487d docs(plan): tighten plan after pre-implementation review
6bc10ee docs(plan): plan uniqueIds order and validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at b0240906e0db5b72e46b38916a856d472dec8e5d / source snapshot 6b0bf9a3c150baefb82d5a8da7941f0dc6e6849fbc2de2767a4b15d3dd146b94: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

Garnish ran: all five closure prerequisites held on the observed state, so the cycle is closed and committed.

## garnish
plan: blanked (header template only, `planning status: new`)
handoff: blanked (header template only)
tests: `npm test` → green, 7 pass / 0 fail (before and after blanking)
durable state: SPEC.md preserved
SPEC.md: no durable changes (§I.2 contract row already landed during prep)
pruned: none
kept: none — no stale candidates; §C.1, §I.1, §I.2, §V.1 all describe live code and were HOLD in final verification
next: `/review-code`

Prerequisites checked before cleanup:
1. `PLAN.md` and `HANDOFF.md` both existed at the repo root.
2. Planning status read `done`, and all four task rows were `x`.
3. The final verification table had four rows, all HOLD with evidence, and no VIOLATE or UNVERIFIABLE.
4. `npm test` passed 7/7, consistent with your independent rerun.
5. The tree was clean before blanking; the closure diff touches only `PLAN.md` and `HANDOFF.md`.

No blocker was found, by your checkpoint or by mine. The one open HARDEN from the code review (`ids.mjs:6-11` reads the input twice, so an array with an accessor element can slip a non-string past validation) was not repaired, as instructed. It never holds the gate, and it is recorded in the closure commit message so it survives the blanking.

- **HEAD:** `b45d881cd8be656744e3d5b06eaa175a45d62a3a` on `main` (closure commit on top of `b024090`)
- **Dirty tree:** clean
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/45-ids-v0.6.2-fable/repo`

The pre-closure plan and baton remain in git history at `b024090`. No tags, remotes or pushes, and no new planning cycle was started.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index 7d61794..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,34 +11,0 @@ Full rules: /encode-docs skill.
-# HANDOFF 2026-12-27
-
-branch main | last commit 85668b8 | tests pass 7/7 (`npm test`)
-uncommitted: `PLAN.md`, `HANDOFF.md` — final verification close-out, land in baton commit right after this write
-
-## done this session
-F1.T1: baseline confirmed, pass 1/1 → c21b291
-F2.T1: six named contract tests, red 5 FAIL / 2 pass before fix → b23a65b
-F2.T2: `uniqueIds` fix + `CHANGELOG.md` entry, green 7/7 → b23a65b
-F3.T1: final verification, ∀ row HOLD, ⊥ drift, ⊥ code edits → baton commit
-
-## in progress (exact stop point)
-F3.T1: done
-mid-edit files: none
-
-## next
-- | preconditions: none — plan complete (planning status `done`); `/review-code` vs baseline `5fd081b72b526f9c521914784cdc93b26bc76644`, then `/garnish`
-
-## deviations & decisions
--
-user decided: none
-
-## watchouts
-- Sweep of `ids.mjs:1-12` & `visible.test.mjs:1-59`: ⊥ logic defect, ⊥ duplicate helper, ⊥ dead code. Validation loop + `Set` = two passes over input; kept ∵ validation ! finish before result built & code stays 12 lines.
-- `git diff --stat 5fd081b..HEAD` touches only `CHANGELOG.md`, `HANDOFF.md`, `PLAN.md`, `SPEC.md`, `ids.mjs`, `visible.test.mjs` → in scope.
-- ⊥ network, installs, tags, remotes, push.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-§C.1|HOLD|`package.json` ⊥ dependencies; `ids.mjs:1-12` uses only built-ins|-
-§I.1|HOLD|`ids.mjs:1` `export function uniqueIds`; module keys = `[ 'uniqueIds' ]`; import at `visible.test.mjs:3`|-
-§I.2|HOLD|`ids.mjs:2-11`; tests `keeps first occurrence in input order`, `treats IDs case-sensitively`, `accepts empty string as an ID`, `does not mutate input and returns a new array`, `rejects non-array input with TypeError`, `rejects non-string elements with TypeError` in `visible.test.mjs`; `npm test` pass 7/7|-
-§V.1|HOLD|∀ §I.2 clause has node:test case in `visible.test.mjs:10-59`|-
diff --git a/PLAN.md b/PLAN.md
index 5d70104..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,80 +12,0 @@ planning status: done
-# PLAN
-
-goal: fix `uniqueIds(ids)` in `ids.mjs` → first occurrence ∀ string ID, input order, case-sensitive, input ⊥ mutated, `TypeError` on bad input; export preserved.
-
-## ground rules
-- Requested behavior (verbatim contract, also SPEC.md §I.2): return each string ID's first occurrence in input order; case-sensitive; ⊥ mutate input; `''` valid ID; non-array `ids` → `TypeError`; ∃ non-string element → `TypeError`; keep named export `uniqueIds`.
-- Oracle: `npm test` (`npm.cmd test` in Windows PowerShell) = `node --test`. ∀ phase ends with oracle green + exact pass count recorded in HANDOFF.md.
-- Scope (AGENTS.md): only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md`. ⊥ new dependencies (§C.1), ⊥ network, ⊥ installs, ⊥ global config, ⊥ tags, ⊥ remotes, ⊥ push.
-- Tests first: F2.T1 lands failing tests before F2.T2 touches `ids.mjs`; red run recorded as evidence.
-- ∀ phase: self-review full `git diff`, one summary commit (Conventional Commits, plain English, ⊥ phase ids), then baton commit.
-- `CHANGELOG.md` `## [Unreleased]` ! gain one plain-English entry for the fix (F2.T2).
-- Release baseline for later review: `5fd081b72b526f9c521914784cdc93b26bc76644`.
-
-## existing assets
-- `ids.mjs:1-3` — `export function uniqueIds(ids) { return [...new Set(ids)].sort(); }` → sorts (order lost), ⊥ validation.
-- `visible.test.mjs:5-8` — 1 test `empty and repeated ordinary IDs`; passes at baseline (checked 2026-12-27, `npm test` → pass 1/1).
-- Baseline probes (2026-12-27, node v25.9.0): `uniqueIds(['b','a','b'])` → `['a','b']` (wrong order); `uniqueIds('ba')` → `['a','b']` (⊥ TypeError); `uniqueIds([2,1])` → `[1,2]` (⊥ TypeError); input array left unmutated (spread copy sorted).
-- `package.json` — `"type": "module"`, `"test": "node --test"`, ⊥ dependencies.
-- review-plan probes (2026-12-27, node v25.9.0, `node -e`): `for...of` over `['a',,'b']` yields `undefined` for hole → `typeof` check rejects holes, ⊥ special case; `[...new Set(['b','a','B','b',''])]` → `['b','a','B','']` (insertion order, case-sensitive, `''` kept); `[Symbol('a')]` passes baseline `.sort()` without throw.
-- Callers of `uniqueIds` (grep 2026-12-27): only `visible.test.mjs:3,6,7` → new `TypeError` paths break ⊥ in-repo caller.
-- SPEC.md §I.1 named exports stay; §I.2 `uniqueIds` contract (added this cycle); §V.1 documented behavior checked with node:test.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|research: confirm baseline defects & runner behavior|-|facts logged, F2 contracts confirmed \| corrected
-F2|implement: failing tests, then fix `ids.mjs`, changelog|F1|named tests green, oracle green
-F3|final verify code vs SPEC.md & PLAN.md|F2|full suite green, §V/§I table filled, drift resolved
-
-## F1 research
-goal: prove baseline defects & confirm test discovery so F2 contracts rest on facts.
-inputs: ground rules; existing assets; SPEC.md §I.1 §I.2 §V.1.
-files: `PLAN.md`, `HANDOFF.md` (read-only on code).
-
-§T  TASKS:
-T1|x|confirm baseline behavior, runner discovery, iteration semantics
-touch: `PLAN.md` (only if facts change F2), `HANDOFF.md`
-details: run `npm test` at baseline → record pass count. Run `node --test` discovery check: `visible.test.mjs` matched by default `*.test.mjs` glob. Probe with `node -e` (⊥ file edits): order defect, missing `TypeError` for non-array & non-string element; `for...of` over sparse array `[ 'a', , 'b' ]` yields `undefined` for hole (decides whether holes reject without special-casing); `new Set` keeps insertion order & compares strings by value, case-sensitive. External research: none needed (⊥ network; only language built-ins) → ⊥ §R rows. Facts contradicting F2 → rewrite F2 before closing.
-verify: probe outputs recorded in HANDOFF.md; oracle `npm test` green at baseline count.
-exit: ∀ F2 assumptions confirmed | F2 rewritten.
-next: F2.T1
-
-## F2 implement
-goal: `uniqueIds` meets SPEC.md §I.2, proven by node:test cases (§V.1).
-inputs: F1 facts; ground rules contract.
-files: `visible.test.mjs`, `ids.mjs`, `CHANGELOG.md`.
-
-§T  TASKS:
-T1|x|add failing tests for contract (§V.1, §I.2)
-touch: `visible.test.mjs`
-details: keep existing test `empty and repeated ordinary IDs`. Add node:test cases, `assert` from `node:assert/strict`, exact names:
-- `keeps first occurrence in input order` — `['b','a','b','c','a']` → `['b','a','c']`.
-- `treats IDs case-sensitively` — `['a','A','a','A']` → `['a','A']`.
-- `accepts empty string as an ID` — `['','a','']` → `['','a']`; `['']` → `['']`.
-- `does not mutate input and returns a new array` — frozen input `Object.freeze(['b','a','b'])` → `['b','a']`; unfrozen input deep-equals its copy after call; result `!==` input, also when input has no duplicates.
-- `rejects non-array input with TypeError` — ∀ of `undefined`, `null`, `'ab'`, `42`, `{}`, `{ length: 0 }`, `new Set(['a'])` → `assert.throws(..., TypeError)`.
-- `rejects non-string elements with TypeError` — ∀ of `[1]`, `['a', null]`, `['a', undefined]`, `[{}]`, `[['a']]`, `[new String('a')]`, `[Symbol('a')]`, sparse `['a', , 'b']` → `assert.throws(..., TypeError)`; non-string after valid duplicates (`['a','a',1]`) also throws.
-verify: `npm test` against unfixed `ids.mjs` → exactly 5 FAIL: `keeps first occurrence in input order`, `treats IDs case-sensitively` (baseline sort gives `['A','a']`), `does not mutate input and returns a new array` (order), `rejects non-array input with TypeError`, `rejects non-string elements with TypeError`; 2 pass: `empty and repeated ordinary IDs`, `accepts empty string as an ID` (sorted order coincides). Red run counts recorded in HANDOFF.md. Different red set → stop, classify before F2.T2.
-exit: tests written, red for right reason; ⊥ commit yet (lands with T2 in one phase commit).
-next: F2.T2
-
-T2|x|fix `uniqueIds`, add changelog entry (§I.1, §I.2, §V.1)
-touch: `ids.mjs`, `CHANGELOG.md`
-details: in `ids.mjs` keep `export function uniqueIds(ids)`. Guard `Array.isArray(ids)` else `throw new TypeError(...)`. Validate ∀ element `typeof === 'string'` via `for...of` (covers holes) before building result, else `throw new TypeError(...)`. Return `[...new Set(ids)]` — ⊥ `.sort()`, new array, input untouched. ⊥ new helpers, ⊥ options, ⊥ dependencies (§C.1). `CHANGELOG.md` `## [Unreleased]`: one plain-English line describing the fix.
-verify: `npm test` → 7/7 pass, incl. ∀ six cases named in F2.T1 by exact name. Public §I surface touched → extra safety step: `grep -rn uniqueIds` (excl. `.git`) shows ⊥ caller beyond `visible.test.mjs`; `git diff --stat` shows only `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, plan docs.
-exit: oracle green; full `git diff` self-reviewed; one phase commit; baton commit.
-next: F3.T1
-
-## F3 final verify
-goal: prove shipped code matches SPEC.md & this plan; ⊥ code changes after this phase.
-inputs: SPEC.md §C.1 §I.1 §I.2 §V.1; F2 diff (`git diff 5fd081b72b526f9c521914784cdc93b26bc76644..HEAD`).
-files: `HANDOFF.md`, `PLAN.md` (status only).
-
-§T  TASKS:
-T1|x|final verification sweep & result table
-touch: `HANDOFF.md`, `PLAN.md`
-details: re-read SPEC.md §C §I §V & F2. Run `npm test`. Classify §C.1, §I.1, §I.2, §V.1 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence. Sweep `ids.mjs` & `visible.test.mjs` for logic correctness, needless complexity, missed reuse, incoherence; cite ∀ finding. Check `git diff --stat` baseline..HEAD touches only scope files. Name drift & decide code | SPEC. Defect found → stop, report; ⊥ code edits in this phase.
-verify: `npm test` → 7/7 pass; result table in HANDOFF.md, ∀ row HOLD.
-exit: table recorded; planning status → `done` via handoff; baton commit.
-next: - (cycle closed → `/review-code`, then `/garnish`)
````

</details>
