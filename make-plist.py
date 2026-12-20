"""Writes workflow/info.plist, the Alfred workflow's definition, from this one readable description.

Run by build.sh. Objects: the `slash` script filter (search.js) pasting the chosen snippet (Copy to Clipboard with
auto-paste, marked transient so it stays out of clipboard history, with Alfred's dynamic placeholders left as the
plain text they are), the same with Command held copying without pasting, and the `slashimport` keyword running
import.js and reports the result, and adding one snippet (add.js) from the `slashnew` keyword
("slashnew /addr text") or from the "Save as Slashtype Snippet" Universal Action on selected text (which asks for
its keyword in a dialog). With no key yet, `slash` offers one item, Connect Slashtype, whose slashtype_action
variable sends it through the conditional to connect.js (pairing in the browser, the key saved where key.sh reads it)
and a notification instead of to paste. An empty library offers the same import and add actions from the filter.
After either action, report.js shows the plan when the user asks to see it at the limit, or forwards the result to
the notification. The independent slashmerge keyword opens the local comparison page without an account.
The keywords and the / option are the workflow's user configuration
(Alfred 5), with an optional pasted key, so nothing personal is ever part of the workflow file.
"""
import plistlib
import sys
from pathlib import Path

VERSION = sys.argv[1] if len(sys.argv) > 1 else "1.0.0"
SEARCH, PASTE, COPY, IMPORT_KW, IMPORT_RUN, NOTIFY = (
    "6B0D1A00-5EA2-4C11-9A01-000000000001",
    "6B0D1A00-5EA2-4C11-9A01-000000000002",
    "6B0D1A00-5EA2-4C11-9A01-000000000003",
    "6B0D1A00-5EA2-4C11-9A01-000000000004",
    "6B0D1A00-5EA2-4C11-9A01-000000000005",
    "6B0D1A00-5EA2-4C11-9A01-000000000006",
)
ADD_KW, ADD_UA, ADD_MODE, ADD_RUN = (
    "6B0D1A00-5EA2-4C11-9A01-000000000007",
    "6B0D1A00-5EA2-4C11-9A01-000000000008",
    "6B0D1A00-5EA2-4C11-9A01-000000000009",
    "6B0D1A00-5EA2-4C11-9A01-00000000000A",
)
CHOOSE, CHOOSE_CONNECT, CONNECT_RUN, CONNECT_NOTIFY = (
    "6B0D1A00-5EA2-4C11-9A01-00000000000C",
    "6B0D1A00-5EA2-4C11-9A01-00000000000D",
    "6B0D1A00-5EA2-4C11-9A01-00000000000E",
    "6B0D1A00-5EA2-4C11-9A01-00000000000F",
)
CHOOSE_IMPORT, CHOOSE_ADD, REPORT = (
    "6B0D1A00-5EA2-4C11-9A01-000000000010",
    "6B0D1A00-5EA2-4C11-9A01-000000000011",
    "6B0D1A00-5EA2-4C11-9A01-000000000012",
)
MERGE_KW, MERGE_RUN = (
    "6B0D1A00-5EA2-4C11-9A01-000000000013",
    "6B0D1A00-5EA2-4C11-9A01-000000000014",
)
CMD = 1048576

