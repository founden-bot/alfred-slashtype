#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: the script filter behind the `slash` keyword. It reads the person's Slashtype library
// (GET https://slashtype.co/api/v1/snippets with the workflow's key, which key.sh reads and hands to curl on its
// standard input) and hands Alfred one item per snippet. Alfred filters the list as the person types, and the next
// search reads it afresh so newly saved snippets are available immediately. Before the first snippet, the same
// conditional that handles Connect Slashtype routes the two setup choices to the existing add and import scripts.
ObjC.import("Foundation");

const SITE = "https://slashtype.co";

function notice(title, subtitle) {
  return JSON.stringify({ items: [{ title, subtitle, valid: false, text: { largetype: subtitle } }] });
}

function actionItem(action, title, subtitle, query) {
  return {
    title, subtitle, arg: action, variables: { slashtype_action: action }, match: `${query} ${title}`,
    text: { largetype: subtitle }, mods: { cmd: { valid: false, subtitle } },
  };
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
  if (sh("/bin/sh ./key.sh >/dev/null 2>&1 && printf yes || printf no") !== "yes") {
    return JSON.stringify({ items: [actionItem("connect", "Connect Slashtype",
      "Press Return to sign in or create a free library and connect Alfred.", query)] });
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
    return JSON.stringify({ items: [actionItem("connect", "Connect Slashtype again",
      "This workflow's key was turned off. Press Return to reconnect.", query)] });
  }
  if (status !== 200 || !body) return notice("Your snippets could not be loaded", (body && body.error) || `Slashtype answered ${status}. Try again.`);

  const snippets = body.snippets || [];
  if (snippets.length === 0) {
    return JSON.stringify({
      items: [
        actionItem("import", "Import your Alfred snippets", "Bring the snippet collections you already use into Slashtype.", query),
        actionItem("add", "Add your first snippet", "Save a keyword and a reply you type often.", query),
      ],
    });
  }
  return JSON.stringify({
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
