#!/bin/bash
# cut the finished video back into its 90-frame segments without re-encoding, so a revision renders only what changed
set -e; cd "$(dirname "$0")"; D=${1:-potongan}; mkdir -p "$D"
ffmpeg -v error -y -i "../../Bagian 1 - Pembuka dan Bab 1.mp4" -map 0:v -c copy -f segment -segment_frames $(seq -s, 90 90 5310) -reset_timestamps 1 "$D/s%03d.mp4"
i=0; for f in "$D"/s???.mp4; do mv "$f" "$D/$(printf %05d $((i*90))).mp4"; i=$((i+1)); done; echo "$i segmen"
