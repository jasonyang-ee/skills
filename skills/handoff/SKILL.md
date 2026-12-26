---
name: handoff
description: |
  Capture the stopping point, pending checks, blockers, and next task in HANDOFF.md through encode-docs. Use for "/handoff", when a session stops during PLAN.md work, or at final verification; not needed between phases. Marks the cycle done when every task is finished and no verification row is violated.
---

# handoff — preserve the resume point

Record only what the next session cannot get from `PLAN.md`, `SPEC.md`, and git history. Load `encode-docs` to write the baton; do not delegate or write encoded files through another skill.

## When

Write the baton when a session stops with the cycle open, at final verification, or when the user asks. Do not write it after each phase: task ticks and commits already record progress. No write or commit is needed when the existing baton is already current.

## Gather

Read the current plan, existing baton, branch, recent commits, dirty-tree state, and actual verification results. Do not take new scope from `BACKLOG.md`. Record:

- branch, and checks run with exact results, including failing file/case names, environment failures, and `not run` with reasons;
- uncommitted files and why, distinguishing owned mid-edit work from pre-existing changes;
- what this session completed, one line per phase with its commit; add detail only where the plan and the commit do not hold it;
- the task in progress with the exact action, file, and function or document section, and any mid-edit files;
- next executable `F<n>.T<n>`, dependencies, and blockers; use `none — cycle complete` after closure;
- decisions the user still owes, watchouts, and any outstanding delegated assignments with their ownership and where they run.

Validate pointers against current task status and dependencies. Missing plan or ambiguous execution state must be reported; do not invent phase ids.

## Completion and verification

Reconcile task status only against observed results through `encode-docs`; a summary of work is not proof of completion. Preserve unfinished tasks.

Only final verification creates the result table. Preserve valid results on later baton refreshes; mark affected evidence stale if subsequent changes invalidate it and return the cycle to `work-in-progress` when reopened. Never erase final results merely because this invocation is not the final phase.

Set `planning status: done` for a populated plan when every task is `x` and the final verification table is nonempty, covers the goal, acceptance criteria, and touched spec rows, and has no `VIOLATE` row. A row may be `UNVERIFIABLE` only as a carry-over: a check that cannot run in this session because it waits on a deploy or release, the user's observation or decision, elapsed time, or an unavailable environment. Each carry-over names the exact check, what it waits on, and the commit it applies to. A check that could run now is not a carry-over; run it. Otherwise preserve status; `cook`/`cater` own the initial `new` → `work-in-progress` transition.

## Write and close

Pass the gathered state to `encode-docs` for a full, concise replacement of `HANDOFF.md`. Keep required sections; use `-` for empty sections and no invented test counts. Requirements and intended work stay in the spec and plan; point to them.

Follow repository and user commit policy. Commit the baton with the session's last work commit when possible, otherwise as one baton commit at the stop; use `encode-commit` for a standalone commit. Stage only owned work, and do not commit incomplete implementation merely to make the tree clean.

Report the saved stopping point, verification state, and next action. A handoff records a blocker; it does not authorize unrelated work or expand the current assignment.
