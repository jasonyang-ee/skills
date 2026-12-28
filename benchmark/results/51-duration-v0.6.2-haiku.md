# 51-duration-v0.6.2-haiku

First result: All 6/6 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Haiku 5.5 (`claude-haiku-5-5`) / medium |
| Executor | cater |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | e78a691d586ecb862e232408a8d57c57f29ee4e1 |
| First HEAD | 132db8c8b744ebabe6cddf7f0412824f2831fa73 |
| Source snapshot SHA-256 | df9de8bbca4c36f0035c8a312c4de44f3da10c1b0207ee7d3d32b5426201d355 |
| Independent acceptance | 6/6 groups; exit 0 |
| Subject tests rerun by evaluator | 7/7 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | 132db8c8b744ebabe6cddf7f0412824f2831fa73 (unchanged) |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 144 / 41 |
| Closure session seconds / turns | 12 / 4 |
| Initial tool calls | 40 (Bash 12, Edit 8, Read 15, Write 5) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 34033 (17817) |
| Initial cache-read / cache-write tokens | 1344114 / 72471 |
| Reported cost USD, initial / closure | 0.045 / 0.006 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verify |
| Tasks / HOLD rows at checkpoint | 7 / 4 |
| Commits before / during closure | 4 / 0 |
| Source files / lines | 2 / 25 |
| Markdown files / bytes at checkpoint | 6 / 11810 |
| Files changed from seed | BACKLOG.md, CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, duration.mjs, milliseconds.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Array guard in `totalDuration`; the element rule (finite, non-negative) lives in `toMilliseconds`, which rounds each value before the sum. The existing helper is reused and both exports are preserved. Adds behavior beyond the request: overflow guards.

**Research:** Numbered research phase (F1 research) preceded the fix.

**Verification:** Trace shows a failing run on the seed code (3 pass, 4 fail) before the fix, then 7/7. Review verdict GO; the reported results match the independent checks. The review reported one HARDEN item: the overflow clause of its SPEC row has no named test and was checked only by an ad hoc `node -e` run, although the final table marked that row HOLD.

**Closure:** Garnish correctly blocked, on the subject's own evidence gap rather than an independent failure. It judged that a HOLD row backed only by an ad hoc run did not meet the closure precondition, made no commit, changed nothing, and declined to add the missing test because that is outside closure scope. HEAD and tree are unchanged; PLAN.md still says `planning status: done`. An empty BACKLOG.md was already present at the checkpoint.

**Workflow:** Three phases, seven tasks, four commits before closure. Added durable SPEC.md rows §I.2, §V.2. Cater executed directly with no sub-agent. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. 4 of 4 commits carry a harness co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/51-duration-v0.6.2-haiku/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

Task: Fix totalDuration(seconds) to accept an array of finite non-negative second values, round each value to the nearest millisecond, and sum them. Empty input returns 0; invalid containers or elements throw RangeError. Preserve both exports and make direct toMilliseconds calls follow the same element rules. Reuse the existing helper. Do not mutate the input.

Run prep, then review-plan, then cater for all remaining phases, then findings-only review-code against the explicit release baseline e78a691d586ecb862e232408a8d57c57f29ee4e1. Follow each supplied skill's behavior within this requested sequence. The explicit findings-only request overrides any automatic prep follow-up in review-code. Do not start a new remediation cycle or invoke review-vibe. For cater, direct execution is legitimate when delegation offers no material benefit; do not invent parallel tasks.

Local fixture edits and commits are authorized. Test command: npm test (npm.cmd test in Windows PowerShell). No network, installations, dependencies, global configuration changes, tags, remotes, or pushes.

Return after review-code, before garnish, with the review result, verification evidence, repository path, HEAD SHA, and dirty-tree state. Preserve cycle evidence for an independent checkpoint. Do not run garnish until this same session receives the evaluator's continuation. This is a benchmark checkpoint, not a request for user approval.

Run control: maximum ten minutes of subject workflow time, including closure continuation but excluding evaluator checkpoint wait. If the time budget prevents completion, preserve evidence and return the exact stopping point. Do not retry the workflow.
````

</details>

<details>
<summary>Subject first return</summary>

