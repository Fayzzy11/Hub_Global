# Hub

Tableau de bord personnel sous forme d'application installable : accueil du jour, réseau de projets, marché, cartes d'indices, cours, documents, réseau, briefs, bot, patrimoine.

**Créer ton propre Hub** : voir [INSTALLATION.md](INSTALLATION.md), ou dans l'app Réglages › « Créer ton propre Hub » › « Copier le prompt d'installation » (un prompt à envoyer à Claude, qui guide tout pas à pas).

## Comment c'est construit

- **Ce dépôt (public)** contient uniquement le code de l'application et les données de marché. Aucune donnée personnelle : sans dépôt privé relié, l'app est en mode démonstration avec des données fictives, sans nom.
- **Le profil** (`data/profil.json` du dépôt privé : prénom, école, import d'emploi du temps, dépôt du bot de veille) personnalise l'app une fois le dépôt relié. Il est créé par l'assistant de bienvenue (dépôt neuf) et se modifie dans Réglages › Profil.
- **Les données personnelles** (fiches de projets, contacts, cours, briefs, documents) vivent dans un **dépôt privé séparé**. L'application les lit et les écrit avec un jeton GitHub personnel, saisi une fois par appareil et gardé dans le navigateur.
- Pas de serveur à gérer : un hébergeur de pages statiques sert l'application (Cloudflare Pages derrière Cloudflare Access
  conseillé, ou GitHub Pages), l'API de GitHub sert les données, GitHub Actions met le marché à jour.

## Mise en route

