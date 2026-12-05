// node merge-en.js <contentdir> <fuentedir>  — appends new English content into Wordhoard's fuente/ sources (run once)
var fs=require('fs'),path=require('path');
var C=process.argv[2],F=process.argv[3];
function rd(f){return fs.readFileSync(path.join(F,f),'utf8')}
function wr(f,t){fs.writeFileSync(path.join(F,f),t)}
function cr(f){return fs.readFileSync(path.join(C,f),'utf8')}
var J=function(x){return JSON.stringify(x)};
// words: append only (ids are b+line index)
var w=rd('words.txt'); if(w.indexOf('\ngrape|uva|')>-1) throw new Error('already merged');
wr('words.txt',w.replace(/\n*$/,'\n')+cr('en-words.txt').replace(/\n*$/,'\n'));
var v=rd('verbs.txt'); wr('verbs.txt',v.replace(/\n*$/,'\n')+cr('en-verbs.txt').replace(/\n*$/,'\n'));
// drill items
var add={};[1,2,3,4].forEach(function(n){var m=require(path.join(C,'en-drills-'+n+'.js'));for(var k in m)add[k]=(add[k]||[]).concat(m[k])});
var L=rd('rules.js').split('\n'), n=0;
for(var k in add){
  var i=L.findIndex(function(l){return l.indexOf(' '+k+':{lv:')===0});if(i<0)throw new Error('no drill '+k);
  var j=i+1;while(!/\]\]\},?$/.test(L[j]))j++;
  var tail=L[j].match(/\]\}(,?)$/)[1];
  L[j]=L[j].replace(/\]\},?$/,',');
  L.splice(j+1,0,add[k].map(function(x){return '  '+J(x)}).join(',\n')+']}'+tail);n+=add[k].length;
}
wr('rules.js',L.join('\n'));
// conversations: before the closing ]; of CONVS
var m=rd('more.js'), ci=m.indexOf('var CONVS='), ce=m.indexOf('\n];',ci);
m=m.slice(0,ce)+(/,\s*$/.test(m.slice(ci,ce))?'':',')+'\n'+cr('en-convs.txt').replace(/,\s*$/,'')+m.slice(ce);
// stories
var st=require(path.join(C,'en-stories.js'));
var si=m.indexOf('var STORIES='), se=m.indexOf('\n];',si), S=m.slice(si,se);
for(var id in st.extra){
  var a=S.indexOf("{id:'"+id+"'");if(a<0)throw new Error('no story '+id);
  var e=S.indexOf(']]]}',a);S=S.slice(0,e)+']],'+J(st.extra[id])+']}'+S.slice(e+4);
}
S=S.replace(/,?\s*$/,',\n')+st.nu.map(function(s){return '{id:'+J(s.id)+',lv:'+J(s.lv)+',t:'+J(s.t)+',de:'+J(s.de)+',\n en:'+J(s.en)+',\n qs:'+J(s.qs)+'}'}).join(',\n');
m=m.slice(0,si)+S+m.slice(se);
wr('more.js',m);
// writing prompts: before closing ]; of WPR; dictation: unseen sentences first
var x=rd('extras.js'), wi=x.indexOf('var WPR=['), we=x.indexOf('\n];',wi);
x=x.slice(0,we).replace(/,?\s*$/,',')+'\n'+require(path.join(C,'en-wpr.js')).map(function(p){var mo=p.model;delete p.model;return ' '+J(p).replace(/\}$/,',\n  model:'+J(mo)+'}')}).join(',\n')+x.slice(we);
function rx(a,b){if(x.indexOf(a)<0)throw new Error('extras missing '+a);x=x.replace(a,function(){return b})}
rx("var pick=shuffle(top).slice(0,6); pick=pick.concat(shuffle(p.filter(function(x){return pick.indexOf(x)<0})).slice(0,10-pick.length));",
   "var dk=function(x){return 'dc:'+x.t}, pick=freshFirst(top,dk).slice(0,6); pick=pick.concat(freshFirst(p.filter(function(x){return pick.indexOf(x)<0}),dk).slice(0,10-pick.length));");
rx("q.ans=v; q.res=checkTrans(v,q.qs[q.i].t);","q.ans=v; q.res=checkTrans(v,q.qs[q.i].t); seenMark('dc:'+q.qs[q.i].t);");
rx("q.res={skip:true,t:toks(q.qs[q.i].t)};","q.res={skip:true,t:toks(q.qs[q.i].t)};seenMark('dc:'+q.qs[q.i].t);");
wr('extras.js',x);
// build.js: unseen-first engine for Translate, Today and rule practices
var b=rd('build.js');if(b.indexOf('freshFirst')>-1)throw new Error('build already has freshFirst');
var R=fs.readFileSync(path.join(__dirname,'merge-de.js'),'utf8').split('\n').filter(function(l){return /^rep\("(function trPool|  ui\.tr=\{qs:shuffle|ui\.tr=\{qs:shuffle\(trPool|  q\.ans=v; q\.res=checkTrans|q\.res=checkTrans\(''|ui\.dr=\{k:k|q\.picked=d\.v)/.test(l)});
if(R.length!==7)throw new Error('expected 7 reps, got '+R.length);
b=b.replace('\nfs.writeFileSync(out,T);','\n// Unseen first: Translate, Today sentences and rule practices show items not yet seen, then the oldest (S.seen)\n'+R.join('\n')+'\nfs.writeFileSync(out,T);');
wr('build.js',b);
console.log('drill items',n);
