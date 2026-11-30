#!/bin/zsh
# Builds Slashtype's Alfred workflow into the website's download folder, where the site's Raycast & Alfred page and
# the workflow's own listings link it (lib/slashtype/integrations.ts). Raise VERSION for a change people should get.
set -euo pipefail
here=${0:A:h}
version=$(<"$here/VERSION")
python3 "$here/make-plist.py" "$version" >/dev/null
plutil -lint "$here/workflow/info.plist" >/dev/null
chmod +x "$here/workflow/search.js" "$here/workflow/import.js"
out="$here/../../apps/app/public/download/Slashtype.alfredworkflow"
rm -f "$out"
(cd "$here/workflow" && /usr/bin/zip -q -X -r "$out" info.plist icon.png search.js import.js)
echo "Built Slashtype $version for Alfred: ${out:A} ($(stat -f %z "$out") bytes)"
