#!/bin/bash
# Captures every screenshot: 8 languages x light/dark, 4 at a time.  ./run_all.sh [lang ...]
cd "$(dirname "$0")"
LANGS=${*:-"en zh zh-TW ja ko es pt-BR ru"}
mkdir -p out/logs
jobs=()
for L in $LANGS; do for T in light dark; do jobs+=("$L $T"); done; done
run() { set -- $1; timeout 900 node capture.mjs $1 $2 > out/logs/$1-$2.log 2>&1; echo "done $1 $2 $?" >> out/logs/progress.txt; }
: > out/logs/progress.txt
i=0; for j in "${jobs[@]}"; do run "$j" & i=$((i+1)); if [ $((i % 4)) -eq 0 ]; then wait; fi; done; wait
echo ALLDONE >> out/logs/progress.txt
