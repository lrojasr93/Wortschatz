// ---- Guided verb path (Practice → Guided verb path) ----
// 20 stages in a fixed order: the most used verbs and the basic forms first (present, A1),
// then the Perfekt (A2), the Präteritum and mixed reviews (B1), and the rest of the verbs (B1/B2).
// Each stage: short explanation + example table, then 10 questions (the first ones are multiple choice,
// the rest are typed). Passing = passN(10) = 8; that unlocks the next stage. Best score in S.vgp[id].
// VFREQ: the verbs of this app ordered from most to least used in German (approximate rank, after the
// usual frequency dictionaries such as Jones & Tschirner, "A Frequency Dictionary of German").
var VFREQ=['sein','haben','werden','können','müssen','sagen','machen','geben','kommen','sollen','wollen','gehen','wissen','sehen','lassen','stehen','finden','bleiben','liegen','heißen','denken','nehmen','tun','dürfen','glauben','halten','mögen','zeigen','sprechen','bringen','leben','fahren','meinen','fragen','kennen','stellen','spielen','arbeiten','brauchen','lernen','verstehen','bekommen','beginnen','schreiben','laufen','versuchen','erklären','sitzen','ziehen','fallen','treffen','suchen','erreichen','tragen','lesen','aussehen','anfangen','entwickeln','wohnen','betreffen','warten','helfen','gewinnen','schließen','bieten','studieren','vergleichen','hören','kaufen','entscheiden','beschreiben','steigen','verdienen','wachsen','sterben','öffnen','besuchen','essen','trinken','antworten','bezahlen','lieben','reisen','fliegen','vergessen','schlafen','kochen','benutzen','ankommen','einladen','vorschlagen','anrufen','zunehmen','abhängen','nachdenken','diskutieren','vorbereiten','zurückkommen','mitkommen','aufstehen','einkaufen','fernsehen','aufmachen','zumachen','abfahren','ausgeben','umziehen','einschlafen','waschen','werfen','empfehlen','leiden','streiten','vermissen','sparen','verbessern','mieten','präsentieren','teilnehmen','herunterladen','verschieben','testen','speichern','messen','schätzen','berechnen','analysieren','programmieren','vorhersagen','behaupten','berücksichtigen','verhindern','überzeugen','beeinflussen','fördern','ermöglichen','verwirklichen','bewältigen','kritisieren','ablehnen','durchführen','zustimmen','verbieten','vermeiden','beweisen','unterscheiden','widersprechen','verschwinden','überweisen','zwingen','schweigen'];
function vRank(v){var i=VFREQ.indexOf(v.inf);return i<0?900+VERBS.indexOf(v):i}
function vByFreq(list){return list.slice().sort(function(a,b){return vRank(a)-vRank(b)})}
function gx(a){return LANG==='es'?a[1]:a[0]}
function vgV(infs){return infs.map(function(i){for(var k=0;k<VERBS.length;k++)if(VERBS[k].inf===i)return VERBS[k]}).filter(Boolean)}
function vgTop(n,f){return vByFreq(VERBS.filter(f||function(){return true})).slice(0,n)}
var VGLV={A1:['The basics: the present','Lo básico: el presente'],A2:['Talking about the past: Perfekt','Hablar del pasado: el Perfekt'],B1:['Präteritum and everything mixed','Präteritum y todo mezclado'],B2:['Beyond the basics','Más allá de lo básico']};
var VGP=[
 {id:'sein',lv:'A1',t:'pres',title:['sein (to be)','sein (ser / estar)'],
  why:['The most used verb in German, and fully irregular: learn its six forms by heart. <b>ich bin, du bist, er ist, wir sind, ihr seid, sie sind</b>.','El verbo más usado del alemán, y totalmente irregular: hay que aprender sus seis formas de memoria. <b>ich bin, du bist, er ist, wir sind, ihr seid, sie sind</b>.'],
  vs:function(){return vgV(['sein'])}},
 {id:'haben',lv:'A1',t:'pres',title:['haben (to have)','haben (tener)'],
  why:['The second most used verb. Only du and er change: <b>du hast, er hat</b> (no b). You will also need it for the past (Perfekt).','El segundo verbo más usado. Solo cambian du y er: <b>du hast, er hat</b> (sin b). También lo necesitarás para el pasado (Perfekt).'],
  vs:function(){return vgV(['haben'])}},
 {id:'regpres',lv:'A1',t:'pres',title:['Regular verbs in the present','Verbos regulares en presente'],
  why:['Most verbs follow one pattern: stem + <b>-e, -st, -t, -en, -t, -en</b> (mach-e, mach-st, mach-t…). If the stem ends in -t or -d, add an e: <b>du arbeitest, er arbeitet</b>. If it ends in -s, -ß or -z, du only adds -t: <b>du heißt</b>.','La mayoría de los verbos siguen un solo patrón: raíz + <b>-e, -st, -t, -en, -t, -en</b> (mach-e, mach-st, mach-t…). Si la raíz termina en -t o -d, se agrega una e: <b>du arbeitest, er arbeitet</b>. Si termina en -s, -ß o -z, du solo agrega -t: <b>du heißt</b>.'],
  vs:function(){return vgV(['sagen','machen','kommen','gehen','stehen','finden','bleiben','liegen','heißen','glauben','spielen','arbeiten'])}},
 {id:'wwt',lv:'A1',t:'pres',title:['werden, wissen, tun','werden, wissen, tun'],
  why:['Three very common verbs with their own forms. <b>werden</b>: du wirst, er wird. <b>wissen</b> is like a modal: ich weiß, du weißt, er weiß (no ending for ich and er). <b>tun</b>: ich tue, wir tun.','Tres verbos muy usados con formas propias. <b>werden</b>: du wirst, er wird. <b>wissen</b> funciona como un modal: ich weiß, du weißt, er weiß (sin terminación en ich y er). <b>tun</b>: ich tue, wir tun.'],
  vs:function(){return vgV(['werden','wissen','tun'])}},
 {id:'eie',lv:'A1',t:'pres',title:['Vowel change e → i / ie','Cambio de vocal e → i / ie'],
  why:['Many frequent irregular verbs change their vowel, but <b>only with du and er/sie/es</b>: geben → du gibst, er gibt; sehen → du siehst, er sieht; nehmen → du nimmst, er nimmt. ich, wir, ihr and sie stay regular.','Muchos irregulares frecuentes cambian la vocal, pero <b>solo con du y er/sie/es</b>: geben → du gibst, er gibt; sehen → du siehst, er sieht; nehmen → du nimmst, er nimmt. ich, wir, ihr y sie quedan regulares.'],
  vs:function(){return vgV(['geben','sehen','nehmen','sprechen','lesen','helfen','essen','treffen'])}},
 {id:'aae',lv:'A1',t:'pres',title:['Vowel change a → ä, au → äu','Cambio de vocal a → ä, au → äu'],
  why:['Same idea with a: <b>du fährst, er fährt</b>; <b>du lässt, er lässt</b>; <b>du hältst, er hält</b>; and laufen → <b>du läufst, er läuft</b>. Again only du and er/sie/es change.','La misma idea con la a: <b>du fährst, er fährt</b>; <b>du lässt, er lässt</b>; <b>du hältst, er hält</b>; y laufen → <b>du läufst, er läuft</b>. De nuevo solo cambian du y er/sie/es.'],
  vs:function(){return vgV(['lassen','halten','fahren','laufen','tragen','fallen','schlafen','waschen'])}},
 {id:'modal',lv:'A1',t:'pres',title:['Modal verbs','Verbos modales'],
  why:['können, müssen, wollen, sollen, dürfen, mögen. ich and er have the same form and <b>no ending</b>: ich kann, er kann; ich muss, er muss. Most change the vowel in the singular (ich will, wir wollen). The second verb goes to the end: <b>Ich kann heute nicht kommen.</b>','können, müssen, wollen, sollen, dürfen, mögen. ich y er tienen la misma forma y <b>sin terminación</b>: ich kann, er kann; ich muss, er muss. Casi todos cambian la vocal en singular (ich will, wir wollen). El segundo verbo va al final: <b>Ich kann heute nicht kommen.</b>'],
  vs:function(){return vgV(['können','müssen','sollen','wollen','dürfen','mögen'])}},
 {id:'sep',lv:'A1',t:'pres',title:['Separable verbs','Verbos separables'],
  why:['anfangen, aufstehen, anrufen… The prefix goes to the <b>end of the sentence</b>: <b>Ich stehe um 7 Uhr auf.</b> The verb part is conjugated as usual, vowel change included: du fängst an. Type both parts, for example “stehe auf”.','anfangen, aufstehen, anrufen… El prefijo se va al <b>final de la frase</b>: <b>Ich stehe um 7 Uhr auf.</b> La parte del verbo se conjuga como siempre, con cambio de vocal incluido: du fängst an. Escribe las dos partes, por ejemplo “stehe auf”.'],
  vs:function(){return vgV(['aussehen','anfangen','ankommen','einladen','anrufen','aufstehen','einkaufen','mitkommen','fernsehen'])}},
 {id:'rev1',lv:'A1',t:'pres',mc:0,title:['Review: the 20 most used verbs','Repaso: los 20 verbos más usados'],
  why:['Everything from this level mixed, only with the 20 verbs you will hear most. All answers are typed.','Todo lo de este nivel mezclado, solo con los 20 verbos que más vas a escuchar. Todas las respuestas se escriben.'],
  vs:function(){return vgTop(20)}},
 {id:'phreg',lv:'A2',t:'perf',title:['Perfekt: haben + ge…t','Perfekt: haben + ge…t'],
  why:['Spoken German talks about the past with the Perfekt: <b>haben/sein in the present + participle at the end</b>. Regular verbs make the participle with <b>ge- + stem + -t</b>: machen → <b>hat gemacht</b>, sagen → <b>hat gesagt</b>. Type both words, for example “hat gemacht”.','En el alemán hablado el pasado se cuenta con el Perfekt: <b>haben/sein en presente + participio al final</b>. Los regulares forman el participio con <b>ge- + raíz + -t</b>: machen → <b>hat gemacht</b>, sagen → <b>hat gesagt</b>. Escribe las dos palabras, por ejemplo “hat gemacht”.'],
  vs:function(){return vgV(['haben']).concat(vgTop(9,function(v){return pType(v)==='hreg'&&v.g!=='mod'&&!vIrr(v).past}))}},
 {id:'phirr',lv:'A2',t:'perf',title:['Perfekt: haben + ge…en and mixed verbs','Perfekt: haben + ge…en y verbos mixtos'],
  why:['Irregular verbs end in <b>-en</b> and often change the vowel: sehen → hat gesehen, nehmen → hat <b>genommen</b>, finden → hat <b>gefunden</b>, schreiben → hat <b>geschrieben</b>. Mixed verbs take -t but change the stem: denken → hat <b>gedacht</b>, bringen → hat <b>gebracht</b>, wissen → hat <b>gewusst</b>. These participles are learned one by one, starting with the most used.','Los irregulares terminan en <b>-en</b> y muchas veces cambian la vocal: sehen → hat gesehen, nehmen → hat <b>genommen</b>, finden → hat <b>gefunden</b>, schreiben → hat <b>geschrieben</b>. Los verbos mixtos llevan -t pero cambian la raíz: denken → hat <b>gedacht</b>, bringen → hat <b>gebracht</b>, wissen → hat <b>gewusst</b>. Estos participios se aprenden uno por uno, empezando por los más usados.'],
  vs:function(){return vgTop(12,function(v){return pType(v)==='hirr'||(pType(v)==='hreg'&&vIrr(v).past&&v.g!=='mod'&&v.inf!=='haben')})}},
 {id:'psein',lv:'A2',t:'perf',title:['Perfekt with sein','Perfekt con sein'],
  why:['Verbs of <b>movement from A to B</b> or <b>change of state</b> use sein, plus sein and bleiben themselves: <b>ist gegangen, ist gekommen, ist gefahren, ist geworden, ist gewesen, ist geblieben</b>. ich bin gegangen, du bist gegangen…','Los verbos de <b>movimiento de A a B</b> o de <b>cambio de estado</b> usan sein, además de sein y bleiben: <b>ist gegangen, ist gekommen, ist gefahren, ist geworden, ist gewesen, ist geblieben</b>. ich bin gegangen, du bist gegangen…'],
  vs:function(){return vgTop(10,function(v){return pType(v)==='sein'})}},
 {id:'pnoge',lv:'A2',t:'perf',title:['Perfekt: no ge- and separable','Perfekt: sin ge- y separables'],
  why:['Two special cases. Verbs with an unstressed prefix (be-, ver-, er-…) or ending in -ieren have <b>no ge-</b>: hat verstanden, hat bekommen, hat studiert. In separable verbs <b>ge- goes in the middle</b>: hat angefangen, hat eingekauft, ist aufgestanden.','Dos casos especiales. Los verbos con prefijo átono (be-, ver-, er-…) o terminados en -ieren van <b>sin ge-</b>: hat verstanden, hat bekommen, hat studiert. En los separables <b>ge- va en medio</b>: hat angefangen, hat eingekauft, ist aufgestanden.'],
  vs:function(){return vByFreq(vgTop(6,function(v){return pType(v)==='noge'}).concat(vgTop(5,function(v){return !!vSplit(v).pre})))}},
 {id:'rev2',lv:'A2',t:'perf',mc:0,title:['Review: Perfekt of the most used verbs','Repaso: Perfekt de los verbos más usados'],
  why:['The Perfekt of the 25 most used verbs, all types mixed. Think first: haben or sein? ge-…-t or ge-…-en?','El Perfekt de los 25 verbos más usados, todos los tipos mezclados. Piensa primero: ¿haben o sein? ¿ge-…-t o ge-…-en?'],
  vs:function(){return vgTop(25)}},
 {id:'prkey',lv:'B1',t:'past',title:['Präteritum: sein, haben, werden, modals','Präteritum: sein, haben, werden y modales'],
  why:['In speech the Präteritum is used mostly with these verbs: <b>war, hatte, wurde, konnte, musste, wollte, sollte, durfte</b>. ich and er have the same form (ich war, er war); the rest adds endings: du warst, wir waren, ihr wart.','Al hablar, el Präteritum se usa sobre todo con estos verbos: <b>war, hatte, wurde, konnte, musste, wollte, sollte, durfte</b>. ich y er tienen la misma forma (ich war, er war); los demás agregan terminación: du warst, wir waren, ihr wart.'],
  vs:function(){return vgV(['sein','haben','werden','können','müssen','sollen','wollen','dürfen'])}},
 {id:'prreg',lv:'B1',t:'past',title:['Präteritum of regular verbs','Präteritum de los verbos regulares'],
  why:['Stem + <b>-te</b> + ending: ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten. After -t or -d add an e: <b>arbeitete</b>. It is typical of written German: news, stories, reports.','Raíz + <b>-te</b> + terminación: ich machte, du machtest, er machte, wir machten, ihr machtet, sie machten. Después de -t o -d se agrega una e: <b>arbeitete</b>. Es típico del alemán escrito: noticias, cuentos, informes.'],
  vs:function(){return vgTop(10,function(v){return !vIrr(v).past&&v.g!=='mod'})}},
 {id:'prirr',lv:'B1',t:'past',title:['Präteritum of irregular verbs','Präteritum de los verbos irregulares'],
  why:['Irregular verbs change the vowel and take <b>no -te</b>: gehen → <b>ging</b>, kommen → <b>kam</b>, geben → <b>gab</b>, sehen → <b>sah</b>, finden → <b>fand</b>. ich and er have no ending (ich ging, er ging); du gingst, wir gingen. Mixed verbs do both: denken → <b>dachte</b>, wissen → <b>wusste</b>.','Los irregulares cambian la vocal y <b>no llevan -te</b>: gehen → <b>ging</b>, kommen → <b>kam</b>, geben → <b>gab</b>, sehen → <b>sah</b>, finden → <b>fand</b>. ich y er van sin terminación (ich ging, er ging); du gingst, wir gingen. Los mixtos hacen las dos cosas: denken → <b>dachte</b>, wissen → <b>wusste</b>.'],
  vs:function(){return vgTop(12,function(v){return vIrr(v).past&&v.g!=='mod'&&['sein','haben','werden'].indexOf(v.inf)<0})}},
 {id:'rev3',lv:'B1',t:'mix',mc:0,title:['The 30 most used verbs in three tenses','Los 30 verbos más usados en tres tiempos'],
  why:['Present, Perfekt and Präteritum mixed, with the 30 verbs that make up most of what you will read and hear. If you pass this, you know the core of German verbs.','Presente, Perfekt y Präteritum mezclados, con los 30 verbos que forman la mayor parte de lo que vas a leer y escuchar. Si apruebas esta etapa, dominas el núcleo de los verbos alemanes.'],
  vs:function(){return vgTop(30)}},
 {id:'lvB1',lv:'B2',t:'mix',mc:3,title:['B1 verbs','Verbos de nivel B1'],
  why:['Verbs for work, money, opinions and everyday problems (bieten, entscheiden, verdienen, umziehen…), from most to least used, in the three tenses.','Verbos para el trabajo, el dinero, las opiniones y los problemas del día a día (bieten, entscheiden, verdienen, umziehen…), de los más a los menos usados, en los tres tiempos.'],
  vs:function(){return vByFreq(VERBS.filter(function(v){return vLevel(v)==='B1'}))}},
 {id:'lvB2',lv:'B2',t:'mix',mc:3,title:['B2 verbs','Verbos de nivel B2'],
  why:['Verbs to argue and discuss (behaupten, überzeugen, vermeiden, zustimmen…), in the three tenses. Many have no ge- (be-, ver-, über-) or are separable.','Verbos para argumentar y discutir (behaupten, überzeugen, vermeiden, zustimmen…), en los tres tiempos. Muchos van sin ge- (be-, ver-, über-) o son separables.'],
  vs:function(){return vByFreq(VERBS.filter(function(v){return vLevel(v)==='B2'}))}}
];
var VGN=10;
function vgPassed(k){return ((S.vgp||{})[VGP[k].id]||0)>=passN(VGN)}
function vgOpen(k){return k===0||vgPassed(k-1)}
function vgNext(){for(var k=0;k<VGP.length;k++)if(!vgPassed(k))return k;return -1}
function vgDone(){var n=0;for(var k=0;k<VGP.length;k++)if(vgPassed(k))n++;return n}
// Wrong but plausible answers: the regular form, the other auxiliary, other persons of the same tense
function vgChoices(v,t,p){
  var ans=vForm(v,t,p), out=[], seen={}; seen[vnorm(ans)]=1;
  function add(x){var k=vnorm(x);if(x&&!seen[k]){seen[k]=1;out.push(x)}}
  var trap=[];
  if(t==='pres'){var rg=vRegular(v);if(vSplit(v).pre)rg=rg.map(function(f){return f+' '+vSplit(v).pre});trap.push(rg[p])}
  if(t==='perf'){var sp=perfForms(v)[p].split(' '),o=v.perf.split(' ')[0]==='ist'?AUX.hat:AUX.ist;trap.push(o[p]+' '+sp.slice(1).join(' '))}
  if(t==='past'){var st=vStem(vSplit(v).base),pf=pastForms(v)[p];if(vIrr(v).past&&!/te( |$)/.test(pf.split(' ')[0]))trap.push(st+'te'+(vSplit(v).pre?' '+vSplit(v).pre:''));trap.push(v.pres[p])}
  trap.forEach(add);
  shuffle([0,1,2,3,4,5].filter(function(k){return k!==p})).forEach(function(k){add(vForm(v,t,k))});
  ['pres','past','perf'].forEach(function(tt){if(tt!==t)add(vForm(v,tt,p))});
  return shuffle(out.slice(0,3).concat([ans]));
}
function vgQs(k){
  var st=VGP[k], vs=st.vs(), qs=[], seen={}, nmc=st.mc==null?4:st.mc;
  var pool=vs.length>VGN?shuffle(vs).slice(0,VGN):vs;
  // few verbs (sein, haben): each person can come twice, once to choose and once to type
  var pers=[], tries=0, rep=Math.ceil(VGN/(pool.length*(st.t==='mix'?18:6)));
  while(qs.length<VGN&&tries<500){
    tries++;
    if(!pers.length) pers=shuffle([0,1,2,3,4,5]);
    var v=pool[qs.length%pool.length], t=st.t==='mix'?['pres','perf','past'][Math.floor(Math.random()*3)]:st.t, p=pers.pop();
    var key=v.inf+t+p; if((seen[key]||0)>=rep) continue; seen[key]=(seen[key]||0)+1;
    qs.push({v:v,t:t,p:p});
  }
  qs=shuffle(qs);
  // keep the same question from coming twice in a row
  for(var i=1;i<qs.length;i++){var a=qs[i-1],b=qs[i];if(a.v===b.v&&a.t===b.t&&a.p===b.p){for(var j=i+1;j<qs.length;j++){var c=qs[j];if(!(c.v===a.v&&c.t===a.t&&c.p===a.p)){qs[i]=c;qs[j]=b;break}}}}
  qs.forEach(function(c,i){if(i<nmc){c.mc=1;c.opts=vgChoices(c.v,c.t,c.p)}});
  return qs;
}
function vgOpts(c){
  return '<p class="qlabel">'+gx(['Choose the right form','Elige la forma correcta'])+'</p><div class="opts">'+c.opts.map(function(o){return '<button class="opt" data-a="vgpick" data-v="'+esc(o)+'">'+esc(PERS[c.p].split('/')[0])+' <b>'+esc(o)+'</b></button>'}).join('')+'</div>';
}
function vgTable(v,t){
  if(t==='mix') return learnTable(v);
  var x=vIrr(v), F=t==='pres'?v.pres:t==='past'?pastForms(v):perfForms(v);
  var h='<div class="vtw"><table class="vt"><thead><tr><th></th><th class="on">'+esc(TNAME[t])+'</th></tr></thead><tbody>';
  ['ich','du','er/sie/es','wir','ihr','sie/Sie'].forEach(function(pp,k){
    var irr=t==='pres'?x.pres[k]:t==='past'?x.past:x.strong;
    h+='<tr><th>'+pp+'</th><td class="'+(irr?'vi':'')+'"><button class="vcell" data-a="vsay" data-t="'+esc(pp.split('/')[0]+' '+F[k])+'" aria-label="'+esc(pp.split('/')[0]+' '+F[k])+'">'+esc(F[k])+'</button></td></tr>';
  });
  return h+'</tbody></table><p class="vcap">'+gx(['Tap a form to hear it. <span class="vi">Marked</span> forms are irregular.','Toca una forma para escucharla. Las formas <span class="vi">marcadas</span> son irregulares.'])+'</p></div>';
}
function vgMulti(vs,t){
  var h='<div class="vtw"><table class="vt"><thead><tr><th></th>'+vs.map(function(v){return '<th class="on">'+esc(v.inf)+'</th>'}).join('')+'</tr></thead><tbody>';
  ['ich','du','er/sie/es','wir','ihr','sie/Sie'].forEach(function(pp,k){
    h+='<tr><th>'+pp+'</th>'+vs.map(function(v){var x=vIrr(v),F=t==='pres'?v.pres:t==='past'?pastForms(v):perfForms(v),irr=t==='pres'?x.pres[k]:t==='past'?x.past:x.strong;
      return '<td class="'+(irr?'vi':'')+'"><button class="vcell" data-a="vsay" data-t="'+esc(pp.split('/')[0]+' '+F[k])+'" aria-label="'+esc(pp.split('/')[0]+' '+F[k])+'">'+esc(F[k])+'</button></td>'}).join('')+'</tr>';
  });
  return h+'</tbody></table><p class="vcap">'+esc(TNAME[t])+' · '+gx(['Tap a form to hear it. <span class="vi">Marked</span> forms are irregular.','Toca una forma para escucharla. Las formas <span class="vi">marcadas</span> son irregulares.'])+'</p></div>';
}
function vgHome(){
  var nx=vgNext(), done=vgDone(), h='';
  h+='<div class="panel"><h2>🧭 '+gx(['Guided verb path','Ruta guiada de verbos'])+'</h2><p class="sub">'+gx(['Start with the verbs Germans use most and their basic forms, then move step by step to the past tenses and less common verbs. Pass a stage (8 of 10) to open the next one.','Empieza por los verbos que más usan los alemanes y sus formas básicas, y avanza paso a paso hacia los tiempos del pasado y los verbos menos comunes. Aprueba una etapa (8 de 10) para abrir la siguiente.'])+'</p>'+
    '<div class="prog" aria-hidden="true"><i style="width:'+Math.round(done/VGP.length*100)+'%"></i></div><p class="sub">'+done+' / '+VGP.length+' '+gx(['stages passed','etapas aprobadas'])+'</p>'+
    (nx>=0?'<button class="btn wide" data-a="vgopen" data-v="'+nx+'">'+(done?gx(['Continue: ','Continuar: ']):gx(['Start: ','Empezar: ']))+esc(gx(VGP[nx].title))+'</button>':'<p class="note">'+gx(['You finished the whole path. Repeat any stage to keep the forms fresh.','Terminaste toda la ruta. Repite cualquier etapa para mantener las formas frescas.'])+'</p>')+'</div>';
  var lv='';
  VGP.forEach(function(st,k){
    if(st.lv!==lv){if(lv)h+='</div>';lv=st.lv;h+='<h3 class="vglv">'+lv+' · '+esc(gx(VGLV[lv]))+'</h3><div class="vgl">'}
    var ok=vgPassed(k), open=vgOpen(k), best=(S.vgp||{})[st.id];
    var vs=st.vs().slice(0,4).map(function(v){return v.inf}).join(', ');
    h+='<button class="opt vgs'+(k===nx?' vgcur':'')+'" data-a="vgopen" data-v="'+k+'"><span class="vgn'+(ok?' ok':'')+'" aria-hidden="true">'+(ok?'✓':open?k+1:'🔒')+'</span><span class="vgt"><b>'+esc(gx(st.title))+'</b><span class="exen">'+esc(TNAME[st.t]||gx(['Three tenses','Tres tiempos']))+' · '+esc(vs)+(st.vs().length>4?'…':'')+'</span></span>'+(best!=null?'<span class="vgb">'+best+'/'+VGN+'</span>':'')+'</button>';
  });
  return h+'</div>';
}
function vgIntro(k){
  var st=VGP[k], vs=st.vs(), nmc=st.mc==null?4:st.mc, h='';
  h+='<div class="vgback"><button class="link" data-a="vghome">← '+gx(['Guided verb path','Ruta guiada de verbos'])+'</button></div>';
  h+='<div class="panel"><p class="qn">'+st.lv+' · '+gx(['Stage','Etapa'])+' '+(k+1)+' / '+VGP.length+(vgPassed(k)?' · ✓ '+gx(['passed','aprobada']):'')+'</p><h2>'+esc(gx(st.title))+'</h2><p>'+gx(st.why)+'</p>';
  // Few verbs: one table with all of them side by side. More verbs: tap a chip to see that verb's forms.
  var all=vs.length<=3&&st.t!=='mix', sel=all?0:Math.min(ui.vgex||0,vs.length-1);
  h+='<p class="qlabel" style="margin-top:12px">'+gx(['Verbs in this stage, most used first','Verbos de esta etapa, del más usado al menos usado'])+'</p>';
  if(!all) h+='<p class="sub vghint">👆 '+gx(['Tap a verb to see its forms.','Toca un verbo para ver sus formas.'])+'</p>';
  h+='<div class="chips vgvs" role="group">'+vs.map(function(v,i){return all?'<span class="chip"><b>'+esc(v.inf)+'</b> · '+esc(v.en)+'</span>':'<button class="chip" data-a="vgex" data-v="'+i+'" aria-pressed="'+(i===sel)+'"><b>'+esc(v.inf)+'</b> · '+esc(v.en)+'</button>'}).join('')+'</div>';
  if(all){
    h+='<p class="qlabel" style="margin-top:12px">'+gx(['The forms','Las formas'])+'</p>'+vgMulti(vs,st.t);
    vs.forEach(function(v){var e=VEX[v.inf];if(e)h+='<div class="exrow"><p class="ex">'+esc(e[0])+'</p><button class="icon" data-a="vsay" data-t="'+esc(e[0])+'" aria-label="'+esc(e[0])+'">'+ICON+'</button></div><p class="exen">'+esc(e[1])+'</p>'});
  } else {
    var sv=vs[sel];
    h+='<p class="qlabel" style="margin-top:12px">'+gx(['Forms of ','Formas de '])+'<b>'+esc(sv.inf)+'</b></p>'+vgTable(sv,st.t);
    var e=VEX[sv.inf]; if(e) h+='<div class="exrow"><p class="ex">'+esc(e[0])+'</p><button class="icon" data-a="vsay" data-t="'+esc(e[0])+'" aria-label="'+esc(e[0])+'">'+ICON+'</button></div><p class="exen">'+esc(e[1])+'</p>';
  }
  h+='<p class="sub vginfo">'+(nmc?gx(['10 questions: the first ','10 preguntas: las primeras '])+nmc+gx([' are multiple choice, then you type the form.',' son de elegir y después escribes la forma.']):gx(['10 questions, all typed.','10 preguntas, todas para escribir.']))+' '+gx(['You need ','Necesitas '])+passN(VGN)+gx([' of 10 to pass.',' de 10 para aprobar.'])+'</p>';
  if(!vgOpen(k)) h+='<p class="note">🔒 '+gx(['Recommended: pass “','Recomendado: aprueba primero «'])+esc(gx(VGP[k-1].title))+gx(['” first. If you already know this, you can take the stage anyway.','». Si ya lo sabes, puedes hacer la etapa igual.'])+'</p>';
  return h+'<button class="btn wide" data-a="vgstart" data-v="'+k+'">'+gx(['Start 10 questions','Empezar 10 preguntas'])+'</button></div>';
}
function vgDoneHtml(q){
  var k=q.gp, ok=q.score>=passN(q.qs.length), nx=k+1<VGP.length?k+1:-1, h='<div class="done">';
  if(ok){
    h+='<h2>'+gx(['Stage passed','Etapa aprobada'])+'</h2><div class="score">'+q.score+'/'+q.qs.length+'</div><p class="sub">'+esc(gx(VGP[k].title))+(nx>=0?' · '+gx(['Next: ','Siguiente: '])+esc(gx(VGP[nx].title)):'')+'</p>';
    h+=(nx>=0?'<button class="btn wide" data-a="vgopen" data-v="'+nx+'">'+gx(['Next stage','Siguiente etapa'])+'</button>':'<p class="sub">'+gx(['You finished the whole path!','¡Terminaste toda la ruta!'])+'</p>')+'<button class="btn ghost wide" data-a="vgstart" data-v="'+k+'">'+gx(['Repeat this stage','Repetir esta etapa'])+'</button>';
  } else {
    h+='<h2>'+gx(['Not passed yet','Aún no aprobada'])+'</h2><div class="score">'+q.score+'/'+q.qs.length+'</div><p class="sub">'+esc(gx(['You need ','Necesitas '])+passN(q.qs.length)+gx([' of ',' de '])+q.qs.length+'. '+gx(['Read the explanation and the table again, then retry.','Vuelve a leer la explicación y la tabla, y reinténtalo.']))+'</p>';
    h+='<button class="btn wide" data-a="vgstart" data-v="'+k+'">'+gx(['Try again','Intentar de nuevo'])+'</button><button class="btn ghost wide" data-a="vgopen" data-v="'+k+'">'+gx(['See the explanation','Ver la explicación'])+'</button>';
  }
  return h+'<button class="btn ghost wide" data-a="vghome">'+gx(['Back to the path','Volver a la ruta'])+'</button></div>';
}
function vgSave(q){
  if(!q||q.gp==null||q.saved||q.i<q.qs.length) return;
  q.saved=1; S.vgp=S.vgp||{}; var id=VGP[q.gp].id; S.vgp[id]=Math.max(S.vgp[id]||0,q.score); save();
}
