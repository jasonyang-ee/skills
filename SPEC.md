<!-- SPEC FORMAT (baked by /encode-docs — keep; makes this file self-describing)
Sections: §G goal | §C constraints | §I interfaces | §R research? | §V invariants.
Symbols: → leads to | ∴ therefore | ∀ every | ∃ exists | ! required | ? unknown/optional | ⊥ forbidden/absent | ≠ differs | ∈ member | ∉ not member | ≤ at most | ≥ at least | & and | § section.
Durable truth only. Add sparingly; correct/prune on evidence. A violated requirement is not automatically obsolete.
Address V2 as §V.2. Never renumber or reuse ids; allocate from next counters, then advance them. Deletion leaves counters unchanged.
Preserve literals, conditions, negation, uncertainty, quantities, and requirement strength.
Tables: header + delimiter row, matching columns; escape literal pipes. Empty cell = -.
next: C14 I17 R15 V34
Keep one file; prune stale/redundant facts without losing live requirements.
Full rules: /encode-docs. Compression must preserve meaning.
-->

# SPEC

## §G GOAL

Public repo `jasonyang-ee/skills` → personal central skill collection, installable via own zero-dependency installer run by npx from the npm registry or straight from GitHub (§I15, §C6); skills CLI + Claude Code plugin marketplace stay compatible install paths.

Core = 5-step spec-driven workflow (order contract → §V15):
1. `prep` → iterative idea/bug/feature/expected-behavior → `PLAN.md` + `HANDOFF.md` + durable `SPEC.md`
2. `review-plan` → iterative research/refute until plan ready → GO/NO-GO
3. `cook`|`cater` → execute `PLAN.md` phases with handoff closure (`cook` = single main agent; `cater` = adaptive main-agent execution + parallel-safe delegation)
4. `garnish` → purge short-lived files, preserve + prune durable `SPEC.md`
5. `review-code` → post-implementation sweep; may trigger next `prep`

Standalone `/review-vibe` → evidence-led codebase review + direct fixes, without requiring a planning cycle; durable spec corrections through `encode-docs`. Authorized retained-cycle review may run before `garnish` (§V25).

Core AI files used in workflow:
- `SPEC.md` = single system truth, durable & mutable. Read before any change. only for durable change. ⊥ one-time fixes; high bar to add.
- `PLAN.md` + `HANDOFF.md` = short-lived cycle files. `PLAN.md` = next phase plan & owns task tracking (§T). `HANDOFF.md` = session progress tracking.
- `BACKLOG.md` = optional, free style pending prep inputs and notes. only ingested by `/prep`.

Helpers: `setup` (bootstrap repo guidance), `encode-docs` (sole AI files mutator and owner), `encode-header` (header template), `encode-agent` (sub-agent prompt contract), `encode-commit` (commit messages), `encode-pr` (PR review comments).

## §C CONSTRAINTS

