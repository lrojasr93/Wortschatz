// node merge-verb-drills.js <dir with vA1.js…vC2.js> <rules.js>  — appends 100 new items to each verb drill (run once)
var fs=require('fs'),path=require('path');
var C=process.argv[2],F=process.argv[3],J=function(x){return JSON.stringify(x)};
var L=fs.readFileSync(F,'utf8').split('\n'),n=0;
if(L.join('\n').indexOf('My sister ___ in a hospital. (work)')>-1) throw new Error('already merged');
['vA1','vA2','vB1','vB2','vC1','vC2'].forEach(function(k){
  var add=require(path.resolve(C,k+'.js'));
  var i=L.findIndex(function(l){return l.indexOf(' '+k+':{lv:')===0});if(i<0)throw new Error('no drill '+k);
  var j=i+1;while(!/\]\]\},?$/.test(L[j]))j++;
  var tail=L[j].match(/\]\}(,?)$/)[1];
  L[j]=L[j].replace(/\]\},?$/,',');
  L.splice(j+1,0,add.map(function(x){return '  '+J(x)}).join(',\n')+']}'+tail);n+=add.length;
});
fs.writeFileSync(F,L.join('\n'));console.log('added',n);
