// Adds the guided verb path (Practice → Guided verb path) and 8 very frequent verbs to wortschatz.html.
// Usage: node merge-verbos-guiados.js <in.html> <out.html>
// Safe to run on a newer version of the artifact: it only touches the anchors below and fails loudly if one moved.
var fs=require('fs'),path=require('path');
var D=__dirname, src=fs.readFileSync(process.argv[2],'utf8');
if(src.indexOf('function vgHome(')>-1) throw new Error('already merged');
var L=src.split('\n');
function idx(re,from){for(var i=from||0;i<L.length;i++) if(re.test(L[i])) return i; throw new Error('not found '+re)}
function J(x){return JSON.stringify(x)}
function rep(a,b){var T=L.join('\n'); if(T.split(a).length!==2) throw new Error('rep count '+a.slice(0,70)); L=T.replace(a,function(){return b}).split('\n')}
function getObj(re,prefix,suffix){var i=idx(re),l=L[i].replace(/\s+$/,'');if(l.slice(-suffix.length)!==suffix)throw new Error('suffix '+re);return {re:re,o:JSON.parse(l.slice(prefix.length,l.length-suffix.length)),pre:prefix,suf:suffix}}
function putObj(r){L[idx(r.re)]=r.pre+J(r.o)+r.suf}