non-negotiable boundary. tech/lang/lib locked in
id|description
|---|---|
C1|comply Agent Skills spec (§R1); primary install = own installer (§C13, §I15-16) → `.agents/skills` (Codex + more) & `.claude/skills` (Claude Code) (§R12); flat `skills/` layout stays installable via `npx skills add jasonyang-ee/skills` `-a <agent>` (§R6) & Claude Code plugin marketplace (§R7)
C2|skills = markdown only; ⊥ runtime deps for installing user; ⊥ Python; ⊥ `scripts/`; ⊥ vendor skills needing hooks \| subagents
C3|layout `skills/<name>/SKILL.md`; `name` == dir; Agent Skills spec + skills CLI flat discovery (§R1, §R4)
C4|⊥ project-specific \| private refs in `skills/**` (∵ repo public & skills ∀ codebases); specific SPEC-row ids (`§V<n>`/`§C<n>`/`§I<n>`/`§R<n>`) = project-specific ∴ skill bodies cite the generic mechanism (`§V` invariants etc.), ⊥ numbered rows
C5|license MIT (`LICENSE` @ root); vendored/derived MIT → `NOTICE.md` reproduce upstream copyright + permission notice; attribution ⊥ skill body (`NOTICE.md` sole record); frontmatter `license:` MAY stay (§R3)
C6|publish = GitHub Release (tag `v*` → `release.yml`) + npm registry publish of the installer package allowed (owner decision 2026-12-22; replaces former ⊥ npm publish); GitHub-direct npx path (§I15, §R11) ! keep working alongside; CI publish ! satisfy §C9 (⊥ token secret ∴ npm trusted publishing/OIDC) \| manual publish by owner; published contents = `package.json` `files` allowlist (§C13)
C7|release = `./release.sh` (⊥ hand-bump); test gate ! stay & ! surface output on red; ⊥ skip flag
C8|Node ≥ 20 LTS; repository `npm test` = `node:test`, scope = Agent Skills contract (§V1-4) + real CLI discovery (§V5) + installer behavior, wizard, packaging contract (§V31-33) only; installer tests ! temp dirs + injected cwd/home, ⊥ real home \| repo tree; license/release/hygiene = manual review, ⊥ test-backed; ⊥ assert doc prose \| skill-body wording. Separate `benchmark/` simulations assess generated code and observed workflow behavior; ⊥ add fixture tests to repository test discovery
C9|CI ! least-priv top-level `permissions:`; ⊥ secrets beyond `GITHUB_TOKEN`
C10|`.github/dependabot.yml` → ∀ `updates[]` `open-pull-requests-limit: 0` (∵ public repo, PR noise); dependabot security updates + alerts stay on
C11|`encode-docs` almost always loaded → keep skill instructions lean
C12|SPEC mutation = high bar (durable standing guarantee only); prune freely on evidence; ⊥ one-time items, ⊥ tasks, ⊥ bugs in `SPEC.md`
C13|installer = Node ESM @ `bin/skills.mjs` + `installer/**`, ⊥ inside `skills/**`; zero runtime deps: imports ⊆ relative modules + allowlisted `node:` builtins; ⊥ network \| child process \| `eval`; UI = hand-built TUI, ⊥ prompt library; engine & TUI meet only via `installer/types.mjs`; `package.json` = single `bin`, `files` allowlist ∋ `bin/` `installer/` `skills/`, ⊥ `dependencies`, ⊥ `workspaces`, ⊥ scripts `preinstall`/`install`/`postinstall`/`build`/`prepack`/`prepare` (§R11)

## §I INTERFACES

