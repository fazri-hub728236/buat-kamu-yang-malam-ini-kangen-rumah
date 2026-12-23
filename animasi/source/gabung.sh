#!/bin/bash
# join the segments with the first 180 s of the untouched audio, then make a 720p preview
set -e; cd "$(dirname "$0")"; R=../..; OUT="$R/Bagian 1 - Pembuka dan Bab 1.mp4"
ls potongan/?????.mp4 | sed "s/.*/file '&'/" | sed "s#potongan/##" > potongan/urut.txt
ffmpeg -v error -y -f concat -safe 0 -i potongan/urut.txt -i "$R/Audio Final.wav" -t 180 -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart "$OUT"
ffmpeg -v error -y -i "$OUT" -vf scale=1280:720:flags=lanczos -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart "$R/Bagian 1 - Pratinjau 720p.mp4"
