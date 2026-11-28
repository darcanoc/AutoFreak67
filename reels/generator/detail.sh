#!/bin/bash
# detail.sh <car>  -> out/<car>_detail.png  (front 3/4, side, rear 3/4, front close)
cd "$(dirname "$0")"; C=$1
N=${C}_d node shots.js "test.html?car=$C" '[[0.6,11,1.6,0.55,38],[1.5707,11,1.1,0.55,38],[3.75,11,1.9,0.55,38],[0.3,6.5,1.0,0.45,38]]' 2>&1 | grep ERR
cd out && ffmpeg -v error -y -i ${C}_d0.png -i ${C}_d1.png -i ${C}_d2.png -i ${C}_d3.png -filter_complex "[0][1]hstack[a];[2][3]hstack[b];[a][b]vstack,scale=1600:-1" ${C}_detail.png
