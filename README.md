# Nihao

Une aide pour réviser le mandarin, en français, pour grands débutants : les tons à l'oreille et les mots du HSK 1 (300) et du HSK 2 (200 entrées).

- **Le pinyin** : les tons, les sons qui piègent les francophones et la dictée, en six niveaux de plus en plus difficiles.
- **Cahier de hanzi** : 292 caractères (tous ceux des mots du HSK 1) expliqués par leurs briques, 18 clés, tracé au doigt guidé, trait par trait.
- **Déchiffrer les caractères** : neuf jeux (sens, assembler, décomposer, écoute…).
- **Textes à lire** : douze petits textes aux mots cliquables, avec des questions.
- **Écouter et répéter** : chaque phrase est lue, puis la page laisse le temps de la redire.
- **Révision minutée** : on choisit 5, 10, 15, 20 ou 30 minutes, la page propose des questions jusqu’à la fin.
- **Jouer** : la maison de thé et le jeu des tons (`rue/` renvoie ici).
- **La maison de thé** (`the/`) : un jeu d’écoute en huit niveaux : quantités, changements d’avis, devinettes, monnaie à rendre, et un rythme qui accélère quand on réussit.
- **Fiches à écrire** (dossier `fiches/`) : une fiche PDF A4 par leçon et un cahier complet, avec ordre des traits, cases, exercices et corrigé, refaites par `outils/fiches.sh`.
- **Pages d’écriture** : depuis chaque leçon, un PDF à imprimer avec ses caractères à tracer, ses mots à écrire de mémoire et des phrases à recopier ; aussi un cahier par niveau et des cases vides. Le navigateur le fabrique lui-même (`pagesEcriture` dans `index.html`), il n’y a rien à refaire quand on ajoute une leçon.
- **Examen blanc** : HSK 1 (40 questions, sur 200), HSK 2 (60 questions avec une partie écriture, sur 300), HSK 3 et HSK 4 (70 questions, sur 300), HSK 5 (80 questions, sur 300), HSK 6 (90 questions, sur 300), HSK 7 à 9 (90 questions, sur 300, sans la traduction ni l’oral du vrai examen), tirés au hasard, minutés et notés, ou partie par partie avec correction. Les banques de questions sont les blocs `exam`, `exam2` et `exam` des fichiers de `niveaux/`, la forme de chaque examen est dans `EXAMENS`.
- **Mes difficultés** : ce qui est raté (mots, caractères, tons, sons) se retrouve dans une série à part.
- **Les niveaux du HSK** : le niveau choisi décide des mots nouveaux proposés ; la progression est gardée quand on en change.
- **Leçons, mots et jeu des tons** : 29 leçons guidées pour le HSK 1, 17 pour le HSK 2, 30 pour le HSK 3, 64 pour le HSK 4, 55 pour le HSK 5, 80 pour le HSK 6 et 210 pour le HSK 7 à 9 (règle, phrase découpée mot à mot, pourquoi, erreurs à éviter, exercices, fiche à relire), des mots à choisir par thème, une révision qui s’adapte à ce qui est retenu.

Les mots et les caractères reviennent après 1, 3, 7, 14, 30 puis 90 jours ; chaque étage de la tour est un mot ou un caractère dont on s’est souvenu un autre jour.

La page retient la progression dans le navigateur, sans compte.

Pour passer d’un appareil à l’autre, Réglages > « Sauvegarder ma progression » enregistre ou partage un fichier (`nihao-AAAA-MM-JJ.txt`), à ouvrir au même endroit sur l’autre appareil ; un code à copier fait la même chose. Les deux progressions sont réunies (`reunir` dans `index.html`), étoiles de la maison de thé comprises : chaque mot garde l’état de sa dernière révision, et rien n’est effacé.

Aux 300 mots officiels du HSK 1 s’ajoutent 23 mots utiles, rangés à part ; sept d’entre eux font partie du HSK 2 (voir `DEJA` dans `index.html`).

## Ajouter un niveau

Les niveaux 1 et 2 sont dans `index.html`. À partir du HSK 3, chaque niveau a son fichier, `niveaux/3.js`, `niveaux/4.js`… (`7.js` pour les HSK 7 à 9). La page ne le charge que si l’on a ouvert ce niveau.

1. Créer `niveaux/N.js` sur le modèle de `niveaux/3.js` : `LIVRES[N]={…}` avec les blocs `data`, `cours`, `points`, `hanzi`, `exam` (mêmes formats que dans `index.html`) et `comp` (noms des briques), `deja` (mots du niveau déjà rangés plus haut), `notes` (un sens de plus pour ces mots), `near` (mots trop proches pour être proposés ensemble), `gl` (mot à mot), `mesure`.
2. Ajouter le niveau dans `FICHIERS`, en haut des scripts de `index.html`, avec un numéro de version à changer à chaque modification du fichier.
3. Décrire son examen dans `EXAMENS`.
4. Ajouter les leçons **à la fin** de `cours` et de `points` : la progression enregistrée repère une leçon par sa position dans son niveau.
5. Copier les sons dans `sons/` et les traits dans `traits/`.

Si le fichier d’un niveau commencé ne se charge pas, la page prévient et n’enregistre rien, pour ne pas perdre la progression.

## Sources

- Vocabulaire et pinyin : programme officiel du nouveau HSK (HSK 3.0), niveau 1 (300 mots), Center for Language Education and Cooperation, pages 77 à 84 ([PDF](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf)).
- Vocabulaire du HSK 2 : même programme, d’après le paquet npm [hsk3.1-syllabus](https://www.npmjs.com/package/hsk3.1-syllabus) (licence MIT), comparé à `@leonsilicon/hsk3.1` et `hsk30`. Traductions écrites pour cette page.
- Structure de l’examen (parties, durées, barème) : [site officiel des tests de chinois](https://www.chinesetest.cn/HSK/1). Les questions sont écrites pour cette page.
- Sons du dossier `sons/` : [Audio-CMN](https://github.com/hugolpz/audio-cmn/), 2015, Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez, sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Fichiers renommés, contenu inchangé.
- Ordre et sens des traits (dossier `traits/`) : [Make Me a Hanzi](https://github.com/skishore/makemeahanzi), repris sans changement du paquet `hanzi-writer-data` 2.0.1, seuls les noms de fichiers diffèrent ; licence publique Arphic, voir `traits/ARPHICPL.TXT`.

## Le style

Les personnages et le décor viennent de `outils/bande.js` et `outils/ciel.js`. Après un changement, `bash outils/bande.sh` les recopie dans les pages.

L’image de partage (`partage.png`) et l’icône d’écran d’accueil (`icone-180.png`) se refont avec `outils/partage/rendu.py`, lancé par le Python fourni avec Calibre (`calibre-debug -e rendu.py <dossier outils/partage> <dossier de la police Lilita One> <dossier de sortie>`). `cigogne.svg` est l’icône de la page d’accueil https://owlycigogne.github.io/, où mène la cigogne de l’accueil.
