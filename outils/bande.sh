#!/usr/bin/env bash
# Recopie les personnages et le décor dans les pages (à lancer depuis la racine du dépôt après un changement).
set -e
for f in index.html the/index.html rue/index.html; do
  perl -0777 -i -pe 'BEGIN{for(["BANDE","outils/bande.js"],["CIEL","outils/ciel.js"]){open my $h,"<:raw",$_->[1] or die;local $/;($t{$_->[0]}=<$h>)=~s/\s+$//}} for my $k(keys %t){s{/\*$k\b.*?/\*FIN $k\*/}{$t{$k}}s}' "$f"
done
echo "pages à jour"
