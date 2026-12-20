#!/bin/zsh
# Creates a standalone Alfred workflow in this repository’s dist directory.
set -euo pipefail
here=${0:A:h}
version=$(<"$here/VERSION")
python3 "$here/make-plist.py" "$version" >/dev/null
plutil -lint "$here/workflow/info.plist" >/dev/null
scripts=(search.js import.js add.js connect.js report.js key.sh)
chmod +x "${scripts[@]/#/$here/workflow/}"
dir="$here/dist"
file="Slashtype-$version.alfredworkflow"
mkdir -p "$dir"
out="$dir/$file"
(cd "$here/workflow" && /usr/bin/zip -q -X "$out" info.plist icon.png "${scripts[@]}")
bytes=$(stat -f %z "$out")
sha=$(shasum -a 256 "$out" | cut -d' ' -f1)
echo "Built $out ($bytes bytes)"
echo "SHA-256 $sha"
