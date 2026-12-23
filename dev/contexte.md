# Paperclips — contexte

*Maintainer's working notes, in French (knowledge, decisions, state, pitfalls). The open items are in `dev/AVANCEMENT.md`.*

Bot de conseil et de clics automatiques pour Universal Paperclips (Frank Lantz, https://www.decisionproblem.com/paperclips/index2.html), pour son mainteneur. Mis à jour le 10/12/2026.

## Savoir

- Code du jeu, mécanismes et formules (prix, demande, fil, tournois, quantique, investissements, sondes) : jeu téléchargé par `game/fetch.sh`, version fixée par `game/checksums.sha256` (01/12) ; vérifié 01/12/2026
- Bots existants (paperclips-pilot, marclitchfield/paperclips-auto, metanomial, joffrey-bion, masonelmore, mmalahe/upb) : comparatif et verdicts : `dev/etudes/bots-existants.md` (01/12) ; vérifié 01/12/2026
- Ressources autour du jeu (routes de speedrun, tableur de JJ, TAS de Hoffmann, agent PCIA, formules teemo.dev, diff 2017 → v3, graphe sleepymurph, communautés) : `dev/etudes/ressources-du-jeu.md` (01/12) ; vérifié 01/12/2026
- Temps mesurés des bots (étalon, phases, réglages essayés) : `dev/mesures.md` (01/12) ; vérifié 01/12/2026
- Simulateur hors navigateur, page factice, parité avec jsdom : `sim/sim.js`, `sim/lightdom.js`, `sim/parity.js` (01/12) ; vérifié 01/12/2026

## Décisions

- 01/12/2026, décision du mainteneur : un même outil fait Conseil et Auto ; chaque module (prix, fil, production, calcul, projets, tournois, investissements, Terre, essaim, sondes, combat, fin) a trois positions : Arrêt / Conseil / Auto.
- 01/12/2026, décision du mainteneur : les fonctions de triche du jeu sont permises. Usage retenu : déblocage ciblé — le bot joue normalement et ne triche que pour franchir les attentes longues, chaque usage affiché dans le panneau, réglable par module. Les triches servent aussi aux tests (atteindre une phase vite).
- 01/12/2026, Claude : forme d'exécution dans le navigateur, un script utilisateur Tampermonkey qui lit les variables globales du jeu et clique ses boutons (même forme que Taxe au Giga).
- 01/12/2026, Claude : le jeu n'est pas redistribué dans le dépôt ; il se télécharge et se contrôle par empreinte, ce qui signale aussi une mise à jour du jeu en ligne.
- 01/12/2026, décision du mainteneur : dépôt GitHub public `actarus314/paperclip` (transféré depuis dans l'organisation : `bowler-hats/paperclip`, note du 10/12), licence MIT, objets git en SHA-1 (SHA-256 en Preview chez GitHub, sans gain ici, `passation.sh` suppose 40 caractères).
- 01/12/2026, décision du mainteneur : dépôt public, donc tout en anglais (code, commentaires, noms de fichiers, README, `CLAUDE.md`, messages de commit) sauf `dev/`, en français avec un en-tête anglais, comme actarus314/awesome-lego. Les commits antérieurs, en français, ne sont pas réécrits. Complétée le 24/12/2026 (règle commune, PC-38) : le détail des corps de PR est en français, après quatre lignes anglaises.
- 01/12/2026, décision du mainteneur : mises à jour des dépendances par Renovate, pas par Dependabot ; les alertes de vulnérabilité de GitHub restent actives, Renovate s'en sert pour ses demandes de sécurité.
- 01/12/2026, décision du mainteneur : Claude Code (mode projet par coordinateur) lit les skills de claude.ai mais pas la mémoire du compte ni les conversations ; tout ce dont le projet a besoin vit dans le dépôt, la mémoire du projet ou les machines du mainteneur. Les mesures brutes et les instantanés sont versés dans `dev/mesures/`.
- 01/12/2026, décision du mainteneur : Claude Code reste sur le Mac (M1 Pro, 10 cœurs) ; seuls des calculs précis et ciblés partent sur le NUC (i9-13900K, 24 cœurs, 32 fils, 62 Go) par SSH, dans des conteneurs Docker éphémères, sans rien installer côté Claude sur le NUC ni y mettre d'identifiant GitHub. Le portable, bruyant et en veille sous charge longue, ne fait que les calculs courts. Mise en route : lot N1.
- 01/12/2026, Claude : étalon fixe de la qualité du pilote = nombre de ticks de jeu jusqu'à la fin, mesuré à graine fixe dans le simulateur, compté séparément avec et sans triche.
- 10/12/2026, décision du mainteneur (règles communes de l'organisation, plan de pose 0.2) : toute modification passe par une PR fusionnée par squash ; une session fusionne elle-même au vert de `check` et après relecture neuve, sauf une PR sensible (capacité ajoutée : droit d'écriture, secret, environnement…), qui attend le mot du mainteneur la nommant. Règle écrite dans `CLAUDE.md`.
- 10/12/2026, Claude (lot P du plan de pose) : kit commun adopté tel quel ; `renovate.json` = préréglage commun (délai de 3 jours de l'organisation, sans répétition locale : décision du mainteneur du 10/12, tous les dépôts suivent le délai de l'organisation) , et une règle finale qui garde ce que faisait le dépôt avant lui : aucune mise à jour ne fusionne seule (une session fusionne chacune au vert, consigne du lot P) ; le regroupement des actions GitHub de l'ancien `renovate.json` cède la place au groupe hebdomadaire du préréglage ; `check.yml` perd le lancement manuel (le contrôle de version refuse tout autre déclencheur que PR, file de fusion et poussée sur `main`) ; ce qui est livré = `bot/` et la licence (`tools/pret.conf`), `game/` et `sim/` étant le banc d'essai.
- 10/12/2026, Claude (PC-34) : le script utilisateur n'est plus suivi par git ; il se construit à la version de `CHANGELOG.md` et se publie joint à chaque version GitHub, adresses d'installation et de mise à jour vers la dernière version, espace de noms de l'organisation. Raison : une seule source du numéro (changie), et la commande de version ne peut écrire que `.changes/` et `CHANGELOG.md`. Le script n'avait jamais servi dans un vrai navigateur (PC-27) : aucune installation à migrer.

## État

- Simulateur : ≈ 190× le temps réel en phases 1-2, bien moins dans l'espace (animation des batailles) ; hasard à graine fixe ; parité exacte avec jsdom (274 variables, 139 textes affichés, 300 s, conduite par les boutons). Instantanés de partie par la sauvegarde du jeu (`sim/snapshot.js`), fidèles à quelques compteurs près.
- Bot (`bot/core.js`, script utilisateur `bot/paperclip.user.js` construit par `bot/build.js` à la version de `CHANGELOG.md`, joint à chaque version GitHub, Alt+P) : finit la partie sans triche, 30 actions/s : 4:11 (graine 2), 4:43 (graine 1) ; marclitchfield 6:09. Panneau et mode Conseil : pas encore (PC-25). Jamais essayé dans un vrai navigateur (PC-27).
- Intégration continue (`check.yml`, règles communes de l'organisation adoptées le 10/12, lot P) : le job `check`, exigé par le ruleset de l'organisation, réussit seulement si `common` (contrôle commun de `.github` : gitleaks sur tout l'historique, actionlint, zizmor), `version` (version calculée par changie) et `simulator` (parité, script construit, essai du bot 30 min) ont réussi ; les deux premiers sont appelés à une empreinte de `.github` que Renovate avance. Versions : `release.yml` construit le script sans droit et le passe au workflow de version commun, qui étiquette et publie la version GitHub (immuable) avec le script joint. Veille hebdomadaire du jeu en ligne (`watch.yml`), en deux jobs : `watch` lance `game/fetch.sh` sans droit d'écriture, `issue` ouvre le ticket avec le seul droit `issues: write` et n'exécute aucun code du dépôt.

## Pièges

- Phase 2 : seules les usines font des trombones, et les trombones paient tout : la première usine (100 millions) avant tout achat, sinon la partie se fige ; sans fermes, rien ne produit.
- Boutons d'achat groupé (×10, ×100, ×1000) : ils achètent tant que les trombones le permettent, sans réserve, et les prix groupés affichés peuvent être périmés ; le bot calcule le prix lui-même.
- L'exploration spatiale coûte 5 octillions de trombones sur les 6 que contient la Terre : toute dépense de phase 2 doit laisser cette réserve.
- Phase 3 : l'honneur ne s'accumule qu'après « Name the Battles » (225 000 de créativité) ; sans points de combat, les batailles sont perdues et les sondes plafonnent ; une guerre perdue peut tuer toutes les sondes, qui doivent alors être relancées.
- Phase 1 : le clic sur l'ordinateur quantique rapporte même au plafond de mémoire (opérations temporaires) ; une réserve de trésorerie calquée sur le prochain marketing (exponentiel) bloquait tout investissement.

- Un fil du projet claude.ai lancé sur une machine du mainteneur (Remote Control) part avec les instructions du projet mais sans ses fichiers de mémoire (doc Claude Code, lue le 01/12/2026) : rien de nécessaire ne doit vivre seulement dans la mémoire du projet.
- Réglages du dépôt GitHub : le relais git de la session les lit mais refuse de les écrire ; ils se font dans le Chrome du mainteneur, et une règle de dépôt demande sa passkey (01/12/2026).

- Le jeu lit des éléments de la page comme variables globales (accès nommé du navigateur, par exemple `btnLowerProbeHaz`) : la page factice le reproduit (`sim/lightdom.js`).
- Plusieurs attributs `id` de `index2.html` ne sont pas entre guillemets.
- Une exception dans la boucle principale du jeu saute la suite du tick sans arrêter le jeu : une erreur muette fausse la partie ; le simulateur les relève dans `errors`.
- `cheatHypno` ne fait que clignoter le bandeau « Release » ; le passage en phase 2 est l'effet d'un projet (`projects.js` ligne 729 dans la version étudiée), l'entrée dans l'espace aussi (ligne 1128).
- L'animation du combat (`combat.js`, minuterie de 16 ms) tourne toute la partie ; le simulateur la saute tant que `spaceFlag` vaut 0.
- Un onglet caché est bridé par le navigateur (minuteries une fois par seconde, une fois par minute après 5 minutes) et le jeu avance par ticks : onglet caché = jeu ralenti.
