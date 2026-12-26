---
name: encode-header
description: |
  Supply self-describing headers for SPEC.md, PLAN.md, and HANDOFF.md when creating documents or repairing/updating their format. Use for "/encode-header" or through encode-docs. This skill supplies text; encode-docs performs the writes.
---

# encode-header — supply document headers

Return the applicable template to `encode-docs`; do not write files. Copy the header exactly except the SPEC `next:` counters and PLAN `planning status:` placeholder. A topic spec file (`SPEC-<topic>.md`) uses the SPEC header with `next: see SPEC.md`.

For header repairs, preserve the body and established state/counters. Recover missing counters from history through `encode-docs`; do not reset them from surviving rows. Keep the same header format across repositories. A document that still carries an older header stays valid; replace the header when the document is next reset or repaired, not in the middle of a cycle.

## SPEC.md

```text
<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
Sections: §G goal | §C constraints | §I interfaces | §R research? | §V invariants.
Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
Durable truth only. Add sparingly; correct/prune on evidence. A violated requirement is not automatically obsolete.
One requirement per row, present tense, normally under 400 characters; split a row instead of growing it past about 800. No history (dates, decisions, migrations) and no detail another file owns: point to the owner.
Address V2 as §V.2. Never renumber or reuse ids; allocate from next counters, then advance them. Deletion leaves counters unchanged.
Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
Tables: header + delimiter row, matching columns; escape literal pipes. Empty cell = -.
next: C<n> I<n> R<n> V<n>
One file until about 40 KB; then move single-topic rows to SPEC-<topic>.md (same header, ids unchanged, counters stay here) behind a topic index under §G. Over budget → /reduce.
Full rules: /encode-docs. Compression must preserve meaning.
-->
```

## PLAN.md

```text
<!-- PLAN FORMAT (baked by /encode-docs — keep; makes this file self-describing)
One cycle. Update in place during execution; replace wholesale only for an authorized new/superseding cycle. Durable truth → SPEC.md.
Order: goal | ground rules | existing assets (prior research) | phase order | phase sections.
Write only what the executor could not infer: decisions, constraints, the check for done. Cite code by path and symbol, not line number.
Prior research: decisions the plan rests on + source (path, or URL + checked date) | gathered as of <commit or date> | unknowns + the work each blocks.
Phase ids F1..Fn; numbered research optional when recorded research covers scope. Research precedes dependent coding; final verification last. Failed verification reopens affected work before recheck.
Each phase: files | inputs? | §T tasks (≥1). Each task: touch? | details | done when.
Tasks: T<n> unique/monotonic within phase. Status: . todo | ~ stopped partway | x verified done. Executors tick once per phase and do not mark starts. Preserve ids and valid F<n>.T<n> pointers within cycle.
A task's check must pass inside a session; a check that waits on a deploy, the user, or time is a carry-over under final verification.
Execution state: prep writes new; cook/cater set work-in-progress at start, reuse recorded research, and re-check a decision only when what it rests on changed. Missing research or an undermined consequential decision → review-plan first; consequential unknowns block dependent coding.
handoff sets done when all tasks x and the final table is nonempty with no VIOLATE; UNVERIFIABLE only as carry-over.
Reopened work → work-in-progress. garnish resets header-only new. Empty new → /prep; done → /garnish. prep queues requests during active execution unless the user adds them to the cycle or supersedes it.
Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength. Tables need delimiter rows.
Executable without chat history. Full rules: /encode-docs.
planning status: <new | work-in-progress | done>
-->
```

## HANDOFF.md

```text
<!-- HANDOFF FORMAT (baked by /encode-docs — keep; makes this file self-describing)
Current baton, written when a session stops and at final verification, not per phase. Replace with current state; preserve valid evidence. Intent → PLAN.md, durable truth → SPEC.md, history → git.
Sections: header | done this session | in progress (exact stop point) | next | deviations & decisions | watchouts | final verification. Empty section = -.
Header: branch | check commands/methods + exact results or not-run reasons | uncommitted files + ownership/reasons.
Current/next pointers: F<n>.T<n>, or none + reason. Name precise action, file, function/section; list mid-edit files or none.
Name failing file/case and unavailable checks exactly. Never invent test counts.
Only final verification creates result rows: one per goal, criterion, or touched spec row, not per task. Preserve valid rows on refresh.
Final table: item|status|evidence|decision, with delimiter row. Status: HOLD | VIOLATE | UNVERIFIABLE (carry-over waiting on a deploy, the user, or time; or stale evidence until rechecked). Empty table ≠ completion.
Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
Full rules: /encode-docs.
-->
```

Supply only these three header types. Header-only reset is a `garnish` operation through `encode-docs`, not an ordinary header repair.