// ---- 8 new verbs (same format as de-verbs.txt) ----
var esdI=idx(/^var ESD=LANG==='es'\?\{/), esdM=L[esdI].match(/^(var ESD=LANG==='es'\?)(\{.*\})(:\{\};?|:null;?)\s*$/);
if(!esdM) throw new Error('ESD shape');
var ESD=JSON.parse(esdM[2]);
var vI=idx(/^var VERBS=\[/), vEnd=idx(/\]\]\.map\(function\(r\)\{return \{g:r\[0\]/,vI);
var vlv=getObj(/^var VLV=\{/,'var VLV=',';'), vex=getObj(/^var VEX=\{/,'var VEX=',';');
var vrows=[];
fs.readFileSync(path.join(D,'verbos-nuevos.txt'),'utf8').split('\n').forEach(function(l){
  if(!l.trim()||l[0]==='#')return; var p=l.split(';'); if(p.length!==11) throw new Error('bad verb '+l);
  if(vlv.o[p[2]]||L.slice(vI,vEnd+1).join('\n').indexOf('"'+p[2]+'"')>-1) throw new Error('duplicate verb '+p[2]);
  vrows.push(J([p[1],p[2],p[3],p[5].split(',').join('|'),p[6],p[7]]));
  vlv.o[p[2]]=p[0]; vex.o[p[2]]=[p[8],p[9]]; ESD.v[p[2]]=[p[4],p[10]];
});
L[vEnd]=L[vEnd].replace(']].map(function(r){return {g:r[0]','],\n'+vrows.join(',\n')+'].map(function(r){return {g:r[0]');
putObj(vlv); putObj(vex);
esdI=idx(/^var ESD=LANG==='es'\?\{/); L[esdI]=esdM[1]+J(ESD)+esdM[3];

// ---- the path itself, before doneReview() ----
var code=fs.readFileSync(path.join(D,'ruta-verbos.js'),'utf8').replace(/\s+$/,'');
L.splice(idx(/^function doneReview\(/),0,code);

// ---- hooks in the verb screen ----
rep("    if(ui.vl) return vStudy();\n    h+=subnav('vmode',ui.vmode,[['learn',tl('Learn')],['drill',tl('Practice')]]);\n    h+=lvfBar();",
    "    if(ui.vl) return vStudy();\n    if(ui.vmode==='guide'&&ui.vgs!=null) return vgIntro(ui.vgs);\n    h+=subnav('vmode',ui.vmode,[['guide',gx(['Guided','Guiada'])],['learn',tl('Learn')],['drill',tl('Practice')]]);\n    if(ui.vmode==='guide') return h+vgHome();\n    h+=lvfBar();");
rep("    if(q.ch) return chDone(q);\n    if(q.review)","    if(q.gp!=null) return vgDoneHtml(q);\n    if(q.ch) return chDone(q);\n    if(q.review)");
rep("  if(!r){\n    h+='<div class=\"bar\"><input id=\"verb-in\"","  if(!r&&c.mc) h+=vgOpts(c);\n  else if(!r){\n    h+='<div class=\"bar\"><input id=\"verb-in\"");
rep("  vnext:function(){ui.vq.i++;ui.vq.res=null;","  vnext:function(){ui.vq.i++;ui.vq.res=null;vgSave(ui.vq);");
rep("  vmode:function(d){ui.vmode=d.v;render()},",
  "  vmode:function(d){ui.vmode=d.v;ui.vgs=null;render()},\n"+
  "  vghome:function(){ui.vq=null;ui.vgs=null;ui.vmode='guide';render();document.getElementById('main').scrollTop=0},\n"+
  "  vgopen:function(d){ui.vq=null;ui.vgs=+d.v;ui.vgex=0;ui.vmode='guide';render();document.getElementById('main').scrollTop=0},\n"+
  "  vgex:function(d){ui.vgex=+d.v;render()},\n"+
  "  vgstart:function(d){var k=+d.v;ui.vgs=k;ui.vmode='guide';ui.vq={qs:vgQs(k),i:0,score:0,res:null,gp:k};render();document.getElementById('main').scrollTop=0},\n"+
  "  vgpick:function(d){var q=ui.vq;if(!q||q.res)return;var c=q.qs[q.i],ok=vnorm(d.v)===vnorm(vForm(c.v,c.t,c.p));q.res={ok:ok,given:d.v};if(ok)q.score++;mist('verb:'+c.v.inf+'|'+c.t+'|'+c.p,ok);tick();render()},");
// Practice hub card + its route
rep("    ['verbs','🔁',tl('Verb forms'),","    ['vguide','🧭',gx(['Guided verb path','Ruta guiada de verbos']),gx(['The most used verbs first, from basic forms to harder ones, step by step.','Los verbos más usados primero, de las formas básicas a las más difíciles, paso a paso.'])],\n    ['verbs','🔁',tl('Verb forms'),");
rep("    else if(v==='verbs'){ui.tab='verbs';ui.vmode='drill';ui.vq=null;ui.vl=null;ui.vlesson=false}\n    else if(v==='ta')",
    "    else if(v==='verbs'){ui.tab='verbs';ui.vmode='drill';ui.vq=null;ui.vl=null;ui.vlesson=false}\n    else if(v==='vguide'){ui.tab='verbs';ui.vmode='guide';ui.vq=null;ui.vl=null;ui.vlesson=false;ui.vgs=null}\n    else if(v==='ta')");
// number keys pick the options
rep("/^(qpick|plpick|rdpick|tapick)$/","/^(qpick|plpick|rdpick|tapick|vgpick)$/");
// styles
var css='.vglv{margin:18px 0 8px;font-size:1rem}\n.vgl{display:grid;gap:8px}\n.vgs{display:flex;align-items:center;gap:12px}\n.vgs .vgt{flex:1;display:flex;flex-direction:column;gap:2px}\n'+
  '.vgn{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);font-weight:700;font-size:.9rem}\n.vgn.ok{background:var(--ok-bg);border-color:var(--das)}\n'+
  '.vgcur{border-color:var(--das);box-shadow:inset 0 0 0 2px var(--das)}\n.vgb{flex:none;font-weight:700;font-size:.9rem;opacity:.8}\n.vgvs{flex-wrap:wrap;overflow:visible}\n.vgvs .chip{white-space:nowrap}\n.vgback{margin:2px 0 10px}\n.vghint{margin:0 0 6px}\n.vginfo{margin-top:22px;padding-top:14px;border-top:1px solid var(--line)}\n</style>';
var si=L.findIndex(function(l){return l.indexOf('</style>')>-1}); if(si<0) throw new Error('style');
L[si]=L[si].replace('</style>',css);
fs.writeFileSync(process.argv[3],L.join('\n'));
console.log('verbs +'+vrows.length+', guided path added');
