---
name: encode-docs
description: |
  Write and maintain SPEC.md, PLAN.md, and HANDOFF.md using compact, precise notation and baked headers. Use for any mutation of these three documents or "/encode-docs". Other workflow skills supply content; this skill owns their format and writes.
---

# encode-docs — write the workflow documents

The main agent applies this skill for every write to the three documents and to topic spec files (`SPEC-<topic>.md`), including task status and header values. Other skills supply content; composition does not require another agent or a separate tool. Serialize writes from the latest file state.

| Document | Purpose | Lifetime |
| --- | --- | --- |
| `SPEC.md` | Durable goal, constraints, interfaces, research, invariants | Across cycles |
| `PLAN.md` | Cycle scope, dependencies, tasks, verification | One cycle |
| `HANDOFF.md` | Current progress, evidence, blockers, resume point | Current baton |

Keep edits within the requested scope. Infer the mode from the request and existing files; do not require magic argument prefixes or another approval for already-authorized edits. Ask only when missing intent materially changes requirements or authority. Explicit user instructions take precedence over skill guidance within higher-priority instructions and permissions.

## Encoding

Remove filler and repetition; use fragments when unambiguous. Preserve negation, conditions, causality, uncertainty, quantities, and requirement strength. Compact wording must not change meaning. Use familiar words; do not invent abbreviations or claim a token saving without measuring it.

| Symbol | Meaning |
| --- | --- |
| `→` | leads to, becomes, triggers |
| `∴` | therefore, consequence |
| `∀` / `∃` | every / exists |
| `!` | must, required |
| `?` | unknown or optional; state which when ambiguous |
| `⊥` | forbidden or absent; state which when ambiguous |
| `≠` / `∈` / `∉` | differs / member of / not member of |
| `≤` / `≥` | at most / at least |
| `&` / `\|` | and / or |
| `§` | section reference |

Preserve verbatim code, paths, URLs, identifiers, numbers, versions, error strings, quoted text, SQL, regex, and structured data. Symbols apply to prose, not replacements inside those literals.

Every Markdown table needs a header and delimiter row with matching columns; escape literal pipes in cells. Empty cells use `-`. Use plain English for user explanations, external documents, code comments, and PR descriptions; `encode-commit` owns commit messages.

## SPEC.md

Use sections in this order: `§G` goal, `§C` constraints, `§I` interfaces, optional `§R` research, `§V` invariants. No task section.

Default to no spec change. A new row must record durable truth or a standing requirement useful across cycles. Tasks, one-time fixes, and bug history belong in the plan, changelog, and git. Keep cycle-specific research in the plan.

Keep the spec small enough to read every session. One requirement per row, in present tense, normally under 400 characters. Leave out history (dates, who decided, migration numbers, former behavior) and detail another file already owns (field and endpoint lists, error codes, formulas, layout, file paths): point to the owner and keep only the contract. When a correction would push a row past about 800 characters, split it into rows with new ids instead of extending it.

For a new spec, extract only supported goal, constraints, and interfaces; leave unsupported sections empty. Distilling an existing repository requires checking implementation and tests, not promoting every current implementation detail into a requirement. Label uncertain claims explicitly.

For amendments, inspect the affected requirement and evidence. Prefer a precise correction over another overlapping row, and replace superseded wording instead of appending to it. A violated invariant is not automatically obsolete: fix the work unless evidence or user intent establishes that the requirement changed. Prune only demonstrably retired or superseded facts.

### Tables and ids

```md
# SPEC

## §G GOAL
<durable goal>

## §C CONSTRAINTS
id|description
|---|---|

## §I INTERFACES
id|type|shape → output, purpose, condition
|---|---|---|

## §R RESEARCH
id|claim|source
|---|---|---|

## §V INVARIANTS
id|invariant definition
|---|---|
```

Rows use `C<n>`, `I<n>`, `R<n>`, or `V<n>`. Cite `V2` as `§V.2`; preserve existing references when editing.

Allocate ids from the header's per-section `next:` counters and advance the relevant counter after allocation. Never renumber or reuse retired ids. Deleting a row does not reduce a counter. For a missing legacy counter, recover the high-water mark from history; current rows alone cannot establish it. If history is unavailable, disclose the uncertainty before allocating ids.

Research rows require supporting sources; include a checked date for time-sensitive external claims.

Start with one file. When the core file passes about 40 KB, or a topic's rows matter only to work on that topic, move those rows to `SPEC-<topic>.md` with the same header and sections, and add a topic index under `§G`: topic, file, and the work that must load it. Ids stay unchanged and global; allocate only from the core file's counters and cite a moved row with its filename. For a spec already over budget, `reduce` does the bulk compaction. Never discard a live requirement to reach a size.

## PLAN.md

Preserve ids, completed work, decisions, and task evidence during a cycle. Update affected sections as research or implementation changes the plan; replace the cycle wholesale only when authorized to start or supersede a cycle. Handoff and assignment pointers depend on stable task ids.

