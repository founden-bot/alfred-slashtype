#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: the action behind the `slashimport` keyword. It brings every snippet collection in Alfred's
// own preferences into the person's Slashtype library in one step: each collection folder (its snippet files and the
// info.plist that holds its keyword prefix and suffix) is zipped exactly as Alfred's own Export makes a
// .alfredsnippets file, and sent to https://slashtype.co/api/v1/import with the workflow's key (key.sh). A keyword
// the library already has is left as it is. Nothing in Alfred is changed.
// The key never appears in a command line: key.sh hands it to curl on its standard input.
ObjC.import("Foundation");

const SITE = "https://slashtype.co";

function env(name) {
  const value = $.NSProcessInfo.processInfo.environment.objectForKey(name);
  return value.isNil() ? "" : ObjC.unwrap(value);
}
const quote = (value) => `'${String(value).replace(/'/g, "'\\''")}'`;
const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;

function run() {
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  if (app.doShellScript("/bin/sh ./key.sh >/dev/null 2>&1 && echo yes || echo no") !== "yes") {
    return "Connect Slashtype first: type slash and press Return on Connect Slashtype.";
  }
  const fm = $.NSFileManager.defaultManager;
  const prefs = env("alfred_preferences") || `${ObjC.unwrap($.NSHomeDirectory())}/Library/Application Support/Alfred/Alfred.alfredpreferences`;
  const root = `${prefs}/snippets`;
  const names = ObjC.deepUnwrap(fm.contentsOfDirectoryAtPathError(root, null)) || [];
  const slash = env("add_slash") === "1";
  const tmp = app.doShellScript("/usr/bin/mktemp -d");
  const total = { collections: 0, added: 0, existing: 0, leftOut: 0, noKeyword: 0, invalid: 0, placeholders: 0, failed: [] };
  try {
    for (const name of names) {
      const dir = `${root}/${name}`;
      const files = ObjC.deepUnwrap(fm.contentsOfDirectoryAtPathError(dir, null)) || [];
      const snippets = files.filter((file) => /\.json$/i.test(file));
      if (snippets.length === 0) continue;
      const zip = `${tmp}/collection.alfredsnippets`;
      const parts = snippets.concat(files.includes("info.plist") ? ["info.plist"] : []).map(quote).join(" ");
      app.doShellScript(`cd ${quote(dir)} && /bin/rm -f ${quote(zip)} && /usr/bin/zip -q -X ${quote(zip)} -- ${parts}`);
      const content = ObjC.unwrap($.NSData.dataWithContentsOfFile(zip).base64EncodedStringWithOptions(0));
      const body = `${tmp}/body.json`;
      $.NSString.alloc.initWithUTF8String(JSON.stringify({ fileName: "collection.alfredsnippets", content, slash }))
        .writeToFileAtomicallyEncodingError(body, true, $.NSUTF8StringEncoding, null);
      let out;
      try {
        out = app.doShellScript(
          `/bin/sh ./key.sh | /usr/bin/curl -sS --max-time 60 -K - -H 'Content-Type: application/json' --data-binary @${quote(body)} -w '\\n%{http_code}' '${SITE}/api/v1/import'`,
          { alteringLineEndings: false },
        );
      } catch (error) {
        return "Slashtype could not be reached. Check your connection and run slashimport again.";
      }
      const cut = out.lastIndexOf("\n");
      const status = Number(out.slice(cut + 1));
      let result = null;
      try { result = JSON.parse(out.slice(0, cut)); } catch (error) { result = null; }
      if (status === 401) return "This workflow's key was turned off. Type slash and press Return on Connect Slashtype again.";
      if (status !== 200 || !result) { total.failed.push(`${name}: ${(result && result.error) || `Slashtype answered ${status}`}`); continue; }
      total.collections += 1;
      for (const field of ["added", "existing", "leftOut", "noKeyword", "invalid", "placeholders"]) total[field] += result[field] || 0;
    }
  } finally {
    app.doShellScript(`/bin/rm -rf ${quote(tmp)}`);
  }
  if (total.collections === 0 && total.failed.length === 0) return "Alfred has no snippet collections to bring across.";
  const lines = [`Added ${plural(total.added, "snippet", "snippets")} from ${plural(total.collections, "collection", "collections")}.`];
  if (total.existing) lines.push(`${plural(total.existing, "keyword was", "keywords were")} already in your library and left as they are.`);
  if (total.leftOut) lines.push(`${plural(total.leftOut, "snippet did", "snippets did")} not fit in the free library (20 snippets on 1 Mac).`);
  if (total.noKeyword) lines.push(`${plural(total.noKeyword, "snippet has", "snippets have")} no keyword, so Slashtype cannot type ${total.noKeyword === 1 ? "it" : "them"}.`);
  if (total.failed.length) lines.push(`Not read: ${total.failed.join("; ")}.`);
  if (total.added || total.existing) lines.push(`Type ${env("search_keyword") || "slash"} in Alfred, then select a snippet and press Return to paste it.`);
  if (total.leftOut) {
    lines.push(`The Personal library holds them all, unlimited, on up to 5 Macs, for $39 once or $3 a month. Get it, then run ${env("import_keyword") || "slashimport"} again to bring in the rest; keywords already in your library stay as they are.`);
    return JSON.stringify({ message: lines.join("\n\n"), reason: "limit" });
  }
  return lines.join(" ");
}
