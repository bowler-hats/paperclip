# Paperclips — registre d'avancement

*Maintainer's working notes, in French: what is left to do, check, decide or watch.*

Seule liste de ce qui reste à faire, à vérifier, à décider ou à surveiller. Une ligne ne disparaît jamais : elle se clôt (`fait`, `abandonné : raison`, `fusionné → ID`). Priorités : P0 sécurité ou perte, P1 fausse un résultat ou une décision, P2 fiabilité, P3 confort, P4 à l'occasion, V veille.

## Carte des fichiers

| Fichier | Rôle |
|---|---|
| `CLAUDE.md` | source : ce qu'est le dépôt, marche de reprise, règles de PR et de fusion |
| `README.md`, `LICENSE` | source : présentation publique (avec les liens du kit vers la politique de sécurité et la note de contribution de l'organisation), licence MIT |
| `.gitignore` | source : le jeu, `node_modules/`, les fichiers `.env` et les outils de passation hors du dépôt |
| `renovate.json` | source : réglages de Renovate (préréglage commun de l'organisation ; seul `minimumReleaseAge` y est répété, pour la garde) |
| `.npmrc` | source : réglages de npm du kit commun (délai de 3 jours, aucun script d'installation, rien depuis git ou une adresse) ; `npm ci` dans `sim/` ne le lit pas (PC-37) |
| `.changie.yaml`, `.changes/`, `CHANGELOG.md` | source : versions calculées par changie (un fragment par PR qui livre) |
| `tools/` | source : `changie.sh` (changie épinglé), `pret.sh` (PR prête, version, fusion) et `pret.conf` (chemins non livrés, contrôles attendus), copies du kit commun |
| `.claude/settings.json` | source : interdits de l'agent en local (lecture des `.env`, poussée forcée), copie du kit |
| `.github/workflows/` | source : contrôle exigé (`check.yml` : contrôle commun, version, simulateur) et veille du jeu en ligne (`watch.yml`) |
| `passation.conf` | source : configuration des outils de passation (`dev/outils/`, copies de la skill outils-versionnement installées à chaque reprise, ignorées par git) |
| `dev/AVANCEMENT-clos.md` | archive : lignes closes du registre |
| `dev/lots/` | détail : cahiers des lots |
| `dev/etudes/` | détail : études (ressources du jeu, bots existants) |
| `dev/mesures.md` | preuve : temps mesurés des bots au simulateur |
| `dev/mesures/` | preuve : journaux bruts, résultats JSON, recherche de réglages, instantanés de partie et script de relevé des mesures |
| `dev/contexte.md` | source : savoir, décisions, état, pièges |
| `dev/AVANCEMENT.md` | source : ce qui reste |
| `game/fetch.sh`, `game/checksums.sha256` | source : version du jeu étudiée |
| `sim/` | source : simulateur, contrôle de parité, banc des bots (`run-bot.js`, `run-pilot.js`), trace (`trace.js`), recherche de réglages (`tune.js`), chronos de phase (`p1time.js`, `p3run.js`), instantanés (`snapshot.js`), anticipation par simulation (`run-mpc.js`) |
| `bot/` | source : le pilote (`core.js`), sa version (`version.json`), le script utilisateur construit (`paperclip.user.js`, par `build.js`) |

## Lots

| Lot | Items | Type et relecture | Fichiers possédés | Prérequis | Statut |
|---|---|---|---|---|---|
| N1 | PC-28 | outillage ; contrôle par commandes (parité, banc, essai de `tools/remote.sh`), relecture du cahier suivant en contexte neuf | `tools/`, `dev/mesures.md`, `dev/mesures/`, `dev/lots/` | le mainteneur : dépôt et gitleaks sur le Mac, sessions locales permises dans Claude Desktop, accès SSH au Docker du NUC (cahier, Prérequis) | préparé : `dev/lots/N1-nuc.md` |

## Lignes

| ID | Prio | Nature | Ligne | Exécutant | Lot | Statut |
|---|---|---|---|---|---|---|
| PC-3 | P1 | simulateur | Parité jsdom / page factice au-delà de la phase 1 (projets, investissements, essaim, sondes, combat), à graine fixe | Claude | — | ouvert |
| PC-4 | P1 | bot | Modules exacts de la phase 1 en Conseil : prix de vente optimal, fil, quantique, tournois (choix au dernier moment), investissements | Claude | — | en partie : prix, quantique, tournoi au dernier moment, investissements faits en Auto ; mode Conseil attend le panneau (PC-25) |
| PC-5 | P2 | bot | Passage de ces modules en Auto, mesurés dans le simulateur | Claude | — | en partie : tous les modules jouent en Auto et sont mesurés (`dev/mesures.md`) ; réglage fin à poursuivre |
| PC-6 | P2 | bot | Phase 1 heuristique : ordre des projets, processeurs/mémoire, marketing, clippers | Claude | — | en partie : projets, processeurs/mémoire par contrainte liante, machines et marketing faits ; phase 1 ≈ 75 min contre ≈ 20 min pour PCIA |
| PC-7 | P2 | bot | Phases 2 et 3 : drones, usines, énergie, essaim, sondes, combat, fin | Claude | — | en partie : phases 2 et 3 jouées jusqu'à la fin ; phase 3 ≈ 2 h 10, l'essentiel en attente d'honneur (PC-22) |
| PC-8 | P2 | bot | Triches ciblées : quand le bot triche (attentes longues), affichage de chaque usage, réglage par module | Claude | — | en partie : module de triches ciblées fait (désactivé par défaut) ; affichage de chaque usage attend le panneau (PC-25) |
| PC-9 | P3 | exécution | Partie réelle sans surveillance : onglet visible, ou navigateur dans un conteneur sur une machine toujours allumée | Claude, le mainteneur | — | ouvert |
| PC-10 | V | veille | Mise à jour du jeu en ligne : `game/fetch.sh` sort en code 2 si une empreinte change | Claude | — | veille |
| PC-12 | P3 | méthode | Règle « dépôt public = tout en anglais sauf `dev/` » écrite seulement dans le `CLAUDE.md` d'awesome-lego et de ce dépôt : la porter dans une skill (passation, paragraphe des dépôts publics, ou audit-depot), dans les sources du dépôt harnais | Claude, le mainteneur publie | — | ouvert : à proposer au mainteneur |
| PC-13 | P3 | méthode | Faits d'outil à porter dans `faits-outils.md` de la skill passation : le relais git des sessions dans le nuage refuse toute écriture de réglages d'un dépôt (« Repository settings writes are not permitted through this proxy »), même avec les droits d'administration ; la création d'une règle de dépôt demande la confirmation passkey du mainteneur | Claude, le mainteneur publie | — | ouvert : avec PC-12 |
| PC-16 | P2 | bot | Forme du script, reprise de Taxe au Giga : poignée `window.__paperclip` (état, `stats()`, journal, fonctions pures exposées aux tests), réglages persistés (`localStorage`) et exportables en profil JSON validé strictement, page d'installation sur GitHub Pages | Claude | — | ouvert |
| PC-17 | P1 | stratégie | Route de départ du pilote : table de route du WR humain (tableur de JJ) et seuils chiffrés (Zurd, Kragnir), chacun mesuré au simulateur ; détail : `dev/etudes/ressources-du-jeu.md` | Claude | — | ouvert |
| PC-18 | P2 | simulateur | Oracle indépendant de formules (teemo.dev) confronté ligne à ligne à `main.js` v3, puis tests de non-régression des changements 2017 → v3 (Momentum, `powMod`, Strategic Attachment, Probe Trust, Threnody) | Claude | — | ouvert |
| PC-19 | P2 | stratégie | Idées du TAS de Hoffmann (chaînes de projets parallèles, échelle processeurs/mémoire, solveur de tournoi, assistants à fréquences distinctes) reprises comme idées seulement : dépôt sans licence, rien n'est copié | Claude | — | ouvert |
| PC-20 | V | veille | Cible chiffrée : agent PCIA 1:10:52 IGT (hasard à graine fixe, code non publié) ; record humain christopho 1:33:42 IGT ; à comparer à nos mesures en ticks | Claude | — | veille |
| PC-21 | P3 | conseil | Graphe de déblocage des projets (sleepymurph, licence CC BY-NC-SA : attribution, pas d'usage commercial) pour le mode Conseil | Claude | — | ouvert |
| PC-22 | P1 | stratégie | Phase 3 : gagner les batailles pour gagner de l'honneur et monter la confiance maximale des sondes (bloquée à 20) ; points de combat, déclenchement, projets d'honneur (Name the Battles, Monument, Glory, Strategic Attachment) | Claude | — | ouvert : mesures en cours (`dev/mesures.md`) |
| PC-23 | P2 | simulateur | La phase 3 est lente au simulateur (animation des batailles toutes les 16 ms, ≈ 10 min de calcul par heure de jeu) : chercher un pas plus grand sans changer l'issue des batailles, contrôlé par parité | Claude | — | ouvert |
| PC-24 | P2 | simulateur | Le saut de l'animation des batailles quand aucune ne tourne (`sim.js`, `sim-jsdom.js`) n'est pas couvert par le contrôle de parité, qui ne joue que le début de partie : parité à contrôler sur une partie entrée dans l'espace | Claude | — | ouvert |
| PC-25 | P2 | bot | Panneau du script utilisateur (mode Conseil et bascules par module), lot d'interface à part : skill `interface-outil` (captures, contrastes, relecture ciblée) | Claude | — | ouvert |
| PC-26 | P2 | stratégie | Anticipation par simulation (`sim/run-mpc.js`) : mesurer le gain sur une partie complète, puis la porter dans le navigateur (simulateur léger dans un worker) pour le mode Conseil | Claude | — | ouvert |
| PC-27 | P2 | bot | Essai du script utilisateur dans un vrai navigateur (Tampermonkey, page officielle), sur une page sans sauvegarde du mainteneur : le jeu sauvegarde dans le navigateur et l'essai écraserait sa partie | Claude, le mainteneur pour l'installation | — | ouvert |
| PC-28 | P2 | outillage | Passage du projet sous Claude Code, calculs longs déportés : les calculs longs (recherche de réglages, parties multi-graines, anticipation par simulation) y survivent aux réponses, ce que la session claude.ai ne permet pas (2 cœurs, tâches de fond arrêtées après la réponse) ; puis ligne de lancement et cahier de lot | le mainteneur (prérequis), puis Claude | N1 | ouvert : Claude Code reste sur le Mac, calculs ciblés envoyés au NUC par SSH dans des conteneurs Docker éphémères (décision du mainteneur, 01/12) ; attend les prérequis du cahier |
| PC-31 | P3 | méthode | Notes publiques de `dev/` (contexte, registre, cahier N1) : elles nomment le mainteneur par son prénom et ses machines, alors que la règle des dépôts publics de l'organisation demande des textes neutres (ni prénom ni machine) ; les neutraliser au fil des retouches, sans réécrire l'historique | Claude | — | ouvert : prénom retiré des fichiers le 10/12 (décision du mainteneur, histoire git inchangée) ; restent les noms de machines |
| PC-32 | P4 | bot | Adresses de l'ancien emplacement du dépôt (compte personnel) restées après son transfert vers l'organisation : `@namespace`, `@downloadURL` et `@updateURL` du script utilisateur (`bot/build.js`) ; GitHub sert encore l'ancienne adresse (200 le 10/12/2026) ; à ajouter une note datée à la décision du 01/12 de `dev/contexte.md` qui nomme l'ancien emplacement | Claude | — | ouvert |
| PC-33 | P2 | dépendances | PR Renovate #6 (rafraîchissement du verrou de `sim/`), verte, ouverte depuis le 07/12 : elle apporte whatwg-url 17.3.1, publiée le 09/12/2026 05:30 UTC, sous le délai de 3 jours des règles communes ; `lockFileMaintenance.minimumReleaseAge: null` (dans le préréglage commun depuis le lot P) fait passer ce délai, que npm ne tient pas dans `sim/` (PC-37) ; `renovate.json` empêche toute fusion seule, la PR attend donc une session | Claude | — | à fusionner après rebase et `check` vert, échéance 12/12/2026 |
| PC-34 | P2 | bot | Version du script utilisateur : une seule source, changie (règle 7 des règles communes). La commande de version (`tools/pret.sh`) n'écrit que `.changes/` et `CHANGELOG.md`, alors que le script construit et suivi (`bot/paperclip.user.js`) porte son `@version`, lu dans `bot/version.json` (0.1.0) ; il faut donc revoir la livraison avant toute PR qui touche `bot/`. Piste : `release.yml` du kit (workflow de version commun, `contents: write`, PR sensible), avec un job sans droit qui construit le script à la version de `CHANGELOG.md` et le joint à la version GitHub (entrée `assets`), les adresses d'installation et de mise à jour vers la dernière version (avec PC-32), une première version au-dessus de 0.1.0 pour que les installations existantes se mettent à jour ; `version.json` retiré. Critère de la règle 7 du lot P (dernière version GitHub `vX.Y.Z`) rempli par cette ligne | Claude ; mot du mainteneur (PR sensible) | — | ouvert |
| PC-35 | P3 | outillage | `tools/pret.conf` n'attend que `check` (`PRET_REQUIRED`), la garde de l'organisation ne tournant pas encore ici : remettre la liste du kit (`check garde juge verrou`) et recopier le bloc `<!-- garde -->` dans `CLAUDE.md` quand la garde arrive (lots 5 et 6 du plan de pose) | Claude | — | ouvert |
| PC-37 | P2 | dépendances | `sim/.npmrc` (copie du `.npmrc` du kit) : npm ne lit que le `.npmrc` du dossier du projet, donc `npm ci` dans `sim/` et le rafraîchissement du verrou par Renovate n'ont pas le délai de 3 jours, alors que le préréglage commun fusionne seul ce rafraîchissement en comptant sur ce délai. Ajouté dans une PR à part, après celle qui pose `tools/pret.conf` (avant, `sim/.npmrc` compte comme livré et demanderait une version) | Claude | — | ouvert |
