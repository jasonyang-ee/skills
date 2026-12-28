# AGENTS.md

## Codebase Summary

Public repo. Spec driven design skill collection.

15 skills: `handoff`, `cook`, `cater`, `review-code`, `review-vibe`, `review-plan`, `garnish`, `setup`, `prep`, `encode-agent`, `encode-commit`, `encode-pr`, `encode-docs`, `encode-header`, and `reduce`. Derived work of symbols and spec structure from vendored MIT (cavekit, caveman → see `NOTICE.md`). Skills = markdown only; ⊥ runtime code inside skills. Installer = zero-dependency Node CLI + custom TUI (`bin/`, `installer/`), run via npx straight from GitHub.

## AI File Purpose

- `AGENTS.md` = repo work rules.
- `SPEC.md` = single system truth, durable & mutable. Before a change read its goal, constraints, and the rows the work touches. only for durable change. ⊥ one-time fixes | history; high bar to add; one requirement per row. When it lists topic files (`SPEC-<topic>.md`), also read the ones the work touches.
- `PLAN.md` + `HANDOFF.md` = short-lived cycle files. `PLAN.md` = next phase plan & owns task tracking (§T). `HANDOFF.md` = session progress tracking.
- `BACKLOG.md` = optional, free style pending prep inputs, follow-ups, and carry-over checks. Only `/prep` plans from it; other skills may append follow-ups and remove delivered entries.

## Skills

Default workflow (spec-driven, in order):

1. `/setup` → bootstrap guidance + minimal durable files.
2. `/prep` → iterative PLAN.md + HANDOFF.md + SPEC.md handoff.
3. `/review-plan` → research/refute plan → GO/NO-GO.
4. `/cook` → execute all remaining phases in order → verify → one commit per phase with its task ticks; handoff when a session stops. Optional phase arg → target one phase. Single main agent.
5. `/cater` → adapt per ready phase: direct main-agent execution via loaded `cook` when delegation lacks material benefit | sub-agents when parallelism, context isolation, or specialist capability pays; before dispatch show scope, agent type, model, effort, rationale. Top-level 4 | 5 exclusive; one phase ⊥ direct + delegated.
6. `/garnish` → close cycle (checks waiting on a deploy or the user → BACKLOG.md) → spec cleanup → blank PLAN.md + HANDOFF.md to template.
7. `/review-code` → baseline code sweep → fix evidenced defects unless review-only → prep for larger authorized follow-up work.

Research before coding is required; a numbered research phase is optional when prep/review-plan research covers the scope. PLAN.md records the decisions and their sources; missing research or an undermined decision loads review-plan in the main agent before dependent work. Consequential unknowns block dependent coding; final verification remains last. A request may name the next step ("then cook", "then garnish") to continue without another command.

support: `/handoff` session baton | `/reduce` compact `SPEC.md` when it grows | `/encode-docs` sole mutator of `SPEC.md` (and `SPEC-<topic>.md`), `PLAN.md`, and `HANDOFF.md` | `encode-header` header template | `/encode-agent` bounded sub-agent prompt | `/encode-commit` commit summary | `/encode-pr` PR review comments

standalone: `/review-vibe` → direct user-requested review and fixes, including matching natural language; no other skill may invoke/load it as a phase, hook, or helper. It may use encoding helpers itself. A small scoped review, including a whole tiny codebase, completed and verified in one session/context may omit REVIEW.md; work beyond that scope or unfinished work keeps a coverage/resume record unless user output preferences override.

## SYMBOLS

Symbols = short exact operators. Preserve paths, code, IDs, URLs, numbers, regex, errors verbatim.

- `→` leads to | becomes | triggers
- `∴` therefore | consequence
- `∀` every | for all
- `∃` some | exists
- `!` must | required
- `?` unknown | optional
- `⊥` never | forbidden | absent
- `≠` differs | `∈` member of | `∉` not member of
- `≤` at most | `≥` at least | `&` and | `|` or
- `§` section reference, e.g. `§V.3`

Tables use `|`; escape literal `\|`. SPEC `§C`/`§I`/`§R`/`§V` tables carry a GFM delimiter row (`|---|---|`, one cell per column) under the header. `§T` status: `x` done, `~` stopped partway, `.` todo.

