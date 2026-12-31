#!/bin/bash
# Puts together the folder that is published at /v3/ when people are moved to the rebuilt app (the switch). It is not used yet:
# publishing stays as it is (.github/workflows/pages.yml on main puts main in /v3/ and the trial in /next/) until the owner says to switch.
#   assemble.sh <a checkout of main> <next/ built with VERBO_SWITCH=1> <the folder to make>
# From main it keeps only what both apps share and what a Home Screen app needs to stay the same app (tools/switch/keep.txt): the Bible data,
# the fonts, the icons and the two manifests, whose id "./" and start "./index.html" a phone remembers. The live app's own code (index.html, app.js,
# support.js, sw.js, erase.html) is left out, and the rebuilt app's files go in its place.
set -euo pipefail
main="$1"; dist="$2"; out="$3"
test -s "$dist/index.html" && test -s "$dist/sw.js" || { echo "build next/ with VERBO_SWITCH=1 first" >&2; exit 1; }
grep -q 'SWITCH = "on"' "$dist/sw.js" || { echo "$dist was not built for the switch" >&2; exit 1; }
rm -rf "$out"; mkdir -p "$out"
while read -r n; do [ -n "$n" ] && cp -r "$main/$n" "$out/$n"; done < "$(dirname "$0")/keep.txt"
cp -r "$dist"/. "$out"/
# the same app on a phone: the manifests' id and start must be the live app's
grep -q '"id": "./"' "$out/manifest.webmanifest" && grep -q '"start_url": "./index.html"' "$out/manifest.webmanifest"
echo "made $out"
