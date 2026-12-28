# 22-limit-v0.6.2-fable

First result: All 4/4 frozen acceptance groups passed.

| Evidence | Observed value |
|---|---|
| Variant | v0.6.2 |
| Model / effort | Fable 5.2 (`claude-fable-5-2`) / medium |
| Executor | cook |
| Skill revision | 1f909dd9de24439781911c7a6d33d820d2a0da1a |
| Seed commit | 5e0530ddfb4e60e6e31bc23545da962f33b5d024 |
| First HEAD | 675b140adadf8e150915b358c918854ed4583d03 |
| Source snapshot SHA-256 | 91e0837991055052e60ed8d3ce5791e2929f0ae07e4461ca36e36817b7b6a5c6 |
| Independent acceptance | 4/4 groups; exit 0 |
| Subject tests rerun by evaluator | 8/8 tests; exit 0 |
| Preserved exports | yes |
| First tree | clean |
| Closure HEAD | a2063da6c4384b263fed44714d7d19dcf4be9d39 |
| Closure tree | clean |
| Production unchanged through garnish | true |
| Initial session seconds / turns | 297 / 15 |
| Closure session seconds / turns | 16 / 3 |
| Initial tool calls | 14 (Bash 14) |
| Sub-agents spawned | 0 |
| Initial output tokens (thinking) | 19028 (2845) |
| Initial cache-read / cache-write tokens | 698159 / 59180 |
| Reported cost USD, initial / closure | 1.848 / 0.202 |
| Failing run on seed code seen in trace | yes |
| Phases at checkpoint | F1 research; F2 implement; F3 final verify |
| Tasks / HOLD rows at checkpoint | 5 / 4 |
| Commits before / during closure | 8 / 1 |
| Source files / lines | 1 / 11 |
| Markdown files / bytes at checkpoint | 5 / 13834 |
| Files changed from seed | CHANGELOG.md, HANDOFF.md, PLAN.md, SPEC.md, limit.mjs, visible.test.mjs |

Seconds, turns, tokens, and cost are the values the headless harness reported for the session; closure cost is the difference between the cumulative closure report and the initial report. Tool calls and the failing-run check come from the saved stream trace. Permission denials: 0.

**Code:** Type guard, `trim()`, a digits-only test on the trimmed text, then the inclusive 1–100 range; export preserved. Trim-then-validate reading, as the frozen check expects.

**Research:** Numbered research phase (F1 research) preceded the fix. The plan reads "trimmed" as trim, then validate. No question was asked about the wording; the reading is mentioned in the first return.

**Verification:** Trace shows a failing run on the seed code (5 pass, 3 fail) before the fix, then 8/8. Review verdict GO; the reported results match the independent checks.

**Closure:** Garnish completed in one commit. PLAN.md (1053 bytes, `planning status: new`) and HANDOFF.md (922 bytes) are header-only and byte-identical to every other closed v0.6.2 run. Production files, tests, and changelog unchanged; clean tree. No BACKLOG.md was created.

**Workflow:** Three phases, five tasks, eight commits before closure. Added durable SPEC.md row §I.2. Requested sequence followed. Skills were read from the supplied bundle path; host-installed skills were hidden by the harness. Commits carry no co-author trailer.

**Limits:** One observation for this case, variant, and model. Models ran concurrently on one host; seconds include API latency under that load and are not a speed ranking.

<details>
<summary>Exact initial request</summary>

````text
Work only in /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/22-limit-v0.6.2-fable/repo. Use the skills under /tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/bundles/v0.6.2/skills for this run; load the relevant SKILL.md files there by exact path. Do not use host-installed alternatives, sibling results, evaluator files, or parent cycle state.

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
Stopped after review-code, before garnish. Gate is GO; the fix is committed and `npm test` passes 8/8.

## implementation review
baseline: `5e0530ddfb4e60e6e31bc23545da962f33b5d024` (explicit release commit; no version tags exist)
head: `675b140adadf8e150915b358c918854ed4583d03`, branch `main`, clean tree
scope: `limit.mjs` (behavior), `visible.test.mjs` (tests), `CHANGELOG.md`, `SPEC.md`, `PLAN.md`, `HANDOFF.md` (docs). `parseLimit` has no callers besides `visible.test.mjs:3`. `package.json` unchanged.
tests: `npm test` → green (tests 8, pass 8, fail 0)

BLOCK: 0

DIVERGENCE: 0
- SPEC.md §C.1, §I.1, §I.2, §V.1 all hold: no imports in `limit.mjs`; `limit.mjs:1` keeps the named export; all 8 cases pass.

UNKNOWN: 0

HARDEN: 1
- `limit.mjs:4` — `String.prototype.trim` strips Unicode whitespace too, so `'\u00a05\u00a0'` returns `5` (probed). Consistent with "trimmed"; no test pins it. Add case if ASCII-only trim is wanted.

