// Adds more example sentences per word to the German app (Wortschatz).
// Usage: node merge-ejemplos-de.js de-ejemplos.txt <in.html> <out.html>   (lines: id|German|English|Spanish)
var fs=require('fs'),path=require('path');
var EXS={},ESX={};
fs.readFileSync(process.argv[2],'utf8').split('\n').forEach(function(l){l=l.trim();if(!l||l[0]==='#')return;var p=l.split('|');if(p.length!==4)throw new Error('bad line '+l);
  (EXS[p[0]]=EXS[p[0]]||[]).push([p[1],p[2]]);(ESX[p[0]]=ESX[p[0]]||[]).push(p[3])});
var T=require(fs.existsSync(path.join(__dirname,'examples-engine.js'))?path.join(__dirname,'examples-engine.js'):path.join(__dirname,'..','comun','examples-engine.js'))(fs.readFileSync(process.argv[3],'utf8'),EXS,ESX);
fs.writeFileSync(process.argv[4],T);
console.log('words with extra sentences',Object.keys(EXS).length,'sentences',Object.keys(EXS).reduce(function(n,k){return n+EXS[k].length},0));
