#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: the script filter behind the `slash` keyword. It reads the person's Slashtype library
// (GET https://slashtype.co/api/v1/snippets with the workflow's key, which key.sh reads and hands to curl on its
// standard input) and hands Alfred one item per snippet; Alfred filters them as the person types and caches the list
// for two minutes. With no key yet, or one that was turned off, it offers one item instead: Connect Slashtype, which
// runs connect.js (the workflow's conditional sends an item whose slashtype_action is "connect" there, not to paste).
ObjC.import("Foundation");

const SITE = "https://slashtype.co";

function notice(title, subtitle) {
  return JSON.stringify({ items: [{ title, subtitle, valid: false, text: { largetype: subtitle } }] });
}

/** The one item that connects this workflow to a library in the browser, shown whatever was typed after `slash`. */
function connect(title, subtitle, query) {
  return JSON.stringify({
    items: [{
      title, subtitle, arg: "connect", variables: { slashtype_action: "connect" }, match: `${query} connect slashtype`,
      text: { largetype: subtitle }, mods: { cmd: { valid: false, subtitle } },
    }],
  });
}

function preview(text) {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > 120 ? `${line.slice(0, 119)}…` : line;
}

function run(argv) {
  const query = (argv && argv[0]) || "";
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  const sh = (command) => app.doShellScript(command, { alteringLineEndings: false });
  if (sh("/bin/sh ./key.sh >/dev/null 2>&1 && echo yes || echo no") !== "yes") {
    return connect("Connect Slashtype", "Press Return: your browser opens, you create a free library or sign in, and Alfred is connected.", query);
  }
  let out;
  try {
    out = sh(`/bin/sh ./key.sh | /usr/bin/curl -sS --max-time 20 -K - -H 'Accept: application/json' -w '\\n%{http_code}' '${SITE}/api/v1/snippets'`);
  } catch (error) {
    return notice("Slashtype could not be reached", "Check your connection and try again.");
  }
  const cut = out.lastIndexOf("\n");
  const status = Number(out.slice(cut + 1));
  let body = null;
  try { body = JSON.parse(out.slice(0, cut)); } catch (error) { body = null; }
  if (status === 401) {
    sh("/bin/sh ./key.sh forget");
    return connect("Connect Slashtype again", "This workflow's key was turned off. Press Return to connect it to your library again.", query);
  }
  if (status !== 200 || !body) return notice("Your snippets could not be loaded", (body && body.error) || `Slashtype answered ${status}. Try again.`);

  const snippets = body.snippets || [];
  if (snippets.length === 0) {
    return JSON.stringify({ items: [{ title: "Your library has no snippets yet", subtitle: "Bring your Alfred snippets with slashimport, or add them on the website.", valid: false }] });
  }
  return JSON.stringify({
    cache: { seconds: 120, loosereload: true },
    items: snippets.map((s) => ({
      uid: s.keyword,
      title: s.name ? `${s.keyword}   ${s.name}` : s.keyword,
      subtitle: preview(s.text),
      arg: s.text,
      match: `${s.keyword} ${s.name} ${s.text.slice(0, 300)}`,
      autocomplete: s.keyword,
      text: { copy: s.text, largetype: s.text },
      mods: { cmd: { subtitle: "Copy to the clipboard without pasting", arg: s.text } },
    })),
  });
}
