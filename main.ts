const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n').slice(1, -1);
const out = lines.map(line => line.replace(/(.)\1*/g, (run, ch) => run.length + ch)).join('\n') + '\n';
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', out);
