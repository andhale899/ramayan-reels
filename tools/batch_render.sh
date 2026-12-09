#!/usr/bin/env bash
# Render every episode whose Kaggle audio is in data/ but has no render yet.
# Usage: tools/batch_render.sh ep04-two-mantras ep05-tataka ...   (needs NODE_PATH=$(npm root -g) in the cloud)
# Writes a QA sheet review/<id>.jpg, the render episodes/<id>/renders/<id>.mp4 and an upload copy (crf 22) in $UPLOAD.
set -eo pipefail
UPLOAD=${UPLOAD:-/mnt/project-files/reels/upload}
mkdir -p "$UPLOAD"
for E in "$@"; do
  d=episodes/$E
  [ -f $d/data/narration.wav ] || { echo "$E: no audio yet"; continue; }
  [ -f $d/renders/$E.mp4 ] && { echo "$E: already rendered"; continue; }
  EP=$E node tools/capture.mjs check | tail -1
  EP=$E node tools/capture.mjs cues | tail -1
  python3 tools/mix.py $d | tail -1
  EP=$E node tools/capture.mjs sheet review/$E.jpg 1 8 | tail -1
  EP=$E node tools/capture.mjs video $d/renders/$E.mp4 2>&1 | tail -c 200
  n=$(echo $E | sed -E 's/^ep([0-9]+)-(.*)/EP\1-\2/')
  ffmpeg -loglevel error -y -i $d/renders/$E.mp4 -c:v libx264 -crf 22 -preset medium -c:a aac -b:a 160k -movflags +faststart "$UPLOAD/$n.mp4"
  echo "$E: done $(ffprobe -v error -show_entries format=duration -of csv=p=0 $d/renders/$E.mp4) s"
done
