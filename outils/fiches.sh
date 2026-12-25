#!/bin/bash
# Refait les PDF du dossier fiches/ à partir des leçons de index.html.
# Usage, depuis la racine : bash outils/fiches.sh DOSSIER_TEMPORAIRE [numéros de leçon ou « tout » ; hsk2-1, hsk2-tout… pour le HSK 2]
# Il faut Edge ou Chrome (variable NAV), la police Noto Sans SC et internet.
set -e
T="$1"; shift; L="${*:-$(seq 1 29) tout $(seq -f hsk2-%g 1 17) hsk2-tout}"
NAV="${NAV:-/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe}"
mkdir -p "$T/traits" fiches
# les traits qui ne sont pas déjà dans traits/ : même source, même version
for h in $(perl -CSD -Mutf8 -ne 'for(/([\x{4e00}-\x{9fff}])/g){$s{$_}=1}END{printf "%x\n",ord for sort keys %s}' <(sed -n '/id="cours"/,/<\/script>/p' index.html)); do
  [ -f "$T/traits/$h.json" ] && continue
  if [ -f "traits/$h.json" ]; then cp "traits/$h.json" "$T/traits/"; else
    z=$(perl -e 'printf "%%%02X%%%02X%%%02X",unpack("C*",do{my $c=chr(hex shift);utf8::encode($c);$c})' "$h")
    curl -sf "https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0.1/$z.json" -o "$T/traits/$h.json" || echo "pas de traits : $h"; fi
done
perl -e 'binmode STDOUT;print "const TR={};\n";for(glob("\"$ARGV[0]/traits/*.json\"")){/([0-9a-f]+)\.json/;my $c=$1;open F,$_;local $/;print "TR[String.fromCodePoint(0x$c)]=",<F>,";\n"}' "$T" > "$T/traits.js"
{ cat index.html; echo '<script>'; cat "$T/traits.js"; echo '</script><script>'; cat outils/fiches.js; echo '</script>'; } > "$T/impr.html"
U="file:///$(cygpath -m "$T/impr.html" 2>/dev/null || echo "$T/impr.html")"
for n in $L; do
  case "$n" in hsk*) p="${n%%-*}-";; *) p=;; esac; k="${n#"$p"}"
  if [ "$k" = tout ]; then f="nihao-${p}cahier-complet"; else f=$(printf 'nihao-%slecon-%02d' "$p" "$k"); fi
  o="$PWD/fiches/$f.pdf"; o=$(cygpath -w "$o" 2>/dev/null || echo "$o")
  "$NAV" --headless=new --disable-gpu --no-first-run --user-data-dir="$(cygpath -w "$T/nav" 2>/dev/null || echo "$T/nav")" --virtual-time-budget=20000 --no-pdf-header-footer --print-to-pdf="$o" "$U#$n" >/dev/null 2>&1
  ls -la "fiches/$f.pdf"
done
