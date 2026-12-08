#!/usr/bin/env bash
# Music A/B sampler: the same EP clip with each candidate music style, labelled, joined into one MP4.
# Needs episodes/<ep>/data/music_<style>_{calm,tense,epic}.mp3 (kaggle-audio with script.json "music_styles", voice=0)
# and a rendered re-cut video. Usage: tools/music_sampler.sh <ep> <video.mp4> <start> <len> <out.mp4> style1 style2 ...
set -e
EP=$1; VID=$2; SS=$3; LEN=$4; OUT=$5; shift 5
d=episodes/$EP; T=$(mktemp -d); i=0; L=(A B C D E F G H)
cp $d/data/mix.wav $T/keep_mix.wav; [ -f $d/data/mix_recut.wav ] && cp $d/data/mix_recut.wav $T/keep_recut.wav
for S in "$@"; do
  MUSIC_STYLE=$S python3 tools/mix.py $d >/dev/null
  A=$d/data/mix.wav; if python3 -c "import json,sys;sys.exit(0 if json.load(open('$d/script.json')).get('recut') else 1)"; then python3 tools/recut.py $d >/dev/null; A=$d/data/mix_recut.wav; fi
  lab="Option ${L[$i]} - ${S^}"
  ffmpeg -v error -y -ss $SS -t $LEN -i $VID -ss $SS -t $LEN -i $A -map 0:v -map 1:a \
    -vf "drawtext=fontfile=fonts/Inter-Black.otf:text='$lab':fontsize=64:fontcolor=white:box=1:boxcolor=black@0.6:boxborderw=24:x=(w-tw)/2:y=250" \
    -af "afade=t=in:d=0.3,afade=t=out:st=$(python3 -c "print($LEN-0.6)"):d=0.6" -c:v libx264 -crf 23 -preset veryfast -c:a aac -b:a 160k -ar 44100 $T/$i.mp4
  echo "file '$T/$i.mp4'" >> $T/list.txt; i=$((i+1))
done
ffmpeg -v error -y -f concat -safe 0 -i $T/list.txt -c copy -movflags +faststart $OUT
cp $T/keep_mix.wav $d/data/mix.wav; [ -f $T/keep_recut.wav ] && cp $T/keep_recut.wav $d/data/mix_recut.wav
echo "sampler: $OUT $(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT) s"
