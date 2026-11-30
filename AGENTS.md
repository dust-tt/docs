# Documentation project instructions

## About this project

- This is a documentation site built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP
- Use the Mintlify docs MCP server, `https://www.mintlify.com/docs/mcp`, to query information about using Mintlify via MCP
- For Mintlify product knowledge (components, configuration, writing standards), install the Mintlify skill: `npx skills add https://mintlify.com/docs`

## Terminology

- "agent" and "skill" are lowercase. Frames, Pods, and Spaces are capitalized, like in the product.
- Dust is a platform, never a tool.
- Website links point to dust.tt, not dust.com: dust.com only redirects there. Never change technical URLs such as `dust.tt/oauth` or `dust.tt/static`.

## Style preferences

- Follow Dust's brand style guide, the one used for dust.tt, so the website and the docs sound the same. In Dust, agents can enable the **[Content] Dust style guide** skill. Its key rules: sentence case, plain words (no buzzwords like "leverage" or "seamless"), American English, the Oxford comma, and numbers one through nine in words, numerals from 10 up and in ranges.
- Where the docs differ from that guide: "Spaces" is capitalized, and there are no em dashes.
- Use active voice and second person ("you")
- Keep sentences concise: one idea per sentence
- Use sentence case for headings, and name the thing: "Connect HubSpot", not "Setup"
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references

## Rules for every page

