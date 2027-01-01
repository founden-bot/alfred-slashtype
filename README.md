# Slashtype for Alfred

> **Try live in your browser (zero install):** test `/keyword` expansion with Tab-filled `[blanks]` in the [Slashtype Playground](https://slashtype.co/playground?utm_source=github-alfred&utm_medium=readme&utm_campaign=browser-tryout), or drop your TextExpander / Raycast / Alfred / Espanso file into the [local browser importer](https://slashtype.co/import-snippets?utm_source=github-alfred&utm_medium=readme&utm_campaign=browser-tryout).

[Slashtype](https://slashtype.co/?utm_source=alfred) keeps your text snippets in one cloud library and types them on every Mac you use: type `/addr` in any app and it becomes your address. This workflow brings that library into Alfred, and brings your Alfred snippets into it in one step.

**[Download Slashtype for Alfred v1.4.2](https://slashtype.co/download/Slashtype.alfredworkflow?utm_source=github-alfred)** (Alfred 5 with the Powerpack). Open the downloaded file to install it.

[Check an Alfred collection before importing](https://slashtype.co/alfred-snippets?utm_source=github-alfred#check-snippets). Preview your collection prefixes, duplicate keywords and placeholders locally.

## Merge snippets from two Macs

Type `slashmerge` in Alfred or [compare two exports in your browser](https://slashtype.co/merge-snippets?utm_source=github-alfred&utm_medium=readme&utm_campaign=two-macs). This works before you connect. Choose an Alfred collection from each Mac, or mix one with a Raycast export. If two replies use the same shortcut, you can choose one or give the second a new keyword. Save an Alfred collection or JSON for free. To sync later edits, review the merged snippets in Slashtype and connect both Macs.

Alfred only opens the page. The comparison runs in your browser. You choose which snippets to upload if you import them into Slashtype.

## Setup

1. Open the downloaded workflow and add it to Alfred. You can [create a free library](https://slashtype.co/app?setup=alfred) now or when you connect.
2. In Alfred, type `slash` and press Return on **Connect Slashtype**.
3. Sign in if asked. Type the code Alfred shows into your browser, then choose **Connect Alfred**. The workflow saves its key automatically.

A key made on your library's [Raycast & Alfred page](https://slashtype.co/app/keys?app=alfred&utm_source=alfred) can also be pasted as **Slashtype key** in the Workflow's Configuration.

## Slashtype Native Mac App (Direct, Homebrew & Setapp)

Pair this Alfred workflow with the **Slashtype native Swift macOS desktop app** (Apple Silicon + Intel, macOS 13+, Apple notarized) for system-wide `/keyword` expansion in Mail, Slack, Safari, Chrome, Cursor, VS Code, Terminal, and remote desktop sessions:

- **Direct notarized DMG:** [Slashtype.dmg](https://slashtype.co/download/Slashtype.dmg?utm_source=github-alfred)
- **Homebrew Cask:** `brew install --cask founden-bot/slashtype/slashtype`
- **Setapp standalone app (up to 3 Macs):** [slashtype.co/setapp](https://slashtype.co/setapp?utm_source=github-alfred-slashtype&utm_medium=readme&utm_campaign=mac-editions)
- **Pricing:** Free forever for 20 snippets on 1 Mac, **$39 once for life** (unlimited snippets across 5 Macs, no subscription), or **$240/year flat** for up to 25 team Macs.
- **Switcher Guides:** [Alfred Snippets Sync](https://slashtype.co/alfred-snippets) | [Alfred vs Raycast Snippets](https://slashtype.co/alfred-vs-raycast-snippets) | [TextExpander Alternative](https://slashtype.co/textexpander-alternative) | [DE](https://slashtype.co/de/textexpander-alternative-mac) | [FR](https://slashtype.co/fr/alternative-textexpander-mac) | [ES](https://slashtype.co/es/alternativa-textexpander-mac) | [NL](https://slashtype.co/nl/textexpander-alternatief-mac) | [JA](https://slashtype.co/ja/textexpander-mac)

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

**For support, recruiting, and sales teams on Mac:** Share one cloud snippet library across up to 10 computers for **$99/yr flat (Q1 Team Starter)** or up to 25 computers for **$240/yr flat** ($29/mo) instead of per-seat pricing: [Slashtype Team](https://slashtype.co/teams?utm_source=alfred).

You can also install the native macOS menu-bar app via Homebrew: `brew tap founden-bot/slashtype && brew install --cask slashtype`.

## Workflow Configuration

All four keywords can be changed in the Workflow's Configuration. **Keywords** puts a `/` in front of every keyword that starts with a letter or number as it comes across (`addr` becomes `/addr`): Slashtype types a snippet as soon as its keyword is complete, so a plain `addr` would also expand at the start of "address".

## Privacy

The key can read your snippets and add new ones. It cannot change or delete a snippet, and it works until you turn it off on your Raycast & Alfred page; Slashtype emails you whenever a key is made. Connecting saves the key in the workflow's data folder, readable only by you. The workflow talks only to slashtype.co over HTTPS, passes the key to `curl` on its standard input (never on a command line), and pastes snippets as transient clipboard items, so they stay out of clipboard history. Every line of it is in [`workflow/`](workflow): `search.js` behind `slash`, `connect.js` behind Connect Slashtype, `key.sh` where the key is read, `add.js` behind `slashnew` and the Universal Action, `import.js` behind `slashimport`. How Slashtype protects your snippets: [slashtype.co/security](https://slashtype.co/security?utm_source=alfred).

## License

MIT

## More Alfred collections

[Browse the snippet packs](https://slashtype.co/snippet-packs?utm_source=github-alfred) for ready-made replies and templates. Download a collection for Alfred or [convert an existing collection](https://slashtype.co/snippet-converter?utm_source=github-alfred) to another format in your browser.

The [Mac text expander comparison](https://slashtype.co/text-expanders-for-mac?utm_source=github-alfred) covers pricing and sync. The [benchmark release](https://github.com/founden-bot/alfred-slashtype/releases/tag/v2026.12-benchmarks) includes the data files.

## Sync Across Every Device, IDE & Team Inbox

One Slashtype library ($0 free for 20 snippets, **$39 once for life** on up to 5 computers, or **$240/year flat** for 25-computer teams) syncs across:
- **Desktop & Launchers:** [Mac](https://slashtype.co) | [Windows](https://slashtype.co/windows) | [Raycast](https://www.raycast.com/slashtype/slashtype) | [Alfred](https://github.com/founden-bot/alfred-slashtype)
- **Browsers & Editors:** [Edge & Firefox](https://slashtype.co/browser-extension) | [VS Code, Cursor & Windsurf (.vsix)](https://github.com/founden-bot/slashtype-vscode)
- **Team Tools:** [Slack](https://slashtype.co/slack) | [Zendesk](https://slashtype.co/zendesk) | [Crisp](https://slashtype.co/crisp) | [Intercom](https://slashtype.co/intercom) | [LiveChat](https://slashtype.co/livechat) | [Front](https://slashtype.co/front) | [Help Scout](https://slashtype.co/helpscout) | [Missive](https://slashtype.co/missive) | [Pipedrive](https://slashtype.co/pipedrive) | [Trello](https://slashtype.co/trello) | [Gmail](https://slashtype.co/gmail) | [Outlook](https://slashtype.co/outlook)

## Slashtype Across Every Editor, Browser & Desktop

One Slashtype library ($39 once for up to 5 computers, or $240/year flat for 25-computer teams) syncs across [macOS](https://slashtype.co), [Windows](https://slashtype.co/windows), [Edge & Firefox](https://slashtype.co/browser-extension), [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=slashtype.slashtype), [JetBrains IDEs](https://slashtype.co/jetbrains), [Sublime Text](https://slashtype.co/sublime), [Neovim](https://slashtype.co/neovim), [Emacs](https://slashtype.co/emacs), [Slack](https://slashtype.co/slack), [Zendesk](https://slashtype.co/zendesk), and [Intercom](https://slashtype.co/intercom).


## Terminal CLI Converter & Vertical Snippet Packs (`slashtype-convert`)

Convert TextExpander CSV, Raycast JSON, Espanso YAML, Alfred `.alfredsnippets`, and macOS `.plist` files 100% locally (zero uploads) or export 8 ready-to-use vertical packs (127 shortcuts for support macros, zero-PHI clinical SOAP notes, recruiting, Git/CLI, SQL, DevOps, AI prompts, and sales):

```bash
brew install founden-bot/slashtype/slashtype-convert
slashtype-convert --list-packs
slashtype-convert my-export.csv --to slashtype -o slashtype.json --seats 10
```

- **Zero-upload browser paste/drop converter:** [slashtype.co/snippet-converter](https://slashtype.co/snippet-converter?utm_source=github-repos)
- **Sync unlimited snippets across Macs & Windows:** **$39 once** (Personal, 5 computers), **$99/yr Team Starter** (10 computers through 31 March 2027), or **$240/yr Team** (25 computers) at [slashtype.co/pricing](https://slashtype.co/pricing?utm_source=github-repos)

## Switching from TextExpander, Magical, or PhraseExpress?

- **1-click local import:** Convert TextExpander CSV, Raycast JSON, Alfred, Espanso YAML, or PhraseExpress exports directly in your browser at [slashtype.co/import-snippets](https://slashtype.co/import-snippets).
- **Pricing (no per-seat renewals):** 20 snippets free forever offline · **$39 once** Personal Lifetime (up to 5 Mac/Windows computers) · **$99/year flat Team Starter** (up to 10 computers, introductory rate through 31 March 2027) · **$240/year flat Team** (up to 25 computers). Compare 3-year costs at [slashtype.co/savings-calculator](https://slashtype.co/savings-calculator).

### Localized Guides (日本語 · 한국어 · Deutsch · Français · Español · Nederlands)

- **日本語:** [PhraseExpress代替](https://slashtype.co/ja/phraseexpress-alternative?utm_source=github-alfred) · [Text Blaze代替](https://slashtype.co/ja/text-blaze-alternative?utm_source=github-alfred) · [TextExpander代替](https://slashtype.co/ja/textexpander-mac?utm_source=github-alfred)
- **한국어:** [TextExpander 대안](https://slashtype.co/ko/textexpander-alternative-mac?utm_source=github-alfred) · [Windows 상용구 입력기](https://slashtype.co/ko/windows-text-expander?utm_source=github-alfred)
- **Europe:** [DE Text Blaze](https://slashtype.co/de/text-blaze-alternative?utm_source=github-alfred) · [FR PhraseExpress](https://slashtype.co/fr/alternative-phraseexpress?utm_source=github-alfred) · [ES PhraseExpress](https://slashtype.co/es/alternativa-phraseexpress?utm_source=github-alfred) · [NL PhraseExpress](https://slashtype.co/nl/phraseexpress-alternatief?utm_source=github-alfred)

## Direct Checkout & Offline Clipboard (January 2027)

- **Solo Pro Lifetime (New Year offer through Jan 31, 2027):** [**$19 once with code `NEWYEAR27`**](https://slashtype.co/deal/newyear?utm_source=github-alfred&utm_medium=repo&utm_campaign=direct-workflow-pull-jan27) (regularly $39) — unlimited snippets across up to 5 Mac or Windows computers plus browser, Gmail, Outlook, iPhone, and Android companions.
- **Team Starter (flat rate through Mar 31, 2027):** [**$99/year flat**](https://slashtype.co/teams?utm_source=github-alfred&utm_medium=repo&utm_campaign=direct-workflow-pull-jan27) for up to 10 computers & 10 people (shared team library + private snippets per teammate, zero per-seat fees).
- **Slashtype Clipboard for Mac:** [**$4.99 once**](https://slashtype.co/clipboard-manager-for-mac?utm_source=github-alfred&utm_medium=repo&utm_campaign=direct-workflow-pull-jan27) (7-day free trial) — pure native Swift clipboard history & saved texts with zero network permission and automatic password-manager exclusion.

## 8 Ready-to-Import Role Desk Bundles (210 CC BY 4.0 Shortcuts)

Start with a complete role library instead of typing snippets from scratch:
- [Complete Developer & Engineering Desk (26)](https://slashtype.co/snippet-packs/complete-developer-desk?utm_source=github&utm_medium=readme) — `/devpr`, `/devlgtm`, `/devrepro`, `/devinc`, `/devsql`, `/devk8s`, `/devadr`, `/devoncl`
- [Complete Support Desk (28)](https://slashtype.co/snippet-packs/complete-support-desk?utm_source=github&utm_medium=readme) — `/received`, `/details`, `/vipack`, `/bugfix`, `/outageok`, `/csat`
- [Complete Sales & Recruiting Desk (26)](https://slashtype.co/snippet-packs/complete-sales-recruiting?utm_source=github&utm_medium=readme) — `/sintro`, `/swarm`, `/sbump`, `/sdisco`, `/srecap`, `/smap`
- [Complete Accounting, Tax & Bookkeeping Desk (28)](https://slashtype.co/snippet-packs/complete-accounting-tax-desk?utm_source=github&utm_medium=readme) — `/taxeng`, `/taxorg`, `/taxw2`, `/tax1099`, `/taxk1`
- Plus [Clinical Practice (26)](https://slashtype.co/snippet-packs/complete-clinical-practice?utm_source=github&utm_medium=readme), [Legal Ops (25)](https://slashtype.co/snippet-packs/complete-legal-ops?utm_source=github&utm_medium=readme), [Exec & Ops (25)](https://slashtype.co/snippet-packs/complete-exec-ops?utm_source=github&utm_medium=readme), and [Real Estate (26)](https://slashtype.co/snippet-packs/complete-real-estate-desk?utm_source=github&utm_medium=readme).
