#!/bin/bash
# bash gabung.sh <1|2|3|4> : join the segments of one part with the matching piece of the untouched audio, then make a 720p preview
set -e; cd "$(dirname "$0")"; R=../..; B=${1:-1}
case $B in
  1) F0=0; F1=5400; NAMA="Bagian 1 - Pembuka dan Bab 1.mp4";;
  2) F0=5400; F1=12700; NAMA="Bagian 2 - Bab 2 dan 3.mp4";;
  3) F0=12700; F1=20100; NAMA="Bagian 3 - Bab 4 dan 5.mp4";;
  4) F0=20100; F1=25300; NAMA="Bagian 4 - Bab 6 dan Penutup.mp4";;
  *) echo "bagian 1, 2, 3, atau 4"; exit 1;;
esac
OUT="$R/$NAMA"; : > potongan/urut$B.txt
for ((f=F0; f<F1; f=e)); do e=$(( (f/90+1)*90 )); for b in 5400 12700 20100; do [ $f -lt $b ] && [ $e -gt $b ] && e=$b; done; k=$(printf %05d $f); [ -f "potongan/$k.mp4" ] || { echo "segmen $k belum ada"; exit 1; }; echo "file '$k.mp4'" >> potongan/urut$B.txt; done
SS=$(awk "BEGIN{printf \"%.6f\", $F0/30}"); DUR=$(awk "BEGIN{printf \"%.6f\", ($F1-$F0)/30}")
ffmpeg -v error -y -f concat -safe 0 -i potongan/urut$B.txt -ss "$SS" -t "$DUR" -i "$R/Audio Final.wav" -t "$DUR" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart "$OUT"
ffmpeg -v error -y -i "$OUT" -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "$R/Bagian $B - Pratinjau 720p.mp4"
