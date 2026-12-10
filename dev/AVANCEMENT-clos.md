# Paperclip — lignes closes du registre

*Maintainer's working notes, in French: closed items of `dev/AVANCEMENT.md`.*

Lignes closes de `dev/AVANCEMENT.md`, la plus récente en tête ; un identifiant n'existe qu'une fois sur les deux fichiers.

| ID | Prio | Nature | Ligne | Exécutant | Lot | Statut |
|---|---|---|---|---|---|---|
| PC-1 | P2 | outillage | Dépôt GitHub public (licence MIT, SHA-1) et ses réglages, puis outils de passation (`passation.sh`, `passation.conf`, journal des versions) | Claude ; mainteneur pour la passkey | — | fait 10/12 : dépôt créé et réglé le 01/12 (transféré ensuite à l'organisation) ; outils de passation installés à chaque reprise depuis les skills, ignorés par git (PR #7) |
| PC-29 | P2 | outillage | Préparation aux règles communes de l'organisation (plan de pose de la remise à plat des dépôts, lots 0 et C) : consigne « tout passe par une PR » et règle de fusion dans `CLAUDE.md` (0.2) ; job `check` qui regroupe la CI de PR, pour le ruleset de l'organisation (lot C) ; épinglage relu (0.8 : actions épinglées, aucune image `docker://`, aucun workflow qui écrit une branche) | Claude | — | fait 10/12 : PR #7 |
| PC-15 | P2 | outillage | Intégration continue, reprise des deux dépôts Taxe au Giga (`tests.yml`) : `npm run parity` et les tests du bot à chaque poussée et demande de fusion | Claude | — | fait 01/12/2026 : `.github/workflows/tests.yml` (parité 300 s, actionlint, zizmor) ; tests du bot à y ajouter avec le bot |
| PC-14 | P2 | outillage | Veille du jeu en ligne, reprise du conseiller Taxe au Giga (`.github/workflows/veille.yml`, `dev/veille/`) : un workflow planifié lance `game/fetch.sh` et ouvre un ticket si une empreinte change ; remplace la surveillance à la main de PC-10 | Claude | — | fait 01/12/2026 : `.github/workflows/watch.yml`, hebdomadaire, ticket « game-changed » ; premier passage à lancer à la main pour l'éprouver |
| PC-11 | P2 | dépendances | Demande de Renovate jsdom 24 → 31 (sert seulement au contrôle de parité) : la passer avec `npm run parity` vert | Claude | — | fait 01/12/2026 : jsdom 31.0.1, parité identique (commit fae043f) |
| PC-2 | P1 | mesure | Temps de référence des bots existants (paperclips-pilot, marclitchfield/paperclips-auto) : les faire tourner tels quels, en ticks jusqu'à la fin | Claude | — | fait 01/12/2026 : marclitchfield 6:09:46 (graine 1) ; paperclips-pilot arrêté à 1 h de jeu, trop lent sous jsdom (`dev/mesures.md`) |