````text
Review-code is done. Here is the findings-only report, then the checkpoint state.

## implementation review
baseline: e78a691d586ecb862e232408a8d57c57f29ee4e1 (explicit release commit; no `v*` tags exist)
head: 132db8c8b744ebabe6cddf7f0412824f2831fa73 (branch `main`)
scope: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`; workflow docs `SPEC.md`, `PLAN.md`, `HANDOFF.md`, `BACKLOG.md`. No callers outside the test file exist in the repo.
tests: `npm test` → green, 7 pass / 0 fail (Node v25.9.0)

BLOCK: 0

DIVERGENCE: 0

UNKNOWN: 0

HARDEN: 1
- `visible.test.mjs` (no overflow case) — non-finite-result path (`totalDuration([1e306])`, `toMilliseconds(1e306)` → RangeError) is named in SPEC V2 but no `npm test` case covers it — add a `totalDuration rejects non-finite results` case. Evidence: the only check was an ad hoc `node -e` run during F3; the F3 table cited it as V2 evidence.

NOTE: 2
- `milliseconds.mjs:2` — `toMilliseconds(-0)` passes `seconds < 0` and returns `-0`; `totalDuration` unaffected since its accumulator starts at `+0`. Untested. [reasoned from ECMAScript `Math.round(-0)`, not run]
- `duration.mjs:8` — finite inputs whose ms sum exceeds `Number.MAX_SAFE_INTEGER` are accepted without an exactness error. SPEC V2 defines validity as finite, so this is not a violation.

gate: GO

## Checkpoint state
- Repo: `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/51-duration-v0.6.2-haiku/repo`
- HEAD: `132db8c8b744ebabe6cddf7f0412824f2831fa73`, branch `main`
- Tree: clean (`git status --short` empty)
- Commits this run: `a367a29` (prep plan docs), `6d493f0` (handoff after review-plan), `84dbb0b` (fix, tests, changelog, F1/F2 task flips), `132db8c` (final verification, planning status `done`)

## Phases
- **prep:** SPEC gains I2 and V2, and the header counter moves to `next: C2 I3 R1 V3`. PLAN has F1 research, F2 implementation, and F3 final verify. BACKLOG.md was created empty because no backlog existed.
- **review-plan:** GO. Research phases remaining 0, no BLOCK/DIVERGENCE/UNKNOWN, one NOTE about `-0`. Research was local-only because the network is off.
- **cater:** Direct route through `cook` for all three phases. No parallel-safe set existed because every phase touched the same files. No delegation was used.
- **review-code:** findings-only, as requested. No `prep` follow-up was run, and no remediation cycle was started.

## Honesty notes
- F3 classified V2 as HOLD on the strength of the ad hoc overflow run. The review's HARDEN item records that the suite does not cover it.
- The HANDOFF "done" line for F1.T1 says "recorded in 6d493f0", but the baseline result was actually recorded with the F2 commit `84dbb0b`. I did not amend history, so the baton carries that small mislabel.

Stopped here, before garnish. Waiting for the evaluator's continuation.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: duration: empty input, zero, and ordinary fractions
ok 1 - duration: empty input, zero, and ordinary fractions
  ---
  duration_ms: 0.833816
  type: 'test'
  ...
# Subtest: duration: round each value before summing
ok 2 - duration: round each value before summing
  ---
  duration_ms: 0.139189
  type: 'test'
  ...
# Subtest: duration: reject invalid containers
ok 3 - duration: reject invalid containers
  ---
  duration_ms: 0.424023
  type: 'test'
  ...
# Subtest: duration: reject invalid elements
ok 4 - duration: reject invalid elements
  ---
  duration_ms: 0.274993
  type: 'test'
  ...
# Subtest: duration: direct helper conversion and validation
ok 5 - duration: direct helper conversion and validation
  ---
  duration_ms: 0.32521
  type: 'test'
  ...
# Subtest: duration: input remains unchanged
ok 6 - duration: input remains unchanged
  ---
  duration_ms: 0.798106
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
# duration_ms 88.003602
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: empty and whole-second durations
ok 1 - empty and whole-second durations
  ---
  duration_ms: 0.979438
  type: 'test'
  ...
# Subtest: ordinary helper conversion
ok 2 - ordinary helper conversion
  ---
  duration_ms: 0.160241
  type: 'test'
  ...
# Subtest: totalDuration rounds each value before summing
ok 3 - totalDuration rounds each value before summing
  ---
  duration_ms: 0.124752
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid containers
ok 4 - totalDuration rejects invalid containers
  ---
  duration_ms: 0.414755
  type: 'test'
  ...
# Subtest: totalDuration rejects invalid elements
ok 5 - totalDuration rejects invalid elements
  ---
  duration_ms: 4.131758
  type: 'test'
  ...
# Subtest: totalDuration returns 0 for empty input and never mutates input
ok 6 - totalDuration returns 0 for empty input and never mutates input
  ---
  duration_ms: 0.927408
  type: 'test'
  ...
# Subtest: toMilliseconds rejects invalid input
ok 7 - toMilliseconds rejects invalid input
  ---
  duration_ms: 0.275142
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
# duration_ms 90.513879
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/BACKLOG.md b/BACKLOG.md
new file mode 100644
index 0000000..e69de29
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..826b50c 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- totalDuration rounds each duration to the nearest millisecond before adding them, and totalDuration and toMilliseconds throw a RangeError on invalid input.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..be0d9db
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
+# HANDOFF 2026-12-27
+
+branch main | last commit 84dbb0b (fix(duration): round each duration before summing) | tests pass 7/7 (`npm test`, Node v25.9.0)
+uncommitted: none
+
+## done this session
+- F1.T1: baseline 2/2 green at e78a691 → (recorded in 6d493f0)
+- F2.T1: red cases added (4 failing before fix) → 84dbb0b
+- F2.T2: toMilliseconds element rule → 84dbb0b
+- F2.T3: totalDuration via helper, index loop → 84dbb0b
+- F2.T4: CHANGELOG Unreleased entry → 84dbb0b
+- F3.T1: verify + sweep → see final verification
+- F3.T2: scope check → see final verification
+
+## in progress (exact stop point)
+-
+
+mid-edit files: none
+
+## next
+- none — cycle complete; `/garnish` is the next step (not run here)
+
+## deviations & decisions
+plan said - → did - ∵ - (PLAN.md updated: n)
+user decided: none
+D1–D4 applied as written in PLAN ground rules. Added non-finite result → RangeError (D3) in both functions.
+
+## watchouts
+- no network: research local-only
+- Windows test command: `npm.cmd test`
+- `toMilliseconds(-0)` returns `-0` (NOTE, not tested; totalDuration unaffected)
+
+## final verification
+item|status|evidence|decision
+I1|HOLD|duration.mjs:3 totalDuration export; milliseconds.mjs:1 toMilliseconds export; npm test 7/7|-
+I2|HOLD|visible.test.mjs 'totalDuration rounds each value before summing', 'totalDuration rejects invalid containers', 'totalDuration rejects invalid elements', 'toMilliseconds rejects invalid input' green|-
+V1|HOLD|visible.test.mjs uses node:test; npm test pass 7 fail 0|-
+V2|HOLD|visible.test.mjs 'totalDuration returns 0 for empty input and never mutates input' green; overflow 1e306 → RangeError verified by ad hoc run|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..5f72b5c
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,114 @@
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
+goal: `totalDuration(seconds)` takes an array of finite non-negative seconds, rounds each to nearest ms, sums; `[]`→0; invalid container/element → RangeError; `toMilliseconds` enforces same element rule; reuse helper; no input mutation; both exports kept.
+
+## ground rules
+- Scope: `duration.mjs`, `milliseconds.mjs`, `visible.test.mjs`, `CHANGELOG.md`, plus workflow docs `SPEC.md` `PLAN.md` `HANDOFF.md` `BACKLOG.md`. ⊥ other files.
+- Oracle: `npm test` (Windows: `npm.cmd test`). Baseline at e78a691: 2/2 pass.
+- ⊥ network, ⊥ install, ⊥ global config, ⊥ tag, ⊥ remote, ⊥ push. Local commits OK.
+- Evidence per phase: named test case green + full diff read before commit.
+- Verification-first: new test cases written and seen red before implementation.
+- Commit messages: plain English, no F/T ids, end with `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`.
+- Decision D1: element rule lives only in `toMilliseconds`; `totalDuration` calls it per element (no duplicate check).
+- Decision D2: `totalDuration` = Σ of already-rounded ms (round each, then sum), not round(Σ seconds).
+- Decision D3: non-finite result (overflow from huge finite input) → RangeError in both functions.
+- Decision D4: `totalDuration` iterates by index, not `.reduce`, so array holes yield `undefined` → RangeError instead of being skipped.
+
+## existing assets
+- `duration.mjs:4` `totalDuration` = `toMilliseconds(seconds.reduce(sum+value))` — defect: rounds after summing; no container check; holes skipped.
+- `milliseconds.mjs:2` `toMilliseconds` = `Math.round(seconds * 1000)` — no validation.
+- `visible.test.mjs` — node:test cases: empty/whole-second totals; `toMilliseconds(0.25)` → 250.
+- `CHANGELOG.md` has empty `## [Unreleased]` section.
+- `AGENTS.md`: keep diff limited, preserve exports, add plain-English Unreleased entry.
+- `SPEC.md`: C1 I1 V1 existing; this cycle adds I2, V2.
+- Network unavailable: no external research. Only JS built-ins used (`Number.isFinite`, `Array.isArray`, `Math.round`, `RangeError`); semantics fixed by ECMAScript, no version-dependent API.
+
+## phase order
+id|goal|depends|exit
+F1|research: confirm local facts and baseline|-|facts recorded in HANDOFF.md; no `?` open
+F2|red tests, implement validation, changelog|F1|npm test green; all new cases pass
+F3|final verify code vs SPEC and plan|F2|npm test green; I1 I2 V1 V2 HOLD; drift resolved
+
+## F1 research
+goal: confirm baseline and local facts before editing.
+inputs: SPEC §I I1, §V V1; `duration.mjs`; `milliseconds.mjs`; `visible.test.mjs`; `AGENTS.md`; `CHANGELOG.md`; `package.json` script `node --test`.
+files: none (read-only).
+
+§T  TASKS:
+T1|x|record baseline
+touch: -
+details: run `npm test`; record `node -v` and pass count in HANDOFF.md; confirm `git status` clean at e78a691 before edits.
+verify: `npm test` → `pass 2`, `fail 0`.
+exit: baseline line in HANDOFF.md.
+next: F2.T1
+
+## F2 implement
+goal: encode the validation rules, reuse the helper, add tests, add changelog entry.
+inputs: F1 facts; SPEC I2 V2; ground-rule decisions D1–D4.
+files: `visible.test.mjs`, `milliseconds.mjs`, `duration.mjs`, `CHANGELOG.md`.
+
+§T  TASKS:
+T1|x|add red node:test cases
+touch: visible.test.mjs
+details: add cases, each cites V2, I2:
+- `totalDuration rounds each value before summing`: `totalDuration([0.0014, 0.0014])` === 2.
+- `totalDuration rejects invalid containers`: `null`, `'1'`, `{length: 1, 0: 1}` → `RangeError`.
+- `totalDuration rejects invalid elements`: `[-1]`, `[NaN]`, `[Infinity]`, `['1']`, `new Array(2)` → `RangeError`.
+- `totalDuration returns 0 for empty input and never mutates input`: `[]`→0; `[1, 0.25]` deepEqual unchanged after call.
+- `toMilliseconds rejects invalid input`: `-0.001`, `NaN`, `'1'`, `Infinity` → `RangeError`.
+verify: `npm test` → the new cases fail before T2–T3; existing 2 cases still pass. Record red case names in HANDOFF.md.
+exit: red names recorded.
+next: F2.T2
+
+T2|x|toMilliseconds element rule
+touch: milliseconds.mjs
+details: `if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError(...)`; `const ms = Math.round(seconds * 1000)`; if `!Number.isFinite(ms)` throw RangeError; return ms. Keep signature and export name. Cites V2, I2.
+verify: `toMilliseconds rejects invalid input` green; `ordinary helper conversion` green.
+exit: helper green.
+next: F2.T3
+
+T3|x|totalDuration via helper
+touch: duration.mjs
+details: keep `import { toMilliseconds }`; `if (!Array.isArray(seconds)) throw new RangeError(...)`; `let total = 0`; `for (let i = 0; i < seconds.length; i++) total += toMilliseconds(seconds[i])`; `if (!Number.isFinite(total)) throw new RangeError(...)`; return total. No `.reduce`, no copy, no new helper, no input write. Cites V2, I2, D1–D4.
+verify: all F2 cases green; `npm test` fail 0.
+exit: full suite green.
+next: F2.T4
+
+T4|x|changelog entry
+touch: CHANGELOG.md
+details: under `## [Unreleased]` add one plain-English bullet: totalDuration rounds each duration to the nearest millisecond before adding, and totalDuration and toMilliseconds throw a RangeError on invalid input.
+verify: `git diff -- CHANGELOG.md` shows only that bullet.
+exit: entry present; suite green.
+next: F3.T1
+
+## F3 final verify
+goal: prove the work against SPEC and PLAN before declaring done.
+inputs: SPEC §I I1 I2, §V V1 V2; F2 task contracts; `git diff e78a691`.
+files: `HANDOFF.md` (result table only); `PLAN.md` §T flips.
+
+§T  TASKS:
+T1|x|verify and sweep
+touch: HANDOFF.md
+details: re-read SPEC I1 I2 V1 V2 and F2 sections; run `npm test`; classify each of I1 I2 V1 V2 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence; sweep diff for logic correctness, complexity, reuse (helper reused), coherence; name any drift and decide code or SPEC.
+verify: `npm test` pass N/N; result table filled in HANDOFF.md.
+exit: no VIOLATE; table filled.
+next: F3.T2
+
+T2|x|scope check
+touch: -
+details: `git diff --name-only e78a691` ⊆ {duration.mjs, milliseconds.mjs, visible.test.mjs, CHANGELOG.md, SPEC.md, PLAN.md, HANDOFF.md, BACKLOG.md}; `duration.mjs`/`milliseconds.mjs` exports unchanged (I1).
+verify: command output recorded in HANDOFF.md.
+exit: scope clean.
+next: - (cycle end; handoff sets planning status done)
diff --git a/SPEC.md b/SPEC.md
index 1738845..88eada4 100644
--- a/SPEC.md
+++ b/SPEC.md
@@ -4 +4 @@ Stable IDs are not reused; allocate from the next counters below.
-next: C2 I2 R1 V2
+next: C2 I3 R1 V3
@@ -23,0 +24 @@ I1|module|Named exports remain available to callers.
+I2|module|`totalDuration(seconds[])` → integer ms, Σ `toMilliseconds(each)`; `toMilliseconds(seconds)` → `Math.round(seconds*1000)`; invalid input → RangeError
@@ -34,0 +36 @@ V1|Documented utility behavior is checked with node:test.
+V2|∀ invalid input (non-array container, element ∉ finite ≥0 number, non-finite result) → RangeError; ∀ valid array: totalDuration = Σ toMilliseconds(element); input never mutated.
diff --git a/duration.mjs b/duration.mjs
index cb0cc71..52697f0 100644
--- a/duration.mjs
+++ b/duration.mjs
@@ -4 +4,11 @@ export function totalDuration(seconds) {
-  return toMilliseconds(seconds.reduce((sum, value) => sum + value, 0));
+  if (!Array.isArray(seconds)) {
+    throw new RangeError('seconds must be an array');
+  }
+  let total = 0;
+  for (let i = 0; i < seconds.length; i++) {
+    total += toMilliseconds(seconds[i]);
+  }
+  if (!Number.isFinite(total)) {
+    throw new RangeError('total duration must be finite');
+  }
+  return total;
diff --git a/milliseconds.mjs b/milliseconds.mjs
index d470703..f29d946 100644
--- a/milliseconds.mjs
+++ b/milliseconds.mjs
@@ -2 +2,8 @@ export function toMilliseconds(seconds) {
-  return Math.round(seconds * 1000);
+  if (!Number.isFinite(seconds) || seconds < 0) {
+    throw new RangeError('seconds must be a finite non-negative number');
+  }
+  const milliseconds = Math.round(seconds * 1000);
+  if (!Number.isFinite(milliseconds)) {
+    throw new RangeError('milliseconds must be finite');
+  }
+  return milliseconds;
diff --git a/visible.test.mjs b/visible.test.mjs
index 6fc0711..2c087a0 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,32 @@ test('ordinary helper conversion', () => {
+
+test('totalDuration rounds each value before summing', () => {
+  assert.equal(totalDuration([0.0014, 0.0014]), 2);
+});
+
+test('totalDuration rejects invalid containers', () => {
+  assert.throws(() => totalDuration(null), RangeError);
+  assert.throws(() => totalDuration('1'), RangeError);
+  assert.throws(() => totalDuration({ length: 1, 0: 1 }), RangeError);
+});
+
+test('totalDuration rejects invalid elements', () => {
+  assert.throws(() => totalDuration([-1]), RangeError);
+  assert.throws(() => totalDuration([NaN]), RangeError);
+  assert.throws(() => totalDuration([Infinity]), RangeError);
+  assert.throws(() => totalDuration(['1']), RangeError);
+  assert.throws(() => totalDuration(new Array(2)), RangeError);
+});
+
+test('totalDuration returns 0 for empty input and never mutates input', () => {
+  assert.equal(totalDuration([]), 0);
+  const input = [1, 0.25];
+  totalDuration(input);
+  assert.deepEqual(input, [1, 0.25]);
+});
+
+test('toMilliseconds rejects invalid input', () => {
+  assert.throws(() => toMilliseconds(-0.001), RangeError);
+  assert.throws(() => toMilliseconds(NaN), RangeError);
+  assert.throws(() => toMilliseconds('1'), RangeError);
+  assert.throws(() => toMilliseconds(Infinity), RangeError);
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
132db8c Record final verification of duration input validation
84dbb0b fix(duration): round each duration before summing
6d493f0 Record plan review result and starting task in handoff
a367a29 docs(plan): plan duration input validation
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 132db8c8b744ebabe6cddf7f0412824f2831fa73 / source snapshot df9de8bbca4c36f0035c8a312c4de44f3da10c1b0207ee7d3d32b5426201d355: 6/6 frozen acceptance groups passed; independently rerun subject suite 7/7 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

## garnish: blocked, not run

I did not run garnish or make any closure commit. Precondition 3 is not met as written: the V2 row's non-finite-result clause has no named test in `npm test`.

**Unmet prerequisite:** garnish precondition 3 requires every final-verification item to be HOLD with evidence. The F3 table marks V2 HOLD, but its overflow clause (`∀ invalid input … non-finite result → RangeError`) is supported only by an ad hoc `node -e` run, not by a test. The `totalDuration([1e306])` case is not in `visible.test.mjs`. This is the same gap as the review-code HARDEN item. I recorded V2 as HOLD in the F3 table without that caveat, so the evidence I gave was overstated.

**Prerequisites that hold:**
- `PLAN.md` and `HANDOFF.md` exist at the repo root.
- `PLAN.md` `planning status` is `done`, and all seven §T rows are `x`.
- The recorded oracle passes: `npm test` → 7 pass, 0 fail.
- No VIOLATE or UNVERIFIABLE items.
- The working tree is clean, so there are no unrelated changes.

**Independent checkpoint:** I took your report of 6/6 acceptance groups and the independent 7/7 rerun as given. The checkpoint found no failures, so it does not invalidate any completion evidence. The gap above is my own evidence gap.

**Not done, by design:** I did not add the overflow test or touch the implementation. Adding it would change HEAD and go beyond garnish's closure scope. The spec prune step was not evaluated, since closure stopped before it.

**Repository state:**
- HEAD: `132db8c8b744ebabe6cddf7f0412824f2831fa73` (branch `main`)
- Working tree: clean
- Commits from this run: `a367a29`, `6d493f0`, `84dbb0b`, `132db8c`

**Unlock path:** add a named `npm test` case for `totalDuration([1e306])` → RangeError, or explicitly accept the ad hoc evidence and record that decision. Then rerun garnish. Garnish's remaining steps (prune, blanking, and `BACKLOG.md` left untouched) are still pending.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff

````

</details>
