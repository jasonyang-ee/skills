---
name: review-plan
description: |
  Review an executable PLAN.md before implementation or after material revision. Resolve planning unknowns, check dependencies and verification contracts, update the plan and matching handoff through encode-docs, and report GO or NO-GO. Use for "/review-plan". Add "then cook" or "then cater" to continue into execution on GO.
---

# review-plan — test whether the plan is executable

Review the plan against the user's intent, repository evidence, and durable requirements. Correct supported planning defects; preserve unresolved decisions as explicit blockers. Do not implement the plan.

## Load and scope

Load `encode-docs`; read repository guidance, `PLAN.md`, `HANDOFF.md` if present, and from `SPEC.md` the goal, constraints, topic index if present, and the rows the plan cites or touches. Require a populated plan; an empty template needs `/prep`. Do not take new scope from `BACKLOG.md`.

Review before `cook` or `cater`, after NO-GO fixes, or after material changes to requirements, evidence, or the plan. Reuse a previous GO while the plan and what its decisions rest on are unchanged in substance; re-check only the decisions that a change to cited code, requirements, or external sources could undermine. Honor an explicit request to review again. During active execution, preserve completed work and task statuses.

## Resolve unknowns

Find explicit `?` items and implicit assumptions that affect implementation, phase boundaries, or verification. Inspect relevant repository files/tests for local questions and current primary sources for external APIs, versions, or behavior; do not approve deferred research without examining the evidence needed for the next work. Ask only for decisions that cannot be resolved from context; continue independent review. A decision whose only source is the planner's own reading of ambiguous request wording is an implicit assumption. When that reading changes behavior that works today and nothing in the request, the spec, or the tests requires the change, it is a blocking UNKNOWN until context or the user settles it.

Keep a short prior-research record in `PLAN.md` existing assets: the decisions the plan rests on, each with its source (a path, or a URL with the date checked), the commit or date it was gathered, and open unknowns with the work each blocks. Route only durable findings to `SPEC.md §R`. Update affected steps with confirmed facts. Research must precede dependent coding, but a numbered research phase is optional when this record covers the scope.

Omit redundant research or confirmation phases. In a retained plan remove only unstarted ones with no execution or assignment evidence; preserve remaining ids (gaps are valid), started/completed work, and actual task statuses, and repair the pointers the change moves. Do not mark execution tasks done during planning.

If sources or required decisions are unavailable, record what remains unknown and how it affects the gate. Do not downgrade a consequential uncertainty merely because proof is unavailable.

## Review axes

- **Coverage:** do tasks cover the requested outcome and acceptance criteria without unrelated work?
- **Ordering:** current research evidence gates dependent coding; remaining research precedes the work it informs, and final verification is last. Dependencies are explicit, achievable, and acyclic. Independent phases need not depend on their immediate predecessor.
- **Task references:** each phase has at least one task, unique monotonic `T<n>` ids within that phase, valid `F<n>.T<n>` pointers, details, and a `done when` check. Completed rows may remain during a resumed-cycle review.
- **Verification:** each task names an observable result and a concrete method. Require meaningful tests where behavior warrants them; use inspection criteria or sourced evidence for documents and research. Vague "add tests" or "looks good" is insufficient. Every check can pass inside an execution session; a check that waits on a deploy, the user's observation, or elapsed time is a carry-over under final verification, not a task exit, phase gate, or cycle exit.
- **Gates and ownership:** distinguish dependencies, external decisions, elapsed-time gates, and shared file ownership. Parallel assignments must account for generated files and command side effects.
- **Risk:** inspect relevant auth, untrusted input, secrets, migrations, public interfaces, and recovery paths. Add checks for concrete failure modes.
- **Feasibility and drift:** can an agent execute each phase from its inputs without chat history? Does the plan contradict the user's requirements or spec? Is needed research deferred until after the decision it informs?
- **Size:** does the plan state only what the executor could not infer? Trim restated code, line-number citations, and research prose that changes no decision; every execution session rereads the plan.

## FINDING TAXONOMY & GATE

Keep this section identical in `review-plan` and `review-code`. Assign each finding one category:

- **BLOCK** — an evidenced correctness, safety, or release defect, including a demonstrated security vulnerability. Fix before proceeding.
- **DIVERGENCE** — work conflicts with a stated `SPEC.md` requirement. Resolve against user intent: fix the work or amend a superseded requirement through `encode-docs`. Existing behavior alone does not justify weakening a requirement.
- **UNKNOWN** (`?`) — a question requiring repository evidence, current primary sources, or a user decision. State whether it blocks and why. An unresolved question affecting correctness, safety, scope, or required verification remains blocking.
- **HARDEN** — an optional, evidenced improvement to resilience, tests, complexity, or reuse. Speculative security advice is not a demonstrated vulnerability.
- **NOTE** — context with no required action. Label unsupported observations `[unverified]`; investigate consequential uncertainty as UNKNOWN.

**NO-GO** if any open BLOCK, DIVERGENCE, or blocking UNKNOWN remains. **GO** otherwise. HARDEN and NOTE do not block. Report resolved findings separately from open counts. GO applies only to the reviewed scope; it does not authorize deployment, merging, or additional work.

## Update and report

Use `encode-docs` to write supported plan corrections. Update the `HANDOFF.md` next pointer and blockers only when the review changed them. Preserve task statuses and stable references. Amend `SPEC.md` only for durable, evidence-backed changes; do not make it match a flawed plan.

Report GO/NO-GO, scope, unresolved research, open finding counts, corrections made, and the next step: `/cook` or `/cater` when ready, otherwise the exact research or decision needed. Do not start implementation unless the request asked to continue on GO (for example "then cook"); then load that skill after a GO verdict.

## REPORT OUTPUT

Keep this section identical in `review-plan` and `review-code`. Lead with the verdict and scope. For each finding, give location/evidence, problem, concrete impact, and fix direction. Preserve exact paths, identifiers, errors, and uncertainty.

Use concise plain language. Omit empty categories and repeated evidence. Prefer a full sentence when compression would obscure causality, security impact, or an order-sensitive fix. State verification limits; never imply that green checks prove unexamined behavior.

## Boundaries

Explicit user instructions override skill guidance within higher-priority instructions and permissions. Explain any rule-caused pause with its file and wording. Do not edit implementation, mark tasks done, or change execution status. Planning and baton edits stay with `encode-docs`.
