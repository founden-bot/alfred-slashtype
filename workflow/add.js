#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: adds one snippet to the person's Slashtype library (POST
// https://slashtype.co/api/v1/snippets with the workflow's key, read by key.sh). Ways in:
//   the `slashnew` keyword: "slashnew /addr 1 Example Street", the first word the keyword, the rest the text;
//   the empty library's Add your first snippet action: the same input, collected in a dialog;
//   the "Save as Slashtype Snippet" Universal Action: the selected text, with the keyword asked for in a dialog.
// A keyword the library already has is never overwritten. The key never appears in a command line: key.sh hands it
// to curl on its standard input.
ObjC.import("Foundation");

const SITE = "https://slashtype.co";

function env(name) {
  const value = $.NSProcessInfo.processInfo.environment.objectForKey(name);
  return value.isNil() ? "" : ObjC.unwrap(value);
}
const quote = (value) => `'${String(value).replace(/'/g, "'\\''")}'`;

function run(argv) {
  let input = argv[0] || "";
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  if (app.doShellScript("/bin/sh ./key.sh >/dev/null 2>&1 && echo yes || echo no") !== "yes") {
    return "Connect Slashtype first: type slash and press Return on Connect Slashtype.";
  }

  let keyword = "";
  let text = "";
  if (env("add_mode") === "selection") {
    text = input;
    if (!text.trim()) return "Select some text to save as a snippet.";
    try {
      app.activate();
      keyword = app.displayDialog("Keyword for this snippet (what you type to get the text):", {
        defaultAnswer: "/", buttons: ["Cancel", "Save"], defaultButton: "Save", cancelButton: "Cancel", withTitle: "Slashtype",
      }).textReturned.trim();
    } catch (error) {
      return "";
    }
  } else {
    if (env("slashtype_action") === "add") {
      try {
        app.activate();
        input = app.displayDialog("Enter a keyword, a space and the text to paste.\n\nExample: /followup I'll send the agenda tomorrow.", {
          defaultAnswer: "", buttons: ["Cancel", "Save"], defaultButton: "Save", cancelButton: "Cancel", withTitle: "Add your first snippet",
        }).textReturned;
      } catch (error) {
        return "";
      }
    }
    const match = input.trim().match(/^(\S+)\s+([\s\S]+)$/);
    if (!match) return "Type the keyword, a space and the text: slashnew /addr 1 Example Street";
    keyword = match[1];
    text = match[2];
  }
  if (!keyword || /\s/.test(keyword)) return "A keyword is one word with no spaces, for example /addr.";

  const tmp = app.doShellScript("/usr/bin/mktemp -d");
  try {
    const body = `${tmp}/body.json`;
    $.NSString.alloc.initWithUTF8String(JSON.stringify({ keyword, name: "", text }))
      .writeToFileAtomicallyEncodingError(body, true, $.NSUTF8StringEncoding, null);
    let out;
    try {
      out = app.doShellScript(
        `/bin/sh ./key.sh | /usr/bin/curl -sS --max-time 20 -K - -H 'Content-Type: application/json' --data-binary @${quote(body)} -w '\\n%{http_code}' '${SITE}/api/v1/snippets'`,
        { alteringLineEndings: false },
      );
    } catch (error) {
      return "Slashtype could not be reached. Check your connection and try again.";
    }
    const cut = out.lastIndexOf("\n");
    const status = Number(out.slice(cut + 1));
    let result = null;
    try { result = JSON.parse(out.slice(0, cut)); } catch (error) { result = null; }
    if (status === 201) return `Added ${keyword}. In Alfred, type ${env("search_keyword") || "slash"} ${keyword} and press Return to paste it.`;
    if (status === 401) return "This workflow's key was turned off. Type slash and press Return on Connect Slashtype again.";
    if (status === 403 && result && result.reason === "limit") {
      return JSON.stringify({ message: "Your free library is full (20 snippets on 1 Mac). The Personal library is unlimited, on up to 5 Macs, for $39 once or $3 a month.", reason: "limit" });
    }
    return (result && result.error) || `Slashtype answered ${status}. Try again.`;
  } finally {
    app.doShellScript(`/bin/rm -rf ${quote(tmp)}`);
  }
}
