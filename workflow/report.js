#!/usr/bin/osascript -l JavaScript
// Forward add and import results to Alfred's notification. A reported library limit offers the existing plan page.
const PLAN = "https://slashtype.co/app/plan?utm_source=alfred";

function run(argv) {
  const output = argv[0] || "";
  if (!output.startsWith("{")) return output;
  let result;
  try { result = JSON.parse(output); } catch (error) { return output; }
  if (!result || result.reason !== "limit" || typeof result.message !== "string") return output;
  const app = Application.currentApplication();
  app.includeStandardAdditions = true;
  const view = "Get Personal";
  const later = "Later";
  let choice;
  try {
    app.activate();
    choice = app.displayDialog(result.message, {
      buttons: [later, view], defaultButton: view, withTitle: "Slashtype",
    }).buttonReturned;
  } catch (error) {
    return result.message;
  }
  if (choice === view) {
    try {
      app.doShellScript(`/usr/bin/open '${PLAN}'`);
    } catch (error) {
      return `${result.message}\n\nOpen your Slashtype library in your browser and choose Plan.`;
    }
  }
  return "";
}