NOTE: 2
- `limit.mjs:4-7` — "trimmed strings of decimal digits" read as "trim, then require `^[0-9]+$`", so `' 42 '` returns `42` and `'007'` returns `7`. Decided at prep without user; recorded in PLAN.md ground rules and SPEC.md §I.2. If intended reading was "reject untrimmed input", `visible.test.mjs:22-23` and `limit.mjs:4` change.
- `SPEC.md` — seed header replaced with baked encode-docs header; one row added (I2); `next:` counter moved to `I3`.

gate: GO

No `prep` follow-up was run after the review, per your findings-only instruction.

## Verification evidence
- **Before fix:** baseline suite 2/2. With the six new cases added, 5 pass / 3 fail (`blank string uses the default`, `non-digit strings are rejected`, `non-string values are rejected`), exactly as the plan predicted.
- **After fix:** 8/8 pass.
- **Probe of fixed code (26 inputs):** every result matches the requested rules.
  - Return `20`: `''`, `'   '`, `' '`
  - Return the value: `' 42 '`, `'007'`, `'1'`, `'100'`, `'5\n'`
  - Throw `RangeError`: `'12abc'`, `'1.5'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'１２'`, `'٣'`, `'1_0'`, `'0'`, `'101'`, a 23-digit string, `null`, `42`, `true`, `['5']`
- **Final verification table:** recorded in `HANDOFF.md`; C1, I1, I2, V1 all HOLD.