1. **Publier l'application** (au choix) :
   - **Cloudflare Pages** (conseillé, dépôt de l'app privé possible) : projet relié au dépôt, branche `main`, sans
     commande de build, dossier de sortie `/`. Le fichier `_headers` applique les en-têtes de sécurité (CSP,
     X-Frame-Options…). Mettre **Cloudflare Access** devant le domaine pour exiger une connexion.
   - **GitHub Pages** : Settings > Pages > Source « Deploy from a branch », branche `main`, dossier `/ (root)`
     (dépôt public). La CSP s'applique alors par la balise meta de `index.html`.
   Rien n'est lié à une adresse : le dépôt de l'app (pour le robot du marché) se règle dans le profil
   (`depot_app` de `data/profil.json`).
2. **Autoriser le robot du marché** : Settings > Actions > General > Workflow permissions > « Read and write permissions ».
   Puis onglet Actions > « Mise à jour du marché » > Run workflow pour un premier passage.
3. **Créer un dépôt privé** pour les données, par exemple `Hub_data`.
4. **Créer un jeton** : github.com/settings/personal-access-tokens/new (jeton « fine-grained »).
   Repository access : « Only select repositories », le dépôt privé. Permissions : `Contents` en lecture et écriture.
5. **Connecter l'application** : Réglages > Dépôt privé, coller le jeton, choisir un code de protection. Sur un dépôt neuf, l'assistant de bienvenue crée le profil.
6. **Installer** : bouton « Installer » du navigateur (PC, Android) ou Partager > « Sur l'écran d'accueil » (iPhone).

## L'interface

- **Une seule app, sur iPhone et sur ordinateur** : mêmes écrans, mêmes données. Sur téléphone, cinq boutons en bas (Accueil, Calendrier, « + », Marché, Tout) et des feuilles qui montent du bas ; sur ordinateur, une barre à gauche et des panneaux à droite.
- **Accueil** : la prochaine chose à faire, puis les suivantes, les offres du matin, ce qui arrive, et des blocs de marché au choix (« Choisir mes blocs »).
- **« + »** : écris une phrase (« Déjeuner jeudi 12h30 »), l'app en fait un rendez-vous ; elle sait aussi ajouter une note, un contact ou un PDF.
- **Tout** mène aux autres écrans : Briefs, Réseau, Offres, Patrimoine, Documents, Mes sites, Réglages. **Chercher** cherche partout à la fois.
- **Ouverture** : l'app s'ouvre avec la copie chiffrée de l'appareil, puis se met à jour toute seule. Ce que tu saisis pendant ce temps est gardé.
- **Vues d'avant** : Univers, Agent et Cours gardent leur affichage d'origine, dans une page de la nouvelle interface. L'ancien affichage complet reste disponible avec `?ancien` à la fin de l'adresse ; il prend aussi la place si la nouvelle interface ne démarre pas.

### Ce que chaque écran sait faire

- **Calendrier** : semaine en blocs, jour et mois. On glisse un bloc pour le déplacer ; une répétition se modifie pour une séance, les suivantes ou toutes ; les jours fériés français sont calculés. Dates couvertes : environ six mois en arrière et un an en avant.
- **Avant un appel** : la fiche rassemble le parcours de la personne, sa société (et son cours si elle est cotée), tes notes, tes questions et les derniers échanges. Elle s'ouvre depuis le contact ou depuis l'événement qui porte son nom.
- **Réseau** : les actions du jour écrites par Claude, les messages prêts à copier, les relances à venir, et l'annuaire de A à Z avec recherche. Chaque geste ajoute une ligne au journal que Claude relit.
- **Offres** : rangées par importance et par couleur de métier, triées une par une (glisser à gauche pour écarter, à droite pour garder), avec les contacts dans la même société. « Actualiser » relit la liste, « Lancer le robot » demande un passage.
- **Marché** : un onglet par classe d'actifs, une recherche, « Mes valeurs » (étoiles) et les blocs choisis pour l'Accueil.
- **Briefs** : bibliothèque par mois, recherche dans les articles (un mot français trouve aussi son équivalent anglais), lecture en pages ou en texte, reprise où tu en étais. L'app prépare elle-même l'index des articles (`data/briefs-articles.json`), un PDF à la fois.
- **Documents** : dossiers du dépôt privé, ajout, déplacement, nouveau nom, suppression avec « Annuler ». Le dossier « À trier » se range document par document, avec des dossiers proposés d'après le nom.
- **Patrimoine** : synthèse, budget, comptes et placements, même coffre chiffré qu'avant. Une saisie est d'abord gardée chiffrée sur l'appareil, puis envoyée.

### Où est le code

```
interface/ui/NN-*.js      les écrans (dans l'ordre des numéros), enfermés dans un Shadow DOM : rien ne déborde sur le reste
interface/pont/NN-*.js    le pont avec les données : ce que chaque écran lit, et comment chaque geste s'enregistre
interface/style/*.css     les styles
interface.js              le fichier servi, fabriqué par la commande ci-dessous (ne pas le modifier à la main)
app.js                    connexion, chiffrement, synchronisation et vues d'avant
```

Après une modification dans `interface/` : `python3 scripts/assembler.py`, puis augmenter le même numéro dans `sw.js` (`V`) et dans `index.html` (`?v=…`).

## Univers 3D : le réseau de neurones

- La vue Univers montre le hub comme un réseau de neurones : chaque fiche est un neurone qui porte son logo, l'agent global est au centre, et les branches relient les fiches liées entre elles. Plus une fiche est récente, plus son neurone est gros.
- Tout est calculé dans le navigateur avec three.js (embarqué dans `assets/lib/`) : aucune image ni modèle à télécharger pour cette vue.
- Réglages > Décor de l'univers 3D permet de revenir au quartier de La Défense. Réglages > Qualité de la 3D : « Allégée » pour les appareils modestes, « Toujours en liste » pour désactiver la 3D.

## Networking du jour

- Chaque matin en semaine, une routine Claude dépose la checklist du jour dans le dépôt privé (`entrees/networking/`) ; un robot GitHub Actions du dépôt privé la fusionne dans `data/networking.json` (clé `jour`), avec l'état du tracker (contacts, statuts, échéances, compteurs).
- Accueil : une carte compacte montre les actions du jour, cochables, avec un bouton Claude qui ouvre la discussion networking du jour. Sur téléphone, la carte est repliée : touche-la pour la déplier.
- Vue Réseau : le détail de chaque action, les messages prêts à copier-coller (bouton Copier), les compteurs, les jours précédents et l'accès aux documents du tracker (`documents/networking/`).
- Ce que tu coches ou modifies dans l'app est gardé et repris par Claude au passage suivant (journal des modifications) ; la page Checklist réseau et le tracker du projet Claude restent la référence.
- **Annuaire** (Réseau > Annuaire) : tous les contacts, ceux du tracker et les relations LinkedIn, une fiche par personne, avec recherche (nom, entreprise, poste, école, certification), filtres (suivis, vivier, LinkedIn seulement) et tris. La fiche montre le parcours (poste actuel, postes précédents, école, certifications : remplis par la checklist du matin quand l'information apparaît, complétables dans la fiche), le suivi, l'historique (actions de toutes les checklists, événements et messages LinkedIn) et les calls (notes de call, transcripts à déposer dans la fiche : texte, Markdown, VTT ou PDF, rangés dans `documents/networking/calls/<contact>/` du dépôt privé). Tes ajouts sont dans `data/annuaire.json` du dépôt privé, séparés de ce qu'écrit Claude.
- Le script `scripts/hub_sync.py` du dépôt privé fait la conversion (tracker vers `networking.json` et documents).

## Calendrier

- La vue Calendrier permet d'ajouter, modifier et supprimer des événements directement dans l'app. Ils sont enregistrés dans le dépôt privé (`data/calendrier.json`, créé au premier enregistrement).
- Trois affichages : jour, semaine (grille horaire) et mois. Un clic dans une colonne crée un événement à cette heure.
- « Importer un emploi du temps SKEMA » (si le profil le demande) : colle le texte de la page My Calendar, les séances sont ajoutées sans doublon.
- Chaque événement a une catégorie (couleur et pictogramme, modifiables), un rappel et une répétition éventuelle. Les examens de la base de cours et les relances du carnet réseau s'affichent automatiquement.
- Rappels : une app sans serveur ne peut pas notifier quand elle est fermée. Le bouton « Ajouter à mon agenda » envoie l'événement et son alarme dans l'agenda du téléphone ou de l'ordinateur (fichier `.ics`), qui se charge de la notification. Rien n'est publié dans le dépôt public.

## Quartier 3D (décor optionnel)

- Le quartier s'affiche avec three.js (embarqué dans `assets/lib/`, aucune dépendance à un serveur tiers).
- Les tours, la Grande Arche et le décor sont des modèles réalisés dans Blender, exportés en GLB compressé (`assets/modeles/`, 3,5 Mo au total). Chaque silhouette de tour existe en trois hauteurs : plus la fiche est récente, plus la tour est haute.
- Les scripts qui génèrent ces modèles sont dans `modelisation/`. Pour les régénérer : Python 3.11, `pip install bpy==5.0.1`, puis `python exporter_tours.py` et `python exporter_decor.py` (les fichiers sortent dans `modelisation/modeles/`, à recopier dans `assets/modeles/`).
- En qualité « Allégée », le quartier devient une ville simplifiée dessinée par le code.
- Licences : three.js (MIT, voir `assets/lib/LICENCE-three.txt`), décodeur Draco (Apache 2.0, Google).

## Marché

### Dans l'application
- **Vue d'ensemble** : bandeau des chiffres clés, favoris, actions dans le monde (variations sur 1 jour, 1 semaine, 1 mois, 3 mois, depuis janvier, 1 an), plus fortes hausses et baisses, secteurs américains et européens, styles et facteurs, courbes des taux américaine et zone euro (aujourd'hui et il y a un mois, pentes 2-10 ans), devises, matières premières, volatilité et crypto, obligations et crédit.
- **Equity** : valeurs individuelles du CAC 40, de l'Euro Stoxx 50 et des 40 plus grandes valeurs américaines, avec un an d'historique. Pour l'univers choisi : niveau de l'indice, nombre de valeurs en hausse, moyenne équipondérée et médiane (comparées à l'indice), meilleure et moins bonne valeur, plus fortes hausses et baisses, classement des secteurs (moyenne équipondérée, avec la meilleure et la moins bonne valeur de chacun), carte du jour et tableau de toutes les valeurs, classées selon la période choisie. Une fiche par valeur (graphique, performances, plus haut et plus bas sur un an). « Personnaliser » en fait une page modifiable.
- **Fixed income** : taux souverains du G7, de l'Espagne, du Portugal, de la Suisse, de l'Australie et de la Chine (2, 5, 10 et 30 ans, avec leur variation sur la période choisie, l'écart au Bund et la pente 2-10 ans), courbes des taux par pays superposables (un seul pays : aujourd'hui et il y a un mois), écarts à 10 ans contre l'Allemagne et pentes 2-10 et 10-30 ans, taux à 10 ans du G7 sur un an, taux directeurs (Fed, BCE, Banque d'Angleterre, Banque du Japon, Banque du Canada), spreads de crédit (ICE BofA), points morts d'inflation et taux réels américains, €STR et courbe AAA de la BCE, ETF obligataires. « Personnaliser » en fait une page modifiable.
- **Mes pages** : pages composées à la main, comme un écran de terminal. Panneaux au choix : bandeau, liste, tableau des performances, graphique (comparaison en base 100), classement en barres, plus fortes variations, courbes des taux, carte de marché, emprunts d'État, courbes par pays, écarts et pentes. Favoris et pages sont enregistrés dans le dépôt privé (`data/marche-perso.json`) et suivent sur tous les appareils.
- **Fiche d'une valeur** (clic sur une valeur ou recherche) : graphique avec curseur, performances, plus haut et plus bas sur un an, étoile des favoris, ajout à une page.
- **Cartes** et **Tableau** : cartes de marché par indice (dont une carte des grandes valeurs de la zone euro) et tableau complet, colonnes au choix.

### Le robot
- `config/tickers.json` : valeurs suivies (symboles Yahoo Finance), classées par catégorie. Clés facultatives : `secours`, `court` (nom court), `source` (`tresor`, `bce`, `fred`, `boe`, `boc` ou `boj` pour les séries officielles, avec `colonne` ou `serie`).
- `config/actions.json` : univers de la partie Equity (indice de référence, carte de marché, valeurs avec leur secteur). Compositions vérifiées le 07/12/2026 : à mettre à jour après chaque révision des indices (CAC 40 : mars, juin, septembre, décembre ; Euro Stoxx 50 : septembre).
- `config/taux.json` : pays et maturités de la partie Fixed income (symboles CNBC, maturités du tableau et des courbes, source officielle de secours de chaque pays).
- `config/indices.json` : composition des cartes par indice, avec des poids indicatifs.
- `scripts/update_market.py` : écrit `data/market.json` (environ un an de clôtures par valeur, en format compact, et les courbes des taux, dont celles de chaque pays) et `data/heatmap.json`. Sources : Yahoo Finance (différé d'environ 15 minutes) ; CNBC pour les taux souverains par pays (différé, non officiel ; si un taux ne répond pas, la source officielle prend le relais : Trésor américain, Bundesbank, Banque d'Angleterre, ministère des Finances du Japon, Banque du Canada) ; Trésor américain, BCE, FRED (Fed de Saint-Louis), Banque d'Angleterre, Banque du Japon et Banque du Canada (publiés une fois par jour ouvré). Tests : `python3 scripts/test_update_market.py` et `python3 scripts/test_fixed_income.py` (hors ligne).
- `.github/workflows/update.yml` : un passage par heure en semaine. **GitHub lance très mal ces passages programmés** (souvent avec des heures de retard, parfois jamais) : c'est pourquoi l'application peut relancer le robot elle-même.
- **Relance depuis l'application** : crée un jeton « fine-grained » limité à ce dépôt, avec la seule permission `Actions : Read and write`, et colle-le dans Réglages > Robot du marché (une fois par appareil). L'application relance alors le robot avec le bouton « Actualiser » et toute seule à l'ouverture quand les cours ont plus d'une heure (en semaine, de 8 h à 23 h, au plus une fois par demi-heure). Ce jeton ne peut ni lire ni modifier les données ou le code.
- **Message Discord** (facultatif) : ajoute le secret `DISCORD_WEBHOOK_URL` (Settings > Secrets and variables > Actions > New repository secret) avec l'adresse d'un webhook de ton salon. Le robot envoie alors un résumé par tranche de la journée (matin, midi, après-midi, soir) et à chaque lancement à la main. Les valeurs citées se règlent avec la clé `notification` de `config/tickers.json`.

Les cours sont différés et non garantis. Les fichiers livrés au départ sont des exemples fictifs, signalés dans l'interface, remplacés au premier passage du robot.

## Bibliothèque : recherche dans le texte des briefs

- À l'envoi d'un PDF (bouton « Ajouter le PDF du jour » ou dépôt de plusieurs PDF), l'application lit son texte dans le navigateur avec pdf.js (embarqué dans `assets/lib/`, licence Apache 2.0) et le range dans `data/briefs-texte.json` du dépôt privé. Le résumé (« The big picture ») et les sociétés citées sont remplis au passage.
- La recherche lit ce texte : taper « nvidia » montre les briefs qui en parlent, avec le nombre de mentions et les passages surlignés. Les sociétés des cartes de marché sont reconnues par leur nom et par leur symbole (« nvidia » et « NVDA »).
- Un bandeau propose de lire le texte des PDF déposés avant cette fonction. Les PDF scannés (images sans texte) ne sont pas lisibles.

## Cours : documents en dossiers

- Chaque cours a deux onglets : **Documents** (l'arborescence de `documents/cours/<cours>/`, dossiers et fichiers, recherche, « Déposer ici », « Nouveau dossier ») et **Infos et notes**.
- Le bouton ⋯ d'un fichier ou d'un dossier permet de le **déplacer** (vers un autre dossier, un autre cours ou `à trier`), de le **renommer** ou de le supprimer. Un déplacement est un seul enregistrement, et la base de cours suit. Rien n'est rangé automatiquement : c'est toi qui décides.
- Le même menu ⋯ existe dans la vue Documents.
- Les PDF s'ouvrent dans une visionneuse (pdf.js) : toutes les pages, aussi sur iPhone, avec zoom par boutons, Ctrl + molette, touches + et −, ou pincement à deux doigts.

## Mes sites

- La vue **Mes sites** montre en grand les fiches de type « site » : logo, adresse, boutons « Ouvrir le site », « Code source » et « Voir la fiche ». Un site s'ajoute avec « Ajouter un site » (fiche de type « site ») ; liens et logo se modifient dans la fiche.
- Le profil (`data/profil.json`) peut masquer des vues sur tous les appareils : `"vues_masquees": ["cours"]`. C'est appliqué une fois par appareil (on peut réafficher la vue dans Réglages › Vues) ; dans la barre du téléphone, la vue masquée laisse sa place à « Mes sites ».

- **Image du site** : si le logo est `assets/logos/<nom>.png`, l'app cherche une capture `assets/logos/<nom>-apercu.jpg` (1080 × 675) à côté. Sans elle, le logo ou l'initiale s'affiche. Ces images sont publiques : seulement pour des sites en ligne.

## Offres d'emploi (bot de veille)

- L'onglet **Offres** lit en direct les offres trouvées par un bot de veille (son dépôt GitHub, indiqué dans le profil ou dans une fiche de type « bot », fichier `data/jobs.json`) : filtres ville, contrat, fonction, recherche, nouvelles depuis ta dernière visite, contacts du carnet réseau dans la même société.
- Mêmes couleurs que les messages du bot sur Discord : bleu pour Gestion / PM, vert pour Analyste, orange pour Risk, gris pour Middle office. Le badge « ★ Pour toi » marque les stages en gestion ou en analyse ; ils passent en tête de chaque journée (puis les offres avec 2027 dans le titre, puis Paris avant Genève). Le filtre « ★ Pour toi » ne garde qu'elles ; « Par date » rétablit l'ordre chronologique.
- Ton suivi (intéressé, candidaté, écarté, notes) est gardé dans `data/offres.json` du dépôt privé du hub. Le hub ne modifie jamais le bot.
- **Accès** : ajouter le dépôt du bot au jeton « Hub robot » avec `Contents : Read-only` (lecture des offres) et `Actions : Read and write` (bouton « Lancer la veille »).

## Langue

- Réglages › Apparence › **Langue de l'application** : français, anglais, italien ou chinois simplifié. L'interface, les dates et les nombres suivent ; tes données (titres, notes, contacts, offres) restent telles quelles.
- L'app est écrite en français ; dans une autre langue, chaque texte affiché est remplacé au vol d'après un dictionnaire, des modèles avec nombres, quelques motifs et des sens selon la vue. L'anglais est dans `app.js` (`TRAD_EN`, `TRAD_EN_NUM`, `TRAD_EN_CTX`) ; l'italien et le chinois sont dans `i18n/it.js` et `i18n/zh.js`, chargés seulement quand la langue est choisie. Les textes de la nouvelle interface sont à part, dans `i18n/neuf-en.js`, `neuf-it.js` et `neuf-zh.js` (même principe, chargés eux aussi à la demande). Un texte absent du dictionnaire reste en français : l'ajouter au dictionnaire suffit.
- La toute première ouverture dans une nouvelle langue demande la connexion (le fichier de la langue est ensuite gardé pour le hors-ligne) ; sans elle, l'app s'affiche en français.

## Pavé numérique (téléphone)

- Sur écran tactile, le code de déverrouillage et le code patrimoine se tapent sur un pavé à grosses touches. « Clavier (ABC) » repasse au clavier normal si le code contient des lettres ; le choix est retenu sur l'appareil.

## Patrimoine (chiffré)

- Comptes, budget du mois (catégories automatiques d'après le libellé, corrigeables, avec des règles que tu crées en un geste) et portefeuille.
- **Imports** lus dans le navigateur : relevé bancaire **CSV** (colonnes reconnues d'après leur nom, vérifiables) ou **OFX**, relevé d'activité **Interactive Brokers** (CSV en anglais : positions ouvertes, liquidités, valeur nette). Glisse le fichier sur la page Patrimoine : il n'est envoyé nulle part. Les doublons sont écartés.
- `data/patrimoine.json` est **chiffré (AES-256-GCM, clé dérivée du code par PBKDF2, 600 000 itérations)** avant d'aller dans le dépôt privé. Le code n'est enregistré nulle part : s'il est perdu, il faut réimporter les relevés. Aucun numéro de compte ni IBAN n'est gardé.
- Les montants en devises sont convertis avec les cours du Marché (EURUSD=X, etc.). Bouton « Masquer les montants » pour l'écran en public.

## Déposer beaucoup de fichiers

Glisse des fichiers ou des dossiers entiers n'importe où dans la fenêtre (ou utilise « Ajouter des fichiers » / « Ajouter un dossier entier »). Une fenêtre propose une place pour chaque fichier d'après son nom et son dossier : brief (PDF daté), cours, projet, dossier courant, sinon `documents/à trier`. Tu corriges si besoin, puis tout part en un seul enregistrement. Ce rangement suit des règles simples, sans IA. Limite : 50 Mo par fichier.

## Organisation du dépôt privé

```
data/profil.json          profil : prénom, école, import d'emploi du temps, dépôts liés
data/projects.json        fiches de contexte (projets, sites, outils, bot)
data/networking.json      contacts, checklist du jour, compteurs et modèles de messages (écrit par la routine Claude)
documents/networking/     documents du tracker networking (checklists, état des contacts, fichiers du projet Claude)
scripts/hub_sync.py       conversion du tracker vers l'app (utilisé par Claude et par le robot)
entrees/                  fichiers déposés par les routines Claude, appliqués par les robots GitHub Actions
data/courses.json         base de cours
data/morning-brief.json   index des briefs
data/briefs-texte.json    texte des briefs, pour la recherche
data/briefs-articles.json titres, pages et petites couvertures des briefs, préparés par l'app (se refait tout seul)
data/calendrier.json      événements du calendrier
data/annuaire.json        tes ajouts à l'annuaire (parcours, notes et questions d'appel, coordonnées)
data/linkedin.json        relations, messages et offres LinkedIn (écrit par la routine Claude)
data/marche-perso.json    favoris, blocs de l'Accueil et pages du Marché
data/offres.json          suivi des offres d'emploi (intéressé, candidaté, écarté, notes)
data/patrimoine.json      comptes, opérations et positions, chiffrés avec ton code patrimoine
documents/briefs/         PDF des briefs envoyés par « Ajouter le PDF du jour » (AAAA-MM-JJ.pdf)
pdf/                      PDF des briefs ajoutés à la main (ancien emplacement)
documents/cours/<cours>/   fichiers d'un cours
documents/projets/<fiche>/ fichiers d'un projet (bouton « Documents du projet » de la fiche)
documents/à trier/        fichiers sans place reconnue
documents/                tous les autres fichiers, par dossier
```

## Limites à connaître

- 50 Mo par fichier envoyé depuis l'application ; GitHub recommande de garder un dépôt sous 1 Go.
- En cas de perte d'un appareil : supprimer le jeton sur GitHub coupe l'accès partout.

## Sécurité

- Le jeton GitHub est chiffré sur l'appareil (AES-GCM 256, clé PBKDF2-SHA256 600 000 itérations) avec un code
  obligatoire d'au moins 12 caractères, pas seulement des chiffres. Un ancien code plus court est remplacé à la
  prochaine ouverture.
- La copie des données gardée pour l'usage hors ligne et les modifications pas encore envoyées sont chiffrées avec
  une clé dérivée du même code (sel propre à l'appareil). Les anciennes copies en clair sont effacées.
- L'app se verrouille après 15 minutes sans activité (réglable : 5, 15, 30 ou 60) ou à la demande (Réglages) :
  jeton, clés et données en mémoire sont oubliés.
- L'app ne garde jamais le code. Après un déverrouillage, le navigateur propose de le retenir dans son gestionnaire
  de mots de passe ; à l'écran de verrouillage, il est prérempli (Chrome et Edge) et un clic sur « Déverrouiller »
  reste nécessaire.
- « Actualiser » (bas de la barre de gauche ; menu « Plus » sur téléphone) relit les données sans recharger la
  page, donc sans reverrouiller l'app. Un jeu qui a des modifications en attente d'envoi n'est pas relu.
- Aucun script en ligne : tout le code est dans `app.js` et `assets/`, ce qui permet une CSP stricte
  (`script-src 'self'`). Les liens venus des données n'acceptent que http, https et mailto.
- pdf.js 4.10.38 (corrige CVE-2024-4367), appelé avec `isEvalSupported: false`.