README = """Slashtype keeps your snippets in one cloud library and types them on every Mac you use: type /addr in any app and it becomes your address. This workflow brings that library into Alfred, and brings your Alfred snippets into it.

## Setup

Type **slash** and press Return on **Connect Slashtype**. Your browser opens on slashtype.co, where you create your free library (or sign in) and connect Alfred; the workflow saves its key itself.

A key made on your library's Raycast & Alfred page (https://slashtype.co/app/keys?app=alfred&utm_source=alfred) can also be pasted as **Slashtype key** in this workflow's configuration.

## Use

Open **slash** after connecting and choose **Import your Alfred snippets** or **Add your first snippet**. Try a reply you use often, such as /followup I'll send the agenda tomorrow. Then search for its keyword in **slash** and press Return to paste it into the app you were using.

- **slash** searches your snippets by keyword, name or text. Return pastes the snippet; Command-Return copies it.
- **slashmerge** opens the free comparison in your browser. Choose two exports there, pick which versions to keep and download a merged file. This works before connecting. Alfred sends no filenames or snippets.
- **slashimport** brings every snippet collection in your Alfred preferences into your library, with each collection's keyword prefix and suffix. A keyword your library already has is left as it is, and nothing in Alfred changes.
- **slashnew** adds a snippet: type its keyword, a space and its text (slashnew /addr 1 Example Street). Or select text anywhere and use the **Save as Slashtype Snippet** Universal Action, which asks for its keyword.

If an add or import fills the free library (20 snippets on 1 Mac) and leaves snippets out, Alfred offers **Get Personal** ($39 once for life on up to 5 Macs, $24/yr, or $240/yr flat for up to 25 team Macs). Setapp sells a separate Mac edition for up to 3 Macs. For details and setup, see https://slashtype.co/setapp. After upgrading, run **slashimport** again to bring in the rest. Keywords that already came across are skipped.

To type your snippets automatically in every app on every Mac, download the Apple-notarized native Mac app (https://slashtype.co/download/Slashtype.dmg?utm_source=alfred), install via Homebrew (`brew install --cask founden-bot/slashtype/slashtype`), or run this once in Terminal, then allow it under System Settings > Privacy & Security > Accessibility:

    curl -fsSL https://slashtype.co/install/alfred | sh

Once your snippets are in Slashtype, turn off Alfred's own expansion for them (Alfred Preferences > Features > Snippets > Automatically expand snippets by keyword), so one keyword does not expand twice.

## Privacy

The key can read your snippets and add new ones. It cannot change or delete a snippet, and it works until you turn it off on your Raycast & Alfred page; Slashtype emails you whenever a key is made. Connecting saves it in this workflow's data folder, readable only by you. The workflow talks only to slashtype.co over HTTPS, and passes the key to curl on its standard input, never on a command line. How Slashtype protects your snippets: https://slashtype.co/security
"""


def obj(uid, kind, version, config):
    return {"config": config, "type": kind, "uid": uid, "version": version}


def link(dest, modifiers=0, subtext=""):
    return {"destinationuid": dest, "modifiers": modifiers, "modifiersubtext": subtext, "vitoclose": False}


def search_action(value, label, uid):
    return {
        "inputstring": "{var:slashtype_action}", "matchcasesensitive": False, "matchmode": 0,
        "matchstring": value, "outputlabel": label, "uid": uid,
    }


clipboard = lambda autopaste: {
    "autopaste": autopaste,
    "clipboardtext": "{query}",
    "ignoredynamicplaceholders": True,
    "transient": True,
}

