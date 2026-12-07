#!/usr/bin/env bash
# Render re-cut episodes (script.json "recut", tools/recut.py) and write upload copies named EPNN-<name>-v2.mp4.
# Usage: tools/recut_render.sh ep02-ravan-boon ep03-four-princes ...   (cloud: NODE_PATH=$(npm root -g))
set -e
UPLOAD=${UPLOAD:-/mnt/project-files/reels/upload-v2}
mkdir -p "$UPLOAD"
for E in "$@"; do
  d=episodes/$E
  python3 tools/recut.py $d
  EP=$E node tools/capture.mjs check | tail -1
  EP=$E node tools/capture.mjs sheet review/$E-v2.jpg 1 8 | tail -1
  EP=$E node tools/capture.mjs video $d/renders/$E-v2.mp4 2>&1 | tail -c 200
  n=$(echo $E | sed -E 's/^ep([0-9]+)-(.*)/EP\1-\2/')
  ffmpeg -loglevel error -y -i $d/renders/$E-v2.mp4 -c:v libx264 -crf 22 -preset medium -c:a aac -b:a 160k -movflags +faststart "$UPLOAD/$n-v2.mp4"
  echo "$E: done $(ffprobe -v error -show_entries format=duration -of csv=p=0 $d/renders/$E-v2.mp4) s"
done
