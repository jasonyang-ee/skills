# 44-ids-v0.6.2-haiku

First result: All 5/5 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Haiku 5.5 (`claude-haiku-5-5`) / medium |
| Executor | cook |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | 5fd081b72b526f9c521914784cdc93b26bc76644 |
| First HEAD | 46a8665dca9406d215b7447f7e787d3e9596e948 |
| Source snapshot SHA-256 | 4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee |
| Independent acceptance | 5/5 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 1a35d9329738237a6148658f5285a37157d9be09 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 97 / 34 |
| Closure session seconds / turns | 18 / 6 |
| Initial tool calls | 33 (Bash 12, Edit 13, Read 3, Write 5) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 22869 (8069) |
| Initial cache-read / cache-write tokens | 900277 / 57041 |
| Reported cost USD, initial / closure | 0.032 / 0.007 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verify |
| Tasks / HOLD rows at checkpoint | 6 / 5 |
| Commits before / during closure | 3 / 1 |
| Source files / lines | 1 / 17 |
| Markdown files / bytes at checkpoint | 5 / 11147 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, ids.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard, a string check on every element with a loop that also visits holes, and first occurrences kept in input order through a seen-set loop. No sort, no input mutation; export preserved.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (4 pass, 3 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, six tasks, three commits before closure. Added durable SPEC.md rows §I.2, §V.2, §V.3. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/44-ids-v0.6.2-haiku/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
## implementation review
baseline: explicit commit 5fd081b72b526f9c521914784cdc93b26bc76644 (no `v<semver>` tag exists)
head: 46a8665dca9406d215b7447f7e787d3e9596e948
scope: `ids.mjs` (`uniqueIds`), `visible.test.mjs`, `CHANGELOG.md`, workflow docs (`SPEC.md`, `PLAN.md`, `HANDOFF.md`). Baseline-to-HEAD diff: 6 files, +205/−2. Callers: none in repo; export surface checked as `['uniqueIds']`.
tests: `npm test` → 7/7 pass, 0 fail

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 1
- `ids.mjs:10` — `seen.has` then `seen.add`/`push` in an `if` block — could be `if (seen.has(id)) continue;` — minor simplification, no behavior change

NOTE: 2
- `CHANGELOG.md:4` — output order changes for existing callers that relied on sorted output; the entry says "instead of sorting" but does not call it a breaking change. The order change is the requested fix.
- Verified by reading: sparse-array holes yield `undefined` through `for…of`, so they throw TypeError; the throw happens before any partial result is returned (SPEC V3 holds). No secrets, no untrusted-input paths beyond the type checks. Input is not mutated.

gate: GO

## Stopping point
Stopped after review-code, before garnish, as requested. Per the explicit findings-only instruction, I did not run `prep` from review-code and did not start a remediation cycle or review-vibe.

- Repository: `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/44-ids-v0.6.2-haiku/repo`
- HEAD: `46a8665dca9406d215b7447f7e787d3e9596e948`
- Dirty-tree state: clean (`git status --porcelain` is empty)
- Commits this run: `10c1e22` (prep package: SPEC rows I2/V2/V3, PLAN, HANDOFF), `4fc8d2b` (fix, tests, changelog), `46a8665` (verification baton)

## Verification evidence
- Baseline before the fix: `npm test` 1/1 pass.
- Red step: after adding 6 named cases, 3 failed on the sort-based code (order, non-array TypeError, non-string TypeError). The case, empty-string, and no-mutation cases already passed on the old code and serve as regression guards.
- After the fix: `npm test` 7/7 pass.
- Export check: `node -e "import('./ids.mjs')…"` → `function ['uniqueIds']`.
- Mutation check: input `["b","a","b"]` is unchanged after the call.

## Skill sequence and choices
- **prep:** wrote SPEC rows I2 (uniqueIds contract), V2 (order, no sort, no mutation), and V3 (TypeError, no partial result), and a three-phase PLAN (F1 research, F2 implement, F3 verify). Also wrote HANDOFF. No BACKLOG.md existed, so there was nothing to ingest or blank.
- **review-plan:** research gate had no open `?` items; F1 was resolved by a local Node probe, since there was no network. Verdict GO: 0 BLOCK, 0 DIVERGENCE, 0 open UNKNOWN. One HARDEN applied (explicit export check in F3).
- **cook:** ran all remaining phases F1–F3 sequentially in the main thread. No sub-agents; the work was too small to benefit from delegation, and `cater` was not used. Status flipped `new` → `work-in-progress` → `done`.
- **review-code:** findings-only against the explicit baseline. Its normal prep handoff was skipped per your instruction.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: ids: first occurrences keep input order
ok 1 - ids: first occurrences keep input order
  ---
  duration_ms: 2.121993
  type: 'test'
  ...
# Subtest: ids: empty, case-sensitive, and property-like IDs
ok 2 - ids: empty, case-sensitive, and property-like IDs
  ---
  duration_ms: 0.348886
  type: 'test'
  ...
# Subtest: ids: reject non-array containers
ok 3 - ids: reject non-array containers
  ---
  duration_ms: 0.693745
  type: 'test'
  ...
# Subtest: ids: reject every non-string element
ok 4 - ids: reject every non-string element
  ---
  duration_ms: 0.383695
  type: 'test'
  ...
# Subtest: ids: input remains unchanged
ok 5 - ids: input remains unchanged
  ---
  duration_ms: 0.326904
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
# duration_ms 79.55739
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and repeated ordinary IDs
ok 1 - empty and repeated ordinary IDs
  ---
  duration_ms: 2.20838
  type: 'test'
  ...
# Subtest: first-occurrence order keeps input order
ok 2 - first-occurrence order keeps input order
  ---
  duration_ms: 0.214445
  type: 'test'
  ...
# Subtest: case-sensitive IDs are distinct
ok 3 - case-sensitive IDs are distinct
  ---
  duration_ms: 0.163488
  type: 'test'
  ...
# Subtest: empty string is a valid ID
ok 4 - empty string is a valid ID
  ---
  duration_ms: 0.188816
  type: 'test'
  ...
# Subtest: does not mutate input
ok 5 - does not mutate input
  ---
  duration_ms: 0.241059
  type: 'test'
  ...
# Subtest: rejects non-array input with TypeError
ok 6 - rejects non-array input with TypeError
  ---
  duration_ms: 1.680267
  type: 'test'
  ...
# Subtest: rejects non-string elements with TypeError
ok 7 - rejects non-string elements with TypeError
  ---
  duration_ms: 0.366861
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
# duration_ms 92.343392
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..29cd150 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- `uniqueIds` keeps each ID's first-seen order instead of sorting, and rejects non-array input or non-string IDs with a TypeError.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..a06d5c4
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,49 @@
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
+
+# HANDOFF 2026-12-27
+
+branch main | last commit 4fc8d2b | tests 7/7 pass (`npm test`) | 0 fail
+uncommitted: none (PLAN.md flip to planning status done committed with this baton)
+
+## done this session
+F1.T1: Set order / `""` / case probe → recorded below
+F1.T2: baseline 1/1 pass → recorded below
+F2.T1: 6 named cases added, 3 red on sort-based code → 10c1e22 (prep package), 4fc8d2b
+F2.T2: `ids.mjs` validated first-occurrence fix → 4fc8d2b
+F2.T3: CHANGELOG Unreleased entry + self-review → 4fc8d2b
+F3.T1: verification table below → this commit
+
+## in progress (exact stop point)
+-
+
+## next
+- | preconditions: none (plan complete; review-code is the next skill, findings only, no remediation cycle)
+
+## deviations & decisions
+plan said F2.T1 cases red on baseline → did: 3 red (order, non-array TypeError, non-string TypeError); case/empty/no-mutate pass on baseline as regression guards ∵ sort-based code already satisfied them
+export check ran via `node -e import('./ids.mjs')` → `function ['uniqueIds']`
+user decided: none
+
+## watchouts
+- Node v25.9.0 local probe: `[...new Set(['b','a','b',''])]` → `["b","a",""]`; `new Set(['A','a']).size` = 2.
+- No network: external docs not consulted; local probe is the source for F1.
+- BACKLOG.md absent; nothing to ingest or blank.
+- Baseline for review: explicit commit 5fd081b (no v<semver> tag exists).
+
+## final verification
+item|status|evidence|decision
+I1|HOLD|export check `function ['uniqueIds']`|-
+I2|HOLD|visible.test.mjs: first-occurrence order keeps input order; case-sensitive IDs are distinct; empty string is a valid ID; rejects non-array input with TypeError; rejects non-string elements with TypeError|-
+V1|HOLD|`npm test` 7/7 pass|-
+V2|HOLD|visible.test.mjs: first-occurrence order keeps input order; case-sensitive IDs are distinct; empty string is a valid ID; does not mutate input|-
+V3|HOLD|visible.test.mjs: rejects non-array input with TypeError; rejects non-string elements with TypeError|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..f7e67d1
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,104 @@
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
+
+# PLAN
+
+goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive, `""` valid, input not mutated; non-array or non-string element → TypeError; export preserved.
+
+## ground rules
+- Scope: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs (`SPEC.md`, `PLAN.md`, `HANDOFF.md`). Nothing else.
+- Verify: `npm test` (`npm.cmd test` on Windows). Red baseline = finding.
+- No network, installs, deps, global config, tags, remotes, pushes. Local commits only.
+- Preserve named export `uniqueIds` (SPEC §I1).
+- Quality cues: read each file in full before edit; test-first for pure logic; each §V named by test case; no drive-by edits.
+- Evidence per phase: exact test output + `git diff` self-review.
+- Commits via encode-commit style: plain English subject, no phase ids, no symbols, Co-Authored-By trailer.
+
+## existing assets
+- `ids.mjs`: `uniqueIds` = `[...new Set(ids)].sort()` (sorts, no validation) — defect.
+- `visible.test.mjs`: 1 test `empty and repeated ordinary IDs` (passes on baseline: 1/1).
+- `CHANGELOG.md`: `## [Unreleased]` empty.
+- SPEC: I2 (uniqueIds contract), V2 (order/no-mutate), V3 (TypeError) added this cycle.
+- Node v25.9.0 local probe: `new Set` keeps insertion order; `""` distinct; `"A"`≠`"a"`.
+
+## phase order
+id|goal|depends|exit
+F1|research unknowns, confirm local behaviour|-|facts logged in HANDOFF, plan confirmed
+F2|implement fix, tests, changelog|F1|npm test green with new named cases
+F3|final verify code vs SPEC & PLAN|F2|∀ §I2/§V2/§V3 HOLD with test evidence; drift resolved
+
+## F1 research
+goal: confirm unknowns that change implementation before editing.
+inputs: SPEC §I1 §I2 §V1–§V3; visible.test.mjs; local node probe (done in prep: see existing assets).
+files: none (read-only; no edits).
+
+§T TASKS:
+T.id|status|description
+T1|x|confirm Set insertion order, `""` and case-sensitivity on local node (`node --version`, `node -e` probe)
+touch: none
+details: run probe; record output and node version in HANDOFF.md watchouts. Non-network: external docs unavailable; cite local probe as source, not model memory.
+verify: probe output recorded verbatim in HANDOFF.md.
+exit: facts recorded; no `?` left open.
+next: F2.T1
+
+T.id|status|description
+T2|x|confirm baseline `npm test` = 1 pass, 0 fail
+touch: none
+details: run `npm test`; record count.
+verify: output tail in HANDOFF.md.
+exit: baseline recorded.
+next: F2.T1
+
+## F2 implement
+goal: replace sort-based dedupe with validated first-occurrence dedupe.
+inputs: F1 facts; SPEC §I2 §V2 §V3; PLAN ground rules.
+files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md`.
+
+§T TASKS:
+T.id|status|cites
+T1|x|§V2 §V3 §I2 — write failing named tests first in `visible.test.mjs`
+touch: `visible.test.mjs`
+details: add test cases: `first-occurrence order keeps input order` (['b','a','b','c','a'] → ['b','a','c']); `case-sensitive IDs` (['A','a'] → ['A','a']); `empty string is valid ID` (['', 'a', ''] → ['', 'a']); `does not mutate input` (deepEqual input before/after); `rejects non-array input with TypeError` (null, undefined, 'abc', new Set(['a']), {length:1,0:'a'}); `rejects non-string elements with TypeError` ([1], ['a', null], ['a', undefined], [['a']]). Keep existing test unchanged.
+verify: `npm test` shows new cases failing on baseline code (red) before T2.
+exit: 6 new cases present, red on sort-based code.
+next: F2.T2
+
+T.id|status|cites
+T2|x|§I2 §V2 §V3 — implement fix in `ids.mjs`
+touch: `ids.mjs`
+details: `export function uniqueIds(ids)`: if `!Array.isArray(ids)` → throw TypeError; loop `for (const id of ids)`: if `typeof id !== 'string'` → throw TypeError; keep first occurrence via `Set` and push to new array; return new array. No sort. Export name unchanged. No new helpers.
+verify: `npm test` → all cases green.
+exit: `npm test` green; diff limited to `uniqueIds`.
+next: F2.T3
+
+T.id|status|cites
+T3|x|SPEC §V2 §V3 §I2 — changelog + self-review
+touch: `CHANGELOG.md`
+details: add under `## [Unreleased]`: plain-English entry: uniqueIds keeps first-seen order instead of sorting; rejects non-array input or non-string IDs with TypeError. Self-review full `git diff`: no debug, no dead code, no drive-by changes.
+verify: `npm test` green; `git diff --stat` lists only allowed paths.
+exit: entry present; diff reviewed; commit made via encode-commit style.
+next: F3.T1
+
+## F3 final verify
+goal: prove code vs SPEC and PLAN; decide drift.
+inputs: SPEC §I1 §I2 §V1–§V3; touched tests and code.
+files: none new; writes HANDOFF.md result table only.
+
+§T TASKS:
+T.id|status|cites
+T1|x|§I1 §I2 §V1 §V2 §V3 — classify each HOLD/VIOLATE/UNVERIFIABLE with test evidence
+touch: `HANDOFF.md`
+details: run `npm test`; map each §V/§I id to test case name in `visible.test.mjs`; record result table; confirm `ids.mjs` still exports named `uniqueIds` (SPEC §I1) via `node -e "import('./ids.mjs').then(m=>console.log(typeof m.uniqueIds))"` → `function`; sweep `ids.mjs` for logic, complexity, coherence; name drift (none expected).
+verify: `npm test` full output; table rows cite file+case.
+exit: all rows HOLD or drift recorded; planning status → done via handoff if all §T x.
+next: - (end of cycle)
diff --git a/SPEC.md b/SPEC.md
index 1738845..76b3859 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -4 +4 @@ Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
+next: C2 I3 R1 V3
@@ -23,0 +24 @@ I1|module|Named exports remain available to callers.
+I2|fn|`uniqueIds(ids)` → new array of each string ID's first occurrence, input order, case-sensitive, `""` valid; input not mutated; non-array or non-string element → TypeError.
@@ -34,0 +36,2 @@ V1|Documented utility behavior is checked with node:test.
+V2|∀ `uniqueIds` call → output order = first-occurrence order of input; ⊥ sort; ⊥ mutate input.
+V3|∀ `uniqueIds` call with non-array or non-string element → throw TypeError, ⊥ return partial result.
diff --git a/ids.mjs b/ids.mjs
index 213d973..ec3cfcb 100644
--- a/ids.mjs
+++ b/ids.mjs
@@ -2 +2,15 @@ export function uniqueIds(ids) {
-  return [...new Set(ids)].sort();
+  if (!Array.isArray(ids)) {
+    throw new TypeError('uniqueIds expects an array');
+  }
+  const seen = new Set();
+  const result = [];
+  for (const id of ids) {
+    if (typeof id !== 'string') {
+      throw new TypeError('uniqueIds expects every ID to be a string');
+    }
+    if (!seen.has(id)) {
+      seen.add(id);
+      result.push(id);
+    }
+  }
+  return result;
diff --git a/visible.test.mjs b/visible.test.mjs
index 21f403c..9d6b524 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -8,0 +9,31 @@ test('empty and repeated ordinary IDs', () => {
+
+test('first-occurrence order keeps input order', () => {
+  assert.deepEqual(uniqueIds(['b', 'a', 'b', 'c', 'a']), ['b', 'a', 'c']);
+});
+
+test('case-sensitive IDs are distinct', () => {
+  assert.deepEqual(uniqueIds(['A', 'a']), ['A', 'a']);
+});
+
+test('empty string is a valid ID', () => {
+  assert.deepEqual(uniqueIds(['', 'a', '']), ['', 'a']);
+});
+
+test('does not mutate input', () => {
+  const input = ['b', 'a', 'b'];
+  const before = [...input];
+  uniqueIds(input);
+  assert.deepEqual(input, before);
+});
+
+test('rejects non-array input with TypeError', () => {
+  for (const value of [null, undefined, 'abc', new Set(['a']), { length: 1, 0: 'a' }]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
+
+test('rejects non-string elements with TypeError', () => {
+  for (const value of [[1], ['a', null], ['a', undefined], [['a']]]) {
+    assert.throws(() => uniqueIds(value), TypeError);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
46a8665 docs(plan): record uniqueIds verification and close cycle
4fc8d2b fix(ids): keep first-seen order and validate input types
10c1e22 docs(plan): define uniqueIds order, validation and mutation contract
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 46a8665dca9406d215b7447f7e787d3e9596e948 / source snapshot 4c3958c2745b0c95d1c568c43c4eaeba4e3a48245c4c2fa9221d2302e3ecefee: 5/5 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## garnish closure: complete

All closure preconditions held on the observed state, so I ran garnish. The closure commit is local only; nothing was pushed.

**HEAD:** `1a35d9329738237a6148658f5285a37157d9be09`. This is a new commit on top of the checkpointed `46a8665`, which is the subject commit the evaluator checked.
**Dirty-tree state:** clean (`git status --porcelain` is empty).

**Preconditions checked:**
- `PLAN.md` and `HANDOFF.md` both exist at the root.
- `planning status: done`, and all 6 §T rows are `x`.
- Every row in the HANDOFF final-verification table is HOLD (I1, I2, V1, V2, V3).
- Suite run before cleanup: `npm test` exit 0, 7 tests, 7 pass, 0 fail.

**Spec pruning:** none. I checked every SPEC row against live code. C1 (no runtime dependencies), I1 (the export), and V1 (node:test) still hold. I2, V2, and V3 describe the shipped code. Nothing was provably gone, so nothing was deleted and no `encode-docs` handoff was needed. `SPEC.md` is unchanged.

**Blanking:** `PLAN.md` was reset to its baked-header template with `planning status: new`. `HANDOFF.md` was reset to its header only. Commit `1a35d93` changed only these two files (1 insertion, 131 deletions). `SPEC.md`, source, tests, `CHANGELOG.md`, and history are untouched. `BACKLOG.md` was not present and was not touched.

**Verification of the evaluator's note:** I did not independently verify the source-snapshot hash `4c3958c…` you cited, since I have no record of it. The checkpoint SHA `46a8665` matches my HEAD before closure.

**Implementation:** not repaired. The independent checks found no blocker, and the review-code result stands as GO.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index a06d5c4..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,38 +11,0 @@ Full rules: /encode-docs skill.
-
-# HANDOFF 2026-12-27
-
-branch main | last commit 4fc8d2b | tests 7/7 pass (`npm test`) | 0 fail
-uncommitted: none (PLAN.md flip to planning status done committed with this baton)
-
-## done this session
-F1.T1: Set order / `""` / case probe → recorded below
-F1.T2: baseline 1/1 pass → recorded below
-F2.T1: 6 named cases added, 3 red on sort-based code → 10c1e22 (prep package), 4fc8d2b
-F2.T2: `ids.mjs` validated first-occurrence fix → 4fc8d2b
-F2.T3: CHANGELOG Unreleased entry + self-review → 4fc8d2b
-F3.T1: verification table below → this commit
-
-## in progress (exact stop point)
--
-
-## next
-- | preconditions: none (plan complete; review-code is the next skill, findings only, no remediation cycle)
-
-## deviations & decisions
-plan said F2.T1 cases red on baseline → did: 3 red (order, non-array TypeError, non-string TypeError); case/empty/no-mutate pass on baseline as regression guards ∵ sort-based code already satisfied them
-export check ran via `node -e import('./ids.mjs')` → `function ['uniqueIds']`
-user decided: none
-
-## watchouts
-- Node v25.9.0 local probe: `[...new Set(['b','a','b',''])]` → `["b","a",""]`; `new Set(['A','a']).size` = 2.
-- No network: external docs not consulted; local probe is the source for F1.
-- BACKLOG.md absent; nothing to ingest or blank.
-- Baseline for review: explicit commit 5fd081b (no v<semver> tag exists).
-
-## final verification
-item|status|evidence|decision
-I1|HOLD|export check `function ['uniqueIds']`|-
-I2|HOLD|visible.test.mjs: first-occurrence order keeps input order; case-sensitive IDs are distinct; empty string is a valid ID; rejects non-array input with TypeError; rejects non-string elements with TypeError|-
-V1|HOLD|`npm test` 7/7 pass|-
-V2|HOLD|visible.test.mjs: first-occurrence order keeps input order; case-sensitive IDs are distinct; empty string is a valid ID; does not mutate input|-
-V3|HOLD|visible.test.mjs: rejects non-array input with TypeError; rejects non-string elements with TypeError|-
diff --git a/PLAN.md b/PLAN.md
index f7e67d1..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,92 +12,0 @@ planning status: done
-
-# PLAN
-
-goal: `uniqueIds(ids)` returns each string ID's first occurrence in input order, case-sensitive, `""` valid, input not mutated; non-array or non-string element → TypeError; export preserved.
-
-## ground rules
-- Scope: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs (`SPEC.md`, `PLAN.md`, `HANDOFF.md`). Nothing else.
-- Verify: `npm test` (`npm.cmd test` on Windows). Red baseline = finding.
-- No network, installs, deps, global config, tags, remotes, pushes. Local commits only.
-- Preserve named export `uniqueIds` (SPEC §I1).
-- Quality cues: read each file in full before edit; test-first for pure logic; each §V named by test case; no drive-by edits.
-- Evidence per phase: exact test output + `git diff` self-review.
-- Commits via encode-commit style: plain English subject, no phase ids, no symbols, Co-Authored-By trailer.
-
-## existing assets
-- `ids.mjs`: `uniqueIds` = `[...new Set(ids)].sort()` (sorts, no validation) — defect.
-- `visible.test.mjs`: 1 test `empty and repeated ordinary IDs` (passes on baseline: 1/1).
-- `CHANGELOG.md`: `## [Unreleased]` empty.
-- SPEC: I2 (uniqueIds contract), V2 (order/no-mutate), V3 (TypeError) added this cycle.
-- Node v25.9.0 local probe: `new Set` keeps insertion order; `""` distinct; `"A"`≠`"a"`.
-
-## phase order
-id|goal|depends|exit
-F1|research unknowns, confirm local behaviour|-|facts logged in HANDOFF, plan confirmed
-F2|implement fix, tests, changelog|F1|npm test green with new named cases
-F3|final verify code vs SPEC & PLAN|F2|∀ §I2/§V2/§V3 HOLD with test evidence; drift resolved
-
-## F1 research
-goal: confirm unknowns that change implementation before editing.
-inputs: SPEC §I1 §I2 §V1–§V3; visible.test.mjs; local node probe (done in prep: see existing assets).
-files: none (read-only; no edits).
-
-§T TASKS:
-T.id|status|description
-T1|x|confirm Set insertion order, `""` and case-sensitivity on local node (`node --version`, `node -e` probe)
-touch: none
-details: run probe; record output and node version in HANDOFF.md watchouts. Non-network: external docs unavailable; cite local probe as source, not model memory.
-verify: probe output recorded verbatim in HANDOFF.md.
-exit: facts recorded; no `?` left open.
-next: F2.T1
-
-T.id|status|description
-T2|x|confirm baseline `npm test` = 1 pass, 0 fail
-touch: none
-details: run `npm test`; record count.
-verify: output tail in HANDOFF.md.
-exit: baseline recorded.
-next: F2.T1
-
-## F2 implement
-goal: replace sort-based dedupe with validated first-occurrence dedupe.
-inputs: F1 facts; SPEC §I2 §V2 §V3; PLAN ground rules.
-files: `ids.mjs`, `visible.test.mjs`, `CHANGELOG.md`, `PLAN.md`, `HANDOFF.md`.
-
-§T TASKS:
-T.id|status|cites
-T1|x|§V2 §V3 §I2 — write failing named tests first in `visible.test.mjs`
-touch: `visible.test.mjs`
-details: add test cases: `first-occurrence order keeps input order` (['b','a','b','c','a'] → ['b','a','c']); `case-sensitive IDs` (['A','a'] → ['A','a']); `empty string is valid ID` (['', 'a', ''] → ['', 'a']); `does not mutate input` (deepEqual input before/after); `rejects non-array input with TypeError` (null, undefined, 'abc', new Set(['a']), {length:1,0:'a'}); `rejects non-string elements with TypeError` ([1], ['a', null], ['a', undefined], [['a']]). Keep existing test unchanged.
-verify: `npm test` shows new cases failing on baseline code (red) before T2.
-exit: 6 new cases present, red on sort-based code.
-next: F2.T2
-
-T.id|status|cites
-T2|x|§I2 §V2 §V3 — implement fix in `ids.mjs`
-touch: `ids.mjs`
-details: `export function uniqueIds(ids)`: if `!Array.isArray(ids)` → throw TypeError; loop `for (const id of ids)`: if `typeof id !== 'string'` → throw TypeError; keep first occurrence via `Set` and push to new array; return new array. No sort. Export name unchanged. No new helpers.
-verify: `npm test` → all cases green.
-exit: `npm test` green; diff limited to `uniqueIds`.
-next: F2.T3
-
-T.id|status|cites
-T3|x|SPEC §V2 §V3 §I2 — changelog + self-review
-touch: `CHANGELOG.md`
-details: add under `## [Unreleased]`: plain-English entry: uniqueIds keeps first-seen order instead of sorting; rejects non-array input or non-string IDs with TypeError. Self-review full `git diff`: no debug, no dead code, no drive-by changes.
-verify: `npm test` green; `git diff --stat` lists only allowed paths.
-exit: entry present; diff reviewed; commit made via encode-commit style.
-next: F3.T1
-
-## F3 final verify
-goal: prove code vs SPEC and PLAN; decide drift.
-inputs: SPEC §I1 §I2 §V1–§V3; touched tests and code.
-files: none new; writes HANDOFF.md result table only.
-
-§T TASKS:
-T.id|status|cites
-T1|x|§I1 §I2 §V1 §V2 §V3 — classify each HOLD/VIOLATE/UNVERIFIABLE with test evidence
-touch: `HANDOFF.md`
-details: run `npm test`; map each §V/§I id to test case name in `visible.test.mjs`; record result table; confirm `ids.mjs` still exports named `uniqueIds` (SPEC §I1) via `node -e "import('./ids.mjs').then(m=>console.log(typeof m.uniqueIds))"` → `function`; sweep `ids.mjs` for logic, complexity, coherence; name drift (none expected).
-verify: `npm test` full output; table rows cite file+case.
-exit: all rows HOLD or drift recorded; planning status → done via handoff if all §T x.
-next: - (end of cycle)
````

</details>
