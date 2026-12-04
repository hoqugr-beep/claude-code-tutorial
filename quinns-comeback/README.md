# Quinn's Comeback: source backup

A shared ACL-recovery tracker for Quinn (Dec 1 2026 to Dec 1 2027, ending at UMass Women's
Lacrosse signing day). Quinn and her parent each open a private link. PT goals unlock when
Quinn claims them and a parent approves; date milestones unlock on their own. Rewards stay
hidden on Quinn's view until they unlock.

Features: time-aligned Garber Field map, sideline date timeline, daily PT button and streak,
shared notes with knee numbers, claim -> approve -> reveal flow, **email alert to the parent
when Quinn claims a goal** (Netlify Forms, form `claim-alert`; the recipient is set in Netlify >
Forms > Submission notifications), and **Mark paid** (parent) with a one-time "Paid!" pop-up and
running tally for Quinn. Home-screen icon (UMass logo) via `manifest.webmanifest`.

## Where it runs
| Piece    | Service  | Identifier |
|----------|----------|------------|
| Web app  | Netlify  | site `comeback-tracker-k7q2` (id 611a94df-ea7a-4fa0-a258-db2ba3c8db6f), https://comeback-tracker-k7q2.netlify.app |
| Database | Supabase | project `acl-comeback` (ref cecfxssvnilpffismajp, region us-east-1) |
| Code     | GitHub   | hoqugr-beep/claude-code-tutorial, branch `claude/loving-edison-ss88zw`, folder `acl-app/` |

## Contents
- `Quinns-Comeback-Instructions.pdf`: how to use the app (for both of you)
- `PRIVATE-access-keys.txt`: the two private links and keys. Keep private.
- `app/`: the whole website (static files). `index.html` is the app; `netlify.toml` sets
  Netlify headers; `manifest.webmanifest` + `icon-*.png` make the home-screen shortcut;
  `umass-logo.webp` is the center-field logo.
- `database/schema.sql`: tables and key-checked functions (run first when rebuilding)
- `database/restore-data.sql`: settings, milestones, rewards and notes as of the export
- `database/data-export.json`: the same data as raw JSON
- `legacy/acl-comeback-claude-artifact.html`: the first version built inside Claude (retired)
- `tools/`: test, screenshot and icon scripts used while building (Node + Playwright)
- `docs-source/`: the HTML and screenshots the instructions PDF is built from

## Rebuild from scratch (if ever needed)
1. Create a Supabase project. In its SQL editor run `database/schema.sql`, then
   `database/restore-data.sql`.
2. In `app/index.html`, replace the `API` URL and `ANON` key near the top of the script with
   the new project's API URL and anon (public) key.
3. Upload the `app/` folder to Netlify (drag and drop at app.netlify.com, or connect the repo).
4. The links in `PRIVATE-access-keys.txt` keep working on the new site address once you swap
   the domain part of the URL.

## Last refreshed
See the export date at the top of `database/restore-data.sql`. Standing rule: this backup and the
instructions PDF are refreshed after every change to the app.

## Notes
- The Supabase anon key in `index.html` is a public key by design; the database only answers
  calls that carry one of the two private keys.
- Supabase free projects can pause after a period of inactivity; check Supabase's current
  policy. Unpausing from the Supabase dashboard restores the app.
