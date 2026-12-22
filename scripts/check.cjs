const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'src', 'index.template.html'), 'utf8');

const match = js.match(/const CARDS = (\[[\s\S]*?\n  \]);/);
if (!match) throw new Error('CARDS array not found');
const cards = new Function('return ' + match[1])();

const problems = [];
if (cards.length !== 100) problems.push(`Expected 100 cards, found ${cards.length}`);
const words = new Set();
const bans = new Set();
for (const card of cards) {
  if (!card.w || words.has(card.w.toLowerCase())) problems.push(`Bad or duplicate word: ${card.w}`);
  words.add((card.w || '').toLowerCase());
  if (!Array.isArray(card.f) || card.f.length !== 4) problems.push(`Card ${card.w} does not have 4 forbidden words`);
  const local = new Set();
  for (const word of card.f || []) {
    if (!word || local.has(word.toLowerCase())) problems.push(`Card ${card.w} repeats forbidden word: ${word}`);
    local.add((word || '').toLowerCase());
    if ((word || '').toLowerCase() === (card.w || '').toLowerCase()) problems.push(`Card ${card.w} lists its own answer as forbidden`);
    bans.add(word.toLowerCase());
  }
}

const htmlIds = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const duplicates = htmlIds.filter((id, i) => htmlIds.indexOf(id) !== i);
if (duplicates.length) problems.push(`Duplicate HTML IDs: ${[...new Set(duplicates)].join(', ')}`);

const idSet = new Set(htmlIds);
const jsIds = [...js.matchAll(/\$\('#([^']+)'\)/g)].map(m => m[1]);
const missing = [...new Set(jsIds.filter(id => !idSet.has(id)))];
if (missing.length) problems.push(`JS references missing HTML IDs: ${missing.join(', ')}`);

const required = ['setupDialog', 'roundDialog', 'summaryDialog', 'quitDialog', 'howDialog', 'homeView', 'gameView', 'tabooCard', 'timerToggle', 'gotBtn', 'tabooBtn', 'prevBtn', 'nextBtn'];
for (const id of required) if (!idSet.has(id)) problems.push(`Missing required ID: ${id}`);

console.log(`Cards: ${cards.length}`);
console.log(`Forbidden words: ${bans.size} unique`);
console.log(`HTML IDs: ${htmlIds.length}`);
console.log(`JS ID references: ${jsIds.length}`);
if (problems.length) {
  console.error('\nPROBLEMS:\n' + problems.map(p => ' - ' + p).join('\n'));
  process.exit(1);
}
console.log('Static checks passed.');
