#!/usr/bin/env bash
# Re-render episodes with the approved 2026-12-16 sound. Usage: tools/rerender/run.sh ep26-ram-refuses [ep27-...]
# Needs the Turbo venv (VENV, default /home/user/tv: chatterbox-tts faster-whisper scipy soundfile) and NODE_PATH=$(npm root -g).
set -eo pipefail
VENV=${VENV:-/home/user/tv}; PY=$VENV/bin/python
OUT=${OUT:-/mnt/project-files/reels/upload-v18}; mkdir -p "$OUT" review
export NODE_PATH=${NODE_PATH:-$(npm root -g)}
for E in "$@"; do
  d=episodes/$E; t0=$(date +%s)
  $PY tools/voice.py $d | tail -1
  $PY tools/words.py $d | tail -1
  EP=$E node tools/capture.mjs check | tail -1
  EP=$E node tools/capture.mjs cues | tail -1
  $PY tools/mix.py $d | tail -1
  EP=$E node tools/capture.mjs sheet review/$E.jpg 1 8 | tail -1
  rm -f $d/renders/$E.mp4; mkdir -p $d/renders
  EP=$E node tools/capture.mjs video $d/renders/$E.mp4 2>&1 | tail -c 200
  n=$(echo $E | sed -E 's/^ep([0-9]+)-(.*)/EP\1-\2/')-v18
  ffmpeg -loglevel error -y -i $d/renders/$E.mp4 -c:v libx264 -crf 22 -preset medium -c:a aac -b:a 160k -movflags +faststart "$OUT/$n.mp4"
  cp "$OUT/$n.mp4" videos/$n.mp4
  echo "$E: DONE $(ffprobe -v error -show_entries format=duration -of csv=p=0 $d/renders/$E.mp4) s in $(( $(date +%s)-t0 )) s"
done
