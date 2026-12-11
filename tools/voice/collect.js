// Lists every English line the app speaks, split by voice.
// Reads the word list and item names straight from the app files.
// Usage: node tools/voice/collect.js > lines.json
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..', '..');
const picnic = fs.readFileSync(path.join(root, 'worlds', 'word-picnic.html'), 'utf8');
const hub = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const grab = (src, re) => eval(src.match(re)[1]);

const CATS = grab(picnic, /const CATS=(\[[\s\S]*?\n\]);/);
const WARD = grab(hub, /const WARD=(\[[\s\S]*?\n\]);/);
const DECO = grab(hub, /const DECO=(\[[\s\S]*?\n\]);/);
const WORLDS = grab(hub, /const WORLDS=(\[[\s\S]*?\n\]);/);
const SAMPLE = hub.match(/const SAMPLE='([^']*)'/)[1];

// heart voice: words, questions, greetings, map lines, item names
const heart = [];
CATS.flatMap(c => c.words.map(w => w[0])).forEach(w => heart.push(w, w + '!'));
WORLDS.filter(w => w.name !== '?').forEach(w => heart.push(`Let's go to ${w.name}!`));
heart.push('It is a secret!', 'Coming soon!', 'Hello, prince!', 'Hello, princess!', SAMPLE);
WARD.forEach(e => heart.push(e.en.replace(/^an? /, '')));

// bella voice: praise
const bella = ['Great job!', 'Good work!', 'Nice try!', 'Wow! What a beautiful picture!',
  'Hooray! You got a special reward!'];
[...WARD, ...DECO].forEach(e => bella.push(`You got ${e.en}!`));

console.log(JSON.stringify({ heart: [...new Set(heart)], bella: [...new Set(bella)] }, null, 1));
