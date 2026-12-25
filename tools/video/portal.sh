#!/bin/bash
# Videos de presentación para un portal: 16:9 y 2:3, 15-20 s, sin sonido, abren con la portada.
# Uso: bash tools/video/portal.sh carpeta portada-16x9.png portada-2x3.png
set -e; cd "$(dirname "$0")/../.."; O=$1; mkdir -p "$O"
T=40,41,42,43,44,45,46
arma(){ # nombre ancho alto portada
  local f="" n=1 e="" q
  for q in 40_salto:0.7:1.9 44_noche:0:3.2 41_pasa:0.7:1.6 43_grecia:0:2.8 42_nieve:0.7:1.8 45_espana:0:1.6 46_derrape:1.1:1.9; do IFS=: read k a d <<<"$q"; e="$e -ss $a -t $d -i $O/$1/$k.mp4"; f="$f[$n:v]setpts=PTS-STARTPTS,fps=30,setsar=1[v$n];"; n=$((n+1)); done
  local L="[v0]"; for ((i=1;i<n;i++)); do L="$L[v$i]"; done
  ffmpeg -v error -y -loop 1 -framerate 30 -t 0.8 -i "$4" $e -filter_complex "[0:v]scale=$2:$3:force_original_aspect_ratio=increase:flags=lanczos,crop=$2:$3,format=yuv420p,fps=30,setsar=1[v0];$f${L}concat=n=$n:v=1:a=0,format=yuv420p[o]" -map "[o]" -an -c:v libx264 -preset slow -crf 18 -movflags +faststart "$O/video-$1.mp4"
}
[ -n "$SOLO_ARMAR" ] || { VP=960x540 TAM=1920:1080 node tools/video/graba.js $T 2 "$O/16x9" 4; VP=540x810 TAM=1080:1620 node tools/video/graba.js $T 2 "$O/2x3" 4; }
arma 16x9 1920 1080 "$2"; arma 2x3 1080 1620 "$3"
for v in 16x9 2x3; do ffprobe -v error -show_entries stream=codec_type,width,height:format=duration,size -of csv=p=0 "$O/video-$v.mp4" | tr '\n' ' '; echo; done