external surface. what world sees.
id|type|shape → output,purpose,condition
|---|---|---|
I1|cmd|`npx skills add jasonyang-ee/skills` → install ∀ skills → detected agents
I2|cmd|`npx skills add jasonyang-ee/skills --list` → list ∀ skills
I3|cmd|`npx skills add jasonyang-ee/skills -s prep -s cook -s encode-docs -a claude-code -g -y` → 3 skills, 1 agent, global, non-interactive
I4|cmd|`npx skills add jasonyang-ee/skills -a <claude-code\|codex>` → install ∀ skills into one named agent (§R6)
I5|file|`.claude-plugin/marketplace.json` = `{name:"jasonyang-ee", owner{name}, plugins[{name:"skills", source:"./", description}]}` + `.claude-plugin/plugin.json` = `{name:"skills", description, version:<package.json version>}` → Claude Code plugin marketplace @ root; root plugin auto-scans `skills/` (§R7, §R9)
I6|cmd|`/plugin marketplace add jasonyang-ee/skills` → `/plugin install skills@jasonyang-ee` → Claude Code CLI-free install (§R7)
I7|file|`skills/<name>/SKILL.md` → frontmatter `{name == <name>, description}`
I8|cmd|`npm test` → `node --test` → exit 0 ⟺ automated checks pass (release/manual checks separate)
I9|cmd|`./release.sh [--major\|--minor\|--patch] [-y] [-n]` → preflight (branch, clean tree, tag ⊥ ∃, `[Unreleased]` ⊥ empty) → `npm test` gate → sync `package.json` + `.claude-plugin/plugin.json` version → changelog move → commit → tag `v<x.y.z>` → push
I10|ci|push \| PR → `.github/workflows/ci.yml` → matrix Node 20, 22, 24
I11|ci|tag `v*.*.*` → `.github/workflows/release.yml` → job `release`: tests + tag == `package.json` version → GitHub Release, body ← `CHANGELOG.md` section → job `publish-npm` (`needs: release`; `id-token: write`; ⊥ dependency install; ⊥ token secret): `npm publish` via trusted publishing (§R14), skipped when version ∃ on registry
I12|skill|`/encode-agent` + bounded assignment context → condensed sub-agent prompt carrying scope, quality, verification, stop, completion contracts; ⊥ main-cycle state ingestion
I13|skill|`/review-vibe` → standalone current-codebase review + direct evidenced fixes; ⊥ invoked by another skill; explicit, self-contained coverage of security, test value, complexity/reuse, service/provider contracts, file organization, and spec coherence. Simple, bounded fixes in a small codebase MAY omit `REVIEW.md` when examination, fixes, and verification finish in one session with results in the report. Broader, expanded, blocked, or resumable reviews retain coverage, findings, checks, and next action in root `REVIEW.md`; preserve unrelated ledger content and continue sections/rounds toward full scoped coverage without repeated user instructions. ⊥ require new plan; durable spec writes via `encode-docs`
I14|folder|`benchmark/` → small reproducible coding prompts, fixture definitions, evaluation criteria, and evidenced agent-run comparisons; workflow = `prep` → `review-plan` → `cook` or `cater` → `review-code` → gated `garnish`; main agent independently checks generated code, verification, and workflow evidence. Runs isolated from product skills and repository tests; `review-vibe` checks remain standalone
I15|cmd|`npx @jasonyang-ee/skills[@<version>]` (npm registry; primary, documented first, shown in help + hints) \| `npx --allow-git=all github:jasonyang-ee/skills[#<tag\|sha>]` (GitHub direct, §R11), same args: `[install\|uninstall\|list] [-p\|-g] [-t agents\|claude\|both] [-m copy\|link] [-s <name>] [-f] [-n] [-y] [--json] [--no-color]` → stdin & stdout TTY & ⊥ `-y`/`-n` → full-screen wizard (action → scope → where → how → skills → review); else flags + defaults (project, both, ∀ skills, copy; link when scope already all-linked); ⊥ TTY & ⊥ `-y`/`-n` → exit 2. Exit 0 ok \| 1 failure or conflict left \| 2 usage \| 130 cancelled. Same CLI from checkout: `node bin/skills.mjs`
I16|file|install targets `<root>/.agents/skills/<name>` & `<root>/.claude/skills/<name>`; root = cwd (project) \| home (global). copy = independent real copy per target; link = real copy in `.agents/skills` + directory symlink (Windows junction) from `.claude/skills`, refused link → copy + warning. Ownership manifest `<target>/.jasonyang-ee-skills.json` = `{schema, version, skills{<name> → copy + per-file SHA-256 \| link + target}}`

## §R RESEARCH

