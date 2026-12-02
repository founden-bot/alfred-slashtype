#!/bin/zsh
# Builds Slashtype's Alfred workflow into the website's download folder as Slashtype-<version>.alfredworkflow and
# writes apps/shared/data/alfred-release.json, which /download/Slashtype.alfredworkflow (the address every listing
# links) reads: it counts the download and sends the browser to this file. Raise VERSION for a change people should get.
set -euo pipefail
here=${0:A:h}
version=$(<"$here/VERSION")
python3 "$here/make-plist.py" "$version" >/dev/null
plutil -lint "$here/workflow/info.plist" >/dev/null
chmod +x "$here/workflow/search.js" "$here/workflow/import.js" "$here/workflow/add.js" "$here/workflow/connect.js" "$here/workflow/key.sh"
dir="$here/../../apps/app/public/download/alfred"
file="Slashtype-$version.alfredworkflow"
mkdir -p "$dir"
rm -f "$dir"/Slashtype-*.alfredworkflow
out="$dir/$file"
(cd "$here/workflow" && /usr/bin/zip -q -X -r "$out" info.plist icon.png search.js import.js add.js connect.js key.sh)
bytes=$(stat -f %z "$out")
sha=$(shasum -a 256 "$out" | cut -d' ' -f1)
cat > "$here/../../apps/shared/data/alfred-release.json" <<JSON
{
  "version": "$version",
  "file": "$file",
  "sha256": "$sha",
  "bytes": $bytes,
  "built": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "notes": "Written by integrations/alfred/build.sh: the Alfred workflow /download/Slashtype.alfredworkflow serves."
}
JSON
echo "Built Slashtype $version for Alfred: ${out:A} ($bytes bytes)"
