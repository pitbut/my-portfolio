#!/bin/sh
# Лепка всех фигур: PY=python с bpy, MPFB=данные MakeHuman, PH=модели Poly Haven, OUT=папка. sh all.sh [имена]
cd "$(dirname "$0")"; mkdir -p "$OUT"; [ $# = 0 ] && set -- $(for a in rus greece india europe; do for t in P N B R Q K; do echo $a$t; done; done)
printf '%s\n' "$@" | xargs -P4 -n1 sh -c '$PY export.py $OUT $0 2>&1 | grep -A14 -E "^OK|^FAIL|^Trace" | grep -v "Fra:"'
$PY -c "import json,os,sys;d=sys.argv[1];f=sorted(x for x in os.listdir(d) if x.endswith('.json'));open('../../models.js','w').write('window.STONE_MODELS={'+','.join(x[:-5]+':'+open(d+'/'+x).read() for x in f)+'}');print(len(f),'фигур')" $OUT; ls -la ../../models.js
