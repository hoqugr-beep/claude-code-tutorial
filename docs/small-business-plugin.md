# Claude for Small Business Plugin

> **Plugin version described here:** 1.35.2 (released 2026-11-09). Plugins update
> often, so skill names and counts may have changed since. Run
> `claude plugin list` or check the plugin's own README for what's current.

The **Small Business** plugin, published by Anthropic, gives Claude a set of
ready-made workflows for running a small business: finance, sales, marketing,
operations, and hiring. You don't need to remember skill names. Describe what
you need in plain English ("can I make payroll?", "a customer is upset") and
the plugin's router (`smb-router`) picks the right skill.

!!! warning "Not professional advice"
    The plugin helps with small-business workflows. It does **not** give
    financial, tax, legal, or HR advice. Review every output yourself, and
    with a qualified professional where it matters, before you act on it.

---

## 1. Installation

### Claude Code (CLI)

Add Anthropic's `knowledge-work-plugins` marketplace, then install the plugin:

```bash
claude plugin marketplace add anthropics/knowledge-work-plugins
claude plugin install small-business@knowledge-work-plugins
```

You can also do this from inside a session with the `/plugin` command.

### Cowork / Claude apps

Install it from the plugin directory at
[claude.com/plugins](https://claude.com/plugins/).

### Enable it for everyone who opens a repository

This tutorial's repository does this already. Commit a
`.claude/settings.json` that registers the marketplace and enables the plugin:

```json
{
  "extraKnownMarketplaces": {
    "knowledge-work-plugins": {
      "source": {
        "source": "github",
        "repo": "anthropics/knowledge-work-plugins"
      }
    }
  },
  "enabledPlugins": {
    "small-business@knowledge-work-plugins": true
  }
}
```

!!! note "Workspace trust"
    Claude Code applies `extraKnownMarketplaces` from a repository's
    `.claude/settings.json` only after you accept the workspace trust dialog
    for that folder. In a folder you haven't trusted (this includes
    `claude -p` runs) the entries are ignored, and no message says so.

---

## 2. Getting started

1. Once it's installed, say **"get me started"**. This runs the `smb-onboard`
   skill: a setup of about 15 minutes that connects your first two tools,
   does one real run, learns about your business, and records your brand
   colours so reports come out styled for you.
2. After that, just describe what you need.

**No tools connected?** Every skill still works from a CSV export, a pasted
email, an uploaded PDF, or plain conversation. Connectors give the skills more
to work with, but you don't need them.

**See a tool listed twice?** If you connected a tool before installing the
plugin, it can show up both under your own connectors and on the plugin's
Connectors tab. Both entries are the same tool. The plugin uses whichever one
is authorized, so you only need to connect one.

---

## 3. What you can say

| Area | Example prompts |
|---|---|
| **Money & cash** | "Can I make payroll?" · "Cash forecast" · "Close the books" · "Pay the bills" · "Who owes me money?" · "1099s" |
| **Sales & growth** | "Find me customers" · "Who should I call?" · "Write this outreach" · "Win back quiet customers" · "Quote this job" · "Update the CRM" |
| **Marketing** | "Is my marketing working?" · "Weekly growth brief" · "Make the content" · "My ads" · "SEO" |
| **Customers & reputation** | "What are customers saying?" · "A customer is upset" · "Check my orders — anything about to blow up?" |
| **Operations & people** | "Go through my email" · "Monday brief" · "Reorder" · "Write a job post" · "Screen these applications" · "Review this contract" |
| **Make it yours** | "Update my brand" · "Automate this" (turns a task you repeat into a named skill) · "Connect to my ERP" |

You can also call a skill directly as a slash command, e.g.
`/small-business:cash-flow-snapshot`.

---

## 4. The 44 skills

| Category | Skills |
|---|---|
| **Finance (12)** | `ap-processor` · `cash-flow-snapshot` · `close-month` · `invoice-chase` · `month-end-prep` · `pay-the-bills` · `payroll-prep` · `plan-payroll` · `report-builder` · `report-pack` · `tax-prep` · `tax-season-organizer` |
| **Sales & leads (8)** | `call-list` · `crm-autopilot` · `grow-pipeline` · `lead-finder` · `lead-triage` · `outreach-composer` · `reactivate` · `speed-to-lead` |
| **Marketing (8)** | `ad-manager` · `canva-creator` · `content-strategy` · `growth-pulse` · `marketing-monday` · `review-reputation` · `seo-ai-visibility` · `social-content-engine` |
| **Customers & proposals (4)** | `contract-review` · `grant-rfp-writer` · `proposal-builder` · `ticket-deflector` |
| **Operations & hiring (5)** | `hiring-screener` · `inbox-manager` · `inventory-planner` · `job-post-builder` · `restock` |
| **Briefings (2)** | `business-pulse` · `monday-brief` |
| **Setup & building (5)** | `smb-onboard` · `smb-router` · `brand-style` · `build-agent` · `build-connector` |

Eleven of these, including `close-month` and `plan-payroll`, are workflows
that run other skills in sequence and stop for your approval at every step.

---

## 5. Connectors

The plugin includes MCP server definitions for many common business tools,
among them Gmail, Google Calendar, Canva, Atlassian, DocuSign, Expensify,
Apollo, Clay, and Airwallex. Each one needs you to authorize it before Claude
can use it. Connecting tools is covered in
[Section 14 — MCP](index.md#14-mcp-model-context-protocol) of the main
tutorial.

---

## 6. Safety model

- **Approval gates.** Nothing is sent, posted, paid, or written to your
  systems unless you explicitly say yes. Coding a bill and paying it are two
  separate approvals. Payroll is prepared for you, but you are the one who
  submits it.
- **No invented numbers.** If a figure can't be read, the plugin reports it as
  unreadable instead of guessing.
- **Your data stays yours.** Skills read only what a run needs and write only
  what you approve.
