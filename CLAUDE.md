# claude-code-tutorial

An interactive Claude Code tutorial published as a MkDocs Material site.
Content lives in `docs/`, configuration in `mkdocs.yml`. The site is built to
`site/`, which is git-ignored — never commit build output.

## Repo layout

- `docs/index.md` — the whole tutorial (single page; `mkdocs.yml` nav has
  only `Home`).
- `.claude/skills/task-observer/` — project copy of the task-observer skill.
- `dist/task-observer.zip` + `dist/README.md` — the same skill packaged for
  upload to the Claude apps (desktop, web, mobile, Cowork).
- `scripts/install-task-observer.sh` — installs the skill to
  `~/.claude/skills/` and appends the activation block to the user-level
  `~/.claude/CLAUDE.md` (`--check`, `--no-memory`, `--help`). Run it on the
  user's own machine; in a cloud session it only touches a throwaway container.

## Keeping this file in sync

- When a change alters how we work (workflow, conventions, file layout, a
  skill, a script), update this file in the same commit. Treat a stale
  CLAUDE.md as a bug.
- After editing anything under `.claude/skills/task-observer/`, rebuild
  `dist/task-observer.zip` (steps in `dist/README.md`) in the same commit, and
  remind the user to re-upload it — the account copy does not track the repo.
- If the activation block below changes, update the copy that
  `scripts/install-task-observer.sh` writes to `~/.claude/CLAUDE.md` too.

## Skills

### task-observer (activation)

At the start of any task-oriented session — any interaction where you will
use tools and produce deliverables — invoke the task-observer skill before
beginning work. This ensures skill improvement opportunities are captured
throughout the session.

When loading any skill, check the observation log for OPEN observations
tagged to that skill. Apply their insights to the current work, even if
the skill file hasn't been updated yet. This enables immediate application
of observations before they're permanently integrated during the weekly
review.

The skill is installed at `.claude/skills/task-observer/`. Load its
`references/` files on demand rather than up front. Do not chain its
activation through another skill — a broken chain silences all observation
activity.
