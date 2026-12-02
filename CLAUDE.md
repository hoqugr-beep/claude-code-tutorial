# claude-code-tutorial

An interactive Claude Code tutorial published as a MkDocs Material site.
Content lives in `docs/`, configuration in `mkdocs.yml`. The site is built to
`site/`, which is git-ignored — never commit build output.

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

## Quinn's Comeback app (`acl-app/`)

A standalone ACL-recovery tracker (Netlify site `comeback-tracker-k7q2`, site id
611a94df-ea7a-4fa0-a258-db2ba3c8db6f; Supabase project `acl-comeback`, ref cecfxssvnilpffismajp).

**Standing rule (from the user): after ANY change to the app, always refresh to the latest:**
1. Deploy to Netlify (deploy-site, run with `NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt`).
2. Commit and push `acl-app/`.
3. Refresh the Google Drive backup in **CapeSI › Apps › Quinn's Comeback** (folder id
   12YRqLLOWK9Qm-N43IP9OWP9pvrYChBkf; `source/` subfolder 1zqBp4P6FIjdOoYhZHB8tdOec5GxURthu):
   updated instructions PDF (keep it Quinn-safe: no parent link, no reward amounts), README,
   source zip, `source/index.html`, `source/schema.sql`, `source/restore-data.sql` (fresh data
   export). Upload new versions, then ALWAYS delete the old copies (standing rule from the user;
   the Drive connector can only move them to the trash, which is the closest available). Only
   upload files that changed. `PRIVATE-access-keys.txt` only when keys change. Never commit the
   private keys to the repo.

## Working with this user

- Do not use the AskUserQuestion pop-up: it fills the chat window with a request the user
  can't delete. Ask questions as plain text in the reply instead.