- **Frontmatter `description`**: one sentence about what the page helps you do. It shows in search results, in link previews, and in `llms.txt`, which is what AI agents read first.
- **Opening paragraph, no heading**: what this is and who it's for, in two sentences or fewer.
- **No FAQ answers in the page body**: link to the matching FAQ anchor instead.
- **End with "Related"**: 2 to 4 links, as Mintlify `<Card>`s.
- Use `<Steps>` for procedures. Use at most one `<Warning>` per page, only for something that can lose data or break access.
- **No mentions of images that aren't there**: the ReadMe screenshots didn't come over to Mintlify. When a page says "see the picture below" or "it will look like this:", or ends a sentence with a colon followed by nothing, remove the mention, or describe in words what the screenshot showed. The originals are in [dust-tt/old-docs](https://github.com/dust-tt/old-docs).
- **Images that render**: don't remove, replace, or move an image that shows on the live docs as part of a PR. List it first and agree with the docs owner how to handle it.
- **Keep page titles**: don't rename a page's `title` unless the docs owner asks. The sidebar section already gives context: "Quickstart" sits under Admins, so "Admin quickstart" would repeat it.

## Page templates

Each template follows Why / What / How, but the headings are written for readers ("When to use Go Deep"), not as generic labels ("Why"). Leave out sections marked (optional) when there's nothing to say.

### Skill page

Applies to the five pages about a single skill: Go Deep, Discover Knowledge, Discover Skills, Discover Tools, and Dust Support. The other pages in the Skills section (overview, management, examples, Default skills) explain a topic and keep their own structure. Closest page today: Go Deep.

```mdx
---
title: "Go Deep"
description: "Have your agent research a question for several minutes across company data, data warehouses, and the web before it answers."
---

Go Deep lets an agent research a question for several minutes across your company data, data warehouses, and the web before it answers. **@dust** can use it, and you can add it to your own agents.

## What your agent can do with Go Deep
| Capability | What it does |
| --- | --- |
| ... | ... |

## When to use Go Deep
- 3 to 5 concrete situations
- When not to use it: one line, pointing to the better option

## Add Go Deep to an agent
<Steps> ... </Steps>
Say whether the skill is on by default and in which agents.

## Example instructions
One or two short `text` blocks you can paste into an agent.

## Limits and credits            (optional)
Run time, credit cost, plan availability. Only for skills where this matters, like Go Deep or Computer.

## For admins                    (optional)
Who can turn it on or off, and what that changes.

## Related
```

### Tool page

Applies to the 48 tool pages. Closest page today: HubSpot, which already has most of these sections. Sections marked (optional) are left out when there's nothing to say. All the others are required.

Two versions:

- **Connected tools** sign in to another service (HubSpot, Google Calendar…) and use every section below.
- **Built-in tools** need no setup (Voice and sound generation, Run agent, Agent memory…). They skip "Before you start", "Connect", and "Permissions", unless an admin has to turn them on. In that case, keep a short "Before you start" and replace "Connect" with a one-step admin section, like "Add Sound studio to your workspace (admins)".

Most readers build agents, and an admin connects a tool only once. That's why "Add to an agent" and "Example instructions" come right after the setup steps, and the permissions table moves down with the other reference sections.

```mdx
---
title: "HubSpot"
description: "Let your agents search, create, and update HubSpot records."
---

With the HubSpot tool, your agents can search your CRM and create or update contacts, companies, deals, tickets, and notes. An admin connects it once, then anyone can add it to an agent.

## What your agent can do in HubSpot
| Action | What it does | Changes data |
| --- | --- | --- |
| ... | ... | Yes / No |
The list in Dust is the source of truth: it can change before this page does.
For tools with many actions (HubSpot has 41), group them by action ("Create records", "Read marketing emails") instead of one row per tool.
For pages that cover several tools (Voice and sound generation covers Speech generator and Sound studio), add a Tool column first.

## When to use the HubSpot tool  (optional)
When this tool is the right choice, and when the HubSpot connection or another tool fits better. Matters most for services that have both a tool and a connection (Notion, Slack, Google Drive…).

## Before you start
Plan, Dust role, and the role needed in the third-party tool (for example HubSpot Super Admin).

## Connect HubSpot (admins)
<Steps> ... </Steps>
**Shared account** or **Personal accounts**: what each one means for this tool.

## Add HubSpot to an agent
Builder steps (**Capabilities and knowledge** > **Add capabilities**), and the default approval levels (**High**, **Medium**, **Low**, **Never ask**, set in **Tools & stakes**) with a recommendation.
Only tools listed in **Spaces** > **Tools** have **Tools & stakes**. For a built-in tool that isn't listed there, give its default level and say that admins can't change it.

## Example instructions
One or two short `text` blocks you can paste into an agent.

## HubSpot permissions           (connected tools with OAuth scopes)
| Feature | Scopes |

## Limits                        (optional)
Row caps, unsupported objects, rate limits.

## Troubleshooting               (optional)
| Error or symptom | What to do |
Only errors from a real support case or an error message in the code. No source, no row.

## Related
```

Type label: the tools overview page says whether each tool is **Default**, **Native**, or **Custom**, so tool pages don't need to repeat it.

### Usage guide

One task, start to finish, written for someone who isn't technical. The title names the use case ("Spreadsheet analysis"), not an action.

```mdx
---
title: "Spreadsheet analysis"
description: "Upload a spreadsheet, ask questions about it, and get charts step by step."
---

What you'll get at the end, who it's for, and how long it takes.

## What you need
Plan, skills or tools to turn on, and files or access.

## Steps
<Steps>
  <Step title="Upload your file"> Prompt to paste + what you should see </Step>
  ...
</Steps>

## Prompts to try
3 to 5 prompts you can copy, from simple to advanced.

## Make it repeatable
Save the prompts as a skill, an agent, or a trigger.

## Tips and limits
File size limits, formats, common mistakes. Link to the FAQ for anything already answered there.

## Related
```

## Content boundaries

- **No feature-flagged features**: don't document a skill, tool, or setting that's behind a feature flag until it's available to everyone.
- **No "used to" notes**: describe how things work today. What changed belongs in the changelog.

## Changelog entries

- Every `<Update>` block in `docs/changelog.mdx` must set the `rss` prop with both a `title` and a `description`:
  `rss={{ title: "Feature name", description: "One-sentence summary that does not repeat the title." }}`
- `rss.title` becomes the RSS item title (pushed to the community Slack). Without it, the feed falls back to the date label.
- `rss.description` becomes the RSS item `<description>`. Without it, RSS readers fall back to the entry body, whose first `##` heading repeats the title, so the title shows up doubled in Slack posts.
- Keep the `##` heading inside the entry body: it is the visible title on the changelog page and its anchor link.
