#!/bin/bash
# Prepara las versiones ligeras y define run. Uso:  . test/bateria.sh ; run $L amb node test/ambiente.test.js
#  $L = versión ligera (casi todas las pruebas)   $C = ligera con el menú clásico (rally, etapa2, etapa3, etapa1 y camara-menu)
# rally.test.js tarda de 10 a 14 min: siempre en segundo plano y con timeout de 1500 s, no con run. No correr más de 3 pruebas pesadas a la vez.
R=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd); cd "$R"; Z=${Z:-/tmp/rally}; mkdir -p "$Z/res" test/shots; L=$R/test/shots/ligera.html; C=$R/test/shots/clasica.html; T0=$(date +%s)
[ born-to-rally-DEV.html -nt "$L" ] && python3 test/version-ligera.py born-to-rally-DEV.html "$L" >/dev/null; [ born-to-rally-DEV.html -nt "$C" ] && python3 test/version-ligera.py born-to-rally-DEV.html "$C" --menu-clasico >/dev/null
run(){ local g=$1 n=$2;shift 2;mkdir -p "$Z/res/$n";GAME=$g SHOTS=$Z/res/$n timeout 560 "$@" > "$Z/res/$n.txt" 2>&1;echo "$n exit $? OK $(grep -c '  OK' "$Z/res/$n.txt") | $(tail -n1 "$Z/res/$n.txt"|cut -c1-90) | $(( $(date +%s)-T0 ))s";grep "FALLA\|Error:" "$Z/res/$n.txt"|cut -c1-420|head -14; }
