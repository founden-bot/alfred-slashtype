#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: the script filter behind the `slash` keyword. It reads the person's Slashtype library
// (GET https://slashtype.founden.co/api/v1/snippets with the key from the workflow's configuration) and hands Alfred
// one item per snippet; Alfred filters them as the person types and caches the list for two minutes.
// The key never appears in a command line: curl reads it from its standard input.
ObjC.import("Foundation");

const SITE = "https://slashtype.founden.co";
const KEYS_PAGE = `${SITE}/app/keys?app=alfred&utm_source=alfred`;

function env(name) {
  const value = $.NSProcessInfo.processInfo.environment.objectForKey(name);
  return value.isNil() ? "" : ObjC.unwrap(value);
}

function notice(title, subtitle) {
  return JSON.stringify({ items: [{ title, subtitle, valid: false, text: { copy: KEYS_PAGE, largetype: subtitle } }] });
}

function preview(text) {
  const line = text.replace(/\s+/g, " ").trim();
  return line.length > 120 ? `${line.slice(0, 119)}…` : line;
}

function run() {
  if (!env("slashtype_key").trim()) {
    return notice("Add your Slashtype key", "Make one on your library's Raycast & Alfred page, then paste it in this workflow's configuration.");
  }
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  let out;
  try {
    out = app.doShellScript(
      `printf 'header = "Authorization: Bearer %s"\\n' "$slashtype_key" | /usr/bin/curl -sS --max-time 20 -K - -H 'Accept: application/json' -w '\\n%{http_code}' '${SITE}/api/v1/snippets'`,
      { alteringLineEndings: false },
    );
  } catch (error) {
    return notice("Slashtype could not be reached", "Check your connection and try again.");
  }
  const cut = out.lastIndexOf("\n");
  const status = Number(out.slice(cut + 1));
  let body = null;
  try { body = JSON.parse(out.slice(0, cut)); } catch (error) { body = null; }
  if (status === 401) return notice("This key does not open a Slashtype library", "Make a new key on your library's Raycast & Alfred page and paste it in this workflow's configuration.");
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
