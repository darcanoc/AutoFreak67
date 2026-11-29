#!/bin/bash
# usage: render_car.sh <car-id> <music-json-extra>
set -e
CAR=$1; cd "$(dirname "$0")"
mkdir -p out/$CAR
T=$(CAR=$CAR node frames.js stills 0 2>&1 | grep -o 'TIMING .*' | sed 's/^TIMING //')
echo "{\"timing\": $T, $2}" > out/$CAR/music.json
python3 music_gen.py out/$CAR/music.wav out/$CAR/music.json
END=$(python3 -c "import json;print(json.load(open('out/$CAR/music.json'))['timing']['END'])")
NF=$(python3 -c "import math;print(math.ceil($END*30))")
if [ -n "$FRESH" ]; then rm -rf out/$CAR/frames; fi
CAR=$CAR node frames.js out/$CAR/frames 0 $NF
ffmpeg -v error -y -framerate 30 -i out/$CAR/frames/f_%04d.jpg -i out/$CAR/music.wav -c:v libx264 -preset slow -crf 20 -maxrate 12M -bufsize 24M -pix_fmt yuv420p -profile:v high -c:a aac -b:a 192k -shortest -movflags +faststart out/$CAR/${CAR}_reel.mp4
ffmpeg -v error -y -i out/$CAR/${CAR}_reel.mp4 -vf "select='not(mod(n\,60))',scale=216:-1,tile=8x2" -frames:v 1 -vsync 0 out/$CAR/check.png
echo DONE $CAR
