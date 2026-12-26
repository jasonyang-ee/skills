---
name: reduce
description: |
  Compact SPEC.md so it stays small enough to read every session, without losing live requirements. Measures size and oversized rows, strips history and restated detail, merges overlaps, splits bloated rows, moves single-topic rows into SPEC-<topic>.md files behind an index, and deletes retired requirements on evidence. Use for "/reduce", "/reduce report" to measure only, or when the spec is over budget or garnish recommends it.
---

# reduce — compact the spec

Make the spec cheaper to read while every live requirement still holds. Load `encode-docs` for all spec writes; this skill decides what changes, and the encoder owns the format. Do not edit implementation, tests, or cycle documents.

## Budget

Use the repository's own budget when its guidance sets one. Otherwise:

- core `SPEC.md`: about 40 KB, roughly 10k tokens at 4 characters per token;
- a row: one requirement, normally under 400 characters; past about 800 it is split or trimmed;
- a topic spec file: about 40 KB.

The budget triggers work; it never permits dropping a requirement. A spec still over budget after every safe reduction stays over budget, and the report says why.

## Measure

Read repository guidance and the whole spec, including topic spec files. Before any change, report bytes and estimated tokens per file, rows per section, the largest rows with their lengths, how many rows exceed the row budget, and how often the spec changed in recent history. With "report", or when nothing exceeds the budget, stop here.

Check git state. Stop if a spec file carries someone else's uncommitted edits. Compaction may run during an active cycle: ids never change, so plan citations stay valid.

## Reduce each row

Work through the rows over budget first, then the rest, one section or topic at a time. Decide what each part of a row is, and act:

| Content | Action |
| --- | --- |
| The requirement: what must hold, for what, under which condition | Keep; restate in present tense, as short as meaning allows |
| History: dates, who decided, migration numbers, former behavior, what it replaced, how a defect was found | Remove; git and the changelog hold it |
| Reason | Keep only when it changes how the requirement is applied |
| Detail another file already owns: enumerations, field and endpoint lists, error codes, formulas, layout, procedures, file paths | Point to the owner (code, test, API or design document); keep only the part that is the contract |
| Several requirements in one row | Split: the original id keeps the core requirement, and each other requirement gets a new id from the `next:` counter |
| The same requirement in two rows | Keep one owner row; delete the other, or leave a short pointer when other rows cite it |
| A retired or superseded requirement | Delete on evidence: a user decision, a replacing row, or removed functionality confirmed in the code |
| Unsure whether it still applies | Keep unchanged and list it for the user |

A requirement the implementation violates is still a requirement: keep it and report the violation. Never delete a row to reach the budget. Check the code or tests before calling a requirement retired or a detail owned elsewhere; a pointer to an owner that does not state the detail loses it.

## Split by topic

When the core file is still over budget, move rows that matter only to one topic into `SPEC-<topic>.md`. Choose topics by how work is scoped (a subsystem, an integration, a domain), not by section. The core file keeps the goal, constraints, shared interfaces and invariants, the `next:` counters, and a topic index under the goal: topic, file, and the kinds of work that must load it. Topic files use the same header and sections. Ids stay unchanged and global, allocated only from the core counters; cite a moved row with its filename.

## Preserve and check

- Never renumber or reuse an id, and never lower a counter. Rows created by a split take new ids.
- Preserve negation, conditions, quantities, exact literals, uncertainty, and requirement strength. Shorter wording must not weaken a "must" or widen a "never".
- Search the repository for citations of every id you moved, split, or deleted: code comments, tests, documents, the plan and baton. Repair pointers to moved rows and report citations of deleted rows.
- Read the finished diff row by row. For each changed row, confirm that every obligation the old text carried is still stated here, is stated by a named owner, or is on the deleted list with its evidence. Restore anything else.
- Run the repository's documentation or format checks if it has them. Code checks are not required for a spec-only change.

A large spec need not be finished in one run. Commit per section or topic so each diff stays reviewable; the next run measures again and continues with what is still over budget.

## Report

Give the size table before and after (bytes, estimated tokens, rows, rows over budget), then list by id what was trimmed, split (with new ids), moved (with file), merged, deleted (with evidence), and kept for a user decision. State what remains over budget and why. Follow repository commit policy; use `encode-commit` for the message. Do not start planning or implementation.
