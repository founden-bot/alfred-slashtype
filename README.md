# Slashtype for Alfred

[Slashtype](https://slashtype.founden.co/?utm_source=alfred) keeps your text snippets in one cloud library and types them on every Mac you use: type `/addr` in any app and it becomes your address. This workflow brings that library into Alfred, and brings your Alfred snippets into it in one step.

**[Download Slashtype for Alfred](https://slashtype.founden.co/download/Slashtype.alfredworkflow)** (Alfred 5 with the Powerpack). Open the downloaded file to install it.

## Setup

1. Create your free library at [slashtype.founden.co](https://slashtype.founden.co/?utm_source=alfred).
2. On your library's [Raycast & Alfred page](https://slashtype.founden.co/app/keys?app=alfred&utm_source=alfred), choose **Make an Alfred key** and copy it (it is shown once).
3. Paste it as **Slashtype key** in the Workflow's Configuration.

## Usage

Search your Slashtype snippets via the `slash` keyword.

* <kbd>↩︎</kbd> Paste the snippet into the frontmost app.
* <kbd>⌘</kbd><kbd>↩︎</kbd> Copy the snippet without pasting.
* <kbd>⌘</kbd><kbd>L</kbd> Show the snippet in Large Type.

Add a snippet via the `slashnew` keyword: its keyword, a space, then its text (`slashnew /addr 1 Example Street`). A keyword your library already has is never overwritten.

Save the selected text as a snippet via the Universal Action. It asks for the snippet's keyword.

Bring every snippet collection in your Alfred preferences into your Slashtype library via the `slashimport` keyword. Each collection keeps its keyword prefix and suffix, a keyword your library already has is left as it is, and nothing in Alfred changes.

To type your snippets in every app on every Mac, install Slashtype on each Mac once, from Terminal, then allow it under System Settings > Privacy & Security > Accessibility:

```
curl -fsSL https://slashtype.founden.co/install/alfred | sh
```

Once your snippets are in Slashtype, turn off Alfred's own expansion for them (Alfred Preferences > Features > Snippets > Automatically expand snippets by keyword), so one keyword does not expand twice.

## Workflow Configuration

All three keywords can be changed in the Workflow's Configuration. **Keywords** puts a `/` in front of every keyword that starts with a letter or number as it comes across (`addr` becomes `/addr`): Slashtype types a snippet as soon as its keyword is complete, so a plain `addr` would also expand at the start of "address".

## Privacy

The key can read your snippets and add new ones. It cannot change or delete a snippet, and it works until you turn it off on your Raycast & Alfred page; Slashtype emails you whenever a key is made. The workflow talks only to slashtype.founden.co over HTTPS, passes the key to `curl` on its standard input (never on a command line), and pastes snippets as transient clipboard items, so they stay out of clipboard history. Every line of it is in [`workflow/`](workflow): `search.js` behind `slash`, `add.js` behind `slashnew` and the Universal Action, `import.js` behind `slashimport`. How Slashtype protects your snippets: [slashtype.founden.co/security](https://slashtype.founden.co/security?utm_source=alfred).

## License

MIT