## Project Scripts:

- `./release.sh` → release new version + tag + push.
- `node bin/skills.mjs [install|uninstall|list] [flags]` → run installer from checkout (`--help` lists flags; `--dry-run` writes nothing).

## Layout

- `skills/<name>/SKILL.md` = products. Copied by installer; also scanned by skills CLI + plugin marketplace.
- `bin/skills.mjs` = npx entry. `installer/*.mjs` = engine (args, catalog, snapshot, plan, apply, manifest); `installer/tui/` = wizard (pure state + render, thin IO shell); `installer/types.mjs` = sole contract between both.
- `tests/` = `node:test`. Scope = Agent Skills contract (§V1-4) + real CLI discovery (§V5) + installer behavior, TUI, and packaging contract (§V31-33) only; license/release/hygiene = manual review, ⊥ test-backed.
  ⊥ assert doc prose | skill-body wording. Installer tests ! temp dirs + injected cwd/home; ⊥ touch real home | repo tree.
- `.github/` = `workflows/`, `dependabot.yml`, `CONTRIBUTING.md`.
- `NOTICE.md` = upstream MIT notices + per-skill provenance.

## Rules

- ∀ `SKILL.md` ! Agent Skills spec compliant → https://agentskills.io/specification.md
  `name` == parent dir name, ≤64 chars, `[a-z0-9-]`. `description` ≤1024 chars. Body ≤500 lines.
- ⊥ project-specific refs in `skills/**` (∵ repo public & skills ∀ codebases).
- ⊥ Python. ⊥ `scripts/` in any skill. ⊥ vendor skills needing hooks | subagents.
- `skills/**` bodies = unwrapped prose (1 line/paragraph); rely on editor soft-wrap, ⊥ manual line-wrap. Preserve verbatim: code fences, tables, baked-header comments, frontmatter, list structure.
- `prep` ! emit `PLAN.md` + `HANDOFF.md` pair. Research before coding ! required; numbered research phase optional when prep/review-plan research covers scope. `PLAN.md` records decisions + sources; missing research | undermined decision ! main-agent `review-plan` before dependent work. Consequential unknowns block dependent coding; final verification ! last. Durable truth ! land in `SPEC.md` via `encode-docs`.
- Vendor new MIT skill → ! `NOTICE.md` row + copyright + permission notice.
- npm publish allowed (§C.6); GitHub-direct install `npx --allow-git=all github:jasonyang-ee/skills` (§R.11) ! keep working alongside. CI publish = `release.yml` job `publish-npm` via npm trusted publishing (OIDC, §R.14): ⊥ token secret, ⊥ dependency install in that job; one-time npmjs.com setup → `.github/CONTRIBUTING.md`. `package.json` publishable: ⊥ `private`, `publishConfig.access: public` (scoped name); published contents = `files` allowlist only.
- `skills` devDependency stays = §V.5 real CLI oracle; dev-only, lockfile-pinned, ⊥ reaches installing user.
- Installer (`bin/`, `installer/`) ! zero runtime deps: imports ⊆ relative modules + allowlisted `node:` builtins; ⊥ network | child process | `eval`. `package.json` ⊥ `dependencies`, ⊥ `workspaces`, ⊥ scripts `preinstall`/`install`/`postinstall`/`build`/`prepack`/`prepare` (∵ each makes npm install devDependencies on user machine), ! single `bin`.
- Installer ! show plan before write; ⊥ write outside `<root>/.agents/skills` | `<root>/.claude/skills`; ⊥ replace/remove content it did not install without `--force`; uninstall ⊥ remove foreign content ever (§V.31).
- ∀ `.github/workflows/*.yml` ! top-level `permissions:`.
- Release = `./release.sh` (⊥ hand-bump). Tag `v<x.y.z>` → ! matching `## [x.y.z]` in `CHANGELOG.md` & `package.json` version match, else CI blocks.
- `release.sh` test gate ! stay & ! show output on red. ⊥ add skip flag (∵ red tag ≫ painful to walk back).

## End of Chat Checklist

- `npm test` pass.
- Update `CHANGELOG.md` `## [Unreleased]` for every feature/fix using plain English.
- Commit directly (single summary commit, no Claude co-author trailer). ⊥ push | tag without explicit ask.
