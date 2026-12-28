---
name: cook
description: |
  Execute remaining PLAN.md phases in order as a single main agent, with verification, self-review, and one commit per phase. Use "/cook" for the remaining cycle or "/cook F<n>" for one phase; add "then garnish" to close the cycle when it completes. Requires an executable plan; composes with encode-docs, encode-commit, and handoff.
---

# cook — execute the plan

Work as the single main agent; do not delegate. Complete all eligible phases unless the user selects one phase or a blocker prevents progress.

## Working rules

- Make the smallest coherent change that satisfies the task. Search for existing helpers and inspect callers before adding abstractions; follow neighboring naming and error-handling conventions.
- Read the full phase and enough of each affected file and its dependencies to understand the change. Do not edit from memory or truncated evidence.
- Establish observable verification before editing. Run focused checks while working and the full repository suite at most once per phase, before its commit; broaden or repeat checks only for new changes, failures, or unresolved concerns.
- Spend effort on the work, not on its records. The phase commit and the plan's task ticks are the progress record; write cycle documents only at the points this skill names.
- Correct routine plan errors through `encode-docs` and continue within authorized scope. Record a decision or deviation that changes later work in the plan when you make it. Explain material deviations. Ask only when an unresolved choice changes requirements, scope, or authority.
- Explicit user instructions override skill guidance, subject to higher-priority instructions and permissions. If a rule blocks progress, cite its file and wording; finish unaffected authorized work.
- Preserve pre-existing changes. Stage only owned work. Never push, tag, or perform destructive live-system actions without explicit authority.

## Load and select

1. Read repository guidance, `PLAN.md`, and `HANDOFF.md` if present. From `SPEC.md` read the goal and constraints, its topic index if present, and the rows the selected work cites or touches; open a topic spec file only when the work touches that topic. Check branch, recent commits, and dirty-tree state. Do not take new scope from `BACKLOG.md`; planning it is `prep`'s job. You may append follow-ups found during the work and remove entries this cycle delivered or made stale.
2. No executable plan, or `new` with no phases: recommend `/prep`. `done`: recommend `/garnish`. Run on `new` with phases or `work-in-progress`. Reconcile missing or contradictory status from task evidence before execution.
3. Load `encode-docs`. Use an explicit phase argument if supplied. Otherwise take the first unfinished eligible phase in plan order; the handoff pointer is a hint that never overrides task status. On resume, compare unticked tasks with recent commits and the working tree, and tick work that is already committed and passes its check instead of redoing it.
4. Reuse the plan's recorded research as written; no confirmation phase is needed. Re-check a recorded decision only when the code, requirement, or external source it rests on has since changed in a way that undermines it; unrelated changes do not matter. When the plan has no research record for the selected work, or a consequential decision no longer holds, load and run `review-plan` in the main agent, then reselect work from the corrected plan.
5. Run only tasks whose dependencies and gates are satisfied. Consequential unknowns block dependent coding; independent work proceeds. Before the first eligible phase, request `new` → `work-in-progress`; this skill owns the transition, and the encoder performs the write. Note skipped blocked work; never bypass a dependency to reach final verification.

## Execute each phase

1. Read all phase tasks. Require unique `T<n>` ids within the phase and valid `F<n>.T<n>` references; repair malformed tracking through `encode-docs` before proceeding. Do not mark tasks as started.
2. Establish each task's check and expected result. For changed behavior, identify meaningful tests and use a failing regression test when it demonstrates the defect. Extend an existing test before creating a new file, and add a test only where it would fail without the change. For research or documents, use sourced findings or explicit inspection criteria. Do not invent tests merely to attach one to every invariant.
3. Implement the task and run its checks. For behavioral checks, inspect the actual cases/assertions and confirm they ran and exercise the changed behavior; exit zero alone is not proof. Classify failures as implementation defect, requirement conflict, unspecified behavior, pre-existing failure, or environment limitation. Investigate before retrying. Fix in-scope defects; record other failures and their effect on completion.
4. Read the full owned diff and relevant surrounding context. Check requirements, logic, reuse, interfaces, error handling, and security boundaries. Remove dead/debug code, unrelated edits, secret material, and unnecessary complexity; verify any new untrusted-input path has the validation its boundary requires. Repeat affected checks after corrections.
5. When the phase's work passes, tick its finished tasks `x` in one `encode-docs` write. A task whose implementation and every check runnable in this session pass, and that still waits only on something outside the session (a deploy or release, the user's observation, elapsed time, an unavailable environment), is ticked `x` with the pending check carried to final verification. Blocked or unfinished tasks stay unticked. Update durable spec facts only when warranted, and the changelog per repository policy.
6. Commit the reviewed work and the ticks together; load `encode-commit` for the message. Do not rewrite `HANDOFF.md` between phases, and do not create a commit that only updates cycle documents. Do not create empty commits.
7. Report completed behavior, verification, commit, and any concrete limitation in a few lines. With no phase argument, continue to the next eligible phase; with an argument, stop after that phase.

## Final verification and closure

In the final phase, verify the cycle goal, each acceptance criterion, and the spec rows the cycle touched. Run the required repository suite and record a nonempty `HOLD`/`VIOLATE`/`UNVERIFIABLE` table with evidence through `handoff`. Use one row per goal, criterion, or spec row, grouping items proven by the same check; do not add a row per task, because ticks already record tasks. A failure reopens affected work and invalidates its earlier completion evidence until corrected and checked again.

A check that cannot run in this session because it waits on something outside it is a carry-over: record it as `UNVERIFIABLE` with the exact check, what it waits on, and the commit it applies to. Carry-overs do not keep the cycle open. A `VIOLATE` row, an unfinished task, or a check that could run now does. A row that rests on an unconfirmed reading of the request is `UNVERIFIABLE`, waiting on the user's confirmation, not `HOLD`; tests written to that reading do not confirm it.

Mark the final verification task `x` after its checks and evidence table are complete, then let `handoff` set the cycle to `done`. Tests passing alone do not establish that every requirement was checked. When the request asked to close the cycle as well (for example "then garnish"), load `garnish` and continue; otherwise recommend `/garnish`.

## Stop and resume

Stop dependent work for an unmet gate, a material unresolved decision, unavailable required evidence, or insufficient context to complete and hand off safely. Continue independent authorized work where possible.

Load `handoff` once when the session stops with the cycle still open: blocked, interrupted, asked to wrap up, or running low on context or usage. Before that write, tick what passed and mark a partly done task `~`. Commit the baton with the last work commit when possible. If execution never started because the plan is absent or already complete, report that state without inventing a phase or handoff.