each row ! cite source.
id|claim|source
|---|---|---|
R1|Agent Skills spec: `name` 1-64 chars `[a-z0-9-]`, ⊥ lead/trail `-`, ! == parent dir; `description` 1-1024 chars non-empty; body ≤ 500 lines & ≤ 5000 tokens recommended; `name`+`description` = sole startup-loaded metadata, body loads on activation|https://agentskills.io/specification.md
R2|`skills add owner/repo` → git clone GitHub direct; npm registry ∉ that install path ∴ npm publish ⊥ needed for it|skills CLI README §Source Formats
R3|`npx skills add <repo>` copies `SKILL.md` + `skills-lock.json` only — ⊥ `NOTICE.md`, ⊥ `LICENSE` ∴ in-body attribution = only notice that would travel; user accepted `NOTICE.md`-only + frontmatter `license:` (MIT exposure accepted, leanness chosen)|empirical: `npx skills add` → temp dir → `find`
R4|skills CLI walks `skills/` 1 deep; `parseSkillMd` → null unless `name` & `description` present as strings ∴ malformed skill invisible to CLI|skills CLI dist
R5|Claude Code: ∀ frontmatter optional, `name` ← dir default; `description` always in context & drives auto-invocation ∴ state what + when-to-use|https://code.claude.com/docs/en/skills
R6|`skills` CLI (npm `skills`; github vercel-labs/skills) installs flat `skills/<name>/SKILL.md` into ∀ detected agent via `npx skills add <repo> -a <claude-code\|codex\|cursor>`; auto-detects installed agents; Codex + Claude Code served from same layout ∴ ⊥ per-agent repo files needed (old `codex.skills.sh/docs` = 404)|https://www.skills.sh/agent/codex + /agent/claude-code (2026-07-22)
R7|Claude Code CLI-free native install = plugin marketplace: `.claude-plugin/marketplace.json` = `{name, owner{name}, plugins[{name, source, description}]}` @ repo root; plugin `source` = relative path ! start `./` → marketplace-root plugin = `source:"./"`; single root entry (⊥ explicit `skills` path) → default `skills/` full scan = ∀ skills load; `.claude-plugin/plugin.json` optional, `name` = only required field if present; user runs `/plugin marketplace add jasonyang-ee/skills` then `/plugin install <name>@<marketplace>`|https://code.claude.com/docs/en/plugin-marketplaces + /plugins-reference (2026-07-22)
R8|sub-agent starts with isolated context; host may select per-agent model + effort; full named skill content may preload ∴ portable delegation prompt ! carry required context + quality contract & describe model/effort as host selections, not fixed names|https://code.claude.com/docs/en/sub-agents + https://agentskills.io/specification (2026-07-26)
R9|Claude Code plugin update cache key resolves version from `.claude-plugin/plugin.json` before marketplace entry; explicit plugin version ! bump each release or installed users keep cached copy; ⊥ set version in both locations|https://code.claude.com/docs/en/plugin-marketplaces + https://code.claude.com/docs/en/plugins-reference (2026-07-28)
R10|latest-model guide portable coding-agent cues = carry authorized work through completion; ask focused questions only when missing info materially changes outcome; explicit user instructions override conflicting skill guidance; tune sub-agent delegation to workflow; keep output plain + concise; match verification to change scope. model/API-specific migration guidance stays separate|https://developers.openai.com/api/docs/guides/latest-model (checked 2026-09-05)
R11|npm 12 `allow-git` + `allow-remote` default `none` → plain `npx github:<owner>/<repo>` = `EALLOWGIT`, tarball URL = `EALLOWREMOTE`. `--allow-git=all` = sole value that works for npx on all of npm 10.9.11, 11.12.1 (`root` → `Fetching non-root packages of type "git" have been disabled`), 12.2.3. Git package: runs with `private: true`; single `bin` used whatever its name; `files` honored; devDependencies ⊥ installed unless scripts ∋ `preinstall`\|`install`\|`postinstall`\|`build`\|`prepack`\|`prepare` or `workspaces` ∃; unpinned spec re-resolves default branch each run (npm 11.12.1)|https://docs.npmjs.com/cli/v12/using-npm/config + https://github.com/npm/pacote/blob/main/lib/git.js + empirical fresh-cache `git+file://` runs (2026-12-22)
R12|skill folders: Claude Code reads `.claude/skills` + `~/.claude/skills`, symlinked skill dirs documented, `.agents/skills` ⊥ documented; Codex, Gemini CLI, GitHub Copilot, OpenCode read `.agents/skills` + `~/.agents/skills`|https://code.claude.com/docs/en/skills + https://learn.chatgpt.com/docs/build-skills + https://geminicli.com/docs/cli/skills/ + https://docs.github.com/en/copilot/concepts/agents/about-agent-skills + https://opencode.ai/docs/skills/ (2026-12-22)
R13|skills.sh incident "LeaderboardCoup" (disclosed 2026-12-21) = malicious look-alike skills listed on skills.sh Hot/Trending; ⊥ report of compromised `skills` npm package \| CLI release ∴ risk = wrong source repo, ⊥ the CLI binary; mitigation = verify exact source, pin reviewed commit|https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh + https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/ (2026-12-22)
R14|npm trusted publishing (OIDC) from GitHub Actions: ! npm ≥ 11.5.1 & Node ≥ 22.14.0, cloud-hosted runner, job `id-token: write`; ⊥ token needed; provenance attestation automatic for public repo + public package; publisher configured per existing package on npmjs.com (user/org, repository, workflow filename with extension, optional environment, allowed actions; publishers created after 2026-09-03 default to staged publishing only ∴ `npm publish` ! allowed explicitly); fields case-sensitive, ⊥ verified on save; new publisher ! first successful publish within 2 days else expires; `package.json` `repository.url` ! match the GitHub repo; first publish of a not-yet-existing package via trusted publishing = ? (docs silent)|https://docs.npmjs.com/trusted-publishers (2026-12-22)

