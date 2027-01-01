// Adds extra bullets to existing explanations.
// Usage: node ampliar-explicaciones.js <explicaciones dir> <addenda file>
// Addenda blocks: "+ <German sentence>" then lines "G: ..." (Gramática), "P: ..." (Palabra por palabra), "O: ..." (Ojo).
var fs = require('fs'), dir = process.argv[2], add = process.argv[3];
function k(s){return String(s||'').toLowerCase().replace(/[’']/g,'').replace(/[^a-zäöüß0-9]+/g,' ').trim()}
var A = {};
fs.readFileSync(add, 'utf8').split(/\n(?=\+ )/).forEach(function(b){
  var L = b.split('\n'); if (!/^\+ /.test(L[0])) return;
  var e = {G:[],P:[],O:[]}; L.slice(1).forEach(function(l){ var m = l.match(/^([GPO]): (.+)/); if (m) e[m[1]].push('- ' + m[2].trim()); });
  A[k(L[0].slice(2))] = e;
});
var used = 0, sec = {G:'## Gramática', P:'## Palabra por palabra', O:'## Ojo'};
fs.readdirSync(dir).filter(function(f){return /\.txt$/.test(f)}).forEach(function(f){
  var p = dir + '/' + f, parts = fs.readFileSync(p, 'utf8').split(/\n(?=@ )/), ch = 0;
  parts = parts.map(function(b){
    if (!/^@ /.test(b)) return b;
    var e = A[k(b.split('\n')[0].slice(2))]; if (!e || e.done) return b;
    var lines = b.replace(/\s+$/,'').split('\n');
    ['P','G','O'].forEach(function(s){
      if (!e[s].length) return;
      var i = lines.indexOf(sec[s]); if (i < 0) throw new Error('no ' + sec[s] + ' in ' + lines[0]);
      var j = i + 1; while (j < lines.length && !/^## /.test(lines[j])) j++;
      while (j > i + 1 && lines[j-1] === '') j--;
      var fresh = e[s].filter(function(x){ return lines.indexOf(x) < 0; });
      lines.splice.apply(lines, [j, 0].concat(fresh));
    });
    e.done = 1; used++; ch = 1;
    return lines.join('\n') + '\n';
  });
  if (ch) fs.writeFileSync(p, parts.join('\n').replace(/\n{3,}/g, '\n\n'));
});
var miss = Object.keys(A).filter(function(x){return !A[x].done});
console.log('ampliadas', used, 'sin encontrar', miss.length ? miss : 0);
