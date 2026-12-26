# AGENT SKILLS

[![CI](https://github.com/jasonyang-ee/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/jasonyang-ee/skills/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A personal collection of agent skills for spec-driven development

## INSTALL

```bash
npx @jasonyang-ee/skills
```

A menu asks four things, then shows the full plan before it writes anything.

| Question | Choices |
| --- | --- |
| Scope | This project (current folder) or global (your home folder) |
| Where | `.agents/skills` (Codex, Gemini CLI, Copilot, OpenCode, and others), `.claude/skills` (Claude Code), or both |
| How | Copy (independent real copies) or link (one real copy in `.agents/skills`, symlinked from `.claude/skills`) |
| Skills | Any subset of the collection |

Without the menu:

```bash
npx @jasonyang-ee/skills --yes --global   # all skills, global, both folders
npx @jasonyang-ee/skills list             # what is installed
npx @jasonyang-ee/skills uninstall        # remove it again
npx @jasonyang-ee/skills --help           # every option
```

Updates and uninstalls only touch what the installer put there. Anything you edited, or that another tool installed, is left alone unless you pass `--force`.

### Other ways to install

- Straight from GitHub, without the npm registry (npm 12 and newer need the flag)

	```bash
	npx --allow-git=all github:jasonyang-ee/skills
	```

- Claude Code or Codex plugin marketplace

	```
	/plugin marketplace add jasonyang-ee/skills
	/plugin install skills@jasonyang-ee
	```

- [`Vercel Skills`](https://www.skills.sh/docs): `npx skills add jasonyang-ee/skills`. Check that the source is exactly `jasonyang-ee/skills`; look-alike copies of popular skills have been published elsewhere.

## MAIN SKILLS

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does |
| --- | --- |
| [`setup`](skills/setup/SKILL.md) | Bootstraps `AGENTS.md`, the `CLAUDE.md` import, and minimal missing `CHANGELOG.md`/`SPEC.md` files before the core workflow. |
| [`prep`](skills/prep/SKILL.md) | Researches a request and creates a lean `PLAN.md` + `HANDOFF.md` with the decisions it rests on and their sources. A numbered research phase is optional; final verification remains last. Hands durable facts to `encode-docs`. Add "then cook" or "then cater" to continue into execution on a GO review. |
| [`review-plan`](skills/review-plan/SKILL.md) | Adversarial senior review that tries to *refute* the spec and plan before implementation. Ends in an explicit go/no-go. |
| [`cook`](skills/cook/SKILL.md) | Executes all remaining `PLAN.md` phases in order as a single main agent by default — verification contract first, self-review before every commit, one commit per phase, no sub-agents. Pass a phase such as `F1` to target one phase; add "then garnish" to close the cycle when it completes. |
| [`cater`](skills/cater/SKILL.md) | Adaptively executes a phase directly through `cook` or delegates disjoint work when parallelism, context isolation, or specialist capability pays; shows scope, agent type, model, effort, and rationale before dispatch, then reviews every returned diff. |
| [`review-code`](skills/review-code/SKILL.md) | Reviews an explicit baseline or the latest reachable release for correctness, security, complexity, reuse, and coherence, then fixes the evidenced blocking defects unless asked to review only; hands larger follow-up work to `prep` when authorized. |
| [`review-vibe`](skills/review-vibe/SKILL.md) | Standalone review and direct fixes requested by the user, including matching natural language; never invoked by another skill. Small reviews completed and verified in one session may omit `REVIEW.md`; broader or unfinished work keeps coverage and resume evidence. |
| [`garnish`](skills/garnish/SKILL.md) | Closes a cycle and resets `PLAN.md` and `HANDOFF.md` to their headers while preserving `SPEC.md`. Finishes leftover closure work itself, moves checks that wait on a deploy or on you to `BACKLOG.md`, and prunes superseded requirements on evidence. |

## WORKFLOW

0. **Setup**
   
   Using `/setup` to bootstrap a repository for the following main workflow:

1. **Prep**
   
   Using `/prep` to inspect and research an idea, bug, feature, or expected behavior, then create an iterative `PLAN.md` and `HANDOFF.md`, while handing durable decisions to `SPEC.md`. The plan records the decisions it rests on with their sources and any open unknowns, and states only what the executor could not infer. When that research covers the scope, the first phase can implement the change; a separate research or confirmation phase is unnecessary.
   
2. **Review the plan**
   
   In a cold session, `review-plan` resolves research questions and refutes the plan until it reaches an explicit GO gate. Repeat as needed.

3. **Work on the plan**
   
   In another cold session, `/cook` executes all remaining phases in order, verifying and committing each phase together with its task ticks. Pass a phase to target one phase only. Or use `/cater` to choose per ready phase: direct execution through loaded `cook` when delegation has no material benefit, or bounded sub-agent assignments when safe parallelism, context isolation, or specialist capability pays. Both reuse the plan's recorded research and re-check a decision only when what it rests on has changed; missing research or an undermined decision runs `review-plan` in the main agent first. Unresolved consequential questions block dependent coding. `HANDOFF.md` is written when a session stops and at final verification, not after every phase.

4. **Garnish**
   
   After all phases pass, `/garnish` preserves completion evidence, reviews durable requirements, and resets `PLAN.md` and `HANDOFF.md` to their baked headers. Checks that can only run after a deploy, by you, or later do not hold the cycle open: they move to `BACKLOG.md` and the cycle closes with carry-over. If closure work is left, garnish finishes it instead of refusing; if tasks are unfinished it changes nothing unless you say to close anyway. It prunes spec rows only when evidence shows the requirement was retired or superseded, and reports the spec's size.

5. **Review the implementation**
   
   Use `/review-code` to review the completed implementation from an explicit baseline or the latest reachable release. It fixes evidenced blocking defects directly unless you ask for a review only. Larger fixes or improvements enter the next `/prep` cycle when follow-up planning is authorized.

The loop is iterative. This is the default order; execution and closure gates still apply to the retained-cycle variant below.

- Step 1 can be used repetitively to refine research and the plan
- Step 5 can start another prep cycle.
- `handoff` writes the baton when a session stops during active cycle work and at final verification.
- `BACKLOG.md` is planned only by `prep`; other skills may append follow-ups and remove delivered entries.
- A request can name the next step, such as "then cook" or "then garnish", to continue without another command.

### Keeping the spec small

`encode-docs` holds every spec row to one requirement in present tense, without history or detail that another file already owns, and splits a row instead of growing it. `/garnish` reports the spec's size at each close. When the spec is over budget, `/reduce` compacts it: it strips history and restated detail, merges overlaps, splits oversized rows, moves single-topic rows into `SPEC-<topic>.md` files behind an index, and deletes retired requirements on evidence. Ids are never renumbered, and no live requirement is dropped to reach a size. `/reduce report` measures without changing anything.

### Review with retained cycle context

You can review before cleanup to retain task and verification context. For example: “Use `/review-code` against `main`, using the retained plan and handoff. Then run `/garnish` if closure checks pass, and `/prep` for accepted actionable findings.” This authorizes the chain without another confirmation. That completion-only condition preserves a failed or unfinished cycle. To replace it, ask “Verify the review findings, then go directly through `/garnish` and `/prep` into a new remediation cycle.” This already authorizes supersession without another confirmation: the chain preserves the review record and recoverable old plan/baton before reset, then immediately produces a new plan with unfinished obligations and fresh verification. Supersession does not declare failed work complete. Without replacement authority, active-cycle planning queues findings; a plain review fixes only what it proved and starts no cleanup or planning. No accepted actionable work means no empty remediation plan.

### Standalone review and fixes

Use `/review-vibe`, or a matching natural-language request, for a standalone review with direct fixes: correctness and security, test value, complexity and reuse, provider contracts, recovery and concurrency, data integrity, file organization, performance, and applicable UI behavior. No other skill may invoke or load it as a phase, hook, or helper; it can use its own encoding helpers. It follows evidence, verifies changes, and reports coverage limits. Existing cycle ownership and unrelated edits are preserved; supported durable spec corrections go through `encode-docs`.

A small identifiable scope whose applicable surfaces, relevant callers, fixes, and required verification finish in one session/context may omit `REVIEW.md`; this can include a whole tiny codebase. Its final report still states coverage, results, and limits. Reviews beyond that bounded case, including broad or multi-round work, automatically keep scope, coverage, findings, checks, and the next action in root `REVIEW.md`. If small work expands, leaves unresolved coverage, encounters blockers, or cannot finish, it creates or updates that record before stopping and preserves the evidence already gathered. Large reviews continue through bounded sections and rounds while work is feasible. Later sessions resume from the record and recheck affected coverage. A completed round does not mean the whole review or all fixes are complete. Explicit scope and output preferences take precedence, and unrelated existing ledger content is preserved.

## SUPPORTIVE SKILLS

Those skills are loaded by the main skills above, but can also be invoked directly for custom workflows.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does |
| --- | --- |
| [`handoff`](skills/handoff/SKILL.md) | Gathers `HANDOFF.md`, the baton the next cold session reads to know exactly where work stopped and what to watch out for, and hands it to `encode-docs` to write. |
| [`reduce`](skills/reduce/SKILL.md) | Compacts `SPEC.md` when it grows: trims rows to one requirement each, moves topic rows into `SPEC-<topic>.md` files, and deletes retired requirements on evidence, without renumbering ids or losing live requirements. |
| [`encode-docs`](skills/encode-docs/SKILL.md) | Owns the compact format and all writes to `SPEC.md`, `PLAN.md`, and `HANDOFF.md`; other workflow skills supply content. |
| [`encode-header`](skills/encode-header/SKILL.md) | Generate compressed header for `SPEC.md`, `PLAN.md`, and `HANDOFF.md`. |
| [`encode-agent`](skills/encode-agent/SKILL.md) | Generate a compact, self-contained sub-agent prompt with explicit scope, quality, verification, stop, and completion contracts. |
| [`encode-commit`](skills/encode-commit/SKILL.md) | Writes concise Conventional Commit messages, preferably under 50 characters, with rationale when needed. |
| [`encode-pr`](skills/encode-pr/SKILL.md) | Drafts concise review comments with location, problem, impact, and fix direction; expands when clarity requires it. |

## Benchmark

See [the tiny workflow benchmark](benchmark/README.md) for three small coding prompts and [the comparison results](benchmark/RESULTS.md) for old, current, and revised skills, with independent checks and preserved run evidence.

## License

[MIT](LICENSE) for original work. see [NOTICE.md](NOTICE.md) for modified upstream source.
