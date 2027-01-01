#!/bin/bash
# Sube a itch.io un juego ya armado (con las voces) desde la sesión de trabajo. SÓLO cuando Emilio pide publicar esa versión.
# Uso:  bash tools/itch/subir.sh juego.html 31.12-B            (ensayo: comprueba y no sube nada)
#       bash tools/itch/subir.sh juego.html 31.12-B --subir
# La clave no pasa por aquí: está en los «Network secrets» del entorno (host api.itch.io, cabecera Authorization) y el proxy la pone al salir.
set -eu; F=$(realpath "$1"); V=$2; J=eragames/born-to-rally:html5; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
[[ "$V" =~ ^[0-9]{2}\.[0-9]{2}-[A-Z]$ ]] || { echo "versión rara: $V"; exit 1; }
grep -q "const VERSION='$V'" "$F" || { echo "ese archivo no es la $V"; exit 1; }
[ "$(stat -c %s "$F")" -gt 5000000 ] || { echo "el archivo pesa muy poco"; exit 1; }
cmp -s "$F" "$(dirname "$0")/../../born-to-rally-DEV.html" && { echo "ese archivo lleva las voces de antes: pásalo por tools/voces/pon_voz.py"; exit 1; }
B=${BUTLER:-$T/b/butler}; [ -x "$B" ] || { curl -fsSL --retry 3 -o "$T/b.zip" https://broth.itch.zone/butler/linux-amd64/LATEST/archive/default; mkdir "$T/b"; unzip -q "$T/b.zip" -d "$T/b"; chmod +x "$T/b/butler"; }
mkdir "$T/s"; cp "$F" "$T/s/index.html"; export BUTLER_API_KEY=la-pone-el-entorno
if [ "${3:-}" = --subir ]; then "$B" push "$T/s" "$J" --userversion "$V"; "$B" status "$J"; else "$B" push "$T/s" "$J" --userversion "$V" --dry-run; echo "ENSAYO: no se subió nada"; fi
