---
name: garnish
description: |
  Close a cook or cater cycle and reset PLAN.md and HANDOFF.md to baked-header templates. Finishes leftover closure work itself, moves checks that wait on a deploy or the user to BACKLOG.md, and closes with open items when the user says to close anyway. Also preserves and supersedes a retained cycle for an authorized remediation plan. Prunes superseded SPEC.md requirements only on evidence. Use for "/garnish".
---

# garnish — close or supersede a cycle

Reset short-lived cycle documents after preserving useful evidence and durable decisions. Load `encode-docs` for all mutations of `SPEC.md`, `PLAN.md`, and `HANDOFF.md`. Aim to finish the close in this run; stop only for something the user must resolve.

## Select mode

Use ordinary closure unless the user authorized replacing the retained cycle with a remediation cycle. A direct request for review findings → garnish → prep supplies that authority even when findings invalidate completion; do not request it again. An explicit condition requiring successful completion still applies. Supersession preserves failure evidence and unfinished work; it does not certify completion.

## Supersession gate

Read repository guidance, cycle documents, git state, and the supplied review record. Do not plan from `BACKLOG.md`; `prep` reads it next. Before any reset:

1. Confirm accepted actionable findings and existing authority for replacement. Preserve the review gate, baseline/HEAD/dirty scope, finding evidence and limits, invalidated task mappings, all unfinished obligations, and explicit dispositions. Missing evidence remains unknown; do not invent successful checks.
2. Save this record in a persistent repository document outside `PLAN.md`/`HANDOFF.md`, using an existing review record when suitable or a clearly named review archive. Preserve unrelated contents. Include the authorization and exact next action: `prep` with this record. Verify it is readable before resetting anything.
3. Preserve the exact old plan/baton: cite a verified git commit containing their current contents, or copy their current contents into that archive when uncommitted changes would otherwise be lost. Do not commit unfinished implementation merely to archive documents. Historical completion claims stay historical; record which evidence is invalidated.
4. Require no assignment whose worker may still be running. Unrelated uncommitted work does not block: leave it untouched and stage only owned files. Stop only when the cycle documents themselves carry someone else's uncommitted edits. Owned review/archive changes are expected. Never reset source files or discard work to pass this gate.

These checks replace the ordinary completion gate only for authorized supersession. Failed implementation checks and unfinished tasks are remediation inputs, not reasons to demand successful closure first. Preserve `SPEC.md` in this mode; violations alone do not retire requirements. After preservation succeeds, use `encode-docs` to reset both cycle files to baked headers with `planning status: new`, verify the archive and templates, and follow repository commit policy. Report “superseded for remediation,” never “completed.” When prep is authorized, immediately load it with the preserved record and archive location; interruption after reset must be recoverable from that record.

## Ordinary closure

Read repository guidance, the cycle documents, and git state. If the cycle files are already header-only templates, report that cleanup is complete without manufacturing another cycle.

Decide the outcome from the state you find:

- **Completed:** `planning status: done`, every task `x`, and a nonempty final verification table covering the goal and relevant spec/task items with every row `HOLD`.
- **Closed with carry-over:** as above, except that some rows are `UNVERIFIABLE` because their check waits on something outside a session: a deploy or release, the user's observation or decision, elapsed time, or an unavailable environment. Append each to `BACKLOG.md` as a follow-up check (what to check, how, what it waits on, the commit it applies to), creating the file if absent.
- **Closure work left:** the implementation is finished but its records are not: tasks pass yet are unticked, final verification has not run, a check that can run now is missing, or the status was never set to `done`. Do not refuse. Load `cook`, apply its final verification and closure contract, then continue here.
- **Closed with open items:** tasks are unfinished or a row is `VIOLATE`, and the user said to close anyway, in this request or after you reported the state. Append every unfinished task and failing row to `BACKLOG.md` with enough detail for a cold pickup, then reset. Report "closed with open items", never "completed".
- **Not closable yet:** tasks are unfinished or a row is `VIOLATE`, and the user has not said to close anyway. Change nothing. Report exactly what is open and offer both ways forward: finish with `/cook` or `/cater`, or close now with the open items moved to `BACKLOG.md`.

For every outcome that resets:

1. Required repository checks pass on the current state. Reuse recorded results when only documents changed since they ran; otherwise rerun once.
2. The cycle record is preserved in git before blanking. Follow existing commit authority; never erase the only record of uncommitted results.
3. Delete root `HANDOFF-*.md` assignment files whose tasks are `x` or whose work this close moved to the backlog. Stop for an assignment whose worker may still be running.
4. Unrelated uncommitted work does not block the close: leave it untouched, stage only the files this close owns, and name it in the report. Stop only when `PLAN.md`, `HANDOFF.md`, or `SPEC.md` themselves carry someone else's uncommitted edits.
5. Leave other `BACKLOG.md` entries as they are.

## Review durable truth

Inspect requirements affected by the cycle. Default to no spec change. Hand `encode-docs` only durable corrections or removals with evidence; tasks and bug history stay out of the spec.

Prune a row only when evidence shows its requirement was retired or superseded. Missing implementation may be a violation of a still-valid requirement, not permission to delete it. Keep uncertain rows and report the unresolved question.

Delete retired rows without renumbering remaining rows, reusing ids, or reducing `next:` counters. Bring rows this cycle added or changed inside the spec's row budget: one requirement per row, no dates or decision history. Review the resulting spec diff before resetting cycle state. Recheck affected verification if spec corrections change what must hold.

Report the spec's size and row count before and after the cycle. When the spec is over its size budget or holds rows far past the row budget, say so and recommend `/reduce`; do not start a full compaction inside a close.

## Reset and verify

1. Ask `encode-docs` to replace `PLAN.md` and `HANDOFF.md` with their baked headers only, using `planning status: new`.
2. Verify the two templates, retained `SPEC.md`, and full owned diff. Preserve source, tests, changelog, and history.
3. Commit owned cleanup only when authorized by the user or repository policy; use `encode-commit` for the message.

Report the outcome by its name above, checks and evidence, carry-overs or open items moved to the backlog, each pruned/kept spec candidate with its reason, and the next step (`/review-code` for a post-cycle audit, `/prep` for the backlog). Do not start another planning cycle without existing authorization; after authorized supersession, or when the request asked for it (for example "then prep"), continue directly to prep.
