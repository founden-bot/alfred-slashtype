#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: adds one snippet to the person's Slashtype library (POST
// https://slashtype.founden.co/api/v1/snippets with the key from the workflow's configuration). Two ways in:
//   the `slashnew` keyword: "slashnew /addr 1 Example Street", the first word the keyword, the rest the text;
//   the "Save as Slashtype Snippet" Universal Action: the selected text, with the keyword asked for in a dialog.
// A keyword the library already has is never overwritten. The key never appears in a command line: curl reads it
// from its standard input.
ObjC.import("Foundation");

const SITE = "https://slashtype.founden.co";

function env(name) {
  const value = $.NSProcessInfo.processInfo.environment.objectForKey(name);
  return value.isNil() ? "" : ObjC.unwrap(value);
}
const quote = (value) => `'${String(value).replace(/'/g, "'\\''")}'`;

function run(argv) {
  const input = argv[0] || "";
  if (!env("slashtype_key").trim()) return "Add your Slashtype key in this workflow's configuration first.";
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;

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
        `printf 'header = "Authorization: Bearer %s"\\n' "$slashtype_key" | /usr/bin/curl -sS --max-time 20 -K - -H 'Content-Type: application/json' --data-binary @${quote(body)} -w '\\n%{http_code}' '${SITE}/api/v1/snippets'`,
        { alteringLineEndings: false },
      );
    } catch (error) {
      return "Slashtype could not be reached. Check your connection and try again.";
    }
    const cut = out.lastIndexOf("\n");
    const status = Number(out.slice(cut + 1));
    let result = null;
    try { result = JSON.parse(out.slice(0, cut)); } catch (error) { result = null; }
    if (status === 201) return `Added ${keyword}. Every Mac you connected types it after its next sync.`;
    if (status === 401) return "This key does not open a Slashtype library. Make a new one on your library's Raycast & Alfred page.";
    return (result && result.error) || `Slashtype answered ${status}. Try again.`;
  } finally {
    app.doShellScript(`/bin/rm -rf ${quote(tmp)}`);
  }
}
