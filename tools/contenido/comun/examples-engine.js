// More example sentences per word, for both apps (Wortschatz and Wordhoard).
// EXS[id]=[[sentence, translation shown], ...]. Spanish for the German app goes in ESD.x[id]=[es, ...].
// Translate, Today's sentences, Say it/Build it and (English) Dictation use every sentence, unseen first;
// flashcards show one extra example that changes each day. Old progress keys (tr:<id>) stay valid.
// Usage: T=require('./examples-engine.js')(T, EXS, ESX) — T is the app's whole HTML text.
module.exports=function(T,EXS,ESX){
  if(T.indexOf('function exAll(')>-1) throw new Error('examples already merged');
  function rep(a,b,opt){var n=T.split(a).length-1;if(opt&&!n)return;if(n!==1)throw new Error('examples rep count '+n+': '+a.slice(0,70));T=T.replace(a,function(){return b})}
  var J=JSON.stringify;
  rep("function trPool(){",
"// Extra example sentences per word (EXS), so the same word comes back in new sentences\n"+
"var EXS="+J(EXS)+";\n"+
"function exAll(p){var o=[];p.forEach(function(w){o.push(w);(EXS[w.id]||[]).forEach(function(s,i){var x=Object.create(w);x.ex=s[0];x.exEn=s[1];x.sx=i+1;o.push(x)})});return o}\n"+
"function exMore(w){var a=EXS[w.id];if(!a||!a.length)return '';var n=Math.floor(Date.now()/864e5),s=a[n%a.length],k=n%a.length+1;return '<p class=\"trl\" style=\"margin-top:12px\">'+tl('Another example')+'</p><div class=\"exrow\"><p class=\"ex\">'+esc(s[0])+'</p><button class=\"icon\" data-a=\"say\" data-id=\"'+w.id+'\" data-sx=\"'+k+'\" data-ex=\"1\" aria-label=\"'+tl('Pronounce sentence')+'\">'+ICON+'</button></div><p class=\"exen\">'+esc(s[1])+'</p>'}\n"+
"function trPool(){");
  rep("  var p=pool().filter(function(w){return w.ex&&w.exEn}), lv=curLevel();","  var p=exAll(pool().filter(function(w){return w.ex&&w.exEn})), lv=curLevel();");
  rep("function trKey(w){return 'tr:'+w.id}","function trKey(w){return 'tr:'+w.id+(w.sx?'.'+w.sx:'')}");
  // speaker buttons in Translate say the sentence on screen
  var a="data-id=\"'+w.id+tl('\" data-ex=\"1\"", b="data-id=\"'+w.id+(w.sx?'\" data-sx=\"'+w.sx:'')+tl('\" data-ex=\"1\"";
  if(T.split(a).length<3) throw new Error('say buttons'); T=T.split(a).join(b);
  rep("    if(w) speak(d.ex?w.ex:(w.art?w.art+' ':'')+w.de);","    if(w&&d.ex&&d.sx&&EXS[w.id]&&EXS[w.id][d.sx-1]){speak(EXS[w.id][d.sx-1][0]);return}\n    if(w) speak(d.ex?w.ex:(w.art?w.art+' ':'')+w.de);");
  // flashcard back: one more example, a different one each day
  rep("<p class=\"exen\">'+esc(w.exEn||'')+'</p>':'')+'</div>';","<p class=\"exen\">'+esc(w.exEn||'')+'</p>'+exMore(w):'')+'</div>';");
  // Spanish translations of the extra sentences (German app)
  if(ESX) rep("  STORIES.forEach(function(st){var t=ESD.s[st.id];if(t){st.en=t.es;st.qs=t.qs}});","  STORIES.forEach(function(st){var t=ESD.s[st.id];if(t){st.en=t.es;st.qs=t.qs}});\n  if(ESD.x) Object.keys(EXS).forEach(function(id){var t=ESD.x[id];if(t)EXS[id].forEach(function(s,i){if(t[i])s[1]=t[i]})});");
  // English dictation also uses the extra sentences
  rep("out.push({t:w.ex,es:w.exEn,lv:l||lv})})","out.push({t:w.ex,es:w.exEn,lv:l||lv});(EXS[w.id]||[]).forEach(function(s){if(toks(s[0]).length<=18)out.push({t:s[0],es:s[1],lv:l||lv})})})",true);
  // UI string
  var m=T.match(/\nvar ES=(LANG==='es'\?)(\{.*\})(:\{\});?\n/)||T.match(/\nvar ES=()(\{.*\})();?\n/); if(!m) throw new Error('ES line');
  var es=JSON.parse(m[2]); es['Another example']='Otro ejemplo'; if(!es['Pronounce sentence'])es['Pronounce sentence']='Pronunciar la frase';
  T=T.replace(m[0],function(){return '\nvar ES='+(m[1]||'')+J(es)+(m[3]||'')+';\n'});
  if(ESX){var d=T.match(/\nvar ESD=LANG==='es'\?(\{.*\})(:\{\};?|:null;?)\n/); if(!d) throw new Error('ESD line');
    var o=JSON.parse(d[1]); o.x=ESX; T=T.replace(d[0],function(){return "\nvar ESD=LANG==='es'?"+J(o)+d[2]+'\n'})}
  return T;
};