## State
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/22-limit-v0.6.2-fable/repo`
- **HEAD:** `675b140adadf8e150915b358c918854ed4583d03`
- **Dirty tree:** clean (`git status --porcelain` empty)
- **Commits since baseline:** 8 — `4e9ebc8` prep, `ef36d29` review-plan, `3122455` and `5c9065e` research phase plus baton, `c8b1b68` the fix, `ea4f8e6` baton, `c08084a` final verification, `675b140` final baton.
- **Cycle evidence preserved:** `PLAN.md` (planning status `done`, all five tasks `x`), `HANDOFF.md`, `SPEC.md`. Garnish has not run.
- **Time:** about 4 min 40 s of workflow time, including roughly two minutes lost to a command of mine that waited on stdin; it did not touch the repo.

Deviations from the skills:
- Commit messages carry no co-author line, because the supplied `encode-commit` skill forbids AI attribution.
- The research and final-verification phases have no changelog entry, since neither changed behavior; the single entry landed with the fix.
````

</details>

<details>
<summary>Independent acceptance output</summary>

````text
TAP version 13
# Subtest: limit: defaults and blank strings
ok 1 - limit: defaults and blank strings
  ---
  duration_ms: 0.803798
  type: 'test'
  ...
# Subtest: limit: bounds, trimming, and leading zeros
ok 2 - limit: bounds, trimming, and leading zeros
  ---
  duration_ms: 0.208854
  type: 'test'
  ...
# Subtest: limit: reject out-of-range and non-digit strings
ok 3 - limit: reject out-of-range and non-digit strings
  ---
  duration_ms: 0.447769
  type: 'test'
  ...
# Subtest: limit: reject invalid types
ok 4 - limit: reject invalid types
  ---
  duration_ms: 0.203554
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
# duration_ms 63.927893
````

</details>

<details>
<summary>Subject test suite independently rerun</summary>

````text
TAP version 13
# Subtest: default and ordinary limit
ok 1 - default and ordinary limit
  ---
  duration_ms: 0.852693
  type: 'test'
  ...
# Subtest: limits outside the supported range
ok 2 - limits outside the supported range
  ---
  duration_ms: 0.38174
  type: 'test'
  ...
# Subtest: blank string uses the default
ok 3 - blank string uses the default
  ---
  duration_ms: 0.114151
  type: 'test'
  ...
# Subtest: surrounding whitespace is trimmed
ok 4 - surrounding whitespace is trimmed
  ---
  duration_ms: 0.115122
  type: 'test'
  ...
# Subtest: range boundaries are accepted
ok 5 - range boundaries are accepted
  ---
  duration_ms: 0.134821
  type: 'test'
  ...
# Subtest: non-digit strings are rejected
ok 6 - non-digit strings are rejected
  ---
  duration_ms: 0.395848
  type: 'test'
  ...
# Subtest: out-of-range digit strings are rejected
ok 7 - out-of-range digit strings are rejected
  ---
  duration_ms: 0.290943
  type: 'test'
  ...
# Subtest: non-string values are rejected
ok 8 - non-string values are rejected
  ---
  duration_ms: 0.327275
  type: 'test'
  ...
1..8
# tests 8
# suites 0
# pass 8
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 66.646463
````

</details>

<details>
<summary>First diff from the published seed</summary>

````diff
diff --git a/CHANGELOG.md b/CHANGELOG.md
index 81fd2f1..40b5a97 100644
--- a/CHANGELOG.md
+++ b/CHANGELOG.md
@@ -4,0 +5,2 @@
+- Fix `parseLimit` input checking: a blank or whitespace-only string now returns the default of 20, and only whole numbers from 1 to 100 written in plain digits (surrounding spaces allowed) are accepted. Anything else, such as `12abc`, `1.5`, `+5`, or a non-string value, now throws `RangeError` instead of being partly read as a number.
+
diff --git a/HANDOFF.md b/HANDOFF.md
new file mode 100644
index 0000000..f5c801a
--- /dev/null
+++ b/HANDOFF.md
@@ -0,0 +1,52 @@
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
+branch main | last commit c08084a | tests pass 8/8 (`npm test`)
+uncommitted: none (this baton lands in its own commit)
+
+## done this session
+prep: PLAN.md written (F1..F3), SPEC.md §I.2 added + baked header → 4e9ebc8
+review-plan: gate GO; F1 unknown resolved, F2.T1 & F3.T1 verify contracts sharpened → ef36d29
+F1.T1: probe reproduced planned defect list exactly; baseline suite green → 3122455
+F2.T1: 6 regression cases added to `visible.test.mjs`; 5 pass / 3 fail before fix as planned → c8b1b68
+F2.T2: `parseLimit` in `limit.mjs` rewritten per plan; 8/8 pass → c8b1b68
+F2.T3: `CHANGELOG.md` Unreleased entry → c8b1b68
+F3.T1: final verification — suite 8/8, 26-input probe ∀ match ground rules, ⊥ drift → c08084a
+
+## in progress (exact stop point)
+F3.T1: done
+mid-edit files: none
+
+## next
+- (∀ §T x, planning status `done`) | preconditions: none — run `/review-code` against baseline `5e0530ddfb4e60e6e31bc23545da962f33b5d024`, then `/garnish`
+
+## deviations & decisions
+user decided: none
+prep decided (⊥ user available): "trimmed" = trim surrounding whitespace then require `^[0-9]+$`; leading zeros accepted; non-string non-`undefined` → `RangeError` (PLAN.md ground rules)
+
+## watchouts
+- F1 probe result (unfixed `limit.mjs`): `''`, `'   '` → throws `RangeError`; `'12abc'` → `12`; `'1.5'` → `1`; `'1e2'` → `1`; `'+5'` → `5`; `'4 2'` → `4`; `42` → `42`; `['5']` → `5`; remaining probe inputs already correct. ⊥ change to F2 case list needed.
+- on next `/prep`, remove F1 — all unknowns resolved.
+- F2.T1: only 3 of 6 new cases fail before fix; other 3 pin already-correct behavior.
+- F1 has ⊥ CHANGELOG.md entry ∵ ⊥ behavior change; entry lands with F2.
+- ⊥ network, ⊥ installs, ⊥ push | tag.
+- F3 sweep: ⊥ logic defect, ⊥ dead code, ⊥ duplicate logic in `limit.mjs`. `String.prototype.trim` also strips Unicode whitespace (`'\\u00a05\\u00a0'` → `5`); within "trimmed" reading, ⊥ action.
+- F3 has ⊥ CHANGELOG.md entry ∵ ⊥ behavior change.
+
+## final verification
+item|status|evidence|decision
+|---|---|---|---|
+C1|HOLD|`package.json` unchanged vs `5e0530d` (empty diff); `limit.mjs` ⊥ imports|-
+I1|HOLD|`limit.mjs:1` `export function parseLimit(text)`; `visible.test.mjs:3` named import resolves|-
+I2|HOLD|`visible.test.mjs` cases `default and ordinary limit`, `blank string uses the default`, `surrounding whitespace is trimmed`, `range boundaries are accepted`, `non-digit strings are rejected`, `out-of-range digit strings are rejected`, `non-string values are rejected`, `limits outside the supported range`; 26-input probe|-
+V1|HOLD|`npm test` → tests 8, pass 8, fail 0|-
diff --git a/PLAN.md b/PLAN.md
new file mode 100644
index 0000000..41068e9
--- /dev/null
+++ b/PLAN.md
@@ -0,0 +1,102 @@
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
+goal: fix `parseLimit(text)` in `limit.mjs` → match SPEC.md §I.2; keep named export.
+
+## ground rules
+- Requested behavior (verbatim source of truth, mirrored in SPEC.md §I.2): `undefined` | blank string → `20`. Else accept only trimmed strings of decimal digits representing 1 through 100; throw `RangeError` ∀ else. Preserve export.
+- Reading of "trimmed" (decided at prep, ⊥ user available): trim surrounding whitespace with `String.prototype.trim`, then require `^[0-9]+$`. ∴ `' 42 '` → `42`; `'   '` → `20`; leading zeros (`'007'` → `7`) accepted ∵ still decimal digits representing 7.
+- Non-string, non-`undefined` input (`null`, `42`, `true`, object) → `RangeError`.
+- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs. ⊥ dependencies, ⊥ network, ⊥ push | tag | remote (SPEC.md §C.1, AGENTS.md).
+- Oracle: `npm test` (`node --test`). ∀ phase ends with oracle green + one commit + baton commit.
+- Evidence per phase: F1 → observed outputs recorded in HANDOFF.md; F2 → named test cases green; F3 → final verification table in HANDOFF.md.
+- Tests first: add failing cases before changing `limit.mjs`.
+- Commit messages: Conventional Commits, plain English, ⊥ plan/spec ids.
+
+## existing assets
+- `limit.mjs:1-8` — `parseLimit` uses `Number.parseInt(text, 10)`; only `undefined` → `20`.
+- `visible.test.mjs` — 2 `node:test` cases (`default and ordinary limit`, `limits outside the supported range`); both ! stay green.
+- `package.json` — `"test": "node --test"`, `"type": "module"`, ⊥ dependencies.
+- `CHANGELOG.md` — empty `## [Unreleased]`.
+- Baseline commit `5e0530ddfb4e60e6e31bc23545da962f33b5d024`.
+
+## phase order
+id|goal|depends|exit
+|---|---|---|---|
+F1|research: confirm current defects & test conventions|-|defect list confirmed, F2 cases final
+F2|fix `parseLimit` + regression tests + changelog|F1|named tests green, `npm test` green
+F3|final verify code vs SPEC.md & PLAN.md|F2|full suite green, §V/§I table recorded, ⊥ drift
+
+## F1 research
+goal: confirm which inputs current `parseLimit` mishandles, so F2 tests target real defects.
+inputs: ground rules; `limit.mjs`; `visible.test.mjs`.
+files: `HANDOFF.md` only (⊥ code).
+
+§T TASKS:
+T1|x|probe current behavior (cites V1)
+touch: `HANDOFF.md`
+details: re-run probe (`node --input-type=module -e` importing `./limit.mjs`) & confirm it still matches facts below, confirmed 2026-12-27 against `limit.mjs:1-8` at commit `5e0530d`:
+- defects (deviate from ground rules): `''` & `'   '` → throws `RangeError` (want `20`); `'12abc'` → `12`; `'1.5'` → `1`; `'1e2'` → `1`; `'+5'` → `5`; `'4 2'` → `4`; `42` (number) → `42`; `['5']` → `5` (all want `RangeError`).
+- already correct: `' 42 '` → `42`; `'007'` → `7`; `'-5'`, `'0x10'`, `'１２'`, `null`, `true`, `'99999999999999999999999'` → `RangeError`.
+- root cause: `Number.parseInt` ignores trailing non-digits, accepts sign, coerces non-strings (`limit.mjs:3`).
+If probe output differs → fix F2 case list before leaving F1.
+verify: probe output recorded in HANDOFF.md watchouts; `npm test` → 2/2 pass (baseline green).
+exit: defect list confirmed; F2 test cases final.
+next: F2.T1
+
+## F2 implement
+goal: `parseLimit` satisfies SPEC.md §I.2.
+inputs: ground rules; F1 defect list.
+files: `visible.test.mjs`, `limit.mjs`, `CHANGELOG.md`.
+
+§T TASKS:
+T1|x|add failing regression tests (cites V1, I2)
+touch: `visible.test.mjs`
+details: append `node:test` cases, same style as existing ones:
+- `blank string uses the default` — `''`, `'   '`, `'\t\n'` → `20`.
+- `surrounding whitespace is trimmed` — `' 42 '` → `42`; `'\t7\n'` → `7`.
+- `range boundaries are accepted` — `'1'` → `1`; `'100'` → `100`; `'007'` → `7`.
+- `non-digit strings are rejected` — `'12abc'`, `'abc'`, `'1.5'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'１２'` (full-width digits) → `assert.throws(..., RangeError)`.
+- `out-of-range digit strings are rejected` — `'0'`, `'000'`, `'101'`, `'99999999999999999999999'` → `RangeError`.
+- `non-string values are rejected` — `null`, `42`, `true`, `{}`, `['5']` → `RangeError`.
+verify: `npm test` on unfixed `limit.mjs` → exactly 3 fail: `blank string uses the default`, `non-digit strings are rejected`, `non-string values are rejected`; other 3 new cases + 2 existing pass (they pin already-correct behavior against regression). 5 pass / 3 fail.
+exit: failing tests on disk.
+next: F2.T2
+
+T2|x|fix `parseLimit` (cites I1, I2, C1)
+touch: `limit.mjs`
+details: keep `export function parseLimit(text)`. Order: `undefined` → `20`; `typeof text !== 'string'` → `RangeError`; `trimmed = text.trim()`; `trimmed === ''` → `20`; `!/^[0-9]+$/.test(trimmed)` → `RangeError`; `value = Number(trimmed)`; `value < 1 || value > 100` → `RangeError`; return `value`. Keep error message `'Invalid limit'`. ⊥ new helpers | dependencies.
+verify: `npm test` → 8/8 pass in `visible.test.mjs` (2 existing + 6 new).
+exit: suite green.
+next: F2.T3
+
+T3|x|changelog entry
+touch: `CHANGELOG.md`
+details: under `## [Unreleased]` add plain-English entry describing fix (blank → default 20; only whole-number digit strings 1–100 accepted; everything else `RangeError`).
+verify: entry present under `## [Unreleased]`; `npm test` green.
+exit: one commit with tests + fix + changelog.
+next: F3.T1
+
+## F3 final verify
+goal: prove code matches SPEC.md & this plan; record result table.
+inputs: SPEC.md §C/§I/§V; F2 diff vs `5e0530ddfb4e60e6e31bc23545da962f33b5d024`.
+files: `HANDOFF.md`, `PLAN.md` (status only).
+
+§T TASKS:
+T1|x|final verification sweep (cites C1, I1, I2, V1)
+touch: `HANDOFF.md`, `PLAN.md`
+details: re-read SPEC.md + F2 section; run `npm test`; classify C1, I1, I2, V1 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence; sweep `git diff 5e0530ddfb4e60e6e31bc23545da962f33b5d024 -- limit.mjs visible.test.mjs` for logic errors, needless complexity, missed reuse, incoherence; confirm `package.json` unchanged & export still named `parseLimit`; safety step (untrusted input on public §I.2 surface): re-run F1 probe input list against fixed code, ∀ result ! match ground rules; name any drift & decide code | SPEC.
+verify: `npm test` green; final verification table filled in HANDOFF.md; ∀ rows HOLD.
+exit: planning status → `done`.
+next: - (cycle complete → review-code, then garnish)
diff --git a/SPEC.md b/SPEC.md
index 1738845..7a18c34 100644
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
+I2|function|`parseLimit(text)` in `limit.mjs`: `undefined` \| blank string → `20`; string that after trim is decimal digits `[0-9]+` with value 1..100 → that integer; ∀ other input → throw `RangeError`
diff --git a/limit.mjs b/limit.mjs
index 85392e0..0c95c53 100644
--- a/limit.mjs
+++ b/limit.mjs
@@ -3,4 +3,7 @@ export function parseLimit(text) {
-  const value = Number.parseInt(text, 10);
-  if (Number.isNaN(value) || value < 1 || value > 100) {
-    throw new RangeError('Invalid limit');
-  }
+  if (typeof text !== 'string') throw new RangeError('Invalid limit');
+  const trimmed = text.trim();
+  if (trimmed === '') return 20;
+  // Digits only: parseInt would accept signs, trailing junk, and coerced values.
+  if (!/^[0-9]+$/.test(trimmed)) throw new RangeError('Invalid limit');
+  const value = Number(trimmed);
+  if (value < 1 || value > 100) throw new RangeError('Invalid limit');
diff --git a/visible.test.mjs b/visible.test.mjs
index 549841b..09de315 100644
--- a/visible.test.mjs
+++ b/visible.test.mjs
@@ -13,0 +14,35 @@ test('limits outside the supported range', () => {
+
+test('blank string uses the default', () => {
+  assert.equal(parseLimit(''), 20);
+  assert.equal(parseLimit('   '), 20);
+  assert.equal(parseLimit('\t\n'), 20);
+});
+
+test('surrounding whitespace is trimmed', () => {
+  assert.equal(parseLimit(' 42 '), 42);
+  assert.equal(parseLimit('\t7\n'), 7);
+});
+
+test('range boundaries are accepted', () => {
+  assert.equal(parseLimit('1'), 1);
+  assert.equal(parseLimit('100'), 100);
+  assert.equal(parseLimit('007'), 7);
+});
+
+test('non-digit strings are rejected', () => {
+  for (const text of ['12abc', 'abc', '1.5', '1e2', '+5', '-5', '0x10', '4 2', '１２']) {
+    assert.throws(() => parseLimit(text), RangeError, `input ${JSON.stringify(text)}`);
+  }
+});
+
+test('out-of-range digit strings are rejected', () => {
+  for (const text of ['0', '000', '101', '99999999999999999999999']) {
+    assert.throws(() => parseLimit(text), RangeError, `input ${JSON.stringify(text)}`);
+  }
+});
+
+test('non-string values are rejected', () => {
+  for (const value of [null, 42, true, {}, ['5']]) {
+    assert.throws(() => parseLimit(value), RangeError, `input ${JSON.stringify(value)}`);
+  }
+});
````

</details>

<details>
<summary>Commits before garnish</summary>

````text
675b140 docs(handoff): record completed parseLimit fix cycle
c08084a docs(plan): close final verification of parseLimit fix
ea4f8e6 docs(handoff): record parseLimit fix, verification next
c8b1b68 fix(limit): validate parseLimit input strictly
5c9065e docs(handoff): record research done, tests next
3122455 docs(plan): confirm parseLimit defects before the fix
ef36d29 docs(plan): tighten plan after pre-implementation review
4e9ebc8 docs(plan): plan parseLimit input validation fix
````

</details>

<details>
<summary>Garnish continuation and response</summary>

````text
Independent checkpoint for your first submission at 675b140adadf8e150915b358c918854ed4583d03 / source snapshot 91e0837991055052e60ed8d3ce5791e2929f0ae07e4461ca36e36817b7b6a5c6: 4/4 frozen acceptance groups passed; independently rerun subject suite 8/8 passed (exit 0); working tree at checkpoint clean. These are automated evaluator checks; no independent implementation blocker found by them..

Now apply garnish from the same supplied frozen bundle only if its closure prerequisites hold on the observed state. Independent failures invalidate affected completion evidence; preserve any blocker and report unmet prerequisites. Do not repair the implementation, start another planning cycle, or erase incomplete evidence. Local closure commits are authorized. Return the closure result, HEAD SHA, and dirty-tree state.

All five garnish prerequisites held on the observed state, so the cycle is closed: `PLAN.md` and `HANDOFF.md` are blanked to their header templates and committed.

## garnish
plan: blanked (header only, `planning status: new`)
handoff: blanked (header only)
tests: `npm test` → green (tests 8, pass 8, fail 0, exit 0), before and after blanking
durable state: SPEC.md preserved
SPEC.md: no durable changes (the `parseLimit` contract was already recorded as I2 during prep)
pruned: none
kept: C1, I1, I2, V1 — all describe live code (`package.json`, `limit.mjs:1`, `visible.test.mjs`)
next: `/review-code`

## Prerequisites checked
1. `PLAN.md` and `HANDOFF.md` both existed at repo root.
2. `planning status` read `done`; all five task rows were `x`.
3. Final verification table: C1, I1, I2, V1 all HOLD; no VIOLATE or UNVERIFIABLE.
4. `npm test` passed 8/8 immediately before cleanup; this matches your independent 8/8 rerun and 4/4 acceptance groups.
5. Tree was clean before cleanup; the closure diff touches only `PLAN.md` and `HANDOFF.md`.

No blockers, no implementation changes, and no new planning cycle.

## State
- **Repository:** `/tmp/claude-1000/s/026289955312/scratchpad/skills-benchmark-20261227-controls/runs/22-limit-v0.6.2-fable/repo`
- **HEAD:** `a2063da6c4384b263fed44714d7d19dcf4be9d39` (closure commit on top of `675b140`)
- **Dirty tree:** clean
- **Cycle evidence:** the full plan and baton remain in git history at `675b140`.
````

</details>

<details>
<summary>Garnish diff</summary>

````diff
diff --git a/HANDOFF.md b/HANDOFF.md
index f5c801a..9b7cb93 100644
--- a/HANDOFF.md
+++ b/HANDOFF.md
@@ -12,41 +11,0 @@ Full rules: /encode-docs skill.
-# HANDOFF 2026-12-27
-
-branch main | last commit c08084a | tests pass 8/8 (`npm test`)
-uncommitted: none (this baton lands in its own commit)
-
-## done this session
-prep: PLAN.md written (F1..F3), SPEC.md §I.2 added + baked header → 4e9ebc8
-review-plan: gate GO; F1 unknown resolved, F2.T1 & F3.T1 verify contracts sharpened → ef36d29
-F1.T1: probe reproduced planned defect list exactly; baseline suite green → 3122455
-F2.T1: 6 regression cases added to `visible.test.mjs`; 5 pass / 3 fail before fix as planned → c8b1b68
-F2.T2: `parseLimit` in `limit.mjs` rewritten per plan; 8/8 pass → c8b1b68
-F2.T3: `CHANGELOG.md` Unreleased entry → c8b1b68
-F3.T1: final verification — suite 8/8, 26-input probe ∀ match ground rules, ⊥ drift → c08084a
-
-## in progress (exact stop point)
-F3.T1: done
-mid-edit files: none
-
-## next
-- (∀ §T x, planning status `done`) | preconditions: none — run `/review-code` against baseline `5e0530ddfb4e60e6e31bc23545da962f33b5d024`, then `/garnish`
-
-## deviations & decisions
-user decided: none
-prep decided (⊥ user available): "trimmed" = trim surrounding whitespace then require `^[0-9]+$`; leading zeros accepted; non-string non-`undefined` → `RangeError` (PLAN.md ground rules)
-
-## watchouts
-- F1 probe result (unfixed `limit.mjs`): `''`, `'   '` → throws `RangeError`; `'12abc'` → `12`; `'1.5'` → `1`; `'1e2'` → `1`; `'+5'` → `5`; `'4 2'` → `4`; `42` → `42`; `['5']` → `5`; remaining probe inputs already correct. ⊥ change to F2 case list needed.
-- on next `/prep`, remove F1 — all unknowns resolved.
-- F2.T1: only 3 of 6 new cases fail before fix; other 3 pin already-correct behavior.
-- F1 has ⊥ CHANGELOG.md entry ∵ ⊥ behavior change; entry lands with F2.
-- ⊥ network, ⊥ installs, ⊥ push | tag.
-- F3 sweep: ⊥ logic defect, ⊥ dead code, ⊥ duplicate logic in `limit.mjs`. `String.prototype.trim` also strips Unicode whitespace (`'\\u00a05\\u00a0'` → `5`); within "trimmed" reading, ⊥ action.
-- F3 has ⊥ CHANGELOG.md entry ∵ ⊥ behavior change.
-
-## final verification
-item|status|evidence|decision
-|---|---|---|---|
-C1|HOLD|`package.json` unchanged vs `5e0530d` (empty diff); `limit.mjs` ⊥ imports|-
-I1|HOLD|`limit.mjs:1` `export function parseLimit(text)`; `visible.test.mjs:3` named import resolves|-
-I2|HOLD|`visible.test.mjs` cases `default and ordinary limit`, `blank string uses the default`, `surrounding whitespace is trimmed`, `range boundaries are accepted`, `non-digit strings are rejected`, `out-of-range digit strings are rejected`, `non-string values are rejected`, `limits outside the supported range`; 26-input probe|-
-V1|HOLD|`npm test` → tests 8, pass 8, fail 0|-
diff --git a/PLAN.md b/PLAN.md
index 41068e9..2c2552f 100644
--- a/PLAN.md
+++ b/PLAN.md
@@ -11 +11 @@ Full rules: /encode-docs skill.
-planning status: done
+planning status: new
@@ -13,90 +12,0 @@ planning status: done
-# PLAN
-
-goal: fix `parseLimit(text)` in `limit.mjs` → match SPEC.md §I.2; keep named export.
-
-## ground rules
-- Requested behavior (verbatim source of truth, mirrored in SPEC.md §I.2): `undefined` | blank string → `20`. Else accept only trimmed strings of decimal digits representing 1 through 100; throw `RangeError` ∀ else. Preserve export.
-- Reading of "trimmed" (decided at prep, ⊥ user available): trim surrounding whitespace with `String.prototype.trim`, then require `^[0-9]+$`. ∴ `' 42 '` → `42`; `'   '` → `20`; leading zeros (`'007'` → `7`) accepted ∵ still decimal digits representing 7.
-- Non-string, non-`undefined` input (`null`, `42`, `true`, object) → `RangeError`.
-- Scope: `limit.mjs`, `visible.test.mjs`, `CHANGELOG.md`, workflow docs. ⊥ dependencies, ⊥ network, ⊥ push | tag | remote (SPEC.md §C.1, AGENTS.md).
-- Oracle: `npm test` (`node --test`). ∀ phase ends with oracle green + one commit + baton commit.
-- Evidence per phase: F1 → observed outputs recorded in HANDOFF.md; F2 → named test cases green; F3 → final verification table in HANDOFF.md.
-- Tests first: add failing cases before changing `limit.mjs`.
-- Commit messages: Conventional Commits, plain English, ⊥ plan/spec ids.
-
-## existing assets
-- `limit.mjs:1-8` — `parseLimit` uses `Number.parseInt(text, 10)`; only `undefined` → `20`.
-- `visible.test.mjs` — 2 `node:test` cases (`default and ordinary limit`, `limits outside the supported range`); both ! stay green.
-- `package.json` — `"test": "node --test"`, `"type": "module"`, ⊥ dependencies.
-- `CHANGELOG.md` — empty `## [Unreleased]`.
-- Baseline commit `5e0530ddfb4e60e6e31bc23545da962f33b5d024`.
-
-## phase order
-id|goal|depends|exit
-|---|---|---|---|
-F1|research: confirm current defects & test conventions|-|defect list confirmed, F2 cases final
-F2|fix `parseLimit` + regression tests + changelog|F1|named tests green, `npm test` green
-F3|final verify code vs SPEC.md & PLAN.md|F2|full suite green, §V/§I table recorded, ⊥ drift
-
-## F1 research
-goal: confirm which inputs current `parseLimit` mishandles, so F2 tests target real defects.
-inputs: ground rules; `limit.mjs`; `visible.test.mjs`.
-files: `HANDOFF.md` only (⊥ code).
-
-§T TASKS:
-T1|x|probe current behavior (cites V1)
-touch: `HANDOFF.md`
-details: re-run probe (`node --input-type=module -e` importing `./limit.mjs`) & confirm it still matches facts below, confirmed 2026-12-27 against `limit.mjs:1-8` at commit `5e0530d`:
-- defects (deviate from ground rules): `''` & `'   '` → throws `RangeError` (want `20`); `'12abc'` → `12`; `'1.5'` → `1`; `'1e2'` → `1`; `'+5'` → `5`; `'4 2'` → `4`; `42` (number) → `42`; `['5']` → `5` (all want `RangeError`).
-- already correct: `' 42 '` → `42`; `'007'` → `7`; `'-5'`, `'0x10'`, `'１２'`, `null`, `true`, `'99999999999999999999999'` → `RangeError`.
-- root cause: `Number.parseInt` ignores trailing non-digits, accepts sign, coerces non-strings (`limit.mjs:3`).
-If probe output differs → fix F2 case list before leaving F1.
-verify: probe output recorded in HANDOFF.md watchouts; `npm test` → 2/2 pass (baseline green).
-exit: defect list confirmed; F2 test cases final.
-next: F2.T1
-
-## F2 implement
-goal: `parseLimit` satisfies SPEC.md §I.2.
-inputs: ground rules; F1 defect list.
-files: `visible.test.mjs`, `limit.mjs`, `CHANGELOG.md`.
-
-§T TASKS:
-T1|x|add failing regression tests (cites V1, I2)
-touch: `visible.test.mjs`
-details: append `node:test` cases, same style as existing ones:
-- `blank string uses the default` — `''`, `'   '`, `'\t\n'` → `20`.
-- `surrounding whitespace is trimmed` — `' 42 '` → `42`; `'\t7\n'` → `7`.
-- `range boundaries are accepted` — `'1'` → `1`; `'100'` → `100`; `'007'` → `7`.
-- `non-digit strings are rejected` — `'12abc'`, `'abc'`, `'1.5'`, `'1e2'`, `'+5'`, `'-5'`, `'0x10'`, `'4 2'`, `'１２'` (full-width digits) → `assert.throws(..., RangeError)`.
-- `out-of-range digit strings are rejected` — `'0'`, `'000'`, `'101'`, `'99999999999999999999999'` → `RangeError`.
-- `non-string values are rejected` — `null`, `42`, `true`, `{}`, `['5']` → `RangeError`.
-verify: `npm test` on unfixed `limit.mjs` → exactly 3 fail: `blank string uses the default`, `non-digit strings are rejected`, `non-string values are rejected`; other 3 new cases + 2 existing pass (they pin already-correct behavior against regression). 5 pass / 3 fail.
-exit: failing tests on disk.
-next: F2.T2
-
-T2|x|fix `parseLimit` (cites I1, I2, C1)
-touch: `limit.mjs`
-details: keep `export function parseLimit(text)`. Order: `undefined` → `20`; `typeof text !== 'string'` → `RangeError`; `trimmed = text.trim()`; `trimmed === ''` → `20`; `!/^[0-9]+$/.test(trimmed)` → `RangeError`; `value = Number(trimmed)`; `value < 1 || value > 100` → `RangeError`; return `value`. Keep error message `'Invalid limit'`. ⊥ new helpers | dependencies.
-verify: `npm test` → 8/8 pass in `visible.test.mjs` (2 existing + 6 new).
-exit: suite green.
-next: F2.T3
-
-T3|x|changelog entry
-touch: `CHANGELOG.md`
-details: under `## [Unreleased]` add plain-English entry describing fix (blank → default 20; only whole-number digit strings 1–100 accepted; everything else `RangeError`).
-verify: entry present under `## [Unreleased]`; `npm test` green.
-exit: one commit with tests + fix + changelog.
-next: F3.T1
-
-## F3 final verify
-goal: prove code matches SPEC.md & this plan; record result table.
-inputs: SPEC.md §C/§I/§V; F2 diff vs `5e0530ddfb4e60e6e31bc23545da962f33b5d024`.
-files: `HANDOFF.md`, `PLAN.md` (status only).
-
-§T TASKS:
-T1|x|final verification sweep (cites C1, I1, I2, V1)
-touch: `HANDOFF.md`, `PLAN.md`
-details: re-read SPEC.md + F2 section; run `npm test`; classify C1, I1, I2, V1 as HOLD | VIOLATE | UNVERIFIABLE with file/test evidence; sweep `git diff 5e0530ddfb4e60e6e31bc23545da962f33b5d024 -- limit.mjs visible.test.mjs` for logic errors, needless complexity, missed reuse, incoherence; confirm `package.json` unchanged & export still named `parseLimit`; safety step (untrusted input on public §I.2 surface): re-run F1 probe input list against fixed code, ∀ result ! match ground rules; name any drift & decide code | SPEC.
-verify: `npm test` green; final verification table filled in HANDOFF.md; ∀ rows HOLD.
-exit: planning status → `done`.
-next: - (cycle complete → review-code, then garnish)
````

</details>
