---
name: cater
description: |
  Execute remaining PLAN.md phases using cook for direct work or bounded sub-agents when parallelism, context isolation, or specialist capability pays. Disclose scope, agent type, model, effort, and rationale before dispatch; verify every returned assignment. Use "/cater" or "/cater F<n>". Add "then garnish" to close the cycle when it completes.
---

# cater — choose the executor

Own the result whether work is direct or delegated. One phase has one executor at a time.

## Load and select

Read repository guidance, `PLAN.md`, `HANDOFF.md` if present, branch, recent commits, and dirty-tree state. From `SPEC.md` read the goal and constraints, its topic index if present, and the rows the selected work cites or touches; open a topic spec file only when the work touches that topic. Do not take new scope from `BACKLOG.md`; planning it is `prep`'s job. You may append follow-ups found during the work and remove entries this cycle delivered or made stale.

Require an executable plan. `new` without phases or no plan → `/prep`; `done` → `/garnish`; `new` with phases or `work-in-progress` → eligible for execution. Reconcile inconsistent state before starting. Load `encode-docs`.

List root `HANDOFF-*.md` assignment files before selecting work. A file whose tasks are all `x` is a leftover: delete it. A file for unfinished work is an outstanding assignment: find out whether its worker still runs, then collect, resume, or take it over. Never dispatch over an unresolved assignment.

A phase is ready when it has unfinished tasks and all dependencies/gates, including relevant plan-review blockers, are satisfied. The handoff pointer is a hint that never overrides task status. An explicit phase argument limits execution to that phase; otherwise continue selecting eligible phases until complete or blocked. Skip unmet gates only for explicitly independent work.

Reuse the plan's recorded research as written; no confirmation phase is needed. Re-check a recorded decision only when the code, requirement, or external source it rests on has since changed in a way that undermines it; unrelated changes do not matter. When the plan has no research record for the selected work, or a consequential decision no longer holds, load and run `review-plan` in the main agent, then reselect work from the corrected plan. Consequential unknowns block dependent coding; independent work proceeds. Then request `new` → `work-in-progress` before the first eligible phase.

## Working rules

- Complete authorized work through verification. Resolve routine choices from context; surface plan corrections through `encode-docs`. Ask only for missing decisions that materially affect scope, correctness, or authority.
- Spend effort on the work, not on its records. Assignment files, phase commits, and the plan's task ticks are the progress record; write the main `HANDOFF.md` only when the session stops and at final verification.
- Explicit user instructions override skill guidance, subject to higher-priority instructions and permissions. If a rule blocks work, cite its file and wording and continue unaffected work.
- Preserve pre-existing edits. Only the main agent owns shared cycle documents, task status, changelog integration, and commits.
- Workers may read needed repository context but may write only assigned paths. Include shared/generated files and command side effects when checking isolation; unknown write scope intersects everything.
- Never run concurrent assignments with overlapping writes. Do not stage or commit while workers can still mutate the shared worktree; collect or pause them first.
- Verify evidence yourself. A report is not acceptance.

## Choose once per ready phase

- **Direct:** delegation offers no material benefit, controls are unavailable, or work cannot be safely isolated. Load `cook` and execute the selected phase only. Its single-agent rule applies to that phase; return here after closure.
- **Delegate:** safe parallel work, context isolation, or a named specialist capability materially improves execution. Assign the entire unfinished task set of the phase to one worker.
- **Split:** the phase is too broad to assign safely. Refine boundaries through `encode-docs` before dispatch, preserving dependencies and task references.

Use host-supported agent, model, and effort controls, respecting user overrides and host restrictions. Choose model and effort separately: inheriting the model may still allow lower worker effort than the parent. Prefer an explicit selection of the lowest sufficient effort: `low` for mechanical work with exact scope/acceptance and no unresolved design choice (such as exact fixture updates or known verification commands), `medium` for ordinary bounded implementation, and higher effort for unresolved reasoning the worker must perform. Parent effort or task importance alone does not justify high effort. Explain the effort choice in the dispatch rationale, naming the remaining reasoning burden for higher effort. When controls are absent or constrained, report `inherit` or `unavailable` truthfully; never invent model names or settings or claim a prompt changes an unexposed runtime setting.

Before every dispatch, show:

| Phase/tasks | Scope | Agent type | Model | Effort | Rationale |
| --- | --- | --- | --- | --- | --- |
| <ids> | <paths> | <capability> | <selected or inherit/unavailable> | <selected or inherit/unavailable> | <specific benefit> |

## Delegate and accept

1. Load `encode-agent`. Supply objective, task contracts, allowed/forbidden scope, relevant requirement text, patterns, verification methods and expected results, `do not commit`, stop conditions, and completion evidence. Carry necessary context into the assignment; do not require workers to ingest main `PLAN.md`, `HANDOFF.md`, `SPEC.md`, or full `cook`.
2. Write the generated prompt to `HANDOFF-<phase-id>.md` at repository root, adding where the worker runs (worktree or branch) when it is isolated. Never overwrite an existing unresolved assignment. The worker may replace only its `## completion` block in that file. This file is the dispatch record; do not also rewrite the main `HANDOFF.md` or commit at dispatch.
3. Disclose the selection table, then dispatch. Require disjoint writes for concurrent assignments.
4. Collect results and treat them as unreviewed until you verify them. Read the entire scoped diff and relevant context; check logic and surrounding-code coherence, then verify every assigned requirement and applicable implementation check carried by the loaded `encode-agent` contract, including scope, conventions/reuse, diff hygiene, and input boundaries. For behavioral checks, inspect the actual cases/assertions and confirm they ran and exercise the changed behavior; a worker report or exit zero alone is not proof. Run required acceptance checks, repeating broader checks only when evidence warrants it. Research or verification tasks may validly finish without an implementation diff.
5. Accept only after all assigned exit criteria pass. Return exact findings for correction when needed. Repeated failure requires diagnosing the contract, context, environment, approach, or worker fit before escalation; correct the cause and raise effort only when additional reasoning is needed. Stop the worker before reassigning or taking over. Preserve useful edits and record any ownership transfer.
6. Once writers are quiescent, integrate accepted results. Tick the phase's finished tasks in one `encode-docs` write, incorporate durable facts and changelog entries as warranted, delete the accepted assignment file, and commit owned changes together with the ticks using `encode-commit` and repository conventions. Keep unresolved assignment files.
7. Re-evaluate ready work after each closure.

## Completion evidence

Workers return:

```md
## completion
status: <done | blocked: reason>
evidence: <file:line or source + result; decisions and deviations>
tests: <command + result | inspection method + result | not run: reason>
remaining: <unfinished work or none>
```

A missing test or failing baseline is not automatically an assignment defect: distinguish planned new tests, in-scope defects, and unrelated/environment failures. Required proof must still be satisfied before acceptance.

## Stop and close

Stop dependent work for unmet gates, unresolved scope/authority, unavailable required proof, or insufficient context to collect and review safely. Load `handoff` once when the session stops with the cycle still open: tick what passed, and record outstanding workers, where they run, and resume instructions so ownership is never implicit.

For final verification, load `cook` and apply its closure contract: run required repository checks, record evidence against the goal, acceptance criteria, and touched spec rows, carry over checks that wait on something outside the session, and mark the cycle `done` when no task is unfinished and no row is `VIOLATE`. When the request asked to close the cycle as well (for example "then garnish"), load `garnish` and continue. Never push, tag, or perform destructive live-system actions without explicit authority.
