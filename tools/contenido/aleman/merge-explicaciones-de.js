// Adds an optional, detailed explanation to every German sentence the learner writes, builds or says
// (Translate / Today's sentences / mistakes review) and to every model answer in Conversation.
// The explanation stays closed until the learner has answered and taps "See explanation".
// Usage: node merge-explicaciones-de.js <folder with *.txt> <in.html> <out.html>
// File format (UTF-8): a line "@ <German sentence exactly as in the app>", then the explanation text until the next "@".
//   Blank line = new paragraph, "- " = bullet, "**x**" = bold, "*x*" = wrong form (struck through), "## Title" = small heading. Lines starting with "#" before the first "@" are comments.
// Explanations are in Spanish. They are matched by the sentence text (lowercase, without punctuation), so they survive id changes.
var fs=require('fs'),path=require('path');
var dir=process.argv[2], T=fs.readFileSync(process.argv[3],'utf8');
var EXPL={}, n=0;
fs.readdirSync(dir).filter(function(f){return /\.txt$/.test(f)}).sort().forEach(function(f){
  var cur=null, buf=[];
  function flush(){if(cur!==null){var t=buf.join('\n').replace(/^\s+|\s+$/g,'');if(!t)throw new Error('empty explanation in '+f+': '+cur);if(EXPL[cur])throw new Error('duplicate in '+f+': '+cur);EXPL[cur]=t;n++}buf=[]}
  fs.readFileSync(path.join(dir,f),'utf8').replace(/\r/g,'').split('\n').forEach(function(l){
    if(/^@ /.test(l)){flush();cur=l.slice(2).trim();return}
    if(cur===null) return; buf.push(l);
  });
  flush();
});
// Already merged: only replace the explanation texts, so new batches can be added to an app that has the feature
if(T.indexOf('\nvar EXPL=')>-1){
  var m0=T.match(/\nvar EXPL=\{.*\};\n/); if(!m0) throw new Error('EXPL line');
  T=T.replace(m0[0],function(){return '\nvar EXPL='+JSON.stringify(EXPL)+';\n'});
  fs.writeFileSync(process.argv[4],T); console.log('explanations updated',n); process.exit(0);
}
function rep(a,b){var k=T.split(a).length-1;if(k!==1)throw new Error('rep count '+k+': '+a.slice(0,80));T=T.replace(a,function(){return b})}
var J=JSON.stringify;

// Data and helpers, next to the extra example sentences
rep("function trPool(){",
"// Explanations per sentence (Spanish), shown only after answering: EXPL[German sentence]=text with light markup\n"+
"var EXPL="+J(EXPL)+";\n"+
"var EXPLI=null;\n"+
"function explKey(s){return String(s||'').toLowerCase().replace(/[’']/g,'').replace(/[^a-zäöüß0-9]+/g,' ').trim()}\n"+
"function explFor(s){if(!EXPLI){EXPLI={};Object.keys(EXPL).forEach(function(k){EXPLI[explKey(k)]=EXPL[k]})}return EXPLI[explKey(s)]||''}\n"+
"function explMd(t){\n"+
"  function inl(x){return esc(x).replace(/\\*\\*(.+?)\\*\\*/g,'<b>$1</b>').replace(/\\*([^*]+?)\\*/g,'<s class=\"exbad\">$1</s>')}\n"+
"  return t.split(/\\n\\s*\\n/).map(function(p){var o='',li=null,pl=[];\n"+
"    function endP(){if(pl.length){o+='<p>'+pl.join('<br>')+'</p>';pl=[]}}\n"+
"    function endL(){if(li){o+='<ul>'+li.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>';li=null}}\n"+
"    p.split('\\n').forEach(function(l){\n"+
"      if(/^## /.test(l)){endP();endL();o+='<p class=\"exh\">'+inl(l.slice(3))+'</p>'}\n"+
"      else if(/^- /.test(l)){endP();(li=li||[]).push(inl(l.slice(2)))}\n"+
"      else if(li&&/^\\s/.test(l)){li[li.length-1]+='<br>'+inl(l.trim())}\n"+
"      else{endL();pl.push(inl(l))}});\n"+
"    endP();endL();return o}).join('');\n"+
"}\n"+
"// The button (closed) or the open explanation. act = action that toggles it.\n"+
"function explBox(s,open,act){var t=explFor(s);if(!t)return '';\n"+
"  if(!open)return '<button class=\"btn ghost wide exbtn\" data-a=\"'+act+'\">💡 '+tl('See explanation')+'</button>';\n"+
"  return '<div class=\"expl\" role=\"region\" aria-label=\"'+tl('Explanation')+'\"><p class=\"trl\">'+tl('Explanation')+'</p>'+explMd(t)+'<button class=\"link\" data-a=\"'+act+'\">'+tl('Hide explanation')+'</button></div>'}\n"+
"function trPool(){");

// Translate: after checking (type, build, say) and after the self-check reveal
rep("    if(md==='say'&&!r.perfect&&srOk()) h+='<button class=\"btn ghost wide\" data-a=\"tragain\">'",
    "    h+=explBox(w.ex,q.expI===q.i,'trexp');\n    if(md==='say'&&!r.perfect&&srOk()) h+='<button class=\"btn ghost wide\" data-a=\"tragain\">'");
rep("<button class=\"btn\" data-a=\"trself\" data-v=\"1\">'+tl('Yes')+'</button></div>';",
    "<button class=\"btn\" data-a=\"trself\" data-v=\"1\">'+tl('Yes')+'</button></div>';\n      h+=explBox(w.ex,q.expI===q.i,'trexp');");
// Conversation: under the model answer
rep("  h+='</div><button class=\"btn wide\" data-a=\"cvnext\">'",
    "  h+='</div>'+explBox(t.m,q.expI===q.i,'cvexp');\n  h+='<button class=\"btn wide\" data-a=\"cvnext\">'");
// Toggle actions
rep("  trnext:function(){", "  trexp:function(){var q=ui.tr;if(q){q.expI=q.expI===q.i?-1:q.i;render()}},\n  cvexp:function(){var q=ui.cv;if(q){q.expI=q.expI===q.i?-1:q.i;render()}},\n  trnext:function(){");
// Styles
rep("\n.gres{background", "\n.expl{background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:12px 16px 14px;margin-top:12px;line-height:1.5;font-size:16px}\n.expl p,.expl ul{margin:8px 0 0}\n.expl ul{padding-left:20px}\n.expl li{margin:4px 0}\n.expl .exh{font-weight:700;margin-top:14px}\n.expl .link{margin-top:10px}\n.exbtn{margin-top:12px}\n.expl .exbad{color:var(--bad);text-decoration-thickness:1px}\n.gres{background");

// UI strings
var m=T.match(/\nvar ES=(LANG==='es'\?)(\{.*\})(:\{\});?\n/); if(!m) throw new Error('ES line');
var es=JSON.parse(m[2]); es['See explanation']='Ver explicación'; es['Hide explanation']='Ocultar explicación'; es['Explanation']='Explicación';
T=T.replace(m[0],function(){return '\nvar ES='+m[1]+J(es)+m[3]+';\n'});
fs.writeFileSync(process.argv[4],T);
console.log('explanations',n);
