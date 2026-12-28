---
name: prep
description: |
  Turn a request into a researched, verifiable PLAN.md and matching HANDOFF.md for work spanning phases or sessions. Update SPEC.md only for durable requirements. Queue new requests in BACKLOG.md while execution is active. Use for "/prep" or explicit planning requests. Add "then cook" or "then cater" to continue into execution on a GO review.
---

# prep — prepare an executable cycle

Complete the planning package so an agent can execute it without chat history. Stay within planning scope; implementation belongs to `cook` or `cater`.

## Working rules

- Preserve the user's goal and smallest coherent scope. Resolve routine, reversible choices from context; ask only when a missing answer materially changes correctness, scope, or authorization. Continue independent planning while waiting.
- Explicit user instructions override skill guidance, subject to higher-priority instructions and permissions. If a rule blocks work, cite its file and wording and explain the unresolved decision.
- Prefer concrete outcomes, dependencies, and evidence over quality slogans or detailed instructions for obvious steps.
- Load composed skills when needed: `encode-docs` writes the three encoded documents, `review-plan` checks the draft, and `handoff` gathers the baton. Composition runs in the main agent.

## Choose mode before drafting

Read existing `PLAN.md` and `HANDOFF.md`, and from `SPEC.md` the goal, constraints, topic index if present, and the rows relevant to the request. If the user authorized replacing a retained cycle with a remediation cycle, preserve it through loaded `garnish` supersession before drafting; a direct review → garnish → prep request already supplies this authority. A failed preservation gate stops replacement; do not fall through to ordinary ingest. If garnish already reset the pair, use its persistent review record without repeating cleanup or approval. If its continuation already produced the reviewed plan/baton pair, return that result instead of drafting again. Carry findings, verification limits, old task mappings and unfinished obligations into the package; give each obligation a new task or an explicit user-supported disposition. Do not copy old completion ticks or treat supersession as successful closure. Otherwise apply the ordinary modes below. Inspect the plan's baked-header `planning status`:

- `work-in-progress`: by default append the new request, constraints, and acceptance criteria to `BACKLOG.md`, preserve existing entries and the active plan/baton, report the queued work, and stop. When the user asks for the work in the active cycle, add it instead as new tasks or a new phase before final verification, with new ids and existing statuses untouched, and review the addition.
- `new`, `done`, or no plan: ingest the request and any `BACKLOG.md` entries. Preserve unfinished planned work unless the user supersedes it. Produce `PLAN.md` and `HANDOFF.md` as a pair.
- Missing or contradictory status in a populated plan: reconcile task evidence and the baton before replacing anything. Ask only if execution state cannot be established.

Only `prep` turns `BACKLOG.md` into plan scope; other skills may have appended follow-ups or carry-over checks there. Clear incorporated entries only after both output files are written and checked; retain deferred entries. Do not create an empty backlog unnecessarily.

## Build the package

1. **Distill.** State the goal, constraints, affected interfaces, acceptance criteria, and unresolved questions. Offer alternatives only when their tradeoff matters to the request. When the request's wording has two readings that produce different observable behavior, treat it as an unresolved question, not a decision. Settle it from context in this order: the rest of the request, `SPEC.md`, existing tests, then what the code does today for inputs the request does not ask to change. Record the reading with the source that settled it. If context does not settle it, ask; when no one can answer, keep today's behavior for the disputed inputs.
2. **Inspect and research.** Read relevant repository guidance, implementation, tests, and existing patterns; do not substitute a future research task for this inspection. Resolve questions that affect phase design now. Use current primary sources for external APIs, versions, or behavior. In the plan's existing assets, record prior research briefly: the decisions the plan rests on, each with its source (a path, or a URL with the date checked), the commit or date it was gathered, and open unknowns with the work each blocks. Reuse earlier research that still holds. Send only durable findings to `SPEC.md §R`.
3. **Guard durable truth.** Default to no spec change. Through `encode-docs`, amend or prune existing rows when evidence warrants it. Add a constraint, interface, or invariant only for a standing requirement; tasks, bug history, and one-time fixes belong in the plan, changelog, and git.
4. **Draft through encode-docs.** Write the goal, ground rules, existing assets, phase-order table, and complete phase sections. Set `planning status: new`; this records unstarted execution, even when drafting is complete. Keep it lean, because every execution session rereads the plan: write the decisions, constraints, and checks the executor could not infer, cite code by path and symbol without line numbers, and do not restate code or spec rows.
5. **Review.** Load `review-plan` and perform one pass. Correct supported planning defects and preserve unresolved blockers with their gate decision. Do not mark execution tasks complete during planning.
6. **Hand off.** Load `handoff` and produce a matching `HANDOFF.md` pointing to the first unfinished eligible task, with any blockers. Verify the pair before clearing incorporated backlog entries.

## Phase contract

Use monotonic phase ids `F1..Fn`. Research must precede the coding decisions it informs; a numbered research phase is optional. When prep/review-plan evidence covers the scope, start with implementation and omit redundant confirmation work. Add a research phase only for remaining work with an explicit output and gate; unresolved consequential unknowns block dependent coding. Final verification remains the last phase.

For a retained plan, remove redundant research only when it is unstarted and has no execution or assignment evidence. Preserve remaining ids (gaps are valid), started/completed history, and task statuses; do not tick tasks done because planning resolved their questions. Repair phase order, dependencies, citations, and all plan/baton/assignment pointers through their owners before handoff.

Split phases at real dependency or ownership boundaries. Independent phases may share a prerequisite; do not force a chain or split work merely to create delegation opportunities.

Each phase names its goal and dependencies in the phase-order table, its files, and at least one `§T` task. Each task has a stable within-phase id `T<n>`, status (`.` todo, `~` stopped partway, `x` done), details, relevant `§V` citations if any, and a `done when` line: the observable result and the check that shows it. Supply enough context to proceed without guessing requirements; leave routine implementation choices to the executor.

Verification must identify an observable result and how to obtain it: named tests for behavior, commands for integration, or specific inspection criteria for documents and research. Do not require new tests that merely repeat wording or implementation. Every check must be able to pass inside an execution session. A check that waits on a deploy or release, the user's observation, or elapsed time goes under final verification as a carry-over; never make it a task exit, a phase gate, or the cycle's exit.

## Final verification contract

The final phase checks delivered work against the goal, acceptance criteria, and the spec rows the cycle touches. Run required repository checks and review touched surfaces for correctness, coherence, complexity, and missed reuse. Record one row per goal, criterion, or spec row (not per task) as `HOLD`, `VIOLATE`, or `UNVERIFIABLE` in `HANDOFF.md`, with evidence and a resolution for drift. List carry-over checks in this phase so the cycle can close before they run.

Failed verification returns work to the affected task; fix it and repeat affected checks before closing. Never label an unverified requirement complete.

## Report

Summarize the plan, implementation phases, review verdict, and remaining decisions. Name the next workflow step. A blocked package still needs a precise baton; a queued request needs only the backlog update. When the request asked to continue into execution (for example "then cook" or "then cater") and the review verdict is GO, load that skill and continue in the same run; on NO-GO stop at the report.
