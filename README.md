# paperclip

An advisor and auto-clicker bot for [Universal Paperclips](https://www.decisionproblem.com/paperclips/index2.html), with an offline simulator used as its benchmark.

- `sim/`: the game runs outside the browser (Node), with a fixed random seed, much faster than real time; `npm run parity` checks it against a full jsdom page.
- `game/fetch.sh`: downloads the game and checks that it has not changed since the studied version.
- `bot/`: the bot (`core.js`) and the build of its userscript. Install: open [the latest release's `paperclip.user.js`](https://github.com/bowler-hats/paperclip/releases/latest/download/paperclip.user.js) with a userscript manager (Tampermonkey, Violentmonkey), then press Alt+P on the game's page; the manager checks the same address for a newer `@version` (not yet tried in a real browser).
- `dev/`: the maintainer's working notes (context, open items), in French.

Universal Paperclips belongs to Frank Lantz; it is neither copied into this repository nor covered by its license. The code of this repository is under the MIT license (`LICENSE`).

Security problems: see the organization's [security policy](https://github.com/bowler-hats/.github/blob/main/SECURITY.md). Contributions: see the organization's [contribution note](https://github.com/bowler-hats/.github/blob/main/CONTRIBUTING.md).
