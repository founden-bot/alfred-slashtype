#!/usr/bin/osascript -l JavaScript
// Slashtype for Alfred: connects this workflow to a Slashtype library in one step, run when `slash` has no key yet.
// It starts a pairing (POST https://slashtype.co/api/apps/pair), opens the browser at the page it names, where the
// person creates a free library or signs in and connects Alfred (typing the code from the notification
// here), then asks with the pairing's secret (POST /api/apps/pair/poll) until the key is ready, and saves it where
// key.sh reads it. Neither the secret nor the key is ever shown, logged or put on a command line: both reach curl
// from a file only you can read, and the key is written by this script itself.
ObjC.import("Foundation");

const SITE = "https://slashtype.co";
const KEY = /^sla_[A-Za-z0-9_-]{43}$/;
const quote = (s) => `'${String(s).replace(/'/g, "'\\''")}'`;

/** Writes text to a file readable only by you (0600), replacing it. */
function writePrivate(path, text) {
  const fm = $.NSFileManager.defaultManager;
  fm.removeItemAtPathError($(path), null);
  return fm.createFileAtPathContentsAttributes($(path), $(text).dataUsingEncoding($.NSUTF8StringEncoding),
    $({ NSFilePosixPermissions: 384 }));
}

function run() {
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  const sh = (command) => app.doShellScript(command, { alteringLineEndings: false });
  let started = null;
  try {
    started = JSON.parse(sh(`/usr/bin/curl -sS --max-time 20 -X POST -F app=alfred -F from=alfred '${SITE}/api/apps/pair'`));
  } catch (error) {
    return "Slashtype could not be reached. Check your connection, then type slash again.";
  }
  if (!started || !/^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(started.code || "") || !/^[0-9a-f]{64}$/.test(started.secret || "")
      || !String(started.url || "").startsWith(`${SITE}/`)) {
    return "Slashtype could not start connecting. Type slash again in a minute.";
  }
  const keyPath = sh("/bin/sh ./key.sh path");
  const secretPath = `${keyPath}.pairing`;
  if (!writePrivate(secretPath, `secret=${started.secret}`)) return "This workflow could not save its connection. Type slash again.";
  sh(`/usr/bin/open ${quote(started.url)}`);
  // The code stands in a small window of its own (a notification is gone in seconds) until the person connected.
  let shown = "";
  try {
    shown = sh(`/usr/bin/osascript -e 'display dialog "Type this code in your browser, then connect there:" & return & return & "${started.code}" with title "Connecting Slashtype" buttons {"Close"} default button 1 giving up after 1200' >/dev/null 2>&1 & echo $!`).trim();
  } catch (error) { /* the page says where else to get a key */ }

  try {
    const deadline = Date.now() + 20 * 60 * 1000;
    while (Date.now() < deadline) {
      delay(2);
      let answer = null;
      try {
        answer = JSON.parse(sh(`/usr/bin/curl -sS --max-time 20 -H 'Content-Type: application/x-www-form-urlencoded' --data-binary @${quote(secretPath)} '${SITE}/api/apps/pair/poll'`));
      } catch (error) {
        continue;  // a moment offline: ask again
      }
      if (!answer || answer.state === "waiting") continue;
      if (answer.state !== "ready" || !KEY.test(answer.key || "")) break;
      if (!writePrivate(keyPath, answer.key)) return "Connected, but this workflow could not save its key. Type slash to connect again.";
      const keyword = $.NSProcessInfo.processInfo.environment.objectForKey("search_keyword");
      const search = keyword.isNil() ? "slash" : ObjC.unwrap(keyword);
      return `Connected. Type ${search} in Alfred to import your snippets or add one of your own.`;
    }
    return "The code ran out before Alfred was connected. Type slash to start again.";
  } finally {
    if (/^[0-9]+$/.test(shown)) try { sh(`/bin/kill ${shown} 2>/dev/null`); } catch (error) { /* it was closed already */ }
    $.NSFileManager.defaultManager.removeItemAtPathError($(secretPath), null);
  }
}
