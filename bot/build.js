// Builds the userscript (bot/paperclip.user.js, not tracked by git) from bot/core.js: one source for the
// simulator and the browser. Its version is the one CHANGELOG.md opens on (`## vX.Y.Z (date)`, computed by
// changie), 0.0.0 before the first one. The CI builds it for the smoke test, and the release workflow
// attaches it to each GitHub release. Usage: node bot/build.js
'use strict';
const fs = require('fs');
const path = require('path');

const core = fs.readFileSync(path.join(__dirname, 'core.js'), 'utf8');
const changelog = fs.readFileSync(path.join(__dirname, '..', 'CHANGELOG.md'), 'utf8');
const found = changelog.match(/^## v(\d+\.\d+\.\d+) \(\d{4}-\d{2}-\d{2}\)\s*$/m);
const version = found ? found[1] : '0.0.0';
const header = `// ==UserScript==
// @name         paperclip — Universal Paperclips bot
// @namespace    https://github.com/bowler-hats/paperclip
// @version      ${version}
// @description  Plays Universal Paperclips from the game's own formulas. Alt+P starts or stops it.
// @match        https://www.decisionproblem.com/paperclips/index2.html
// @match        http://www.decisionproblem.com/paperclips/index2.html
// @grant        none
// @run-at       document-idle
// @license      MIT
// @downloadURL  https://github.com/bowler-hats/paperclip/releases/latest/download/paperclip.user.js
// @updateURL    https://github.com/bowler-hats/paperclip/releases/latest/download/paperclip.user.js
// ==/UserScript==
// Built by bot/build.js from bot/core.js — edit core.js, not this file.
`;
// The bot starts stopped in the browser; Alt+P toggles it. Parameters can be set before starting with
// window.__paperclipParams = { ... } in the console.
const starter = `
(function () {
  'use strict';
  const BOT = ${JSON.stringify(core)};
  let running = false;
  function toggle() {
    if (running && window.__paperclip) { window.__paperclip.stop(); running = false; console.log('[paperclip] stopped'); return; }
    if (window.__paperclip) window.__paperclip.running = false;
    (0, eval)(BOT); running = true; console.log('[paperclip] started', window.__paperclip.params);
  }
  window.addEventListener('keydown', e => { if (e.altKey && (e.key === 'p' || e.key === 'π' || e.code === 'KeyP')) { e.preventDefault(); toggle(); } });
  window.__paperclipToggle = toggle;
  console.log('[paperclip] ready: Alt+P starts the bot');
})();
`;
const out = header + starter;
const file = path.join(__dirname, 'paperclip.user.js');
fs.writeFileSync(file, out);
console.log(`built bot/paperclip.user.js ${version} (${out.length} bytes)`);
