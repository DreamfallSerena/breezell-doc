#!/bin/bash
# capture-panel.sh: runs capture-panel.mjs beside a new-api of its own, in a container without network. PANEL_IMAGE: the new-api image whose program is used (docker pull it first).
here=$(cd "$(dirname "$0")" && pwd); main=${BREEZELL_REPO:-$HOME/xiangmu/breezellkuozhan/breezell}; image=${PANEL_IMAGE:-calciumion/new-api:v1.0.0}; program="$here/out/panel/${image##*:}"
if [ ! -x "$program" ]; then mkdir -p "$here/out/panel"; id=$(docker create "$image") && docker cp -q "$id:/new-api" "$program"; docker rm "$id" > /dev/null; fi
exec docker run --rm --network none --user "$(id -u):$(id -g)" -e HOME=/tmp --cpus 4 --memory 5g --shm-size 1g -v "$main:$main:ro" -v "$here:$here" -v "$HOME/.cache/ms-playwright:/browsers:ro" -v /usr/share/fonts:/usr/share/fonts/host:ro -v /mnt/c/Windows/Fonts:/usr/share/fonts/win:ro \
	-e BREEZELL_REPO="$main" -e PROGRAM="$program" -e LANGS -e THEMES -e CHROME="/browsers/chromium-1247/chrome-linux64/chrome" -w "$here" --entrypoint node "${IMAGE:-bz-desktop-steps:4}" capture-panel.mjs
