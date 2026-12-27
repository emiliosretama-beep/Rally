#!/bin/bash
# Arma itch-salida/index.html con la estable y comprueba que es la versión que se pidió publicar.
# tools/itch/publicar.txt: primera línea, la versión (27.12-B); segunda, usuario/juego de itch.io.
set -eu; cd "$(dirname "$0")/../.."
{ read -r V; read -r J; } < tools/itch/publicar.txt
[[ "$V" =~ ^[0-9]{2}\.[0-9]{2}-[A-Z]$ ]] || { echo "versión rara: $V"; exit 1; }
[[ "$J" =~ ^[a-z0-9_-]+/[a-z0-9_-]+$ ]] || { echo "destino raro: $J"; exit 1; }
grep -q "const VERSION='$V'" index.html || { echo "la estable no es la $V"; exit 1; }
[ "$(stat -c %s index.html)" -gt 5000000 ] || { echo "index.html pesa muy poco"; exit 1; }
rm -rf itch-salida; mkdir itch-salida; cp index.html itch-salida/; echo "$V" > itch-version.txt; echo "$J:html5" > itch-destino.txt
echo "listo: $V para $J"
