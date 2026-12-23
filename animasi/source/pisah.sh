#!/bin/bash
# bash pisah.sh <1|2|3|4> [folder] : cut a finished part back into its 90-frame segments without re-encoding, so a revision renders only what changed
set -e; cd "$(dirname "$0")"; B=${1:-1}; D=${2:-potongan}; mkdir -p "$D"
case $B in
  1) F0=0; N=5400; NAMA="Bagian 1 - Pembuka dan Bab 1.mp4";;
  2) F0=5400; N=7300; NAMA="Bagian 2 - Bab 2 dan 3.mp4";;
  3) F0=12700; N=7400; NAMA="Bagian 3 - Bab 4 dan 5.mp4";;
  4) F0=20100; N=5200; NAMA="Bagian 4 - Bab 6 dan Penutup.mp4";;
  *) echo "bagian 1, 2, 3, atau 4"; exit 1;;
esac
F1=$((F0+N)); K=(); for ((f=F0; f<F1; f=(f/90+1)*90)); do K+=($f); done # same grid as potong.js: multiples of 90, plus the first frame of the part
ffmpeg -v error -y -i "../../$NAMA" -map 0:v -c copy -f segment -segment_frames $(for f in "${K[@]:1}"; do echo $((f-F0)); done | paste -sd,) -reset_timestamps 1 "$D/s%03d.mp4"
i=0; for f in "$D"/s???.mp4; do mv "$f" "$D/$(printf %05d ${K[$i]}).mp4"; i=$((i+1)); done; echo "$i segmen"