Every execution session rereads the plan, so write what the executor could not infer and nothing else: decisions, constraints, and the check for done. Leave routine implementation to the executor. Cite code by path and symbol, not line number, because lines move as the cycle edits files. Do not restate code or requirements that a cited file or spec row already states.

Structure: goal, ground rules, existing assets with prior research, phase-order table, then each phase with its files and tasks. Prior research records the decisions the plan rests on, each with its source (a path, or a URL with the date checked), the commit or date it was gathered, and open unknowns with the work each blocks.

Phase ids `F1..Fn` are monotonic. Research must precede dependent coding, but a numbered research phase is optional when recorded prep/review-plan research covers the scope. Final verification is last, and failures reopen affected work before verification repeats. When revising a retained plan, preserve ids (gaps are valid), started/completed history, and actual statuses, and repair the pointers the revision moves. Planning never marks execution tasks done. Each phase has at least one task; `T<n>` ids are unique and monotonic within that phase. Status: `.` todo, `~` stopped partway, `x` verified done. Executors tick finished tasks once per phase and do not mark starts.

A task's check must be able to pass inside an execution session. A check that waits on a deploy or release, the user's observation, or elapsed time is a carry-over listed under final verification, never a task exit or phase gate.

```md
# PLAN

goal: <outcome>

## ground rules
- <scope, authority, verification requirements>

## existing assets
- <reusable code, pattern, or command that changes how the work is done: path and symbol>
prior research (as of <commit or date>): <decisions the plan rests on, each with its source: path, or URL + checked date>
unknowns: <open questions and the work each blocks, or none>

## phase order
id|goal|depends|exit
|---|---|---|---|
F1|deliver change|none|acceptance checks pass
F2|final verification|F1|goal and contracts verified

## F1 deliver change
files: <paths>
inputs: <requirements, decisions, or sources the tasks need; omit when the tasks state them>

### §T tasks
id|status|description|cites
|---|---|---|---|
T1|.|<task>|<relevant §V ids or ->

task: T1
touch: <paths; omit when the phase files line covers it>
details: <decisions and context the executor could not infer>
done when: <observable result and the check that shows it>

## F2 final verification
files: none

### §T tasks
id|status|description|cites
|---|---|---|---|
T1|.|verify goal, acceptance criteria, touched spec rows|-

task: T1
done when: required repository checks pass and the result table has no VIOLATE row
carry-over: <checks that can only run after a deploy, by the user, or later; or none>
```

Repeat the task detail block for every row and the phase structure for every phase. Add a research phase before dependent work only when remaining research warrants one. A check can be a named test, command, source check, or explicit inspection criteria. Do not manufacture invariants or tests for documentary work. A plan written with the older `verify`/`exit`/`next` task lines stays valid; do not rewrite it mid-cycle.

### Cycle state

The header's `planning status` tracks execution, not authorship: `prep` writes `new`; `cook`/`cater` request `work-in-progress` when execution starts, and reopened work returns to it; `handoff` requests `done` at final verification when all tasks are `x` and the result table is nonempty with no `VIOLATE` row (`UNVERIFIABLE` only as carry-over); `garnish` resets the plan to its header with `new`. Callers own these transitions and this skill performs the writes. A missing or contradictory state requires reconciliation from evidence, not a guessed overwrite.

## HANDOFF.md

The baton is written when a session stops with the cycle open and at final verification, not after each phase. Replace it with current state, preserving still-valid decisions and verification evidence. Record only what the plan, spec, and git history do not already hold; point to them. Use `F<n>.T<n>` for current/next tasks, or `none` with a reason when no task applies.

```md
# HANDOFF <YYYY-MM-DD>

branch <name>
checks: <command/method + result, or not run + reason>
uncommitted: <files + ownership/reason, or none>

## done this session
<F<n>>: <one line + commit>

## in progress (exact stop point)
<F<n>.T<n>>: <action, file, function or section>
mid-edit files: <paths or none>

## next
<F<n>.T<n> or none> | preconditions: <gates or none>

## deviations & decisions
<decision the user owes, or one made here that the plan does not record>

## watchouts
<resume hazard or outstanding assignment + ownership>

## final verification
item|status|evidence|decision
|---|---|---|---|
```

Name exact failures and unavailable checks; never invent counts or call an unrun check green. Record pre-existing changes separately and do not commit unfinished code to make the tree clean.

Only final verification creates result rows: `HOLD`, `VIOLATE`, or `UNVERIFIABLE`, with evidence and resolution. Use one row per goal, acceptance criterion, or touched spec row, not one per task. An `UNVERIFIABLE` row is either a carry-over (name the check, what it waits on, and the commit it applies to) or stale evidence awaiting a recheck. Preserve valid rows on later refreshes. Keep empty sections as `-`; an unfilled verification table keeps its header and delimiter only.

## Baked headers and verification

Load `encode-header` when creating a document or repairing/updating its header. Copy its template exactly except the declared state/counter placeholders. Preserve the existing body and mutable values during header-only repairs.

After writing, inspect the diff for lost facts, changed requirement strength, broken pointers, malformed tables, and inconsistent state. Check plan/baton consistency together. Report material changes and unresolved uncertainty without starting implementation unless already authorized.
