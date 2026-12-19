# Slashtype for Alfred

[Slashtype](https://slashtype.co/?utm_source=alfred) keeps your text snippets in one cloud library and types them on every Mac you use: type `/addr` in any app and it becomes your address. This workflow brings that library into Alfred, and brings your Alfred snippets into it in one step.

**[Download Slashtype for Alfred v1.3.2](https://slashtype.co/download/Slashtype.alfredworkflow?utm_source=github-alfred)** (Alfred 5 with the Powerpack). Open the downloaded file to install it.

## Slashtype 0.3.3 Native Mac App (Direct, Homebrew & Setapp)

Pair this Alfred workflow with the **Slashtype 0.3.3 native Swift macOS desktop app** (Apple Silicon + Intel, macOS 13+, Apple notarized) for system-wide `/keyword` expansion in Mail, Slack, Safari, Chrome, Cursor, VS Code, Terminal, and remote desktop sessions:

- **Direct notarized DMG (v0.3.3):** [Slashtype.dmg](https://slashtype.co/download/Slashtype.dmg?utm_source=github-alfred)
- **Homebrew Cask:** `brew install --cask founden-bot/slashtype/slashtype`
- **Setapp (Membership & Single App):** [slashtype.co/setapp](https://slashtype.co/setapp)
- **Pricing:** Free forever for 20 snippets on 1 Mac, **$39 once for life** (unlimited snippets across 5 Macs, no subscription), or **$240/year flat** for up to 25 team Macs.
- **Switcher Guides:** [Alfred Snippets Sync](https://slashtype.co/alfred-snippets) | [Alfred vs Raycast Snippets](https://slashtype.co/alfred-vs-raycast-snippets) | [TextExpander Alternative](https://slashtype.co/textexpander-alternative) | [DE](https://slashtype.co/de/textexpander-alternative-mac) | [FR](https://slashtype.co/fr/alternative-textexpander-mac) | [ES](https://slashtype.co/es/alternativa-textexpander-mac) | [NL](https://slashtype.co/nl/textexpander-alternatief-mac) | [JA](https://slashtype.co/ja/textexpander-mac)

## Setup

Type `slash` and press <kbd>↩︎</kbd> on **Connect Slashtype**. Your browser opens on slashtype.co, where you create your free library (or sign in) and connect Alfred. The workflow saves its key itself.

A key made on your library's [Raycast & Alfred page](https://slashtype.co/app/keys?app=alfred&utm_source=alfred) can also be pasted as **Slashtype key** in the Workflow's Configuration.

## Usage

Search your Slashtype snippets via the `slash` keyword.

* <kbd>↩︎</kbd> Paste the snippet into the frontmost app.
* <kbd>⌘</kbd><kbd>↩︎</kbd> Copy the snippet without pasting.
* <kbd>⌘</kbd><kbd>L</kbd> Show the snippet in Large Type.

Add a snippet via the `slashnew` keyword: its keyword, a space, then its text (`slashnew /addr 1 Example Street`). A keyword your library already has is never overwritten.

Save the selected text as a snippet via the Universal Action. It asks for the snippet's keyword.

Bring every snippet collection in your Alfred preferences into your Slashtype library via the `slashimport` keyword. Each collection keeps its keyword prefix and suffix, a keyword your library already has is left as it is, and nothing in Alfred changes.

To type your snippets in every app on every Mac, [download Slashtype for Mac (.dmg, Apple notarized)](https://slashtype.co/download/Slashtype.dmg?utm_source=alfred), install via Homebrew (`brew install --cask founden-bot/slashtype/slashtype`), or run this once in Terminal, then allow it under System Settings > Privacy & Security > Accessibility:

```
curl -fsSL https://slashtype.co/install/alfred | sh
```

Once your snippets are in Slashtype, turn off Alfred's own expansion for them (Alfred Preferences > Features > Snippets > Automatically expand snippets by keyword), so one keyword does not expand twice.

## Starter collection for support replies

If you answer support tickets on a Mac, start with four canned replies for acknowledging a ticket, asking for details, sharing an update, and confirming a fix.

[Download the Alfred collection](https://raw.githubusercontent.com/founden-bot/alfred-slashtype/main/examples/Support%20Reply%20Snippets.alfredsnippets) or [get the CSV for another editor](https://raw.githubusercontent.com/founden-bot/alfred-slashtype/main/examples/Support%20Reply%20Snippets.csv). Open the collection in Alfred to use it. If you also want the replies in your Slashtype library, run `slashimport`.

To try one reply by hand, save this as `/received` in your editor. Replace the square-bracket fields before you send it.

```text
Hi [first name],

Thanks for flagging this. I’ll look into [issue] and update you by [time and time zone].

[Your name]
```

[How to bring Alfred snippets to every Mac](https://slashtype.co/alfred-snippets?utm_source=alfred&utm_medium=integration&utm_campaign=support_replies)

**For support, recruiting, and sales teams on Mac:** Share one cloud snippet library across up to 25 team Macs for a flat $29/mo ($240/yr) instead of per-seat pricing: [Slashtype Team](https://slashtype.co/teams?utm_source=alfred).

You can also install the native macOS menu-bar app via Homebrew: `brew tap founden-bot/slashtype && brew install --cask slashtype`.

## Workflow Configuration

All three keywords can be changed in the Workflow's Configuration. **Keywords** puts a `/` in front of every keyword that starts with a letter or number as it comes across (`addr` becomes `/addr`): Slashtype types a snippet as soon as its keyword is complete, so a plain `addr` would also expand at the start of "address".

## Privacy

The key can read your snippets and add new ones. It cannot change or delete a snippet, and it works until you turn it off on your Raycast & Alfred page; Slashtype emails you whenever a key is made. Connecting saves the key in the workflow's data folder, readable only by you. The workflow talks only to slashtype.co over HTTPS, passes the key to `curl` on its standard input (never on a command line), and pastes snippets as transient clipboard items, so they stay out of clipboard history. Every line of it is in [`workflow/`](workflow): `search.js` behind `slash`, `connect.js` behind Connect Slashtype, `key.sh` where the key is read, `add.js` behind `slashnew` and the Universal Action, `import.js` behind `slashimport`. How Slashtype protects your snippets: [slashtype.co/security](https://slashtype.co/security?utm_source=alfred).

## License

MIT
## Free Alfred `.alfredsnippets` Starter Packs (18 Workflows, 232 Snippets)

Browse and download 18 free, ready-to-import Alfred snippet collections (also available in Raycast JSON, Espanso YAML, CSV, and 1-click Slashtype import) at [slashtype.co/snippet-packs](https://slashtype.co/snippet-packs?utm_source=alfred) or in [founden-bot/mac-snippet-packs](https://github.com/founden-bot/mac-snippet-packs):

- Customer Support Macros (15 snippets) & IT Helpdesk / Mac Admin (13 snippets)
- AI Prompt Engineering & Code Review (13 snippets)
- DevOps, Kubernetes, Docker & SSH (13 snippets) & Developers, Git & Terminal (15 snippets)
- Technical Recruiters (14 snippets) & Sales SDR / AE (14 snippets)
- SQL & Data Analytics (12 snippets) & Accounting / Finance Ops (13 snippets)
- Clinicians & SOAP Notes, Real Estate, Founders & Exec Ops, Legal, Freelancers, Product Managers, Customer Success, Educators, and E-commerce Support

## Install Slashtype for Mac

Download the Apple Developer ID notarized universal Mac app (Apple Silicon + Intel) at [slashtype.co/download/Slashtype.dmg](https://slashtype.co/download/Slashtype.dmg?utm_source=alfred) or install via Homebrew:

```bash
brew install --cask founden-bot/slashtype/slashtype
```

Free for 20 snippets on 1 Mac (no card). Unlimited snippets on up to 5 Macs: $39 once for life (no subscription) or $24/year.

## Free Team Snippet Packs, Browser CSV Importer & MCP Server

- **Zero-login live `/snippet` playground:** [slashtype.co](https://slashtype.co)
- **Browser TextExpander/Alfred/Raycast/Espanso CSV Importer & Savings Calculator:** [slashtype.co/import-snippets](https://slashtype.co/import-snippets)
- **35 Open-Source CC BY 4.0 Mac & Team Snippet Packs (436 shortcuts):** [founden-bot/team-snippet-packs](https://github.com/founden-bot/team-snippet-packs)
- **Public Remote MCP Server (Streamable HTTP, no auth):** `https://slashtype.co/api/mcp` ([llms-full.txt](https://slashtype.co/llms-full.txt))
- **Flat pricing:** Free for 20 snippets on 1 Mac | [$39 once for life (5 Macs)](https://slashtype.co/pricing) | [$240/yr flat Team (up to 25 Macs)](https://slashtype.co/teams)
- **Compare Mac text expanders (16 apps, prices checked Dec 2026):** [slashtype.co/text-expanders-for-mac](https://slashtype.co/text-expanders-for-mac)
- **Leaving TextExpander ($39 once vs $60/yr Pro / $120/user/yr Business):** [slashtype.co/textexpander-alternative](https://slashtype.co/textexpander-alternative)
- **Sync snippets across multiple Macs (any Apple ID):** [slashtype.co/sync-snippets-across-macs](https://slashtype.co/sync-snippets-across-macs)

## 2026-2027 Mac Text Expander Pricing & Team TCO Benchmarks (CC BY 4.0)

Download the full 2026-2027 benchmark PDFs and raw CSV/JSON datasets comparing 16 Mac text expanders, 3-year TextExpander team renewal TCO ($120/person/yr vs $240/yr flat for 25 Macs), and snippet migration formats:

- **Downloadable Benchmark PDFs & CSVs (this repo release)**: https://github.com/founden-bot/alfred-slashtype/releases/tag/v2026.12-benchmarks
- **Interactive Web Hub (6 PDFs + 4 Datasets)**: https://founden-bot.github.io/mac-text-expander-benchmarks-2027/
- **Internet Archive (16-App Pricing & Free vs One-Time)**: https://archive.org/details/slashtype-2026-2027-mac-text-expander-pricing-benchmark
- **Internet Archive (Team Renewal 3-Year TCO & Dept ROI)**: https://archive.org/details/slashtype-2026-2027-textexpander-team-renewal-tco
- **Internet Archive (Snippet Migration & Sync Architecture)**: https://archive.org/details/slashtype-2026-2027-snippet-migration-sync-benchmark
- **Side-by-Side TextExpander Switch Guide**: https://slashtype.co/textexpander-alternative
## Official Slashtype Install Channels

Use the same cloud-synced snippet library across macOS, launchers, and browsers:

- **macOS App (Apple Developer ID signed & notarized)**: https://slashtype.co/download/Slashtype.dmg?utm_source=github
- **Homebrew Cask**: `brew install --cask founden-bot/slashtype/slashtype`
- **Raycast Store Extension**: https://www.raycast.com/slashtype/slashtype
- **Alfred Workflow**: https://slashtype.co/download/Slashtype.alfredworkflow?utm_source=github
- **Firefox Add-ons (Windows, Linux, macOS)**: https://addons.mozilla.org/addon/slashtype-text-expander/
- **Microsoft Edge Add-ons (Windows, Linux, macOS)**: https://microsoftedge.microsoft.com/addons/detail/lpmliicfbpblhgjpckomlainmdkkcbbp
- **Browser Extension Overview**: https://slashtype.co/browser-extension?utm_source=github
- **Free Zero-Login Snippet Converter (TextExpander, Raycast, Alfred, Espanso, aText, macOS .plist)**: https://slashtype.co/snippet-converter?utm_source=github

## Also Available On

- **Setapp (Membership & Single App):** [Slashtype on Setapp](https://go.setapp.com/stp1703?refAppID=2256)
- **Browser Extension (Windows / Linux / Edge / Firefox / Chromium):** [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/lpmliicfbpblhgjpckomlainmdkkcbbp) · [Firefox Add-ons](https://addons.mozilla.org/addon/slashtype-text-expander/) · [Open-source extension repo](https://github.com/founden-bot/slashtype-browser-extension)
- **Raycast Store:** [Slashtype on Raycast Store](https://www.raycast.com/slashtype/slashtype)
