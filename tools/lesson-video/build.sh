#!/bin/bash
# build.sh <lessonId> <NN> <slug>  -> out/lesson-NN-slug.mp4
set -e
ID="$1"; NN="$2"; SLUG="$3"
META="raw/$ID/meta.json"
TRIM=$(python3 -c "import json;print(json.load(open('$META'))['trim'])")
RAW=$(python3 -c "import json;print(json.load(open('$META'))['raw'])")
mkdir -p out
ffmpeg -y -v error -ss "$TRIM" -i "$RAW" \
  -c:v libx264 -pix_fmt yuv420p -crf 21 -preset medium -r 30 -movflags +faststart \
  "out/lesson-$NN-$SLUG.mp4"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "out/lesson-$NN-$SLUG.mp4"