## §V INVARIANTS

critical design spec. each ! hold.
id|invariant definition
|---|---|
V1|∀ `skills/*/SKILL.md` → frontmatter parses as valid YAML; `name` & `description` = non-empty strings
V2|∀ skill → `name` == parent dir name; `name` ∈ `/^[a-z0-9]+(-[a-z0-9]+)*$/` & len ≤ 64; unique across repo
V3|∀ skill → `description` len ≤ 1024
V4|∀ skill → SKILL.md body ≤ 500 lines (§R1)
V5|`skills add . --list` → lists ∀ dirs ∈ `skills/` (real CLI oracle, ⊥ mock); `skills` stays a devDependency for this oracle (owner decision 2026-12-22): CLI itself ⊥ compromised (§R13), pinned by `package-lock.json` integrity, dev-only ∴ ⊥ installed on user machine via npx (§R11)
V6|skills = markdown only → ⊥ `scripts/` dir, ⊥ Python, ⊥ runtime deps for installing user
V7|∀ `skills/**/SKILL.md` → ⊥ project-specific \| private-codebase refs
V8|∀ `skills/**/SKILL.md` & `tests/**` → ⊥ emoji; behavior examples labelled `good`/`bad` as words
V9|`LICENSE` ! ∃ @ root & ∋ `MIT`
V10|vendored/derived skills → `NOTICE.md` row + upstream copyright + permission notice; ∀ shipped skill accounted (vendored \| original); attribution block ⊥ in skill body (`NOTICE.md` sole record); frontmatter `license:` MAY stay
V11|`CHANGELOG.md` ! ∋ `## [Unreleased]`
V12|∀ `.github/workflows/*.yml` → ! top-level `permissions:` block
V13|`.github/dependabot.yml` → ∀ `updates[]` `open-pull-requests-limit: 0`; security updates + alerts stay on
V14|release tag `v<x.y.z>` → `CHANGELOG.md` ! ∋ `## [<x.y.z>]` & `package.json` version == `.claude-plugin/plugin.json` version == `<x.y.z>`; release via `./release.sh` only
V15|default core workflow order: `prep` → `review-plan` → `cook`\|`cater` → `garnish` → `review-code` → (next `prep`); top-level `cook`\|`cater` exclusive; `cater` MAY load `cook` for direct phase execution, but one phase ⊥ simultaneous direct + delegated execution; `setup` = bootstrap ⊥ core step; `encode-docs`/`encode-header`/`encode-agent`/`handoff`/`encode-commit`/`encode-pr` = support; standalone `review-vibe` outside cycle; authorized retained-cycle review → §V25
V16|`encode-docs` = sole WRITER/mutator of `SPEC.md`/`PLAN.md`/`HANDOFF.md` & owner of their formats; `encode-header` supplies the baked-header format (content supplier like `prep`/`handoff`), ⊥ writes
V17|`SPEC.md` = durable truth, mutable; sections §G/§C/§I/§R/§V only; add durable rows only (high bar), prune stale on evidence
V18|task tracking (§T) lives in `PLAN.md` only; one-time fixes & bugs → `CHANGELOG.md` + git, ⊥ `SPEC.md`
V19|`PLAN.md` (phase plan; owns §T; final phase verifies) + `HANDOFF.md` (session baton) = short-lived cycle files; ∀ writes through `encode-docs`. Dedicated first research phase MAY be omitted when `prep` or `review-plan` completed scope-relevant research and recorded current evidence; research itself ⊥ omitted. Preserve retained task ids, evidence, and valid pointers
V20|∀ 3 encoded docs (`SPEC.md`/`PLAN.md`/`HANDOFF.md`) open with own baked header, supplied by `encode-header` & emitted verbatim by `encode-docs`; SPEC header carries `next:` counter; ids monotonic, never reused
V21|`prep` → durable facts → `SPEC.md` via `encode-docs` (high bar, ⊥ default); §T tasks authored in `PLAN.md`; ∀ phase ≥1 task, ids `T<n>` monotonic within phase, ∀ task cites relevant §V. Research by `prep` or `review-plan` precedes coding execution; record scope, sources/inspection, findings, unresolved items, and evidence currency in plan. Completed research needs no repeated confirmation phase; final verification remains last. Embed 1 `review-plan` pass → matching `handoff`
V22|`cook`\|`cater` ! `PLAN.md` ∃; verify-first, self-review before commit, `HANDOFF.md` refreshed + committed ∀ phase; `cook` = single main agent; `cater` decides per ready work set: direct main-agent execution via loaded `cook` when delegation lacks material parallelism/context/capability benefit, else sub-agents on disjoint file sets via `HANDOFF-<phase-id>.md`; active plan gate → §V29
V23|`garnish` ordinary closure → completed cycle: ∀ PLAN §T `x`, final-verify ∀ `HOLD`; prune stale SPEC requirements only on evidence. Authorized remediation supersession → preserve persistent review record + recoverable exact old plan/baton, invalidated evidence and unfinished obligations before reset; no outstanding assignments or unrelated dirty work; ⊥ certify completion or require failed implementation to pass first; preserve SPEC. Both modes reset PLAN.md + HANDOFF.md to baked headers, new (⊥ delete); preserve history and backlog
V24|`review-plan` → resolve research with repository evidence and current primary sources when external behavior matters (date external checks; ⊥ unsupported model memory); explicit GO/NO-GO. `cook`/`cater` validate prior research before execution; missing/stale evidence → main-agent `review-plan` before coding; unresolved consequential unknowns block dependent work. A phase title or unchecked research claim ⊥ proof
V25|`review-code` → baseline = explicit ref/commit (branch allowed) else latest reachable release tag; ! security dimension + evidence; retained plan/baton = context, ⊥ completion proof. Revalidate prior-session findings. Direct review → garnish → prep remediation request authorizes supersession without repeat approval; honor explicit completion-only conditions. Preserve findings, baseline/HEAD/dirty scope, limits, invalidated tasks and unfinished obligations → garnish under §V23 → immediate prep with record. NO-GO blocks implementation acceptance, not remediation planning; fresh tasks and verification, ⊥ inherited ticks. Without supersession authority, failed closure preserves cycle; active execution queues findings. Plain review ⊥ authorize cleanup/planning; ⊥ empty remediation cycle
V26|`review-code` & `review-plan` share ONE finding taxonomy {BLOCK, DIVERGENCE, UNKNOWN(`?`), HARDEN, NOTE} + ONE exhaustive GO/NO-GO rule, stated verbatim in both (mirror-check: block byte-identical); NO-GO iff ≥1 open BLOCK \| open DIVERGENCE \| open blocking `?`; else GO; HARDEN & NOTE ⊥ block; security → always BLOCK; DIVERGENCE resolves via fix-to-match-SPEC \| amend-SPEC-via-`encode-docs`; REPORT OUTPUT block = 2nd intentional verbatim mirror across both (byte-identical)
V27|`BACKLOG.md` = `prep`-sole-reader freeform request queue (⊥ encoded, ⊥ `encode-docs`-routed, short-lived, ! detailed for cold pickup); ∀ non-`prep` skill (`cook`/`cater`/`review-plan`/`review-code`/`garnish`) ⊥ read it (raw, un-ingested) & `garnish` ⊥ blank/prune/touch it; `prep` ingest/expand (`PLAN.md` planning status ≠ work-in-progress) → read `BACKLOG.md` + new request as input, write/expand `PLAN.md`, THEN blank `BACKLOG.md` (blank only after `PLAN.md` written ∵ session-limit safety); authorized supersession preserves old evidence through garnish before prep ingest; `prep` defer (`PLAN.md` work-in-progress, no authorized supersession) → append request to `BACKLOG.md`, ⊥ prune, ⊥ clobber in-flight plan
V28|∀ `skills/**/SKILL.md` self-sufficient loaded alone → ⊥ depend on another skill's body; a shared statement is referenced from a single owner only where that owner is guaranteed co-loaded (invoked skill on compose \| baked header of a doc the skill reads); `review-plan`+`review-code` FINDING TAXONOMY & GATE + REPORT OUTPUT = intentional verbatim mirrors (§V26), ⊥ de-dup
V29|`PLAN.md` baked-header `planning status: new \| work-in-progress \| done` = cycle gate keyed to EXECUTION state, ⊥ authorship. `prep` writes/expands the plan as `new` (⊥ `work-in-progress`); `cook`\|`cater` ALONE flip `new`→`work-in-progress` at execution start; `handoff`/final-verify → `done` on ∀ §T `x` + verify HOLD (else leave as-is); `garnish` blank resets `new`. `cook`\|`cater` run on `new` (has phases → flip→wip & start) \| `work-in-progress` (resume); `new` + ⊥ phases (empty stub) → stop (/prep); `done` → stop (/garnish). `prep` may expand/rewrite ⟺ status ≠ `work-in-progress`, or authorized supersession first preserves/resets the cycle through garnish (§V23/25)
V30|`cater` before ∀ dispatch → main-agent output names phase/task, scope, agent capability/type, selected model, selected effort, rationale; unavailable host control shown as `unavailable` \| `inherit`; dispatched prompt generated through `encode-agent` & carries bounded objective/scope, relevant §V, quality + verification contract, stop conditions, completion evidence; ⊥ require sub-agent to ingest main `PLAN.md`/`HANDOFF.md`/`SPEC.md` or load full `cook`
V31|installer ∀ run: full plan computed from read-only snapshot & shown before any write; writes ⊆ `<root>/.agents/skills` ∪ `<root>/.claude/skills`, names ∈ §V2 pattern; symlinked target folder → conflict naming real path, written through only with force. Install: absent → add; outdated → update; installed → ⊥ write; untracked byte-identical → adopt; modified \| foreign → conflict, replaced only with force. Uninstall: tracked only; modified → conflict unless force; foreign ⊥ removed even with force; ⊥ dangling link left. Entry content rechecked just before change, differs → stop ⊥ touch. Symlink @ leaf → unlinked itself ⊥ followed. Copy staged → rename; failed manifest write → entry rolled back; interrupted-run leftovers repaired next run. Manifest = untrusted input: malformed \| implausible record → untracked, ⊥ crash. ∀ filesystem/environment text → control + direction-override chars stripped before terminal
V32|packaging contract (test-backed): `package.json` ⊥ runtime deps, ⊥ nested-install triggers (§R11), exactly 1 `bin`, `files` ∋ `bin` `installer` `skills`; `bin/**` + `installer/**` imports ⊆ relative modules + allowlisted `node:` builtins; ⊥ `eval` \| `new Function` \| computed import \| import-free network API
V33|wizard = pure `reduce` + `render` core + thin IO shell; ⊥ filesystem writes; ∀ exit path (confirm, quit, Ctrl+C, error, SIGTERM/SIGHUP, input end) → raw mode off, cursor shown, alternate screen left, listeners removed; apply ⟸ Enter on a review plan already painted (⊥ type-ahead, ⊥ arrow key); returned Selection satisfies `installer/types.mjs` (link ⟹ both targets; skills non-empty)