plist = {
    "bundleid": "co.founden.slashtype",
    "category": "Productivity",
    "createdby": "Slashtype",
    "description": "Search and paste your Slashtype snippets, and bring your Alfred snippets into your Slashtype library.",
    "disabled": False,
    "name": "Slashtype",
    "version": VERSION,
    "webaddress": "https://slashtype.co/?utm_source=alfred",
    "readme": README,
    "connections": {
        SEARCH: [link(CHOOSE), link(COPY, CMD, "Copy to the clipboard without pasting")],
        CHOOSE: [
            dict(link(CONNECT_RUN), sourceoutputuid=CHOOSE_CONNECT),
            dict(link(IMPORT_RUN), sourceoutputuid=CHOOSE_IMPORT),
            dict(link(ADD_RUN), sourceoutputuid=CHOOSE_ADD),
            link(PASTE),
        ],
        CONNECT_RUN: [link(CONNECT_NOTIFY)],
        MERGE_KW: [link(MERGE_RUN)],
        IMPORT_KW: [link(IMPORT_RUN)],
        IMPORT_RUN: [link(REPORT)],
        ADD_KW: [link(ADD_RUN)],
        ADD_UA: [link(ADD_MODE)],
        ADD_MODE: [link(ADD_RUN)],
        ADD_RUN: [link(REPORT)],
        REPORT: [link(NOTIFY)],
    },
    "objects": [
        obj(SEARCH, "alfred.workflow.input.scriptfilter", 3, {
            "alfredfiltersresults": True,
            "alfredfiltersresultsmatchmode": 0,
            "argumenttreatemptyqueryasnil": True,
            "argumenttrimmode": 0,
            "argumenttype": 1,
            "escaping": 102,
            "keyword": "{var:search_keyword}",
            "queuedelaycustom": 3,
            "queuedelayimmediatelyinitially": True,
            "queuedelaymode": 0,
            "queuemode": 1,
            "runningsubtext": "Loading your snippets…",
            "script": "",
            "scriptargtype": 1,
            "scriptfile": "search.js",
            "subtext": "Search your Slashtype snippets",
            "title": "Slashtype snippets",
            "type": 8,
            "withspace": True,
        }),
        obj(CHOOSE, "alfred.workflow.utility.conditional", 1, {
            "conditions": [
                search_action("connect", "Connect", CHOOSE_CONNECT),
                search_action("import", "Import", CHOOSE_IMPORT),
                search_action("add", "Add", CHOOSE_ADD),
            ],
            "elselabel": "Paste",
            "hideelse": False,
        }),
        obj(CONNECT_RUN, "alfred.workflow.action.script", 2, {
            "concurrently": False,
            "escaping": 102,
            "script": "",
            "scriptargtype": 1,
            "scriptfile": "connect.js",
            "type": 8,
        }),
        obj(CONNECT_NOTIFY, "alfred.workflow.output.notification", 1, {
            "lastpathcomponent": False,
            "onlyshowifquerypopulated": True,
            "removeextension": False,
            "text": "{query}",
            "title": "Slashtype",
        }),
        obj(PASTE, "alfred.workflow.output.clipboard", 3, clipboard(True)),
        obj(COPY, "alfred.workflow.output.clipboard", 3, clipboard(False)),
        obj(IMPORT_KW, "alfred.workflow.input.keyword", 1, {
            "argumenttype": 2,
            "keyword": "{var:import_keyword}",
            "subtext": "Bring every Alfred snippet collection into your Slashtype library",
            "text": "Import Alfred snippets into Slashtype",
            "withspace": False,
        }),
        obj(MERGE_KW, "alfred.workflow.input.keyword", 1, {
            "argumenttype": 2,
            "keyword": "{var:merge_keyword}",
            "subtext": "Choose two exports in your browser, resolve conflicts and save a merged collection",
            "text": "Merge snippets from two Macs",
            "withspace": False,
        }),
        obj(MERGE_RUN, "alfred.workflow.action.script", 2, {
            "concurrently": False,
            "escaping": 102,
            "script": "/usr/bin/open 'https://slashtype.co/merge-snippets?utm_source=alfred&utm_medium=workflow&utm_campaign=two-macs'",
            "scriptargtype": 1,
            "scriptfile": "",
            "type": 0,
        }),
        obj(IMPORT_RUN, "alfred.workflow.action.script", 2, {
            "concurrently": False,
            "escaping": 102,
            "script": "",
            "scriptargtype": 1,
            "scriptfile": "import.js",
            "type": 8,
        }),
        obj(NOTIFY, "alfred.workflow.output.notification", 1, {
            "lastpathcomponent": False,
            "onlyshowifquerypopulated": True,
            "removeextension": False,
            "text": "{query}",
            "title": "Slashtype",
        }),
        obj(ADD_KW, "alfred.workflow.input.keyword", 1, {
            "argumenttype": 0,
            "keyword": "{var:add_keyword}",
            "subtext": "Keyword, a space, then the text: /addr 1 Example Street",
            "text": "Add a snippet to Slashtype",
            "withspace": True,
        }),
        obj(ADD_UA, "alfred.workflow.trigger.universalaction", 1, {
            "acceptsfiles": False,
            "acceptsmulti": 0,
            "acceptstext": True,
            "acceptsurls": False,
            "name": "Save as Slashtype Snippet",
        }),
        obj(ADD_MODE, "alfred.workflow.utility.argument", 1, {
            "argument": "{query}",
            "passthroughargument": False,
            "variables": {"add_mode": "selection"},
        }),
        obj(ADD_RUN, "alfred.workflow.action.script", 2, {
            "concurrently": False,
            "escaping": 102,
            "script": "",
            "scriptargtype": 1,
            "scriptfile": "add.js",
            "type": 8,
        }),
        obj(REPORT, "alfred.workflow.action.script", 2, {
            "concurrently": False,
            "escaping": 102,
            "script": "",
            "scriptargtype": 1,
            "scriptfile": "report.js",
            "type": 8,
        }),
    ],
    "uidata": {
        SEARCH: {"xpos": 30, "ypos": 30},
        CHOOSE: {"xpos": 210, "ypos": 50},
        PASTE: {"xpos": 300, "ypos": 15},
        CONNECT_RUN: {"xpos": 520, "ypos": 135},
        CONNECT_NOTIFY: {"xpos": 720, "ypos": 135},
        COPY: {"xpos": 300, "ypos": 160},
        IMPORT_KW: {"xpos": 30, "ypos": 270},
        IMPORT_RUN: {"xpos": 300, "ypos": 270},
        REPORT: {"xpos": 520, "ypos": 340},
        NOTIFY: {"xpos": 720, "ypos": 340},
        ADD_KW: {"xpos": 30, "ypos": 410},
        ADD_UA: {"xpos": 30, "ypos": 530},
        ADD_MODE: {"xpos": 210, "ypos": 560},
        ADD_RUN: {"xpos": 300, "ypos": 420},
        MERGE_KW: {"xpos": 30, "ypos": 690},
        MERGE_RUN: {"xpos": 300, "ypos": 690},
    },
    "userconfigurationconfig": [
        {
            "config": {"default": "", "placeholder": "Filled in when you connect", "required": False, "trim": True},
            "description": "Leave empty: type slash and choose Connect Slashtype, and the workflow saves its key itself. Or paste a key made on https://slashtype.co/app/keys?app=alfred",
            "label": "Slashtype key",
            "type": "textfield",
            "variable": "slashtype_key",
        },
        {
            "config": {"default": "slash", "placeholder": "slash", "required": True, "trim": True},
            "description": "Searches your snippets.",
            "label": "Search keyword",
            "type": "textfield",
            "variable": "search_keyword",
        },
        {
            "config": {"default": "slashimport", "placeholder": "slashimport", "required": True, "trim": True},
            "description": "Brings your Alfred snippets into Slashtype.",
            "label": "Import keyword",
            "type": "textfield",
            "variable": "import_keyword",
        },
        {
            "config": {"default": "slashnew", "placeholder": "slashnew", "required": True, "trim": True},
            "description": "Adds a snippet: the keyword, a space, then the text.",
            "label": "Add keyword",
            "type": "textfield",
            "variable": "add_keyword",
        },
        {
            "config": {"default": "slashmerge", "placeholder": "slashmerge", "required": True, "trim": True},
            "description": "Opens the free snippet comparison in your browser before or after connecting.",
            "label": "Merge keyword",
            "type": "textfield",
            "variable": "merge_keyword",
        },
        {
            "config": {"default": False, "required": False, "text": "Put / in front of keywords that start with a letter or number"},
            "description": "Slashtype types a snippet as soon as its keyword is complete, so a plain addr would also expand at the start of address. With this on, addr comes across as /addr.",
            "label": "Keywords",
            "type": "checkbox",
            "variable": "add_slash",
        },
    ],
    "variablesdontexport": [],
}

out = Path(__file__).parent / "workflow" / "info.plist"
with out.open("wb") as handle:
    plistlib.dump(plist, handle, sort_keys=True)
print(out)
