// Verb lessons ("How German verbs work"): every lesson that names several verbs gets a row of verb
// buttons; tapping one shows all its forms (present, past, perfect) and its example, without closing the lesson.
// Needs the guided verb path first (uses vgV, gx, .vgvs, .vghint). Usage: node merge-formas-lecciones.js in.html out.html
var fs=require('fs');
var src=fs.readFileSync(process.argv[2],'utf8');
if(src.indexOf('function vxBox(')>-1) throw new Error('already merged');
if(src.indexOf('function vgHome(')<0) throw new Error('run merge-verbos-guiados.js first');
function rep(a,b){if(src.split(a).length!==2) throw new Error('rep count '+a.slice(0,70)); src=src.replace(a,function(){return b})}
var code=[
"// Verbs named in each lesson (by lesson index): tap one to see all of its forms",
"var VXL={0:['machen','arbeiten','heißen','lernen','wohnen'],1:['sprechen','sehen','fahren','laufen','essen','geben','helfen','nehmen','lesen','schlafen'],2:['aufstehen','anrufen','einkaufen','anfangen','fernsehen','mitkommen'],3:['können','müssen','wollen','dürfen','sollen','mögen'],4:['machen','lernen','arbeiten','gehen','kommen','sprechen'],5:['machen','lernen','sprechen','gehen','studieren','besuchen','verstehen','einkaufen','fahren','kommen'],6:['fahren','wissen','gehen','bleiben','schreiben','fliegen','trinken','schließen','bringen','denken','kennen']};",
"function vxBox(k,sel){",
"  var vs=vgV(VXL[k]||[]); if(!vs.length) return ''; sel=Math.min(sel||0,vs.length-1); var v=vs[sel], e=VEX[v.inf];",
"  var h='<div class=\"vx\" data-vx=\"'+k+'\"><p class=\"qlabel\" style=\"margin-top:14px\">'+gx(['The verbs of this lesson','Los verbos de esta lección'])+'</p><p class=\"sub vghint\">👆 '+gx(['Tap a verb to see all its forms.','Toca un verbo para ver todas sus formas.'])+'</p>';",
"  h+='<div class=\"chips vgvs\" role=\"group\">'+vs.map(function(x,i){return '<button class=\"chip\" data-a=\"vxsel\" data-k=\"'+k+'\" data-v=\"'+i+'\" aria-pressed=\"'+(i===sel)+'\"><b>'+esc(x.inf)+'</b> · '+esc(x.en)+'</button>'}).join('')+'</div>';",
"  h+='<p class=\"qlabel\" style=\"margin-top:8px\">'+gx(['Forms of ','Formas de '])+'<b>'+esc(v.inf)+'</b></p>'+learnTable(v);",
"  if(e) h+='<div class=\"exrow\"><p class=\"ex\">'+esc(e[0])+'</p><button class=\"icon\" data-a=\"vsay\" data-t=\"'+esc(e[0])+'\" aria-label=\"'+esc(e[0])+'\">'+ICON+'</button></div><p class=\"exen\">'+esc(e[1])+'</p>';",
"  return h+'</div>';",
"}",
"// The lesson text gets small translations after verb names (vlTr); the buttons are added after that, so they don't",
"function vxFill(html){return html.replace(/<i data-vxph=\"(\\d+)\"><\\/i>/g,function(m,k){return vxBox(+k,(ui.vx||{})[k])})}",
"function vLesson(){"].join('\n');
rep("function vLesson(){",code);
rep("'</span></summary><div class=\"rule-body\">'+vlTr(x.b)+","'</span></summary><div class=\"rule-body\">'+vxFill(vlTr(x.b+(VXL[x.k]?'<i data-vxph=\"'+x.k+'\"></i>':'')))+");
rep("  vgex:function(d){ui.vgex=+d.v;render()},","  vgex:function(d){ui.vgex=+d.v;render()},\n  vxsel:function(d){ui.vx=ui.vx||{};ui.vx[d.k]=+d.v;var el=document.querySelector('[data-vx=\"'+d.k+'\"]');if(el)el.outerHTML=vxBox(+d.k,+d.v)},");
fs.writeFileSync(process.argv[3],src);
console.log('verb lessons: forms for every verb added');
