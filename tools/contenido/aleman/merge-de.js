// Adds the extra German content (tools/contenido/de-*) to wortschatz.html, idempotent-guarded.
// Usage: node merge-de.js <dir with de-* files> <in.html> <out.html>
var fs=require('fs'),path=require('path');
var C=process.argv[2], src=fs.readFileSync(process.argv[3],'utf8');
if(src.indexOf('function freshFirst(')>-1) throw new Error('already merged');
var L=src.split('\n');
function idx(re,from){for(var i=from||0;i<L.length;i++) if(re.test(L[i])) return i; throw new Error('not found '+re)}
function J(x){return JSON.stringify(x)}
function rep(a,b){var T=L.join('\n'); if(T.split(a).length!==2) throw new Error('rep count '+a.slice(0,60)); L=T.replace(a,function(){return b}).split('\n')}
// --- JSON-ish one-line objects ---
function getObj(re,prefix,suffix){var i=idx(re),l=L[i].replace(/\s+$/,'');if(l.slice(-suffix.length)!==suffix)throw new Error('suffix '+re);var s=l.slice(prefix.length,l.length-suffix.length);return {re:re,o:JSON.parse(s),pre:prefix,suf:suffix}}
function putObj(r){L[idx(r.re)]=r.pre+J(r.o)+r.suf}
var esI=idx(/^var ES=LANG==='es'\?\{/), esL=L[esI], esM=esL.match(/^(var ES=LANG==='es'\?)(\{.*\})(:\{\};?)\s*$/);
var ES=JSON.parse(esM[2]);
function addES(en,es){if(!en||!es)return; if(ES[en]&&ES[en]!==es) return; ES[en]=es}
var esdI=idx(/^var ESD=LANG==='es'\?\{/), esdM=L[esdI].match(/^(var ESD=LANG==='es'\?)(\{.*\})(:\{\};?|:null;?)\s*$/);
if(!esdM) throw new Error('ESD shape');
var ESD=JSON.parse(esdM[2]);

// ---- words ----
var rawEnd=idx(/^\];/,idx(/^var RAW=\[/)); var nRaw=L.slice(idx(/^var RAW=\[/)+1,rawEnd).filter(function(l){return /^\[/.test(l)}).length;
var wlv=getObj(/^var WLV=\{/,'var WLV=',';'), pl=getObj(/^var PLURAL=\{/,'var PLURAL=',';');
var existing={}; L.slice(idx(/^var RAW=\[/)+1,rawEnd).forEach(function(l){var m=l.match(/^\[['"][^'"]*['"],\s*['"][^'"]*['"],\s*['"]([^'"]*)['"]/);if(m)existing[m[1]]=1});
// RAW rows use single-quoted JS; check the real line format
var newRows=[], k=nRaw;
fs.readFileSync(path.join(C,'de-words.txt'),'utf8').split('\n').forEach(function(l){
  if(!l.trim()||l[0]==='#')return; var p=l.split('|'); if(p.length!==10) throw new Error('bad word '+l);
  var lv=p[0],cat=p[1],art=p[2],de=p[3],en=p[4],es=p[5],plu=p[6],ex=p[7],exEn=p[8],exEs=p[9];
  if(existing[de]) throw new Error('duplicate word '+de);
  newRows.push(J([cat,art,de,en,ex,exEn])+',');
  wlv.o['b'+k]=lv; ESD.w['b'+k]=[es,exEs]; if(art&&plu) pl.o[de]=plu; k++;
});
// make sure the last existing row ends with a comma
if(!/,\s*$/.test(L[rawEnd-1])) L[rawEnd-1]+=',';
newRows[newRows.length-1]=newRows[newRows.length-1].replace(/,$/,'');
L.splice(rawEnd,0,newRows.join('\n'));
putObj(wlv); putObj(pl);
// fix the one duplicate example sentence (weiß shared "Der Schnee ist weiß." with Schnee)
var wi=L.findIndex(function(l){return l.indexOf('"weiß","white","Der Schnee ist weiß."')>-1});
if(wi<0) throw new Error('weiß row');
L[wi]=L[wi].replace('"Der Schnee ist weiß.","The snow is white."','"Das Hemd ist weiß.","The shirt is white."');
Object.keys(ESD.w).forEach(function(id){if(ESD.w[id][0]==='blanco'&&ESD.w[id][1]==='La nieve es blanca.'){ESD.w[id][1]='La camisa es blanca.'}});

// ---- verbs ----
var vI=idx(/^var VERBS=\[/), vEnd=idx(/\]\]\.map\(function\(r\)\{return \{g:r\[0\]/,vI);
var vlv=getObj(/^var VLV=\{/,'var VLV=',';'), vex=getObj(/^var VEX=\{/,'var VEX=',';');
var vrows=[];
fs.readFileSync(path.join(C,'de-verbs.txt'),'utf8').split('\n').forEach(function(l){
  if(!l.trim()||l[0]==='#')return; var p=l.split(';'); if(p.length!==11) throw new Error('bad verb '+l);
  if(vlv.o[p[2]]) throw new Error('duplicate verb '+p[2]);
  vrows.push(J([p[1],p[2],p[3],p[5].split(',').join('|'),p[6],p[7]]));
  vlv.o[p[2]]=p[0]; vex.o[p[2]]=[p[8],p[9]]; ESD.v[p[2]]=[p[4],p[10]];
});
L[vEnd]=L[vEnd].replace(']].map(function(r){return {g:r[0]','],\n'+vrows.join(',\n')+'].map(function(r){return {g:r[0]');
putObj(vlv); putObj(vex);

// ---- drills ----
var D=require(path.resolve(C,'de-drills.js'));
var dI=idx(/^var DRILLS=\{/), dEnd=idx(/^\};/,dI);
function itemJs(it){addES(it[3],it[4]);return J([it[0],it[1],it[2],it[3]])}
Object.keys(D.add).forEach(function(k){
  if(k==='contr'){var ci=idx(/\];\s*$/,idx(/^var CONTR=\[/)); L[ci]=L[ci].replace(/\];\s*$/,','+D.add.contr.map(itemJs).join(',')+'];'); if(L[ci].indexOf(D.add.contr[0][0])<0) throw new Error('contr'); return}
  var li=-1; for(var i=dI;i<dEnd;i++) if(L[i].indexOf(' '+k+':{')===0) li=i; if(li<0) throw new Error('drill '+k);
  L[li]=L[li].replace(/\]\]\}(,?)\s*$/,'],'+D.add[k].map(itemJs).join(',')+']}$1');
  if(L[li].indexOf(D.add[k][0][0])<0) throw new Error('drill add failed '+k);
});
var nuLines=Object.keys(D.nu).map(function(k){var u=D.nu[k];addES(u.t,u.tes);
  var rule=u.rule.map(function(r){addES(r[0],r[1]);var ex=/[.!?], /.test(r[2])?r[2].split(/(?<=[.!?]), /):r[2].split(', ');return [r[0],ex]});
  return ' '+k+':{lv:'+J(u.lv)+',t:'+J(u.t)+',rule:'+J(rule)+',items:['+u.items.map(itemJs).join(',')+']}'});
if(!/,\s*$/.test(L[dEnd-1])) L[dEnd-1]+=',';
L.splice(dEnd,0,nuLines.join(',\n'));
// Rules screen: the new practices with a short rule each
rep("    if(lv==='B1') h+=rcard('vB1');\n    if(lv==='B2') h+='<p class=\"sub\">'+tl('No new rules for B2 yet. Keep going with the conversations and stories.')+'</p>';",
    "    if(lv==='B1') h+=rcard('vB1')+miniRule('nebens')+rcard('nebens')+miniRule('adj')+rcard('adj')+miniRule('wechsel')+rcard('wechsel');\n    if(lv==='B2') h+=miniRule('konj2')+rcard('konj2')+miniRule('passiv')+rcard('passiv')+miniRule('rel')+rcard('rel')+miniRule('gen')+rcard('gen');");
rep("function rpBest(k){","function miniRule(k){var u=DRILLS[k];if(!u||!u.rule)return '';return '<details class=\"rule a-none\"><summary><span>'+esc(tl(u.t))+'</span></summary><div class=\"rule-body\">'+u.rule.map(function(r){return '<p class=\"rt\">'+esc(tl(r[0]))+'</p><div class=\"exs\">'+r[1].map(function(x){return '<span class=\"chip-ex\">'+esc(x)+'</span>'}).join('')+'</div>'}).join('')+'</div></details>'}\nfunction rpBest(k){");

// ---- conversations ----
var cv=getObj(/^var CONVS=\[/,'var CONVS=',';');
require(path.resolve(C,'de-convs.js')).forEach(function(c){
  if(cv.o.some(function(x){return x.id===c.id})) throw new Error('conv id '+c.id);
  cv.o.push({id:c.id,lv:c.lv,t:c.t,set:c.set,turns:c.turns.map(function(t){return {p:t.p,pe:t.pe,task:t.task,kw:t.kw,st:t.st,m:t.m}})});
  ESD.c[c.id]={t:c.tes,set:c.setes,turns:c.turns.map(function(t){return [t.pes,t.tes]})};
});
putObj(cv);

// ---- stories ----
var S=require(path.resolve(C,'de-stories.js'));
var sI=idx(/^var STORIES=\[/), sEnd=idx(/^\];/,sI);
Object.keys(S.extra).forEach(function(id){
  var a=-1; for(var i=sI;i<sEnd;i++) if(L[i].indexOf("{id:'"+id+"'")===0) a=i; if(a<0) throw new Error('story '+id);
  var b=a; while(!/^ qs:/.test(L[b])) b++;
  L[b]=L[b].replace(/\]\]\]\}(,?)\s*$/,']],'+J(S.extra[id][0])+']}$1');
  if(L[b].indexOf(S.extra[id][0][0])<0) throw new Error('story q '+id);
  ESD.s[id].qs.push(S.extra[id][1]);
});
var sNew=S.nu.map(function(s){ESD.s[s.id]={es:s.es,qs:s.qes};return J({id:s.id,lv:s.lv,t:s.t,de:s.de,en:s.en,qs:s.qs})});
if(!/,\s*$/.test(L[sEnd-1])) L[sEnd-1]+=',';
L.splice(sEnd,0,sNew.join(',\n'));

// ---- less repetition: prefer sentences and rule questions you have not seen ----
rep("function trPool(){","// Seen items: S.seen[key]=order number of the last time it was asked. Unseen first, then the oldest.\nfunction seenMark(k){S.seen=S.seen||{};S.seenN=(S.seenN||0)+1;S.seen[k]=S.seenN}\nfunction freshFirst(a,kf){var m=S.seen||{};a=shuffle(a);return a.filter(function(x){return !m[kf(x)]}).concat(a.filter(function(x){return m[kf(x)]}).sort(function(x,y){return m[kf(x)]-m[kf(y)]}))}\nfunction trKey(w){return 'tr:'+w.id}\nfunction trPool(){");
rep("  ui.tr={qs:shuffle(p).slice(0,10),i:0,score:0,res:null,ans:'',hint:false};","  ui.tr={qs:freshFirst(p,trKey).slice(0,10),i:0,score:0,res:null,ans:'',hint:false};");
rep("ui.tr={qs:shuffle(trPool()).slice(0,3),","ui.tr={qs:freshFirst(trPool(),trKey).slice(0,3),");
rep("  q.ans=v; q.res=checkTrans(v,q.qs[q.i].ex);","  q.ans=v; q.res=checkTrans(v,q.qs[q.i].ex); seenMark(trKey(q.qs[q.i]));");
rep("q.res=checkTrans('',q.qs[q.i].ex);if(!q.again)","q.res=checkTrans('',q.qs[q.i].ex);seenMark(trKey(q.qs[q.i]));if(!q.again)");
rep("ui.dr={k:k,qs:shuffle(DRILLS[k].items).slice(0,10)","ui.dr={k:k,qs:freshFirst(DRILLS[k].items,function(c){return 'dr:'+k+':'+c[0]}).slice(0,10)");
rep("q.picked=d.v;var c=q.qs[q.i];var ok=d.v===c.ans;","q.picked=d.v;var c=q.qs[q.i];var ok=d.v===c.ans;seenMark('dr:'+q.k+':'+c.q);");

L[esI]=esM[1]+J(ES)+esM[3];
L[esdI]=esdM[1]+J(ESD)+esdM[3];
fs.writeFileSync(process.argv[4],L.join('\n'));
console.log('words +'+newRows.length+', verbs +'+vrows.length+', new drills '+nuLines.length+', convs '+cv.o.length+', stories +'+sNew.length);
