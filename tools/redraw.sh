#!/bin/bash
# Redraw an episode's picture after a small shots.js fix, keeping the finished, already voice-checked sound of the video.
#   tools/redraw.sh <episode id> <video path> <crf>    (crf 23 for videos/hi, 22 for videos/*-v44.mp4)
set -e
cd "$(dirname "$0")/.."; export NODE_PATH=${NODE_PATH:-$(npm root -g)} EP=$1; T=$(mktemp -d)
ffmpeg -loglevel error -y -i "$2" -ar 48000 "episodes/$1/data/mix.wav"
node tools/capture.mjs video "$T/a.mp4" | tail -c 150
ffmpeg -loglevel error -y -i "$T/a.mp4" -i "$2" -map 0:v -map 1:a -c:v libx264 -crf "$3" -preset medium -c:a copy -movflags +faststart "$T/b.mp4"
rm "episodes/$1/data/mix.wav"; mv "$T/b.mp4" "$2"; rm -r "$T"; ls -l "$2"
