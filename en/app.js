(function(){
var KEY='wordhoard-en-v1';
// Base language: English or Spanish (Español). Chosen in Me → Progress; the page reloads to apply it.
var LANG='es';
var ES={"All":"Todos","Separable":"Separables","No ge-":"Sin ge-","Perfect tense type":"Tipo de Perfekt","haben + ge + stem + t. Regular and mixed verbs: hat gemacht, hat gebracht.":"haben + ge + raíz + t. Verbos regulares y mixtos: hat gemacht, hat gebracht.","haben + ge + stem + en, often with a vowel change: hat gesprochen, hat gegessen.":"haben + ge + raíz + en, a menudo con cambio de vocal: hat gesprochen, hat gegessen.","sein for movement from A to B or a change of state, plus sein and bleiben: ist gegangen, ist geblieben.":"sein para movimiento de A a B o un cambio de estado, y también sein y bleiben: ist gegangen, ist geblieben.","Separable verbs with haben: ge- goes between the prefix and the verb: hat eingekauft, hat angerufen.":"Verbos separables con haben: ge- va entre el prefijo y el verbo: hat eingekauft, hat angerufen.","No ge- for verbs ending in -ieren or starting with be-, ver-, er-, ent-, zer-: hat studiert, hat verstanden.":"Sin ge- en verbos terminados en -ieren o que empiezan con be-, ver-, er-, ent-, zer-: hat studiert, hat verstanden.","❄️ Streak freeze used":"❄️ Protector de racha usado","⭐ Mastered: ":"⭐ Dominada: ","a new word":"una palabra nueva","My job: ":"Mi trabajo: ","<div class=\"panel\"><h2>Vocabulary for your job</h2><p class=\"sub\">Pick your field to get German words you will use at work. You can change it any time; your progress in each field is kept.</p><div class=\"seg\" role=\"group\" aria-label=\"Job\">":"<div class=\"panel\"><h2>Vocabulario para tu trabajo</h2><p class=\"sub\">Elige tu área para aprender palabras en inglés que usarás en el trabajo. Puedes cambiarla cuando quieras; tu progreso en cada área se guarda.</p><div class=\"seg\" role=\"group\" aria-label=\"Trabajo\">","<button class=\"btn ghost wide\" data-a=\"pickjob\">Cancel</button>":"<button class=\"btn ghost wide\" data-a=\"pickjob\">Cancelar</button>"," words</span><button class=\"link\" data-a=\"pickjob\">Change job</button></div>":" palabras</span><button class=\"link\" data-a=\"pickjob\">Cambiar trabajo</button></div>"," to review, ":" por repasar, ","English to German":"Español a inglés","German to English":"Inglés a español","<div class=\"done\"><h2>Session ended</h2><p class=\"sub\">":"<div class=\"done\"><h2>Sesión terminada</h2><p class=\"sub\">","Practice rounds don’t change your progress.":"Las rondas de práctica no cambian tu progreso.","Your answers so far are saved. You went through ":"Tus respuestas hasta ahora están guardadas. Repasaste "," words.":" palabras.","</p><button class=\"btn wide\" data-a=\"lresume\">Start learning again</button><button class=\"btn ghost wide\" data-a=\"practice\">Practice 15 random words</button></div>":"</p><button class=\"btn wide\" data-a=\"lresume\">Volver a aprender</button><button class=\"btn ghost wide\" data-a=\"practice\">Practicar 15 palabras al azar</button></div>","Session complete":"¡Sesión completada!","Nothing to review here":"No hay nada que repasar aquí","Practice rounds don’t change your progress. ":"Las rondas de práctica no cambian tu progreso. ","You went through ":"Repasaste "," words. Flashcards plan your reviews. To make words count as Recognized and Mastered, practise them in Practice, especially Write the word.":" palabras. Las tarjetas planifican tus repasos. Para que las palabras cuenten como Reconocidas y Dominadas, practícalas en Practicar, sobre todo en Escribe la palabra.","Come back later, pick another category, or practice now.":"Vuelve más tarde, elige otra categoría o practica ahora.","</p><button class=\"btn wide\" data-a=\"go\" data-v=\"write\">Write these words in German</button><button class=\"btn ghost wide\" data-a=\"practice\">Practice 15 random words</button></div>":"</p><button class=\"btn wide\" data-a=\"go\" data-v=\"write\">Escribe estas palabras en inglés</button><button class=\"btn ghost wide\" data-a=\"practice\">Practicar 15 palabras al azar</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"lexit\">✕ Exit</button></div>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"lexit\">✕ Salir</button></div>","<button class=\"btn wide\" data-a=\"flip\">Show answer</button>":"<button class=\"btn wide\" data-a=\"flip\">Ver respuesta</button>","<div class=\"row\"><button class=\"btn ghost\" data-a=\"again\">Again</button><button class=\"btn\" data-a=\"good\">Got it</button></div>":"<div class=\"row\"><button class=\"btn ghost\" data-a=\"again\">Otra vez</button><button class=\"btn\" data-a=\"good\">¡La sé!</button></div>","This category has no example sentences to use. Pick another one.":"Esta categoría no tiene frases de ejemplo. Elige otra.","This category has no nouns with articles. Pick another one.":"Esta categoría no tiene sustantivos con artículo. Elige otra.","<div class=\"panel\"><h2>Quick quiz</h2><p class=\"sub\">Up to 10 questions from the selected category.</p><div class=\"seg\" role=\"group\" aria-label=\"Quiz type\">":"<div class=\"panel\"><h2>Quiz rápido</h2><p class=\"sub\">Hasta 10 preguntas de la categoría elegida.</p><div class=\"seg\" role=\"group\" aria-label=\"Tipo de quiz\">","\">Fill the gap</button>":"\">Completa el espacio</button>","\">Write the word</button>":"\">Escribe la palabra</button>","\">Cases: der / den / dem</button></div>":"\">Casos: der / den / dem</button></div>","<p class=\"sub\" style=\"margin:12px 0 0\">You see the English meaning and type the German word. Write nouns with their article, for example “der Tisch”. This is how a word becomes <b>Mastered</b>: type it exactly on ":"<p class=\"sub\" style=\"margin:12px 0 0\">Ves el significado en español y escribes la palabra en inglés. Así una palabra pasa a ser <b>Dominada</b>: escríbela exactamente en "," different days. Words you already recognize come first.</p>":" días distintos. Primero salen las palabras que ya reconoces.</p>","<p class=\"sub\" style=\"margin:12px 0 0\">Pick the right article for the sentence: Nominativ, Akkusativ or Dativ. The rules are in Learn → Rules → Cases.</p>":"<p class=\"sub\" style=\"margin:12px 0 0\">Elige el artículo correcto para la frase: Nominativ, Akkusativ o Dativ. Las reglas están en Aprender → Reglas → Casos.</p>","<p class=\"sub\" style=\"margin:12px 0 0\">Type the missing German word in the sentence. Umlauts can be typed as ae, oe, ue and ß as ss.</p>":"<p class=\"sub\" style=\"margin:12px 0 0\">Escribe la palabra en inglés que falta en la frase.</p>","<button class=\"btn wide\" data-a=\"qstart\">Start quiz</button>":"<button class=\"btn wide\" data-a=\"qstart\">Empezar quiz</button>","<div class=\"done\"><h2>Quiz finished</h2><div class=\"score\">":"<div class=\"done\"><h2>Quiz terminado</h2><div class=\"score\">","Perfect run.":"¡Ronda perfecta!","Solid. Keep going.":"¡Bien! Sigue así.","Review these words in Learn, then try again.":"Repasa estas palabras en Aprender y vuelve a intentarlo.","</p><button class=\"btn wide\" data-a=\"qstart\">Play again</button><button class=\"btn ghost wide\" data-a=\"qreset\">Change settings</button></div>":"</p><button class=\"btn wide\" data-a=\"qstart\">Jugar otra vez</button><button class=\"btn ghost wide\" data-a=\"qreset\">Cambiar ajustes</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"qexit\">✕ Exit</button></div>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"qexit\">✕ Salir</button></div>","<p class=\"qn\">Question ":"<p class=\"qn\">Pregunta ","Which article goes with this noun?":"¿Qué artículo va con este sustantivo?","What does it mean?":"¿Qué significa?","\" aria-label=\"Pronounce ":"\" aria-label=\"Pronunciar ","See score":"Ver resultado","Next question":"Siguiente pregunta","<div class=\"qtop\"><button class=\"link exit\" data-a=\"qexit\">✕ Exit</button></div><div class=\"prog\"><i style=\"width:":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"qexit\">✕ Salir</button></div><div class=\"prog\"><i style=\"width:","</p><p class=\"qlabel\">Write it in German":"</p><p class=\"qlabel\">Escríbelo en inglés"," (with the article)":" (con el artículo)","der / die / das + word":"der / die / das + palabra","German word":"Palabra en inglés","\" aria-label=\"German word\"><button class=\"btn small\" data-a=\"wcheck\">Check</button></div>":"\" aria-label=\"Palabra en inglés\"><button class=\"btn small\" data-a=\"wcheck\">Comprobar</button></div>","<button class=\"link\" data-a=\"wskip\">I don’t know</button>":"<button class=\"link\" data-a=\"wskip\">No lo sé</button>","Correct, with a small typo. Type it exactly to count toward Mastered.":"Correcto, con un pequeño error. Escríbela exacta para que cuente para Dominadas.","Correct!":"¡Correcto!","Not quite.":"Casi."," You wrote “":" Escribiste “","Here is the answer.":"Esta es la respuesta.","</p><p class=\"qlabel\">Which article fits?</p>":"</p><p class=\"qlabel\">¿Qué artículo va?</p>","<p class=\"qlabel\">Fill the gap</p>":"<p class=\"qlabel\">Completa el espacio</p>","<p class=\"ghint\">Missing word: <b>":"<p class=\"ghint\">Palabra que falta: <b>","</b> · starts with <b>":"</b> · empieza con <b>","<div class=\"bar\"><input id=\"gap-in\" type=\"text\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\" placeholder=\"Type the word\" aria-label=\"Missing word\"><button class=\"btn small\" data-a=\"gcheck\">Check</button></div>":"<div class=\"bar\"><input id=\"gap-in\" type=\"text\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\" placeholder=\"Escribe la palabra\" aria-label=\"Palabra que falta\"><button class=\"btn small\" data-a=\"gcheck\">Comprobar</button></div>","<button class=\"link\" data-a=\"gskip\">I don’t know</button>":"<button class=\"link\" data-a=\"gskip\">No lo sé</button>","Not quite. You wrote “":"Casi. Escribiste “"," <span class=\"exen\">(in this sentence: ":" <span class=\"exen\">(en esta frase: ","This category has no sentences yet. Pick another one.":"Esta categoría aún no tiene frases. Elige otra.","<div class=\"panel\"><h2>Translate sentences</h2><p class=\"sub\">You get an English sentence and write it in German. Up to 10 sentences from the selected category. Small typos count as almost right, and umlauts can be typed as ae, oe, ue and ß as ss.</p><button class=\"btn wide\" data-a=\"trstart\">Start</button>":"<div class=\"panel\"><h2>Traducir frases</h2><p class=\"sub\">Recibes una frase en español y la escribes en inglés. Hasta 10 frases de la categoría elegida. Los pequeños errores cuentan como casi correctos.</p><button class=\"btn wide\" data-a=\"trstart\">Empezar</button>","<div class=\"done\"><h2>All done</h2><div class=\"score\">":"<div class=\"done\"><h2>¡Listo!</h2><div class=\"score\">","Great translating.":"¡Gran traducción!","Good work. Keep going.":"Buen trabajo. Sigue así.","Try these words in Learn first, then come back.":"Practica primero estas palabras en Aprender y luego vuelve.","</p><button class=\"btn wide\" data-a=\"trstart\">10 more sentences</button></div>":"</p><button class=\"btn wide\" data-a=\"trstart\">10 frases más</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"trexit\">✕ Exit</button></div>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"trexit\">✕ Salir</button></div>","<p class=\"qn\">Sentence ":"<p class=\"qn\">Frase ","</p><p class=\"qlabel\">Write this in German</p>":"</p><p class=\"qlabel\">Escribe esto en inglés</p>","<p class=\"ghint\">Key word: ":"<p class=\"ghint\">Palabra clave: ","Hint shown":"Pista vista","Hint":"Pista","</button><button class=\"btn\" data-a=\"trcheck\">Check</button></div>":"</button><button class=\"btn\" data-a=\"trcheck\">Comprobar</button></div>","<button class=\"link\" data-a=\"trskip\" style=\"margin-top:12px\">Show the answer</button>":"<button class=\"link\" data-a=\"trskip\" style=\"margin-top:12px\">Ver la respuesta</button>","Perfect!":"¡Perfecto!","Almost right":"Casi correcto","Not quite":"Casi","Here is the answer":"Esta es la respuesta"," Remember that German nouns start with a capital letter.":" Recuerda que los sustantivos en inglés empiezan con mayúscula.","<p class=\"trl\">Your answer</p><p class=\"trs\">":"<p class=\"trl\">Tu respuesta</p><p class=\"trs\">","<p class=\"trl\">Correct</p><div class=\"exrow\"><p class=\"trs\">":"<p class=\"trl\">Correcto</p><div class=\"exrow\"><p class=\"trs\">","<p class=\"trkey\"><span class=\"tw miss\">red</span> missing or wrong · <span class=\"tw near\">yellow</span> small typo · <span class=\"tw extra\">crossed out</span> not needed</p>":"<p class=\"trkey\"><span class=\"tw miss\">rojo</span> falta o está mal · <span class=\"tw near\">amarillo</span> pequeño error · <span class=\"tw extra\">tachado</span> sobra</p>","Next sentence":"Siguiente frase","Translate":"Traducir","Conversation":"Conversación","Words":"Palabras","Rules":"Reglas","Progress":"Progreso","Article sprint":"Sprint de artículos","10 nouns: der, die or das?":"10 sustantivos: ¿der, die o das?","Meaning marathon":"Maratón de significados","12 words: pick the meaning.":"12 palabras: elige el significado.","Write it":"Escríbelo","Type 5 German words with their article.":"Escribe 5 palabras en inglés.","Fill the gaps":"Completa los espacios","6 sentences with a missing word.":"6 frases con una palabra que falta.","Case clinic":"Clínica de casos","8 sentences: der, den or dem?":"8 frases: ¿der, den o dem?","Present tense":"Presente","8 verb forms in the present.":"8 formas verbales en presente.","Simple past":"Pasado","6 verb forms in the Präteritum.":"6 formas verbales en past simple.","Perfect tense":"Present perfect","6 verb forms in the Perfekt.":"6 formas verbales en present perfect.","Sunday boss":"Jefe del domingo","🚀 Level ":"🚀 Nivel ","🔓 Unlocked: ":"🔓 Desbloqueado: ","First win":"Primera victoria","Finish a daily challenge":"Completa un desafío diario","Hat trick":"Triplete","Finish all 3 daily challenges in one day":"Completa los 3 desafíos diarios en un día","On fire":"En llamas","Reach a combo of 10":"Llega a un combo de 10","Speed reader":"Lector veloz","Score 200 in Time attack":"Consigue 200 en Contrarreloj","Boss beaten":"Jefe vencido","Beat a Sunday boss":"Vence a un Jefe del domingo","Word collector":"Coleccionista de palabras","Recall 7 words of the day":"Recuerda 7 palabras del día","Treasure hunter":"Cazatesoros","Open 5 mystery chests":"Abre 5 cofres misteriosos","Wordsmith":"Maestro de palabras","Master 25 words":"Domina 25 palabras","High flyer":"Por las nubes","Reach level 5":"Llega al nivel 5"," Medal: ":" Medalla: ","Ocean theme":"Tema océano","Idioms pack":"Paquete de modismos","Forest theme":"Tema bosque","C1 conversations":"Conversaciones C1","Sunset theme":"Tema atardecer","Blue buttons and accents.":"Botones y detalles en azul.","15 German sayings, in Learn, Practice and Words.":"15 modismos en inglés, en Aprender, Practicar y Palabras.","Green buttons and accents.":"Botones y detalles en verde.","Harder dialogues in Practice → Conversation.":"Diálogos más difíciles en Practicar → Conversación.","Warm orange buttons and accents.":"Botones y detalles en naranja cálido.",": done!":": ¡logrado!","You earned ":"Ganaste "," from your combos + ":" de tus combos + "," bonus).":" de bonus).","You need ":"Necesitas "," right to win. You still keep the ":" aciertos para ganar. Igual te quedas con los "," XP from your answers.":" XP de tus respuestas.","<button class=\"btn wide\" data-a=\"chchest\">🎁 Open the mystery chest</button>":"<button class=\"btn wide\" data-a=\"chchest\">🎁 Abrir el cofre misterioso</button>","\">Try again</button>":"\">Intentar de nuevo</button>","wide\" data-a=\"chhome\">Back to challenges</button></div>":"wide\" data-a=\"chhome\">Volver a desafíos</button></div>","<div class=\"done\"><h2>Time’s up!</h2><div class=\"score\">":"<div class=\"done\"><h2>¡Se acabó el tiempo!</h2><div class=\"score\">"," right of ":" aciertos de ","New personal best! +10 XP bonus.":"¡Nuevo récord personal! +10 XP de bonus.","Your best: ":"Tu récord: "," points.":" puntos.","</p><p class=\"sub\">You earned ":"</p><p class=\"sub\">Ganaste "," XP.</p><button class=\"btn wide\" data-a=\"tastart\">Play again</button><button class=\"btn ghost wide\" data-a=\"chhome\">Back to challenges</button></div>":" XP.</p><button class=\"btn wide\" data-a=\"tastart\">Jugar otra vez</button><button class=\"btn ghost wide\" data-a=\"chhome\">Volver a desafíos</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"taexit\">✕ Exit</button></div>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"taexit\">✕ Salir</button></div>","<p class=\"qlabel\">What does it mean?</p><div class=\"vhead\"><div class=\"qprompt\">":"<p class=\"qlabel\">¿Qué significa?</p><div class=\"vhead\"><div class=\"qprompt\">","<div class=\"panel chcard\"><p class=\"qlabel\">Word of the day</p>":"<div class=\"panel chcard\"><p class=\"qlabel\">Palabra del día</p>","You remembered it! +15 XP":"¡La recordaste! +15 XP","<h2>Do you still remember it?</h2><p class=\"sub\">Type today’s German word for “":"<h2>¿Todavía la recuerdas?</h2><p class=\"sub\">Escribe la palabra inglesa de hoy para “","”, with its article.</p><div class=\"bar\"><input id=\"wd-in\" type=\"text\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\" placeholder=\"der / die / das …\" aria-label=\"Word of the day\"><button class=\"btn small\" data-a=\"wdcheck\">Check</button></div><p class=\"sub\" style=\"margin-top:8px\">Starts with ":"”,.</p><div class=\"bar\"><input id=\"wd-in\" type=\"text\" autocomplete=\"off\" autocapitalize=\"none\" spellcheck=\"false\" placeholder=\"der / die / das …\" aria-label=\"Palabra del día\"><button class=\"btn small\" data-a=\"wdcheck\">Comprobar</button></div><p class=\"sub\" style=\"margin-top:8px\">Empieza con ","<p class=\"note\">Come back after ":"<p class=\"note\">Vuelve después de las "," to recall it from memory for +15 XP.</p>":" para recordarla de memoria y ganar +15 XP.</p>","<p class=\"sub\" style=\"margin-top:8px\">✓ In your words</p>":"<p class=\"sub\" style=\"margin-top:8px\">✓ En tus palabras</p>","<button class=\"btn ghost wide\" data-a=\"wdadd\">Add to my words</button>":"<button class=\"btn ghost wide\" data-a=\"wdadd\">Añadir a mis palabras</button>","</div><div><h2 style=\"margin:0\">Level ":"</div><div><h2 style=\"margin:0\">Nivel "," streak freeze":" protector de racha"," XP to level ":" XP para el nivel "," · next unlock at ":" · próximo desbloqueo a los ","<h3 class=\"rt chh\">Today’s challenges <span>":"<h3 class=\"rt chh\">Desafíos de hoy <span>"," Get ":" Meta: "," right.</span></button>":" aciertos.</span></button>","<div class=\"panel chcard chest\"><div class=\"chestrow\"><span class=\"chico\" aria-hidden=\"true\">🎁</span><div><b>Mystery chest</b><p class=\"sub\" style=\"margin:0\">":"<div class=\"panel chcard chest\"><div class=\"chestrow\"><span class=\"chico\" aria-hidden=\"true\">🎁</span><div><b>Cofre misterioso</b><p class=\"sub\" style=\"margin:0\">","You found a streak freeze ❄️. It saves your streak if you miss a day.":"Encontraste un protector de racha ❄️. Salva tu racha si te saltas un día.","You found ":"Encontraste "," New chest tomorrow.":" Nuevo cofre mañana.","Finish all 3 challenges to open it. It can hold XP or a streak freeze.":"Completa los 3 desafíos para abrirlo. Puede tener XP o un protector de racha.","Ready to open!":"¡Listo para abrir!","<button class=\"btn wide\" data-a=\"chchest\">Open the chest</button>":"<button class=\"btn wide\" data-a=\"chchest\">Abrir el cofre</button>","<div class=\"panel chcard\"><p class=\"qlabel\">Time attack</p><h2>60 seconds</h2><p class=\"sub\">Pick as many meanings as you can. Combos multiply your points. Your best: <b>":"<div class=\"panel chcard\"><p class=\"qlabel\">Contrarreloj</p><h2>60 segundos</h2><p class=\"sub\">Elige todos los significados que puedas. Los combos multiplican tus puntos. Tu récord: <b>","</b></p><button class=\"btn wide\" data-a=\"tastart\">Start</button></div>":"</b></p><button class=\"btn wide\" data-a=\"tastart\">Empezar</button></div>","<div class=\"panel chcard\"><p class=\"qlabel\">Weekly boss</p><h2>Sunday boss":"<div class=\"panel chcard\"><p class=\"qlabel\">Jefe semanal</p><h2>Jefe del domingo","<button class=\"btn wide\" data-a=\"chboss\">Fight the boss</button>":"<button class=\"btn wide\" data-a=\"chboss\">Enfrentar al jefe</button>","Beaten this week. The next boss comes on Sunday.":"Vencido esta semana. El próximo jefe llega el domingo.","The boss comes on Sunday, in ":"El jefe llega el domingo, en ","<h3 class=\"rt chh\">Medals <span>":"<h3 class=\"rt chh\">Medallas <span>","</div><h3 class=\"rt chh\">Unlocks</h3><div class=\"unl\">":"</div><h3 class=\"rt chh\">Desbloqueos</h3><div class=\"unl\">","<div class=\"w\"><div class=\"wl\"><b class=\"wde\">Classic theme</b><span class=\"wen\">The original look.</span></div><button class=\"chip\" data-a=\"skin\" data-v=\"\" aria-pressed=\"":"<div class=\"w\"><div class=\"wl\"><b class=\"wde\">Tema clásico</b><span class=\"wen\">El aspecto original.</span></div><button class=\"chip\" data-a=\"skin\" data-v=\"\" aria-pressed=\"","Use":"Usar","In use":"En uso","At ":"A los ","</div><p class=\"sub\" style=\"margin-top:14px\">Every challenge answer is checked by the app, so it counts toward recognized and mastered words, like Practice.</p>":"</div><p class=\"sub\" style=\"margin-top:14px\">La app revisa cada respuesta de los desafíos, así que cuenta para tus palabras reconocidas y dominadas, igual que en Practicar.</p>","<div class=\"panel\"><h2>Conversation</h2><p class=\"sub\">Chat in German. Read what the other person says, then write your reply. Use the hints if you get stuck. ":"<div class=\"panel\"><h2>Conversación</h2><p class=\"sub\">Chatea en inglés. Lee lo que dice la otra persona y escribe tu respuesta. Usa las pistas si te atascas. ","Claude checks each reply and corrects it.":"Claude revisa y corrige cada respuesta.","Your reply is compared with a model answer and its key words.":"Tu respuesta se compara con una respuesta modelo y sus palabras clave.","Beginner: short, simple sentences.":"Principiante: frases cortas y simples.","Elementary: everyday situations, past tense.":"Básico: situaciones cotidianas, pasado.","Intermediate: work and opinions, linking words.":"Intermedio: trabajo y opiniones, conectores.","Upper intermediate: arguing, explaining results, polite complaints.":"Intermedio alto: argumentar, explicar resultados, quejas corteses.","Advanced: negotiating and debating with nuance. Unlocked in Challenges.":"Avanzado: negociar y debatir con matices. Se desbloquea en Desafíos.","<div class=\"done\"><h2>Conversation done</h2><div class=\"score\">":"<div class=\"done\"><h2>Conversación terminada</h2><div class=\"score\">","Great chat. Try the next one or a higher level.":"¡Gran charla! Prueba la siguiente o un nivel más alto.","Good practice. Try it again with fewer hints.":"Buena práctica. Inténtalo otra vez con menos pistas.","\">Do it again</button><button class=\"btn ghost wide\" data-a=\"cvexit\">Choose another</button></div>":"\">Repetir</button><button class=\"btn ghost wide\" data-a=\"cvexit\">Elegir otra</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"cvexit\">✕ Exit</button></div><div class=\"prog\"><i style=\"width:":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"cvexit\">✕ Salir</button></div><div class=\"prog\"><i style=\"width:","<button class=\"link\" data-a=\"cven\" style=\"font-size:14px\">Show in English</button>":"<button class=\"link\" data-a=\"cven\" style=\"font-size:14px\">Ver en español</button>","<p class=\"task\">Your turn: ":"<p class=\"task\">Tu turno: ",">Key words</button><button data-a=\"cvhint\" data-v=\"st\"":">Palabras clave</button><button data-a=\"cvhint\" data-v=\"st\"",">How to start</button><button data-a=\"cvhint\" data-v=\"m\"":">Cómo empezar</button><button data-a=\"cvhint\" data-v=\"m\"",">Model answer</button></div>":">Respuesta modelo</button></div>","<p class=\"hbox\">Key words: <b>":"<p class=\"hbox\">Palabras clave: <b>","<p class=\"hbox\">Start with: <b>":"<p class=\"hbox\">Empieza con: <b>","<p class=\"hbox\">Model: <b>":"<p class=\"hbox\">Modelo: <b>","<button class=\"btn wide\" data-a=\"cvcheck\">Check</button><button class=\"link\" data-a=\"cvskip\" style=\"margin-top:12px\">I don’t know, show me</button>":"<button class=\"btn wide\" data-a=\"cvcheck\">Comprobar</button><button class=\"link\" data-a=\"cvskip\" style=\"margin-top:12px\">No lo sé, muéstramelo</button>","<div class=\"gres\"><p class=\"trl\">Your answer</p><p class=\"trs\">":"<div class=\"gres\"><p class=\"trl\">Tu respuesta</p><p class=\"trs\">","</p><p class=\"fb\">Claude is reading your answer…</p></div>":"</p><p class=\"fb\">Claude está leyendo tu respuesta…</p></div>","Here is a possible answer":"Esta es una posible respuesta","Good, with small fixes":"Bien, con pequeñas correcciones","Good answer":"¡Buena respuesta!","<p class=\"trl\">Corrected</p><div class=\"exrow\"><p class=\"trs\"><b>":"<p class=\"trl\">Corregida</p><div class=\"exrow\"><p class=\"trs\"><b>","<p class=\"fb\">Try to use: <b>":"<p class=\"fb\">Intenta usar: <b>","<p class=\"fb\">Your words can differ from the model. Compare and check word order and endings.</p>":"<p class=\"fb\">Tus palabras pueden ser distintas al modelo. Compara y revisa el orden de las palabras y las terminaciones.</p>","<p class=\"trl\">Model answer</p><div class=\"exrow\"><p class=\"trs\">":"<p class=\"trl\">Respuesta modelo</p><div class=\"exrow\"><p class=\"trs\">","Continue":"Continuar","you (informal)":"tú (informal)","he / she / it":"él / ella / ello","you (plural)":"ustedes (informal)","they / you (formal)":"ellos / usted(es) (formal)","All verbs":"Todos los verbos","Irregular":"Irregulares","Regular":"Regulares","Modal":"Modales","Work":"Trabajo","Present":"Presente","Perfect":"Perfecto","Mixed":"Mezcla","Perfect (Perfekt)":"Pretérito perfecto (Perfekt)","<div class=\"vperf\"><p class=\"vph\">Perfect</p>":"<div class=\"vperf\"><p class=\"vph\">Perfecto</p>",">Present</th><th":">Presente</th><th",">Past</th><th class=\"pc":">Pasado</th><th class=\"pc","</tbody></table><p class=\"vcap\">Tap any form to hear it. Perfect = ":"</tbody></table><p class=\"vcap\">Toca cualquier forma para escucharla. Perfecto = ","Modal verb: ich and er have the same form, with no ending (":"Verbo modal: ich y er tienen la misma forma, sin terminación (","). The second verb goes to the end as an infinitive.":"). El segundo verbo va al final en infinitivo.","Irregular present: ":"Presente irregular: ","Regular present: stem ":"Presente regular: raíz ","- + the normal endings.":"- + las terminaciones normales.","” goes to the end of the sentence.":"» va al final de la frase.","Irregular past: ":"Pasado irregular: ","Regular past: ":"Pasado regular: "," (stem + te).":" (raíz + te).","Perfect with ":"Perfecto con "," (irregular participle, ends in -en).":" (participio irregular, termina en -en).","<div class=\"vtw\"><table class=\"vt\"><thead><tr><th></th><th>Present</th><th>Past</th><th class=\"pc\">Perfect</th></tr></thead><tbody>":"<div class=\"vtw\"><table class=\"vt\"><thead><tr><th></th><th>Presente</th><th>Pasado</th><th class=\"pc\">Perfecto</th></tr></thead><tbody>","</tbody></table><p class=\"vcap\">Tap any form to hear it. <span class=\"vi\">Marked</span> forms are irregular. Perfect = ":"</tbody></table><p class=\"vcap\">Toca cualquier forma para escucharla. Las formas <span class=\"vi\">marcadas</span> son irregulares. Perfecto = ","<div class=\"qtop\"><button class=\"link exit\" data-a=\"vlesson\">✕ Close</button></div><h2 class=\"st\">How German verbs work</h2><p class=\"sub\">Six short lessons. Open one, read the examples and tap 🔊 to hear them.</p>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"vlesson\">✕ Cerrar</button></div><h2 class=\"st\">Cómo funcionan los verbos en inglés</h2><p class=\"sub\">Seis lecciones cortas. Abre una, lee los ejemplos y toca 🔊 para escucharlos.</p>","1 · Present tense: the endings":"1 · Presente: las terminaciones","<p class=\"sub\" style=\"margin:6px 0 0\">Take the infinitive, remove <b>-en</b> to get the stem (mach<b>en</b> → mach-), then add an ending for each person.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">Toma el infinitivo, quita <b>-en</b> para obtener la raíz (mach<b>en</b> → mach-) y añade una terminación para cada persona.</p>","<p class=\"warn\">If the stem ends in -t or -d, add an e: du arbeit<b>est</b>, er arbeit<b>et</b>. If it ends in -s, -ß or -z, du only adds -t: du heiß<b>t</b>.</p>":"<p class=\"warn\">Si la raíz termina en -t o -d, añade una e: du arbeit<b>est</b>, er arbeit<b>et</b>. Si termina en -s, -ß o -z, con du solo se añade -t: du heiß<b>t</b>.</p>","2 · Stem changes (only du and er/sie/es)":"2 · Cambios en la raíz (solo du y er/sie/es)","<p class=\"sub\" style=\"margin:6px 0 0\">Many common verbs change their vowel, but only for <b>du</b> and <b>er/sie/es</b>. The endings stay the same.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">Muchos verbos comunes cambian su vocal, pero solo con <b>du</b> y <b>er/sie/es</b>. Las terminaciones no cambian.</p>","3 · Separable verbs":"3 · Verbos separables","<p class=\"sub\" style=\"margin:6px 0 0\">Verbs like <b>auf</b>stehen, <b>an</b>rufen or <b>ein</b>kaufen split in a sentence: the verb is in position 2 and the prefix goes to the very end.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">Verbos como <b>auf</b>stehen, <b>an</b>rufen o <b>ein</b>kaufen se separan en la oración: el verbo va en la posición 2 y el prefijo va al final.</p>","<p class=\"warn\">In the perfect, ge- goes in the middle: aufgestanden, angerufen, eingekauft.</p>":"<p class=\"warn\">En el Perfekt, ge- va en medio: aufgestanden, angerufen, eingekauft.</p>","4 · Modal verbs":"4 · Verbos modales","<p class=\"sub\" style=\"margin:6px 0 0\">können, müssen, wollen, dürfen, sollen, mögen. ich and er/sie/es look the same and have no ending. The second verb goes to the end as an infinitive.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">können, müssen, wollen, dürfen, sollen, mögen. ich y er/sie/es son iguales y no llevan terminación. El segundo verbo va al final en infinitivo.</p>","<p class=\"sub\" style=\"margin:6px 0 0\">Regular verbs add <b>-te</b> to the stem: mach<b>te</b>, lern<b>te</b>, arbeit<b>ete</b>. Irregular verbs get a new stem: gehen → <b>ging</b>, kommen → <b>kam</b>, sprechen → <b>sprach</b>.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">Los verbos regulares añaden <b>-te</b> a la raíz: mach<b>te</b>, lern<b>te</b>, arbeit<b>ete</b>. Los irregulares cambian de raíz: gehen → <b>ging</b>, kommen → <b>kam</b>, sprechen → <b>sprach</b>.</p>","<p class=\"warn\">ich and er/sie/es are the same. In speech Germans use the Präteritum mostly for sein (war), haben (hatte) and the modal verbs (konnte, musste). For other verbs they use the perfect.</p>":"<p class=\"warn\">ich y er/sie/es son iguales. Al hablar, los ingleses usan el Präteritum sobre todo con sein (war), haben (hatte) y los verbos modales (konnte, musste). Para los demás verbos usan el Perfekt.</p>","6 · Perfect (Perfekt): the spoken past":"6 · Perfekt: el pasado hablado","<p class=\"sub\" style=\"margin:6px 0 0\"><b>haben</b> or <b>sein</b> in position 2, and the participle at the end.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\"><b>haben</b> o <b>sein</b> en la posición 2, y el participio al final.</p>","ge + stem + t":"ge + raíz + t","ge + stem + en":"ge + raíz + en","prefix + ge + …":"prefijo + ge + …","<p class=\"warn\">Use <b>sein</b> with movement from A to B (gehen, fahren, kommen, fliegen) and change of state (werden, aufstehen), plus sein and bleiben. Everything else uses haben.</p>":"<p class=\"warn\">Usa <b>sein</b> con movimiento de A a B (gehen, fahren, kommen, fliegen) y cambio de estado (werden, aufstehen), además de sein y bleiben. Todo lo demás usa haben.</p>","<button class=\"btn wide\" data-a=\"vlesson\">Back to verbs</button>":"<button class=\"btn wide\" data-a=\"vlesson\">Volver a verbos</button>","<button class=\"lessonbtn\" data-a=\"vlesson\"><b>How German verbs work</b><span>Endings, stem changes, separable and modal verbs, past and perfect. Start here.</span></button>":"<button class=\"lessonbtn\" data-a=\"vlesson\"><b>Cómo funcionan los verbos ingleses</b><span>Terminaciones, cambios de raíz, verbos separables y modales, pasado y Perfekt. Empieza aquí.</span></button>","<div class=\"panel\"><h2>Learn new verbs</h2><p class=\"sub\">Study 5 verbs at a time: meaning, all forms with sound, and an example. Then a short practice on just those 5. ":"<div class=\"panel\"><h2>Aprende verbos nuevos</h2><p class=\"sub\">Estudia 5 verbos a la vez: significado, todas las formas con audio y un ejemplo. Luego, una práctica corta solo con esos 5. "," verbs studied here.</p>":" verbos estudiados aquí.</p>","<p class=\"qlabel\">Next up</p><p class=\"vnext\">":"<p class=\"qlabel\">A continuación</p><p class=\"vnext\">","<button class=\"btn wide\" data-a=\"vlstart\">Study these 5 verbs</button>":"<button class=\"btn wide\" data-a=\"vlstart\">Estudiar estos 5 verbos</button>","<p class=\"sub\">You have studied every verb in this group. Keep them fresh in Practice, or study 5 of them again.</p><button class=\"btn wide\" data-a=\"vlstart\" data-r=\"1\">Study 5 again</button>":"<p class=\"sub\">Ya estudiaste todos los verbos de este grupo. Mantenlos frescos en Practicar o estudia 5 otra vez.</p><button class=\"btn wide\" data-a=\"vlstart\" data-r=\"1\">Estudiar 5 otra vez</button>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"vlexit\">✕ Exit</button></div><div class=\"prog\"><i style=\"width:":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"vlexit\">✕ Salir</button></div><div class=\"prog\"><i style=\"width:","<p class=\"qn\">Verb ":"<p class=\"qn\">Verbo ","<button class=\"btn ghost\" data-a=\"vlprev\">Back</button>":"<button class=\"btn ghost\" data-a=\"vlprev\">Atrás</button>","<button class=\"btn\" data-a=\"vlnext\">Next verb</button>":"<button class=\"btn\" data-a=\"vlnext\">Siguiente verbo</button>","<button class=\"btn\" data-a=\"vlprac\">Practice these 5</button>":"<button class=\"btn\" data-a=\"vlprac\">Practicar estos 5</button>","Learn":"Aprender","Practice":"Practicar","<div class=\"panel\"><h2>Verb forms</h2><p class=\"sub\">You get a person, a verb and a tense, and you type the right form. ":"<div class=\"panel\"><h2>Formas verbales</h2><p class=\"sub\">Recibes una persona, un verbo y un tiempo, y escribes la forma correcta. "," verbs here, ":" verbos aquí, "," mastered (3 right answers in a row).</p>":" dominados (3 respuestas correctas seguidas).</p>","<button class=\"btn wide\" data-a=\"vstart\">Start 10 questions</button></div>":"<button class=\"btn wide\" data-a=\"vstart\">Empezar 10 preguntas</button></div>","<p class=\"sub\" style=\"margin-top:14px\">Type just the verb (you can include the pronoun). For the perfect, include haben or sein, for example “hat gemacht”. Umlauts can be typed as ae, oe, ue and ß as ss.</p>":"<p class=\"sub\" style=\"margin-top:14px\">Escribe solo el verbo (puedes incluir el pronombre). Para el Perfekt, incluye haben o sein, por ejemplo “hat gemacht”.</p>","<div class=\"done\"><h2>5 verbs studied</h2><div class=\"score\">":"<div class=\"done\"><h2>5 verbos estudiados</h2><div class=\"score\">"," are now part of your Practice rounds.</p>":" ya forman parte de tus rondas de Practicar.</p>","<button class=\"btn wide\" data-a=\"vlstart\">Next 5 verbs</button>":"<button class=\"btn wide\" data-a=\"vlstart\">Siguientes 5 verbos</button>","<button class=\"btn ghost wide\" data-a=\"vlstudy\">Study these 5 again</button><button class=\"btn ghost wide\" data-a=\"vexit\">Back to verbs</button></div>":"<button class=\"btn ghost wide\" data-a=\"vlstudy\">Estudiar estos 5 otra vez</button><button class=\"btn ghost wide\" data-a=\"vexit\">Volver a verbos</button></div>","<div class=\"done\"><h2>Verbs done</h2><div class=\"score\">":"<div class=\"done\"><h2>Verbos terminados</h2><div class=\"score\">","Irregular verbs take time. Try again.":"Los verbos irregulares toman tiempo. Inténtalo otra vez.","</p><button class=\"btn wide\" data-a=\"vstart\">10 more</button><button class=\"btn ghost wide\" data-a=\"vreset\">Change settings</button></div>":"</p><button class=\"btn wide\" data-a=\"vstart\">10 más</button><button class=\"btn ghost wide\" data-a=\"vreset\">Cambiar ajustes</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"vexit\">✕ Exit</button></div>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"vexit\">✕ Salir</button></div>"," …\" aria-label=\"Verb form\"><button class=\"btn small\" data-a=\"vcheck\">Check</button></div>":" …\" aria-label=\"Forma verbal\"><button class=\"btn small\" data-a=\"vcheck\">Comprobar</button></div>","<button class=\"link\" data-a=\"vskip\">I don’t know</button>":"<button class=\"link\" data-a=\"vskip\">No lo sé</button>","<div class=\"done\"><h2>Review done</h2><div class=\"score\">":"<div class=\"done\"><h2>Repaso terminado</h2><div class=\"score\">"," left. Each one leaves the list after you get it right ":" pendientes. Cada uno sale de la lista cuando lo respondes bien "," times in a row.":" veces seguidas.","Meaning":"Significado","Article":"Artículo","Fill the gap":"Completa el espacio","Verb":"Verbo","Write the word":"Escribe la palabra","Cases":"Casos"," · wrong ":" · fallada "," right since":" bien desde entonces","><b>Words</b> · ":"><b>Palabras</b> · "," <span class=\"exen\">(meanings, articles, gaps, writing, cases)</span></button>":" <span class=\"exen\">(significados, artículos, espacios, escritura, casos)</span></button>","><b>Sentences</b> · ":"><b>Oraciones</b> · ","><b>Verbs</b> · ":"><b>Verbos</b> · ","><b>Conversation replies</b> · ":"><b>Respuestas de conversación</b> · ","<h3 class=\"rt\" style=\"margin:16px 0 4px\">Most missed</h3>":"<h3 class=\"rt\" style=\"margin:16px 0 4px\">Los más fallados</h3>","Tap again to clear the list":"Toca otra vez para borrar la lista","Clear the list":"Borrar la lista"," to review</b></button>":" por repasar</b></button>","<p class=\"empty\">No words match your search.</p>":"<p class=\"empty\">Ninguna palabra coincide con tu búsqueda.</p>","<span class=\"kst m\" title=\"Mastered\">★<span class=\"kt\"> mastered</span></span>":"<span class=\"kst m\" title=\"Dominada\">★<span class=\"kt\"> dominada</span></span>","<span class=\"kst r\" title=\"Recognized\">✓<span class=\"kt\"> recognized</span></span>":"<span class=\"kst r\" title=\"Reconocida\">✓<span class=\"kt\"> reconocida</span></span>","Sure?":"¿Seguro?","Delete":"Eliminar","Close":"Cerrar","Add word":"Añadir palabra","<div class=\"form\"><label>Article<select id=\"f-art\"><option value=\"\">None (verb, adjective, phrase)</option><option>der</option><option>die</option><option>das</option></select></label>":"<div class=\"form\"><label>Artículo<select id=\"f-art\"><option value=\"\">Ninguno (verbo, adjetivo, frase)</option><option>der</option><option>die</option><option>das</option></select></label>","<label>German word<input id=\"f-de\" autocomplete=\"off\" autocapitalize=\"none\"></label>":"<label>Palabra en inglés<input id=\"f-de\" autocomplete=\"off\" autocapitalize=\"none\"></label>","<label>English meaning<input id=\"f-en\" autocomplete=\"off\"></label>":"<label>Significado en español<input id=\"f-en\" autocomplete=\"off\"></label>","<label>Example sentence (optional)<input id=\"f-ex\" autocomplete=\"off\"></label>":"<label>Oración de ejemplo (opcional)<input id=\"f-ex\" autocomplete=\"off\"></label>","<label>Category<select id=\"f-cat\">":"<label>Categoría<select id=\"f-cat\">","<button class=\"btn\" data-a=\"addsave\">Save word</button>":"<button class=\"btn\" data-a=\"addsave\">Guardar palabra</button>","Masculine":"Masculino","Days, months and seasons":"Días, meses y estaciones","Weather and compass points":"Clima y puntos cardinales","People who do something (-er)":"Personas que hacen algo (-er)","Endings -ling, -ismus, -ist, -or":"Terminaciones -ling, -ismus, -ist, -or","Most alcoholic drinks":"La mayoría de las bebidas alcohólicas","Exceptions: das Bier is neuter. Not every -er word is masculine: die Butter, das Fenster, das Zimmer.":"Excepciones: das Bier es neutro. No todas las palabras en -er son masculinas: die Butter, das Fenster, das Zimmer.","Feminine":"Femenino","Endings -ung, -heit, -keit, -schaft":"Terminaciones -ung, -heit, -keit, -schaft","Female people (-in)":"Mujeres (-in)","Most nouns ending in -e":"La mayoría de los sustantivos terminados en -e","Many trees and flowers":"Muchos árboles y flores","Every plural, whatever the gender":"Todos los plurales, sin importar el género","Exceptions to the -e rule: der Käse, der Name, das Ende.":"Excepciones a la regla de -e: der Käse, der Name, das Ende.","Neuter":"Neutro","Small things (-chen, -lein)":"Cosas pequeñas (-chen, -lein)","Verbs used as nouns":"Verbos usados como sustantivos","Endings -ment, -um, -ma":"Terminaciones -ment, -um, -ma","Young people and animals":"Personas y animales jóvenes","Metals and chemical elements":"Metales y elementos químicos","Often start with Ge-":"Suelen empezar con Ge-","Languages and colors as nouns":"Idiomas y colores como sustantivos","Ge- is only a hint: der Gesang and die Gefahr are not neuter.":"Ge- es solo una pista: der Gesang y die Gefahr no son neutros.","Days, months and seasons are der":"Los días, meses y estaciones son der","Weather words are der":"Las palabras del clima son der","Most alcoholic drinks are der":"La mayoría de las bebidas alcohólicas son der","Plural-only word: plurals are always die":"Palabra solo en plural: los plurales siempre son die","Exception: ":"Excepción: ",", but this one is ":", pero esta es ","Male people who do something (-er) are der":"Los hombres que hacen algo (-er) son der","Compound word: it takes the gender of its last part, ":"Palabra compuesta: toma el género de su última parte, ","Exception: most alcoholic drinks are der, but beer is das":"Excepción: la mayoría de las bebidas alcohólicas son der, pero la cerveza es das","Female people ending in -in are die":"Las mujeres terminadas en -in son die","Verbs used as nouns are das":"Los verbos usados como sustantivos son das","Words ending in -":"Las palabras terminadas en -","Exception: words ending in -":"Excepción: las palabras terminadas en -"," are usually ":" suelen ser ","Male people ending in -e are der":"Los hombres terminados en -e son der","Most nouns ending in -e are die":"La mayoría de los sustantivos terminados en -e son die","Exception: most nouns ending in -e are die, but this one is ":"Excepción: la mayoría de los sustantivos terminados en -e son die, pero esta es ","Nouns starting with Ge- are often das":"Los sustantivos que empiezan con Ge- suelen ser das","Exception: nouns starting with Ge- are often das, but this one is ":"Excepción: los sustantivos que empiezan con Ge- suelen ser das, pero esta es ","No rule: learn this one by heart":"Sin regla: apréndela de memoria","<p class=\"rules-intro\">Patterns help you guess, but German has many exceptions. The safest habit is to learn every noun together with its article.</p>":"<p class=\"rules-intro\">Los patrones te ayudan a adivinar, pero el inglés tiene muchas excepciones. Lo más seguro es aprender cada sustantivo junto.</p>","<details class=\"rule a-none\"><summary><span>Compound words</span></summary><div class=\"rule-body\">":"<details class=\"rule a-none\"><summary><span>Palabras compuestas</span></summary><div class=\"rule-body\">","<p class=\"rt\">A compound noun takes the gender of its last word</p><div class=\"exs\">":"<p class=\"rt\">Un sustantivo compuesto toma el género de su última palabra</p><div class=\"exs\">","<details class=\"rule a-none\"><summary><span>No rule · learn by heart</span></summary><div class=\"rule-body\">":"<details class=\"rule a-none\"><summary><span>Sin regla · de memoria</span></summary><div class=\"rule-body\">","<p class=\"rt\">Many common nouns, especially short ones, follow no pattern</p>":"<p class=\"rt\">Muchos sustantivos comunes, sobre todo los cortos, no siguen ningún patrón</p>","<p class=\"sub\" style=\"margin:6px 0 0\">Words like die Post, die Hand or der Tisch don’t match any ending or group above. Nothing in the word tells you the gender, so you have to learn the article together with the word.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">Palabras como die Post, die Hand o der Tisch no coinciden con ninguna terminación ni grupo de arriba. Nada en la palabra te dice el género, así que tienes que aprender el artículo junto con la palabra.</p>","<p class=\"rt\">Examples</p><div class=\"exs\">":"<p class=\"rt\">Ejemplos</p><div class=\"exs\">","<p class=\"rt\">How to learn them</p><p class=\"sub\" style=\"margin:6px 0 0\">Always say the article out loud with the word (“die Post”, not “Post”). Use the colors: blue der, purple die, green das. Practice them in the der / die / das quiz.</p>":"<p class=\"rt\">Cómo aprenderlos</p><p class=\"sub\" style=\"margin:6px 0 0\">Di siempre el artículo en voz alta con la palabra (“die Post”, no “Post”). Usa los colores: azul der, morado die, verde das. Practícalos en el quiz de der / die / das.</p>","<p class=\"warn\">Weak hint: many one-syllable nouns are der (der Tisch, der Weg), but there are lots of exceptions (die Hand, das Bett).</p></div></details>":"<p class=\"warn\">Pista débil: muchos sustantivos de una sílaba son der (der Tisch, der Weg), pero hay muchas excepciones (die Hand, das Bett).</p></div></details>","<p class=\"sub\" style=\"margin:12px 0\">Every noun card in Learn and Words shows which rule it follows, or that it has none.</p>":"<p class=\"sub\" style=\"margin:12px 0\">Cada tarjeta de sustantivo en Aprender y Palabras muestra qué regla sigue, o si no tiene ninguna.</p>","<button class=\"btn wide\" data-a=\"qart\">Practice with the article quiz</button>":"<button class=\"btn wide\" data-a=\"qart\">Practica con el quiz de artículos</button>","Correct answer: <span>":"Respuesta correcta: <span>","</div><div class=\"heatkey\">Less <i style=\"background:var(--line)\"></i><i class=\"l1\" style=\"background:color-mix(in srgb,var(--das) 35%,var(--line))\"></i><i style=\"background:color-mix(in srgb,var(--das) 65%,var(--line))\"></i><i style=\"background:var(--das)\"></i> Goal reached</div>":"</div><div class=\"heatkey\">Menos <i style=\"background:var(--line)\"></i><i class=\"l1\" style=\"background:color-mix(in srgb,var(--das) 35%,var(--line))\"></i><i style=\"background:color-mix(in srgb,var(--das) 65%,var(--line))\"></i><i style=\"background:var(--das)\"></i> Meta cumplida</div>","🎉 Daily goal reached: ":"🎉 ¡Meta diaria cumplida: "," answers!":" respuestas!","Daily goal reached. Great work!":"Meta diaria cumplida. ¡Buen trabajo!","Only ":"Solo "," more today to keep your goal.":" más hoy para mantener tu meta."," more answers to reach today’s goal.":" respuestas más para alcanzar la meta de hoy.","\">Next up: ":"\">Siguiente: ","Master ":"Domina ","Finish the ":"Termina las conversaciones de ","Read the ":"Lee las historias de "," right answers in Cases":" respuestas correctas en Casos","take the placement test":"haz la prueba de nivel","<div class=\"done\"><h2>Your level: ":"<div class=\"done\"><h2>Tu nivel: ","</p><p class=\"sub\">Your path starts at ":"</p><p class=\"sub\">Tu camino empieza en ","The levels below are marked as passed, but you can still practice them.":"Los niveles anteriores quedan marcados como superados, pero aún puedes practicarlos.","</p><button class=\"btn wide\" data-a=\"plclose\">See my path</button></div>":"</p><button class=\"btn wide\" data-a=\"plclose\">Ver mi camino</button></div>","<div class=\"qtop\"><button class=\"link exit\" data-a=\"plclose\">✕ Exit</button></div><div class=\"prog\"><i style=\"width:":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"plclose\">✕ Salir</button></div><div class=\"prog\"><i style=\"width:","<p class=\"qn\">Placement test · ":"<p class=\"qn\">Prueba de nivel · ","See my level":"Ver mi nivel","Next":"Siguiente","<button class=\"link\" data-a=\"plpick\" data-v=\"\" style=\"margin-top:12px\">I don’t know</button>":"<button class=\"link\" data-a=\"plpick\" data-v=\"\" style=\"margin-top:12px\">No lo sé</button>","Right word, but add the article.":"Palabra correcta, pero añade el artículo.","Right word, wrong article.":"Palabra correcta, artículo incorrecto.","Who or what is here? The subject is in the Nominativ.":"¿Quién o qué está aquí? El sujeto va en Nominativ.","After “Das ist” the noun stays in the Nominativ.":"Después de “Das ist”, el sustantivo sigue en Nominativ.","suchen takes a direct object: Akkusativ.":"suchen lleva complemento directo: Akkusativ.","brauchen takes a direct object: Akkusativ.":"brauchen lleva complemento directo: Akkusativ.","für always takes the Akkusativ.":"für siempre va con Akkusativ.","ohne always takes the Akkusativ.":"ohne siempre va con Akkusativ.","sehen takes a direct object: Akkusativ.":"sehen lleva complemento directo: Akkusativ.","mit always takes the Dativ.":"mit siempre va con Dativ.","von always takes the Dativ.":"von siempre va con Dativ.","<details class=\"rule a-none\"><summary><span>Cases · der, den, dem</span></summary><div class=\"rule-body\">":"<details class=\"rule a-none\"><summary><span>Casos · der, den, dem</span></summary><div class=\"rule-body\">","<p class=\"sub\" style=\"margin:6px 0 0\">The article changes with the job of the noun in the sentence.</p>":"<p class=\"sub\" style=\"margin:6px 0 0\">El artículo cambia según la función del sustantivo en la oración.</p>","<p class=\"rt\">Nominativ: who does it (the subject)</p><div class=\"exs\">":"<p class=\"rt\">Nominativ: quién lo hace (el sujeto)</p><div class=\"exs\">","<p class=\"rt\">Akkusativ: what you do something to (direct object)</p><div class=\"exs\">":"<p class=\"rt\">Akkusativ: sobre qué recae la acción (complemento directo)</p><div class=\"exs\">","<p class=\"rt\">Dativ: to whom / with whom (indirect object)</p><div class=\"exs\">":"<p class=\"rt\">Dativ: a quién / con quién (complemento indirecto)</p><div class=\"exs\">","<p class=\"rt\">Always Dativ</p><p class=\"sub\" style=\"margin:4px 0 0\">aus, bei, mit, nach, seit, von, zu</p>":"<p class=\"rt\">Siempre Dativ</p><p class=\"sub\" style=\"margin:4px 0 0\">aus, bei, mit, nach, seit, von, zu</p>","<p class=\"rt\">Two-way: Akkusativ for movement, Dativ for place</p><p class=\"sub\" style=\"margin:4px 0 0\">an, auf, hinter, in, neben, über, unter, vor, zwischen. Ich gehe in den Park (where to?). Ich bin im Park (where?).</p>":"<p class=\"rt\">Mixtas: Akkusativ para movimiento, Dativ para lugar</p><p class=\"sub\" style=\"margin:4px 0 0\">an, auf, hinter, in, neben, über, unter, vor, zwischen. Ich gehe in den Park (¿adónde?). Ich bin im Park (¿dónde?).</p>","<p class=\"warn\">Only masculine (der) changes in the Akkusativ: der → den. In the Dativ, der → dem, die → der, das → dem.</p>":"<p class=\"warn\">Solo el masculino (der) cambia en Akkusativ: der → den. En Dativ: der → dem, die → der, das → dem.</p>","<button class=\"btn wide\" data-a=\"go\" data-v=\"case\">Practice cases</button></div></details>":"<button class=\"btn wide\" data-a=\"go\" data-v=\"case\">Practicar casos</button></div></details>","<div class=\"panel\"><h2>Read and listen</h2><p class=\"sub\">Short stories with questions. Choose <b>Read</b> to see the text, or <b>Listen</b> to hear it first without the text.</p>":"<div class=\"panel\"><h2>Leer y escuchar</h2><p class=\"sub\">Historias cortas con preguntas. Elige <b>Leer</b> para ver el texto, o <b>Escuchar</b> para oírla primero sin el texto.</p>","\">Read</button><button class=\"btn ghost small\" data-a=\"rdgo\" data-v=\"":"\">Leer</button><button class=\"btn ghost small\" data-a=\"rdgo\" data-v=\"","\" data-l=\"1\">Listen</button></div></div>":"\" data-l=\"1\">Escuchar</button></div></div>","<div class=\"story\"><b>A new story with your words</b><span class=\"exen\">Claude writes a ":"<div class=\"story\"><b>Una historia nueva con tus palabras</b><span class=\"exen\">Claude escribe una historia de nivel "," story using words you are learning.</span><button class=\"btn wide\" data-a=\"rdnew\"":" con palabras que estás aprendiendo.</span><button class=\"btn wide\" data-a=\"rdnew\"","Writing your story…":"Escribiendo tu historia…","Write a new story":"Escribir una historia nueva","<div class=\"qtop\"><button class=\"link exit\" data-a=\"rdexit\">✕ Exit</button></div>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"rdexit\">✕ Salir</button></div>"," · new story":" · historia nueva","Listening":"Escuchando","Reading":"Leyendo","<div class=\"row\"><button class=\"btn\" data-a=\"rdplay\">▶ Listen</button><button class=\"btn ghost\" data-a=\"rdstop\">■ Stop</button></div>":"<div class=\"row\"><button class=\"btn\" data-a=\"rdplay\">▶ Escuchar</button><button class=\"btn ghost\" data-a=\"rdstop\">■ Detener</button></div>","<button class=\"link\" data-a=\"rden\">Show in English</button>":"<button class=\"link\" data-a=\"rden\">Ver en español</button>","<p class=\"trkey\">Your words in this story: ":"<p class=\"trkey\">Tus palabras en esta historia: ","<p class=\"sub\" style=\"margin-top:12px\">Listen as often as you like, then answer. </p><button class=\"link\" data-a=\"rdshow\">Show the text</button>":"<p class=\"sub\" style=\"margin-top:12px\">Escucha cuantas veces quieras y luego responde. </p><button class=\"link\" data-a=\"rdshow\">Mostrar el texto</button>","<h3 class=\"rt\" style=\"margin:18px 0 6px\">Questions</h3>":"<h3 class=\"rt\" style=\"margin:18px 0 6px\">Preguntas</h3>","You understood everything.":"Lo entendiste todo.","Read it once more and listen again.":"Léela una vez más y vuelve a escucharla.","</p><button class=\"btn wide\" data-a=\"rdexit\">More stories</button></div>":"</p><button class=\"btn wide\" data-a=\"rdexit\">Más historias</button></div>","Cards":"Tarjetas","Read & listen":"Leer y escuchar","<h3 class=\"rt\" style=\"margin:18px 0 4px\">Words mastered per week</h3>":"<h3 class=\"rt\" style=\"margin:18px 0 4px\">Palabras dominadas por semana</h3>","Week of ":"Semana del ","Words mastered per week, last 8 weeks":"Palabras dominadas por semana, últimas 8 semanas","<p class=\"vcap\">A word counts when you type it correctly on ":"<p class=\"vcap\">Una palabra cuenta cuando la escribes correctamente en "," different days. Weeks before 11 October 2026 used the old flashcard rule.</p>":" días distintos. Las semanas antes del 11 de octubre de 2026 usaban la regla antigua de tarjetas.</p>","<h3 class=\"rt\" style=\"margin:18px 0 4px\">Study calendar</h3>":"<h3 class=\"rt\" style=\"margin:18px 0 4px\">Calendario de estudio</h3>","<h3 class=\"rt\" style=\"margin:18px 0 4px\">Answers per day</h3>":"<h3 class=\"rt\" style=\"margin:18px 0 4px\">Respuestas por día</h3>","Answers per day, last 14 days":"Respuestas por día, últimos 14 días","<h3 class=\"rt\" style=\"margin:18px 0 4px\">Weakest categories</h3>":"<h3 class=\"rt\" style=\"margin:18px 0 4px\">Categorías más débiles</h3>","<p class=\"sub\">Start learning words to see your categories here.</p>":"<p class=\"sub\">Empieza a aprender palabras para ver tus categorías aquí.</p>","<p class=\"sub\" style=\"margin-bottom:6px\">Most mistakes first. The bar shows how many words you have mastered.</p>":"<p class=\"sub\" style=\"margin-bottom:6px\">Primero las de más errores. La barra muestra cuántas palabras has dominado.</p>","Saved only in this browser.":"Guardado solo en este navegador.","Connecting to your Claude account…":"Conectando con tu cuenta de Claude…","Synced to your Claude account. Open the app on another device signed in to Claude and your progress follows you.":"Sincronizado con tu cuenta de Claude. Abre la app en otro dispositivo con tu sesión de Claude iniciada y tu progreso te acompañará.","Could not reach your Claude account. Your progress is still saved in this browser.":"No se pudo conectar con tu cuenta de Claude. Tu progreso sigue guardado en este navegador.","Cloud storage is full. Export a backup file instead.":"El almacenamiento en la nube está lleno. Exporta un archivo de copia de seguridad.","<h3 class=\"rt\" style=\"margin:18px 0 4px\">Backup</h3><p class=\"sub\" style=\"margin-bottom:8px\">":"<h3 class=\"rt\" style=\"margin:18px 0 4px\">Copia de seguridad</h3><p class=\"sub\" style=\"margin-bottom:8px\">","<div class=\"row\"><button class=\"btn ghost\" data-a=\"bkexp\">Export file</button><button class=\"btn ghost\" data-a=\"bkimp\">Import file</button></div><input type=\"file\" id=\"bk-file\" accept=\".json,application/json\" hidden>":"<div class=\"row\"><button class=\"btn ghost\" data-a=\"bkexp\">Exportar archivo</button><button class=\"btn ghost\" data-a=\"bkimp\">Importar archivo</button></div><input type=\"file\" id=\"bk-file\" accept=\".json,application/json\" hidden>","<div class=\"gres a-die\" style=\"margin-top:10px\"><p><b>Replace your progress?</b></p><p class=\"sub\" style=\"margin:0\">This backup is from ":"<div class=\"gres a-die\" style=\"margin-top:10px\"><p><b>¿Reemplazar tu progreso?</b></p><p class=\"sub\" style=\"margin:0\">Esta copia de seguridad es del ",". Your current progress in this browser will be replaced.</p><div class=\"row\"><button class=\"btn ghost\" data-a=\"bkno\">Cancel</button><button class=\"btn\" data-a=\"bkyes\">Replace</button></div></div>":". Tu progreso actual en este navegador será reemplazado.</p><div class=\"row\"><button class=\"btn ghost\" data-a=\"bkno\">Cancelar</button><button class=\"btn\" data-a=\"bkyes\">Reemplazar</button></div></div>","</h2><p class=\"sub\" style=\"margin:0\">answers today · streak ":"</h2><p class=\"sub\" style=\"margin:0\">respuestas hoy · racha de ","<p class=\"qlabel\" style=\"margin-top:14px\">Daily goal</p><div class=\"lvls\" role=\"group\" aria-label=\"Daily goal\">":"<p class=\"qlabel\" style=\"margin-top:14px\">Meta diaria</p><div class=\"lvls\" role=\"group\" aria-label=\"Meta diaria\">","<p class=\"sub\" style=\"margin:0\">Every answer counts: cards, quizzes, sentences, verbs, conversations and stories.</p>":"<p class=\"sub\" style=\"margin:0\">Cada respuesta cuenta: tarjetas, quizzes, oraciones, verbos, conversaciones e historias.</p>","<div class=\"sfx\"><span>Sounds for right and wrong answers</span><button class=\"chip\" data-a=\"sfxt\" aria-pressed=\"":"<div class=\"sfx\"><span>Sonidos para respuestas correctas e incorrectas</span><button class=\"chip\" data-a=\"sfxt\" aria-pressed=\"","On":"Sí","Off":"No","<h3 class=\"rt\" style=\"margin:18px 0 4px\">Your path</h3>":"<h3 class=\"rt\" style=\"margin:18px 0 4px\">Tu camino</h3>","Placement test: ":"Prueba de nivel: ","Take the placement test to find your starting level. ":"Haz la prueba de nivel para encontrar tu nivel inicial. ","Take it again":"Repetirla","Start the test":"Empezar la prueba","✓ Done":"✓ Completado","Passed in the test":"Superado en la prueba","You are here":"Estás aquí","Coming up":"Próximamente","You studied today":"Estudiaste hoy","Answer one question today to keep your streak":"Responde una pregunta hoy para mantener tu racha","</b><span>recognized</span></div><div title=\"You typed the German word with its article correctly on ":"</b><span>reconocidas</span></div><div title=\"Escribiste la palabra en inglés correctamente en ","<div class=\"helpbox\" id=\"helpbox\"><p><b>streak</b>: days in a row you studied.</p>":"<div class=\"helpbox\" id=\"helpbox\"><p><b>racha</b>: días seguidos que estudiaste.</p>","<p><b>recognized</b>: words you answered correctly in an exercise the app checks (Meanings, der / die / das, Fill the gap, Translate, Write the word). Flashcards in Learn don’t count here, because you grade those yourself.</p>":"<p><b>reconocidas</b>: palabras que respondiste bien en un ejercicio que la app comprueba (Significados, der / die / das, Completa el espacio, Traducir, Escribe la palabra). Las tarjetas de Aprender no cuentan aquí, porque tú mismo las calificas.</p>","<p><b>mastered</b>: words you can produce. You typed the German word, with its article for nouns, correctly on ":"<p><b>dominadas</b>: palabras que sabes producir. Escribiste la palabra en inglés correctamente en "," different days in Practice → Write the word. A wrong answer there starts the count again.</p>":" días distintos en Practicar → Escribe la palabra. Una respuesta incorrecta ahí reinicia la cuenta.</p>","<p>Flashcards in Learn decide when you see a word again. Your daily goal, path and charts are in Me → Progress.</p>":"<p>Las tarjetas de Aprender deciden cuándo vuelves a ver una palabra. Tu meta diaria, tu camino y tus gráficas están en Yo → Progreso.</p>","<button class=\"link\" data-a=\"help\">Close</button></div>":"<button class=\"link\" data-a=\"help\">Cerrar</button></div>","❄️ You found a streak freeze!":"❄️ ¡Encontraste un protector de racha!","🎁 You found ":"🎁 ¡Encontraste ","Added to your words":"Añadida a tus palabras","Claude is busy right now. Try again in a little while.":"Claude está ocupado ahora. Inténtalo de nuevo en un rato.","Claude could not write a story this time. Try again later.":"Claude no pudo escribir una historia esta vez. Inténtalo más tarde.","Backup file saved.":"Copia de seguridad guardada.","This browser could not save the file.":"Este navegador no pudo guardar el archivo.","Export cancelled.":"Exportación cancelada.","The file could not be saved here.":"No se pudo guardar el archivo aquí.","Backup restored.":"Copia de seguridad restaurada.","Claude is busy right now, so this was checked against the model answer.":"Claude está ocupado ahora, así que se comprobó con la respuesta modelo.","Claude could not check this one, so it was checked against the model answer.":"Claude no pudo comprobar esta, así que se comprobó con la respuesta modelo.","Enter both the German word and its meaning.":"Escribe la palabra en inglés y su significado.","an unknown date":"una fecha desconocida","That file is not a Wortschatz backup.":"Ese archivo no es una copia de seguridad de Wortschatz."," of ":" de "," are ":" son "," words":" palabras"," verbs":" verbos"," conversations":""," stories":""," mastered":" dominadas","no plural":"sin plural","plural only":"solo en plural"," new</span><button class=\"link\" data-a=\"rev\">":" nuevas</span><button class=\"link\" data-a=\"rev\">","</span><button class=\"icon\" data-a=\"say\" aria-label=\"Pronounce\">":"</span><button class=\"icon\" data-a=\"say\" aria-label=\"Pronunciar\">","</p><button class=\"icon\" data-a=\"say\" data-ex=\"1\" aria-label=\"Pronounce sentence\">":"</p><button class=\"icon\" data-a=\"say\" data-ex=\"1\" aria-label=\"Pronunciar oración\">","\" aria-label=\"Pronounce\">":"\" aria-label=\"Pronunciar\">","\" aria-label=\"Pronounce sentence\">":"\" aria-label=\"Pronunciar oración\">","\" data-ex=\"1\" aria-label=\"Pronounce sentence\">":"\" data-ex=\"1\" aria-label=\"Pronunciar oración\">","<textarea id=\"tr-in\" rows=\"2\" autocomplete=\"off\" autocapitalize=\"sentences\" spellcheck=\"false\" placeholder=\"Your German sentence\" aria-label=\"Your German translation\">":"<textarea id=\"tr-in\" rows=\"2\" autocomplete=\"off\" autocapitalize=\"sentences\" spellcheck=\"false\" placeholder=\"Tu oración en inglés\" aria-label=\"Tu traducción al inglés\">","</b> points</span></div>":"</b> puntos</span></div>","<span class=\"tick\" aria-label=\"done\">✓</span>":"<span class=\"tick\" aria-label=\"hecho\">✓</span>","<div class=\"lvls\" role=\"group\" aria-label=\"Level\" style=\"grid-template-columns:repeat(":"<div class=\"lvls\" role=\"group\" aria-label=\"Nivel\" style=\"grid-template-columns:repeat(","\" aria-label=\"Listen\">":"\" aria-label=\"Escuchar\">","<textarea id=\"cv-in\" rows=\"3\" autocomplete=\"off\" autocapitalize=\"sentences\" spellcheck=\"false\" placeholder=\"Write your answer in German\" aria-label=\"Your reply in German\">":"<textarea id=\"cv-in\" rows=\"3\" autocomplete=\"off\" autocapitalize=\"sentences\" spellcheck=\"false\" placeholder=\"Escribe tu respuesta en inglés\" aria-label=\"Tu respuesta en inglés\">","\" aria-label=\"Listen to the model answer\">":"\" aria-label=\"Escuchar la respuesta modelo\">","<div class=\"chips\" role=\"group\" aria-label=\"Verb group\">":"<div class=\"chips\" role=\"group\" aria-label=\"Grupo de verbos\">","<div class=\"bar\"><input id=\"q\" type=\"search\" placeholder=\"Search words\" value=\"":"<div class=\"bar\"><input id=\"q\" type=\"search\" placeholder=\"Buscar palabras\" value=\"","\" aria-label=\"Search words\"><button class=\"btn small\" data-a=\"addt\">":"\" aria-label=\"Buscar palabras\"><button class=\"btn small\" data-a=\"addt\">","<div class=\"heat\" role=\"img\" aria-label=\"Study days, last 16 weeks\">":"<div class=\"heat\" role=\"img\" aria-label=\"Días de estudio, últimas 16 semanas\">"," answers\"></i>":" respuestas\"></i>"," today</b><span>":" hoy</b><span>","<div class=\"lvls\" role=\"group\" aria-label=\"Level\">":"<div class=\"lvls\" role=\"group\" aria-label=\"Nivel\">","<span class=\"tick\" aria-label=\"done\">✓ </span>":"<span class=\"tick\" aria-label=\"hecho\">✓ </span>","words":"palabras","answers":"respuestas","</b><span>streak</span></div><div title=\"You chose or typed the right meaning in a checked exercise\"><b>":"</b><span>racha</span></div><div title=\"Elegiste o escribiste el significado correcto en un ejercicio que revisa la app\"><b>"," different days\"><b>":" días distintos\"><b>","</b><span>mastered</span></div><button class=\"help\" data-a=\"help\" aria-label=\"What do these numbers mean?\" aria-expanded=\"":"</b><span>dominadas</span></div><button class=\"help\" data-a=\"help\" aria-label=\"¿Qué significan estos números?\" aria-expanded=\"","Meanings, translations, lessons and buttons use this language. Your progress stays the same.":"Los significados, traducciones, lecciones y botones usan este idioma. Tu progreso no cambia.","Eight short lessons. Open one, read the examples and tap 🔊 to hear them.":"Ocho lecciones cortas. Abre una, lee los ejemplos y toca 🔊 para escucharlos.","7 · Irregular verbs: what exactly changes":"7 · Verbos irregulares: qué cambia exactamente","An irregular verb can change in three places, and each one is separate. gehen is regular in the present but irregular in the past (ging). wissen is irregular in the present (ich weiß) and only half irregular in the past (wusste).":"Un verbo irregular puede cambiar en tres lugares, y cada uno es independiente. gehen es regular en presente pero irregular en pasado (ging). wissen es irregular en presente (ich weiß) y solo a medias en pasado (wusste).","Where":"Dónde","What changes":"Qué cambia","Example":"Ejemplo","Participle":"Participio","only du and er/sie/es, the vowel":"solo du y er/sie/es, la vocal","new stem, no -te; ich and er have no ending":"raíz nueva, sin -te; ich y er sin terminación","ends in -en, often with a new vowel":"termina en -en, muchas veces con otra vocal","Present: which verbs change their vowel":"Presente: qué verbos cambian la vocal","wir, ihr and sie never change: wir fahren, ihr fahrt. Also watch the consonants: nehmen → du nimmst, er nimmt. halten → du hältst, er hält (no extra -et).":"wir, ihr y sie nunca cambian: wir fahren, ihr fahrt. Ojo también con las consonantes: nehmen → du nimmst, er nimmt. halten → du hältst, er hält (sin -et extra).","Past and participle: the vowel patterns":"Pretérito y participio: los patrones de vocales","Strong verbs follow a few vowel patterns. Learn the three forms together, like a song: trinken, trank, getrunken.":"Los verbos fuertes siguen unos pocos patrones de vocales. Aprende las tres formas juntas, como una canción: trinken, trank, getrunken.","Pattern":"Patrón","Also":"También","Mixed verbs: -te and a new vowel":"Verbos mixtos: -te y otra vocal","A few verbs take the regular -te and ge…t, but still change their stem.":"Algunos verbos llevan el -te y el ge…t regulares, pero igual cambian la raíz.","In the Verbs list, every verb card marks its irregular forms in color, so you can see exactly which persons and tenses change.":"En la lista de verbos, cada tarjeta marca en color sus formas irregulares, así ves exactamente qué personas y tiempos cambian.","8 · Full tables: sein, haben, werden, wissen and the modal verbs":"8 · Tablas completas: sein, haben, werden, wissen y los verbos modales","These are the most used verbs in German and the most irregular. Learn them by heart.":"Son los verbos más usados del inglés y los más irregulares. Apréndelos de memoria.","Past":"Pasado","Modal verbs":"Verbos modales","Modal verbs have no ending for ich and er, and most lose their umlaut in the singular (können → ich kann) and in the past (konnte, musste, durfte). möchten (would like) is a polite form of mögen. Its past is wollte.":"Los verbos modales no tienen terminación con ich y er, y la mayoría pierde la diéresis en singular (können → ich kann) y en pasado (konnte, musste, durfte). möchten (me gustaría) es una forma cortés de mögen. Su pasado es wollte.","Mixed verb: regular -te, but the stem changes: ":"Verbo mixto: -te regular, pero la raíz cambia: ","Endings, stem changes, separable and modal verbs, past and perfect, irregular verbs and full tables. Start here.":"Terminaciones, cambios de raíz, verbos separables y modales, pasado y perfecto, verbos irregulares y tablas completas. Empieza aquí.","Prepositions + article · im, am, zum":"Preposición + artículo · im, am, zum","Some prepositions merge with dem, der or das into one short word.":"Algunas preposiciones se juntan con dem, der o das en una sola palabra corta.","Dativ (where? with whom?)":"Dativ (¿dónde? ¿con quién?)","Akkusativ (where to?)":"Akkusativ (¿hacia dónde?)","Spoken, optional in writing":"Hablado, opcional al escribir","Always the short form in fixed phrases":"Siempre la forma corta en frases hechas","Use the long form when you mean one specific thing (this one, that one) or when a relative clause follows":"Usa la forma larga cuando hablas de una cosa específica (esta, esa) o cuando sigue una oración de relativo","No short form with die or plurals":"Sin forma corta con die ni con plurales","Only zu der becomes zur. in die, an die, auf die and every plural (in den, zu den) stay as two words.":"Solo zu der se vuelve zur. in die, an die, auf die y todos los plurales (in den, zu den) quedan como dos palabras.","Practice im, am, zum…":"Practicar im, am, zum…","Prepositions + article · ":"Preposición + artículo · ","Done! ":"¡Listo! "," right.":" correctas.","Practice again":"Practicar otra vez","Back to rules":"Volver a las reglas","✕ Exit":"✕ Salir","in + dem = im. Where? → Dativ.":"in + dem = im. ¿Dónde? → Dativ.","in + das = ins. Where to? → Akkusativ.":"in + das = ins. ¿Hacia dónde? → Akkusativ.","Days of the week: an + dem = am.":"Días de la semana: an + dem = am.","die Arbeit is feminine: zu + der = zur.":"die Arbeit es femenino: zu + der = zur.","der Bahnhof is masculine: zu + dem = zum.":"der Bahnhof es masculino: zu + dem = zum.","bei + dem = beim.":"bei + dem = beim.","von + dem = vom.":"von + dem = vom.","das Meer, where to? an + das = ans.":"das Meer, ¿hacia dónde? an + das = ans.","Months: in + dem = im.":"Meses: in + dem = im.","Fixed phrase: ins Bett gehen.":"Frase hecha: ins Bett gehen.","der Stadtrand, where? an + dem = am.":"der Stadtrand, ¿dónde? an + dem = am.","die Stadt, where to? in + die has no short form.":"die Stadt, ¿hacia dónde? in + die no tiene forma corta.","die Stadt, where? in + der has no short form.":"die Stadt, ¿dónde? in + der no tiene forma corta.","Fixed phrase: zum Beispiel.":"Frase hecha: zum Beispiel.","der Tisch, where? auf + dem has no short form.":"der Tisch, ¿dónde? auf + dem no tiene forma corta.","das Regal, where to? auf + das = aufs (spoken; auf das is also correct).":"das Regal, ¿hacia dónde? auf + das = aufs (hablado; auf das también es correcto).","die Freunde is plural: zu den has no short form.":"die Freunde es plural: zu den no tiene forma corta.","Seasons: in + dem = im.":"Estaciones: in + dem = im.","5 · Simple past (Präteritum)":"5 · Pasado simple (Präteritum)","Present tense: the endings":"Presente: las terminaciones","Stem changes (only du and er/sie/es)":"Cambios en la raíz (solo du y er/sie/es)","Separable verbs":"Verbos separables","Perfect (Perfekt): the spoken past":"Perfekt: el pasado hablado","Irregular verbs: what exactly changes":"Verbos irregulares: qué cambia exactamente","Full tables: sein, haben, werden, wissen and the modal verbs":"Tablas completas: sein, haben, werden, wissen y los verbos modales","Simple past (Präteritum)":"Pasado simple (Präteritum)","<div class=\"qtop\"><button class=\"link exit\" data-a=\"vlesson\">✕ Close</button></div><h2 class=\"st\">How German verbs work</h2>":"<div class=\"qtop\"><button class=\"link exit\" data-a=\"vlesson\">✕ Cerrar</button></div><h2 class=\"st\">Cómo funcionan los verbos en inglés</h2>","<button class=\"lessonbtn\" data-a=\"vlesson\"><b>How German verbs work</b>":"<button class=\"lessonbtn\" data-a=\"vlesson\"><b>Cómo funcionan los verbos ingleses</b>","Short lessons, ordered by level. Open one, read the examples and tap 🔊 to hear them.":"Lecciones cortas, ordenadas por nivel. Abre una, lee los ejemplos y toca 🔊 para escucharlos.","Show the LV lessons anyway":"Ver las lecciones de LV de todas formas","Show the LV rules anyway":"Ver las reglas de LV de todas formas","Earlier level":"Nivel anterior","Your level":"Tu nivel","Coming later":"Más adelante"," practices passed":" prácticas aprobadas","Practice: ":"Práctica: ","Not practiced yet. Pass with 8 of 10.":"Aún sin practicar. Se aprueba con 8 de 10.","Best: ":"Mejor resultado: "," · passed":" · aprobada"," · pass with 8 of 10":" · se aprueba con 8 de 10","Read the lessons":"Leer las lecciones","Rules are ordered by level, from simple to complex. Start with your level. Passing a level’s practices (8 of 10) counts toward that level in your path.":"Las reglas están ordenadas por nivel, de lo simple a lo complejo. Empieza por tu nivel. Aprobar las prácticas de un nivel (8 de 10) cuenta para ese nivel en tu ruta.","No new rules for B2 yet. Keep going with the conversations and stories.":"Todavía no hay reglas nuevas para B2. Sigue con las conversaciones y las historias.","Passed. It counts toward your ":"Aprobada. Cuenta para tu meta de "," goal.":".","You need 8 of 10 to pass. Try again when you are ready.":"Necesitas 8 de 10 para aprobar. Inténtalo otra vez cuando quieras.","Pass the ":"Aprobar las prácticas de reglas de "," rule practices":"","Noun gender: der, die, das":"Género de los sustantivos: der, die, das","Verbs: present, separable and modal":"Verbos: presente, separables y modales","Prepositions + article: im, am, zum":"Preposición + artículo: im, am, zum","Plurals":"Plurales","Verbs: simple past and perfect":"Verbos: pasado simple y perfecto","Irregular verbs: past and participle":"Verbos irregulares: pasado y participio","Plurals · die Kinder, die Häuser":"Plurales · die Kinder, die Häuser","German has several plural endings. These patterns cover most nouns. In the plural the article is always die.":"El inglés tiene varias terminaciones de plural. Estos patrones cubren la mayoría de los sustantivos. En plural el artículo siempre es die.","no change (sometimes ¨)":"sin cambio (a veces ¨)","many der nouns":"muchos sustantivos der","+ e (often ¨)":"+ e (a menudo ¨)","short das nouns":"sustantivos das cortos","+ er (with ¨)":"+ er (con ¨)","vowel at the end, foreign words":"terminan en vocal, palabras extranjeras","Dativ plural adds -n: mit den Kindern (unless the plural ends in -n or -s: mit den Autos). Every noun card shows its plural, so learn it together with the word.":"El Dativ plural agrega -n: mit den Kindern (salvo que el plural termine en -n o -s: mit den Autos). Cada tarjeta muestra el plural, así que apréndelo junto con la palabra.","-ung → always die.":"-ung → siempre die.","-chen → always das, even for a girl.":"-chen → siempre das, incluso para una niña.","Female people ending in -in → die.":"Mujeres con -in → die.","Days, months and seasons → der.":"Días, meses y estaciones → der.","-heit → always die.":"-heit → siempre die.","-ment → das.":"-ment → das.","Compound: the last part decides. der Schrank → der Kühlschrank.":"Compuesto: decide la última parte. der Schrank → der Kühlschrank.","-tät → die.":"-tät → die.","Verbs used as nouns → das.":"Verbos usados como sustantivos → das.","-ismus → der.":"-ismus → der.","Most nouns ending in -e → die.":"La mayoría de los sustantivos en -e → die.","Seasons → der.":"Estaciones → der.","Compound: das Haus → das Krankenhaus.":"Compuesto: das Haus → das Krankenhaus.","-schaft → die.":"-schaft → die.","-chen → das.":"-chen → das.","-ion → die.":"-ion → die.","e → i for du and er: du sprichst.":"e → i con du y er: du sprichst.","e → ie for du and er: er sieht.":"e → ie con du y er: er sieht.","a → ä for du and er/sie/es: sie fährt.":"a → ä con du y er/sie/es: sie fährt.","ihr → -t.":"ihr → -t.","The stem ends in -t, so add an e: du arbeitest.":"La raíz termina en -t, así que se agrega una e: du arbeitest.","The stem ends in -ß, so du only adds -t.":"La raíz termina en -ß, así que du solo agrega -t.","Separable: the verb is in position 2 and auf goes to the end.":"Separable: el verbo va en la posición 2 y auf va al final.","Separable: rufe … an.":"Separable: rufe … an.","Modal verbs: ich and er have no ending. er kann.":"Verbos modales: ich y er no tienen terminación. er kann.","ich möchte: the polite way to say what you want.":"ich möchte: la forma cortés de decir lo que quieres.","wir looks like the infinitive: wir müssen.":"wir es igual al infinitivo: wir müssen.","Modal verbs lose the umlaut in the singular: du darfst.":"Los modales pierden la diéresis en singular: du darfst.","sein: ich bin, du bist, er ist.":"sein: ich bin, du bist, er ist.","haben: du hast, er hat.":"haben: du hast, er hat.","Feminine nouns ending in -e add -n.":"Los femeninos en -e agregan -n.","-ung adds -en.":"-ung agrega -en.","-in adds -nen.":"-in agrega -nen.","der and das nouns ending in -er don’t change.":"Los sustantivos der y das en -er no cambian.","-chen doesn’t change.":"-chen no cambia.","Nouns ending in a vowel (not -e) and foreign words add -s.":"Los que terminan en vocal (no -e) y las palabras extranjeras agregan -s.","Short das nouns often add -er.":"Los sustantivos das cortos suelen agregar -er.","Short das nouns add -er, often with an umlaut.":"Los sustantivos das cortos agregan -er, a menudo con diéresis.","Many der nouns add -e.":"Muchos sustantivos der agregan -e.","Many der nouns add -e, often with an umlaut.":"Muchos sustantivos der agregan -e, a menudo con diéresis.","-ion adds -en.":"-ion agrega -en.","Foreign words add -s.":"Las palabras extranjeras agregan -s.","-er nouns get no ending, sometimes an umlaut.":"Los sustantivos en -er no llevan terminación, a veces diéresis.","Dativ plural adds -n, unless the plural already ends in -n or -s.":"El Dativ plural agrega -n, salvo que el plural ya termine en -n o -s.","Simple past of sein: war.":"Pasado simple de sein: war.","wir hatten.":"wir hatten.","Movement from A to B → sein: ich bin gefahren.":"Movimiento de A a B → sein: ich bin gefahren.","Most verbs use haben.":"La mayoría de los verbos usa haben.","Separable: ge- goes in the middle.":"Separable: ge- va en el medio.","Verbs ending in -ieren have no ge-.":"Los verbos en -ieren no llevan ge-.","Regular: ge + stem + t.":"Regular: ge + raíz + t.","Verbs with ver-, be- or er- have no ge-.":"Los verbos con ver-, be- o er- no llevan ge-.","Modal verbs in the past: konnte, musste, wollte.":"Modales en pasado: konnte, musste, wollte.","bleiben takes sein: ist geblieben.":"bleiben va con sein: ist geblieben.","Irregular participle: gegessen.":"Participio irregular: gegessen.","In speech, sein uses the simple past: ich war.":"Al hablar, sein usa el pasado simple: ich war.","Pattern i → a → u.":"Patrón i → a → u.","Pattern e → a → o.":"Patrón e → a → o.","Pattern ei → ie → ie.":"Patrón ei → ie → ie.","Pattern ie → o → o.":"Patrón ie → o → o.","Mixed verb: -te plus a new stem.":"Verbo mixto: -te y una raíz nueva.","Mixed verb: ge…t with a new stem.":"Verbo mixto: ge…t con una raíz nueva.","Pattern a → u → a.":"Patrón a → u → a.","Pattern a → ie → a.":"Patrón a → ie → a.","Mixed verb: wusste, gewusst.":"Verbo mixto: wusste, gewusst.","Pattern e → a → o, with mm.":"Patrón e → a → o, con mm.","Pattern e → a → e.":"Patrón e → a → e.","Mixed verb: kannte, gekannt.":"Verbo mixto: kannte, gekannt.","A word is mastered when you type it right, with its article, in Practice → Write the word on 2 different days. A wrong answer starts it over.":"Una palabra queda dominada cuando la escribes bien,, en Practicar → Escribe la palabra en 2 días distintos. Una respuesta incorrecta la reinicia.","Halfway now: ":"A medio camino: "," words (right on one day).":" palabras (bien en un día).","A verb is mastered after 3 right answers in a row in Practice → Verb forms, the verb lessons or verb challenges. A wrong answer or a skip starts it over.":"Un verbo queda dominado con 3 respuestas correctas seguidas en Practicar → Formas verbales, en las lecciones de verbos o en los desafíos de verbos. Un error o saltarlo lo reinicia.","Opportunities":"Oportunidades","<button class=\"mbar\" data-a=\"mopen\"><span>My opportunities</span><b>":"<button class=\"mbar\" data-a=\"mopen\"><span>Mis oportunidades</span><b>","</p><button class=\"btn wide\" data-a=\"mopen\">Back to my opportunities</button></div>":"</p><button class=\"btn wide\" data-a=\"mopen\">Volver a mis oportunidades</button></div>","<p class=\"sub\">No opportunities saved right now.</p></div>":"<p class=\"sub\">No hay oportunidades guardadas por ahora.</p></div>","Your opportunities list is empty. Great work!":"Tu lista de oportunidades está vacía. ¡Buen trabajo!","</h2><p class=\"sub\">15 mixed questions from your opportunities and the words you studied. You can miss 3. Beat it for +100 XP.</p>":"</h2><p class=\"sub\">15 preguntas variadas de tus oportunidades y de las palabras que estudiaste. Puedes fallar 3. Véncelo y gana +100 XP.</p>","See the rule →":"Ver la regla →","🎉 You recovered it! ":"🎉 ¡La recuperaste! ","You are in A1: only the present counts toward mastering verbs. Past tenses count from A2, but you can practice them now.":"Estás en A1: para dominar verbos solo cuenta el presente. Los tiempos pasados cuentan desde A2, pero puedes practicarlos desde ya.","In A1 only the present tense counts.":"En A1 solo cuenta el presente."," times in a row, you recover it (+10 XP more). Up to 15 items per round.</p>":" veces seguidas, la recuperas (+10 XP extra). Hasta 15 elementos por ronda.</p>","<div class=\"panel\"><h2>My opportunities</h2><p class=\"sub\">Every wrong answer becomes an opportunity. Each right answer on one gives +5 XP, and when you get an item right ":"<div class=\"panel\"><h2>Mis oportunidades</h2><p class=\"sub\">Cada respuesta incorrecta se convierte en una oportunidad. Cada acierto en una da +5 XP, y cuando respondes bien un elemento ","Master N LV words":"Domina N palabras de LV","Master N LV verbs":"Domina N verbos de LV","Only LV content, for your path goal.":"Solo contenido de LV, para tu meta de nivel.","Practice everything":"Practicar todo","Endings -ion, -tät, -ur, -ik, -ie":"Terminaciones -ion, -tät, -ur, -ik, -ie","Verbs":"Verbos","Stories":"Historias","Conversations":"Conversaciones","How to answer":"Cómo responder","Check":"Comprobar","Translate sentences":"Traducir frases","Correct":"Correcto","Show the answer":"Ver la respuesta","Type it":"Escríbela","Your answer":"Tu respuesta","Start":"Empezar","Build it":"Ármala","Say it":"Dila","Practice whole sentences: you get one in English and answer in German.":"Practica frases completas: ves una en español y respondes en inglés.","Tap the German words in the right order. Good for learning word order, like the verb in second place.":"Toca las palabras en inglés en el orden correcto. Sirve para aprender el orden de la frase, como sujeto + verbo + complemento.","Say the sentence out loud in German and the app checks what it hears. Speaking fixes words in memory better than reading them.":"Di la frase en voz alta en inglés y la app revisa lo que escucha. Hablar fija las palabras en la memoria mejor que leerlas.","Your browser can’t listen, so you say the sentence out loud, then compare it with the answer and mark it yourself. This practice doesn’t change your progress.":"Tu navegador no puede escuchar, así que dices la frase en voz alta, la comparas con la respuesta y te corriges tú. Esta práctica no cambia tu progreso.","Type the sentence. Small typos count as almost right, and umlauts can be typed as ae, oe, ue and ß as ss.":"Escribe la frase. Los errores pequeños cuentan como casi bien.","Sentences up to your level, LV.":"Frases hasta tu nivel, LV.","Build this in German":"Arma esto en inglés","Say this in German":"Di esto en inglés","Your sentence":"Tu frase","Tap the words below":"Toca las palabras de abajo","Speak":"Hablar","Listening… say the sentence now.":"Escuchando… di la frase ahora.","Tap the microphone and say it.":"Toca el micrófono y dila.","Say it out loud in German, then check.":"Dila en voz alta en inglés y luego revisa.","Did you say it right?":"¿La dijiste bien?","Yes":"Sí","I heard":"Escuché","Listen to it, then say it again to practice. Your first try is the one that counts.":"Escúchala y vuelve a decirla para practicar. Cuenta tu primer intento.","Say it again":"Decirla otra vez","Change settings":"Cambiar ajustes","The microphone isn’t available here, so you check yourself.":"El micrófono no está disponible aquí, así que te corriges tú.","I didn’t hear anything. Tap the microphone and try again.":"No escuché nada. Toca el micrófono e inténtalo otra vez.","That didn’t work. Tap the microphone and try again.":"No funcionó. Toca el micrófono e inténtalo otra vez.","Today":"Hoy","Me":"Yo","Help":"Ayuda"," and ":" y ","Reviewing right before you forget is what makes words stick.":"Repasar justo antes de olvidar es lo que fija las palabras.","streak":"racha","recognized":"reconocidas","mastered":"dominadas","your session for the day. Tap Continue and the app picks the next step: reviews, mistakes to recover, new words and a sentence.":"tu sesión del día. Toca Continuar y la app elige el siguiente paso: repasos, errores por recuperar, palabras nuevas y una frase.","your path by level, in short units that mix words, verbs, a rule and a conversation.":"tu camino por nivel, en unidades cortas que mezclan palabras, verbos, una regla y una conversación.","every exercise in one place. The red number counts cards due and mistakes to recover.":"todos los ejercicios en un solo lugar. El número rojo cuenta las tarjetas pendientes y los errores por recuperar.","your progress, daily goal, language, words and backup.":"tu progreso, meta diaria, idioma, palabras y copia de seguridad.","Step N of 3":"Paso N de 3","Your daily goal":"Tu meta diaria","A little every day works better than a lot once a week. You can change it later in Me.":"Un poco cada día funciona mejor que mucho una vez por semana. Puedes cambiarla después en Yo.","Relaxed":"Tranquila","Steady":"Normal","Serious":"Intensa","recommended":"recomendada","about N minutes":"unos N minutos"," answers a day":" respuestas al día","Where do you start?":"¿Desde dónde empiezas?","Start from zero":"Empezar desde cero","Begin at A1 with the most useful words.":"Empiezas en A1 con las palabras más útiles.","I already know some German":"Ya sé algo de inglés","Take a short placement test (30 questions) and start at your level.":"Haz una prueba de nivel corta (30 preguntas) y empieza en tu nivel.","Vocabulary for your job (optional)":"Vocabulario para tu trabajo (opcional)","Job":"Trabajo","You can change it any time.":"Puedes cambiarlo cuando quieras.","Review cards":"Repasar tarjetas","N cards are due":"N tarjetas pendientes","No cards due right now":"No hay tarjetas pendientes ahora","Recover mistakes":"Recuperar errores","N opportunities waiting":"N oportunidades esperando","No mistakes saved":"No hay errores guardados","New words · LV":"Palabras nuevas · LV","N new words from your path":"N palabras nuevas de tu camino","No new words left in this level":"No quedan palabras nuevas en este nivel","Say sentences out loud":"Decir frases en voz alta","Build sentences":"Armar frases","3 sentences from your level":"3 frases de tu nivel","Step done.":"Paso hecho.","Next: ":"Siguiente: ","That was the last step for today. 🎉":"Ese era el último paso de hoy. 🎉","Back to Today":"Volver a Hoy","answers today":"respuestas hoy","Your session today":"Tu sesión de hoy","You finished today’s session. Extra practice still counts toward your goal.":"Terminaste la sesión de hoy. Practicar más también suma a tu meta.","Keep practicing":"Seguir practicando","Save your progress":"Guarda tu progreso","Create a free account to keep your progress safe and use it on your other devices.":"Crea una cuenta gratis para no perder tu progreso y usarlo en tus otros dispositivos.","Not now":"Ahora no","Create account":"Crear cuenta","See your path":"Ver tu camino","You finished every level. Wunderbar!":"Terminaste todos los niveles. Awesome!","Know some German already? Take the placement test":"¿Ya sabes algo de inglés? Haz la prueba de nivel","Today’s challenges":"Desafíos de hoy","Word of the day":"Palabra del día","Review now":"Repasar ahora","D cards due and O mistakes to recover. Reviewing right before you forget is what makes words stick.":"D tarjetas pendientes y O errores por recuperar. Repasar justo antes de olvidar es lo que fija las palabras.","Nothing to review right now. Learn something new and it will come back here at the right time.":"No hay nada que repasar ahora. Aprende algo nuevo y volverá aquí en el momento justo.","Flashcards":"Tarjetas","New words and reviews, one card at a time.":"Palabras nuevas y repasos, una tarjeta a la vez.","Quick quiz":"Quiz rápido","Meanings, der / die / das, fill the gap and cases.":"Significados, completar la frase y escribir la palabra.","Type the German word. This is how words become mastered.":"Escribe la palabra en inglés. Así es como se dominan las palabras.","Sentences and speaking":"Frases y hablar","Write, build or say whole sentences.":"Escribe, arma o di frases completas.","Reply in short role-play chats.":"Responde en chats cortos de juego de rol.","Verb forms":"Formas verbales","Conjugate in the present, past and perfect.":"Conjuga en presente, pasado y present perfect.","Time attack":"Contrarreloj","60 seconds: as many meanings as you can.":"60 segundos: todos los significados que puedas.","My opportunities":"Mis oportunidades","N mistakes to recover":"N errores por recuperar","Your wrong answers, ready to recover.":"Tus respuestas incorrectas, listas para recuperar.","Rule":"Regla","Story":"Historia","Level":"Nivel","Your level.":"Tu nivel.","N of M units done":"N de M unidades hechas","next: unit N":"siguiente: unidad N","There are no units at this level yet. Use the Library below.":"Todavía no hay unidades en este nivel. Usa la Biblioteca de abajo.","A unit’s words count when you recognize 8 of every 10 in a checked exercise. Verbs count once you study them.":"Las palabras de una unidad cuentan cuando reconoces 8 de cada 10 en un ejercicio corregido. Los verbos cuentan cuando los estudias.","Library":"Biblioteca","Verb lessons":"Lecciones de verbos","How German verbs work, step by step.":"Cómo funcionan los verbos ingleses, paso a paso.","Grammar rules":"Reglas de gramática","Genders, plurals, cases and more.":"Artículos, tiempos verbales, preposiciones y más.","Short stories with audio and questions.":"Historias cortas con audio y preguntas.","All role-play chats by level.":"Todos los chats de rol por nivel.","My words":"Mis palabras","Only the words of this unit.":"Solo las palabras de esta unidad.","Filter":"Filtrar","Practice these words":"Practicar estas palabras","Meanings":"Significados","Send feedback":"Enviar comentario","Thank you! Your comment was sent. It helps us make the app better.":"¡Gracias! Tu comentario se envió. Nos ayuda a mejorar la app.","Send another one":"Enviar otro","An idea, something that doesn’t work, or anything else. We read every message.":"Una idea, algo que no funciona o cualquier otra cosa. Leemos cada mensaje.","Type":"Tipo","Idea":"Idea","Problem":"Problema","Other":"Otro","Write your comment":"Escribe tu comentario","Your comment":"Tu comentario","Your email (optional, if you want an answer)":"Tu email (opcional, si quieres respuesta)","Your email (optional)":"Tu email (opcional)","Sending…":"Enviando…","Send":"Enviar","Write your comment first.":"Escribe tu comentario primero.","That email doesn’t look right. Fix it or leave it empty.":"Ese email no parece correcto. Corrígelo o déjalo vacío.","It couldn’t be sent. Check your connection and try again.":"No se pudo enviar. Revisa tu conexión e inténtalo otra vez.","Speech recognition needs an internet connection. Try again.":"El reconocimiento de voz necesita conexión a internet. Inténtalo otra vez.","Checking…":"Revisando…","Listening. Take your time, pauses are fine. Tap Done when you finish.":"Escuchando. Tómate tu tiempo, puedes hacer pausas. Toca Listo cuando termines.","Done, check it":"Listo, revisar","Start over":"Empezar de nuevo","Tap the microphone, say the sentence at your own pace, then tap Done.":"Toca el micrófono, di la frase a tu ritmo y luego toca Listo.","…":"…","Back to the exercise":"Volver al ejercicio","Level LV complete!":"¡Nivel LV completado!","You met every LV goal. Next stop: NX.":"Cumpliste todas las metas de LV. Próxima parada: NX.","You finished the whole path up to B2. Wahnsinn!":"Terminaste todo el camino hasta C2. Amazing!","On to NX":"Vamos a NX","The cases in one line":"Los casos en una línea","Who does it (the subject). Der Mann schläft.":"Quién hace la acción (el sujeto). Der Mann schläft.","What or whom the action goes to directly, and where to with movement. Ich sehe den Mann. Ich gehe ins Kino.":"A qué o a quién va la acción directamente, y hacia dónde con movimiento. Ich sehe den Mann. Ich gehe ins Kino.","To or with whom, and where (a location). Ich helfe dem Mann. Ich bin im Kino.":"A quién o con quién, y dónde (una ubicación). Ich helfe dem Mann. Ich bin im Kino.","Whose. Das Auto des Mannes. Mostly written; in speech people say von dem (vom) Mann.":"De quién. Das Auto des Mannes. Sobre todo escrito; al hablar se dice von dem (vom) Mann.","gehen = movement into the bed, so where to? → Akkusativ: in + das = ins. In bed is im Bett (where? → Dativ).":"gehen indica movimiento hacia la cama: ¿hacia dónde? → Akkusativ: in + das = ins. Estar en la cama es im Bett (¿dónde? → Dativ).","First: where to, or where?":"Primero: ¿hacia dónde o dónde?","in, an, auf, über, unter, vor, hinter, neben and zwischen take the Akkusativ when there is movement toward a place (where to?) and the Dativ for a location (where?). The case decides the article, and the article decides the short form.":"in, an, auf, über, unter, vor, hinter, neben y zwischen llevan Akkusativ cuando hay movimiento hacia un lugar (¿hacia dónde?) y Dativ para una ubicación (¿dónde?). El caso decide el artículo, y el artículo decide la forma corta.","Where to? → Akk":"¿Hacia dónde? → Akk","Where? → Dat":"¿Dónde? → Dat","Tip: verbs of movement (gehen, fahren, legen, stellen) usually mean where to. Verbs of being (sein, wohnen, liegen, stehen) mean where.":"Pista: los verbos de movimiento (gehen, fahren, legen, stellen) suelen indicar hacia dónde. Los de estar (sein, wohnen, liegen, stehen) indican dónde.","Okay, got it":"Entendido","Short tips before exercises":"Consejos breves antes de los ejercicios","-ung, -heit, -keit and -ion are always die: die Zeitung, die Freiheit.":"-ung, -heit, -keit e -ion siempre son die: die Zeitung, die Freiheit.","-chen and -lein are always das: das Mädchen, das Brötchen.":"-chen y -lein siempre son das: das Mädchen, das Brötchen.","Days, months and seasons are der: der Montag, der Juli, der Sommer.":"Los días, meses y estaciones son der: der Montag, der Juli, der Sommer.","Present endings: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.":"Terminaciones del presente: ich -e, du -st, er -t, wir -en, ihr -t, sie -en.","Some verbs change their vowel with du and er: ich spreche, du sprichst, er spricht.":"Algunos verbos cambian la vocal con du y er: ich spreche, du sprichst, er spricht.","Perfekt: haben or sein + participle. Movement from A to B uses sein: ich bin gefahren.":"Perfekt: haben o sein + participio. El movimiento de A a B usa sein: ich bin gefahren.","Who does it → Nominativ (der). What you do something to → Akkusativ (den). To or with whom → Dativ (dem).":"Quién lo hace → Nominativ (der). A qué se le hace algo → Akkusativ (den). A quién o con quién → Dativ (dem).","mit, bei, von, zu, aus, nach and seit always take the Dativ: mit dem Auto.":"mit, bei, von, zu, aus, nach y seit siempre llevan Dativ: mit dem Auto.","Movement toward a place → Akkusativ (in den Park). A location → Dativ (im Park).":"Movimiento hacia un lugar → Akkusativ (in den Park). Una ubicación → Dativ (im Park).","All nouns start with a capital letter in German: der Tisch, die Zeit.":"En inglés todos los sustantivos empiezan con mayúscula: der Tisch, die Zeit.","Type nouns with their article: der Tisch, not just Tisch.":"Escribe los sustantivos: der Tisch, no solo Tisch.","In a statement the verb is always the second element: Heute gehe ich ins Kino.":"En una afirmación el verbo siempre va en segundo lugar: Heute gehe ich ins Kino.","With a modal verb, the second verb goes to the end: Ich kann heute nicht kommen.":"Con un verbo modal, el segundo verbo va al final: Ich kann heute nicht kommen.","After weil and dass, the verb goes to the end: …, weil ich müde bin.":"Después de weil y dass, el verbo va al final: …, weil ich müde bin.","First ask: where to, with movement (Akkusativ: ins, ans), or where, a location (Dativ: im, am)?":"Primero pregúntate: ¿hacia dónde, con movimiento (Akkusativ: ins, ans), o dónde, una ubicación (Dativ: im, am)?","die and plurals have no short form: in die Stadt, zu den Freunden.":"die y los plurales no tienen forma corta: in die Stadt, zu den Freunden.","Feminine nouns mostly add -n or -en: die Lampe → die Lampen.":"Los femeninos suelen añadir -n o -en: die Lampe → die Lampen.","Nouns ending in -er, -el, -chen or -lein often add nothing: der Lehrer → die Lehrer.":"Los terminados en -er, -el, -chen o -lein a menudo no añaden nada: der Lehrer → die Lehrer.","Separable verbs send their prefix to the end: Ich stehe um sieben auf.":"Los verbos separables mandan su prefijo al final: Ich stehe um sieben auf.","Movement from A to B or a change of state uses sein: ich bin gefahren, ich bin aufgestanden.":"El movimiento de A a B o un cambio de estado usan sein: ich bin gefahren, ich bin aufgestanden.","The simple past is used mostly with sein, haben and modal verbs: ich war, ich hatte, ich konnte.":"El pasado simple se usa sobre todo con sein, haben y los modales: ich war, ich hatte, ich konnte.","Many irregular verbs follow patterns: i → a → u (trinken, trank, getrunken).":"Muchos verbos irregulares siguen patrones: i → a → u (trinken, trank, getrunken).","Other patterns: e → a → o (sprechen, sprach, gesprochen) and ei → ie → ie (bleiben, blieb, geblieben).":"Otros patrones: e → a → o (sprechen, sprach, gesprochen) y ei → ie → ie (bleiben, blieb, geblieben).","🔥 Today’s session done! Streak: N":"🔥 ¡Sesión de hoy completada! Racha: N","Finish today’s session to keep your streak":"Termina la sesión de hoy para mantener tu racha","Today’s session is done":"Sesión de hoy completada","Hide translation":"Ocultar traducción","Show translation":"Ver traducción","Type your answer first":"Escribe tu respuesta primero","Use all the words first":"Usa todas las palabras primero","Telling the time":"Decir la hora","Telling the time · Wie spät ist es?":"Decir la hora · Wie spät ist es?","Ask and answer":"Preguntar y responder","In conversation":"En la conversación","halb points to the next hour: halb vier = 3:30, not 4:30.":"halb apunta a la hora siguiente: halb vier = 3:30, no 4:30.","Official time (trains, TV, work): 24 hours, hour + Uhr + minutes":"Hora oficial (trenes, TV, trabajo): 24 horas, hora + Uhr + minutos","In conversation people use 12 hours and add morgens, nachmittags or abends: um acht Uhr abends.":"En la conversación se usan 12 horas y se añade morgens, nachmittags o abends: um acht Uhr abends.","At what time? → um":"¿A qué hora? → um","1:00 is ein Uhr (with Uhr) or eins (without): Es ist ein Uhr. Es ist halb eins.":"La 1:00 es ein Uhr (con Uhr) o eins (sin Uhr): Es ist ein Uhr. Es ist halb eins.","halb points to the next hour: halb vier = 3:30.":"halb apunta a la hora siguiente: halb vier = 3:30.","At a time use um: um acht Uhr, um halb neun.":"Para decir a qué hora, usa um: um acht Uhr, um halb neun.","Full hour: number + Uhr. Es ist sieben Uhr.":"Hora en punto: número + Uhr. Es ist sieben Uhr.","halb points to the NEXT hour: 7:30 = halb acht.":"halb apunta a la hora SIGUIENTE: 7:30 = halb acht.",":15 = Viertel nach + this hour.":":15 = Viertel nach + esta hora.",":45 = Viertel vor + the next hour.":":45 = Viertel vor + la hora siguiente.","Minutes after the hour: zehn nach zehn.":"Minutos después de la hora: zehn nach zehn.","Minutes before the next hour: zehn vor elf.":"Minutos antes de la hora siguiente: zehn vor elf.","At a time: um + time. Um neun Uhr.":"A una hora: um + hora. Um neun Uhr.","Asking the time: Wie spät ist es? or Wie viel Uhr ist es?":"Para preguntar la hora: Wie spät ist es? o Wie viel Uhr ist es?","Timetables, TV and work use 24 hours: achtzehn Uhr. In conversation: sechs Uhr (abends).":"Horarios, TV y trabajo usan 24 horas: achtzehn Uhr. En la conversación: sechs Uhr (abends).","Official time says the minutes: vierzehn Uhr dreißig.":"La hora oficial dice los minutos: vierzehn Uhr dreißig.","Before Uhr say ein: Es ist ein Uhr. Without Uhr: Es ist eins.":"Antes de Uhr se dice ein: Es ist ein Uhr. Sin Uhr: Es ist eins.","halb + the next hour: 12:30 = halb eins.":"halb + la hora siguiente: 12:30 = halb eins.","Near the half hour: 9:25 = fünf vor halb zehn (five before half ten).":"Cerca de la media: 9:25 = fünf vor halb zehn (cinco antes de la media de las diez).","When? → um + time: um halb acht.":"¿Cuándo? → um + hora: um halb acht.","Write this in German":"Escribe esto en inglés","</p><button class=\"btn wide\" data-a=\"trstart\">10 more sentences</button>":"</p><button class=\"btn wide\" data-a=\"trstart\">10 frases más</button>","Separable: “":"Separable: «","Practice this lesson":"Practicar esta lección","Lesson practice done":"Práctica de la lección terminada","Read the lesson again, then try once more.":"Vuelve a leer la lección y prueba otra vez.","Back to the lesson":"Volver a la lección","Fully irregular: sein (bin, bist, ist, sind, seid, sind), haben (du hast, er hat), werden (du wirst, er wird), wissen (ich weiß, er weiß).":"Totalmente irregulares: sein (bin, bist, ist, sind, seid, sind), haben (du hast, er hat), werden (du wirst, er wird), wissen (ich weiß, er weiß).","Another example":"Otro ejemplo","Pronounce sentence":"Pronunciar la frase"};
var ESD={w:{},v:{},c:{},s:{},p:{}};
var CATL={"All":"Todas","My job":"Mi trabajo","Idioms":"Modismos","Basics":"Básico","Food":"Comida","Home":"Casa","Travel":"Viajes","People":"Personas","Body":"Cuerpo","Clothes":"Ropa","Time":"Tiempo","Nature":"Naturaleza","Work":"Trabajo","City":"Ciudad","Verbs":"Verbos","Adjectives":"Adjetivos","Data science":"Ciencia de datos","Medicine":"Medicina","IT / Software":"TI / Software","Business / Office":"Negocios / Oficina","Engineering":"Ingeniería","Teaching":"Docencia"};
var NAVL={"today":"Hoy","path":"Aprender","practice":"Practicar","chal":"Desafíos","me":"Yo"};
Object.assign(ES,LANG==='es'?{"Not passed yet":"Todavía no está aprobada","Not learned yet":"Todavía no están aprendidos","You need {n} of {m} to pass. Use fewer hints and try again.":"Necesitas {n} de {m} para aprobar. Usa menos pistas e inténtalo de nuevo.","You need {n} of {m} to pass. Read it once more and listen again.":"Necesitas {n} de {m} para aprobar. Léela una vez más y vuelve a escucharla.","You need {n} of {m} to learn them. Study the 5 verbs again and retry.":"Necesitas {n} de {m} para darlos por aprendidos. Estudia los 5 verbos de nuevo y vuelve a intentarlo.","Try again":"Intentar de nuevo","It counts as done when 75% of your replies are right.":"Cuenta como hecha cuando aciertas el 75 % de tus respuestas.","Conversation done":"Conversación terminada","Do it again":"Repetir","Choose another":"Elegir otra","More stories":"Más historias","Study these 5 again":"Estudiar estos 5 otra vez","Back to verbs":"Volver a verbos"}:{});
// Minimum to pass a conversation, story or verb lesson: 75% (3/4, 3/3, 8/10)
function passN(n){return Math.ceil(n*0.75)}
function needTxt(s,n){return tl(s).replace('{n}',passN(n)).replace('{m}',n)}
function tl(s){return LANG==='es'&&ES.hasOwnProperty(s)?ES[s]:s}
Object.assign(ES,LANG==='es'?{"Mute all sounds and vibration":"Silenciar todos los sonidos y la vibración","Silences pronunciation, answer sounds and vibration in this app, whether your phone is on sound, vibrate or silent.":"Silencia la pronunciación, los sonidos de respuesta y la vibración en esta app, tengas el celular con sonido, vibración o en silencio.","Sound is off. Turn it on in Me → Progress.":"El sonido está silenciado. Actívalo en Yo → Progreso.","All sounds muted":"Todos los sonidos silenciados","Sounds on":"Sonidos activados","Muted":"Silenciado","Sounds for right and wrong answers":"Sonidos para respuestas correctas e incorrectas"}:{});
function PL(n,a,b,c,d){return LANG==='es'?(n===1?c:d):(n===1?a:b)}
function catL(c){return LANG==='es'&&CATL[c]||c}
function applyLang(){
  if(!ESD) return;
  allWordsRaw().forEach(function(w){var t=ESD.w[w.id];if(t){w.en=t[0];w.exEn=t[1]}});
  WOTD.forEach(function(r){var t=ESD.w['w:'+r[1]];if(t){r[2]=t[0];r[5]=t[1];if(t[2])r[3]=t[2]}});
  VERBS.forEach(function(v){var t=ESD.v[v.inf];if(t){v.en=t[0];if(VEX[v.inf]&&t[1])VEX[v.inf]=[VEX[v.inf][0],t[1]]}});
  CONVS.forEach(function(c){var t=ESD.c[c.id];if(!t)return;c.t=t.t;c.set=t.set;c.turns.forEach(function(x,i){if(t.turns[i]){x.pe=t.turns[i][0];x.task=t.turns[i][1]}})});
  STORIES.forEach(function(st){var t=ESD.s[st.id];if(t){st.en=t.es;st.qs=t.qs}});
  PLACE.forEach(function(p,i){var t=ESD.p[i];if(t){p[1]=t[0];p[2]=t[1]}});
  document.documentElement.lang='es';document.title='Wordhoard – inglés';
  document.querySelectorAll('nav button[data-tab]').forEach(function(b){var t=NAVL[b.dataset.tab],l=b.querySelector('.nl');if(t&&l)l.textContent=t});
}
var CATS=['Basics','Food','Home','Travel','People','Body','Clothes','Time','Nature','Work','City','Verbs','Adjectives'];
var DAYS=[0,1,3,7,14,30];

// [category, article (unused), English, Spanish, example, example in Spanish]
var RAW=[
["Basics","","hello","hola","Hello, how are you?","Hola, ¿cómo estás?"],
["Basics","","thank you","gracias","Thank you for your help.","Gracias por tu ayuda."],
["Basics","","please","por favor","A coffee, please.","Un café, por favor."],
["Basics","","excuse me","disculpe / perdón","Excuse me, where is the station?","Disculpe, ¿dónde está la estación?"],
["Basics","","sorry","lo siento / perdón","Sorry, I’m late.","Perdón, llego tarde."],
["Basics","","yes","sí","Yes, I like it.","Sí, me gusta."],
["Basics","","no","no","No, thank you.","No, gracias."],
["Basics","","good morning","buenos días","Good morning, Mrs. Smith!","¡Buenos días, señora Smith!"],
["Basics","","good night","buenas noches (al despedirse)","Good night, sleep well.","Buenas noches, que duermas bien."],
["Basics","","goodbye","adiós","Goodbye, see you soon!","¡Adiós, hasta pronto!"],
["Basics","","I don’t understand","no entiendo","Sorry, I don’t understand.","Perdón, no entiendo."],
["Basics","","you’re welcome","de nada","“Thanks!” “You’re welcome.”","“¡Gracias!” “De nada.”"],
["Basics","","how are you?","¿cómo estás?","Hi Tom, how are you?","Hola Tom, ¿cómo estás?"],
["Basics","","fine","bien","I’m fine, thanks.","Estoy bien, gracias."],
["Basics","","nice to meet you","mucho gusto","Nice to meet you, Anna.","Mucho gusto, Anna."],
["Basics","","see you later","hasta luego","I have to go. See you later!","Tengo que irme. ¡Hasta luego!"],
["Basics","","name","nombre","What’s your name?","¿Cómo te llamas?"],
["Basics","","question","pregunta","Can I ask a question?","¿Puedo hacer una pregunta?"],
["Basics","","answer","respuesta","I don’t know the answer.","No sé la respuesta."],
["Basics","","word","palabra","What does this word mean?","¿Qué significa esta palabra?"],
["Basics","","language","idioma","English is a useful language.","El inglés es un idioma útil."],
["Basics","","help","ayuda","I need your help.","Necesito tu ayuda."],
["Basics","","maybe","quizás","Maybe tomorrow.","Quizás mañana."],
["Basics","","of course","claro / por supuesto","Of course you can come.","Claro que puedes venir."],
["Basics","","again","otra vez","Can you say that again?","¿Puedes decir eso otra vez?"],
["Basics","","slowly","despacio","Please speak slowly.","Por favor, habla despacio."],
["Food","","bread","pan","I buy fresh bread every day.","Compro pan fresco todos los días."],
["Food","","cheese","queso","This cheese is very good.","Este queso es muy bueno."],
["Food","","water","agua","A glass of water, please.","Un vaso de agua, por favor."],
["Food","","apple","manzana","I eat an apple every morning.","Como una manzana cada mañana."],
["Food","","milk","leche","Do you drink milk?","¿Tomas leche?"],
["Food","","coffee","café","I drink coffee with milk.","Tomo café con leche."],
["Food","","tea","té","Would you like some tea?","¿Quieres un poco de té?"],
["Food","","soup","sopa","The soup is too hot.","La sopa está demasiado caliente."],
["Food","","meat","carne","I don’t eat meat.","No como carne."],
["Food","","fish","pescado / pez","We have fish on Fridays.","Comemos pescado los viernes."],
["Food","","chicken","pollo","The chicken is in the oven.","El pollo está en el horno."],
["Food","","rice","arroz","Rice with beans is my favorite.","El arroz con porotos es mi favorito."],
["Food","","egg","huevo","I want two eggs for breakfast.","Quiero dos huevos para el desayuno."],
["Food","","sugar","azúcar","No sugar, thanks.","Sin azúcar, gracias."],
["Food","","salt","sal","Can you pass the salt?","¿Me pasas la sal?"],
["Food","","potato","papa","We need potatoes for dinner.","Necesitamos papas para la cena."],
["Food","","vegetables","verduras","Eat more vegetables!","¡Come más verduras!"],
["Food","","fruit","fruta","I like fresh fruit.","Me gusta la fruta fresca."],
["Food","","breakfast","desayuno","Breakfast is at eight.","El desayuno es a las ocho."],
["Food","","lunch","almuerzo","Let’s have lunch together.","Almorcemos juntos."],
["Food","","dinner","cena","What’s for dinner?","¿Qué hay de cena?"],
["Food","","the bill","la cuenta","Can we have the bill, please?","¿Nos trae la cuenta, por favor?"],
["Food","","menu","carta / menú","Can I see the menu?","¿Puedo ver la carta?"],
["Food","","delicious","delicioso","This cake is delicious.","Este pastel está delicioso."],
["Food","","hungry","con hambre","I’m very hungry.","Tengo mucha hambre."],
["Food","","thirsty","con sed","Are you thirsty?","¿Tienes sed?"],
["Food","","orange juice","jugo de naranja","An orange juice, please.","Un jugo de naranja, por favor."],
["Food","","beer","cerveza","Two beers, please.","Dos cervezas, por favor."],
["Food","","wine","vino","Red or white wine?","¿Vino tinto o blanco?"],
["Food","","cake","pastel / torta","She made a chocolate cake.","Ella hizo una torta de chocolate."],
["Home","","house","casa","Our house is small.","Nuestra casa es pequeña."],
["Home","","apartment","departamento","I live in an apartment.","Vivo en un departamento."],
["Home","","door","puerta","Please close the door.","Por favor, cierra la puerta."],
["Home","","window","ventana","Open the window, it’s hot.","Abre la ventana, hace calor."],
["Home","","table","mesa","The keys are on the table.","Las llaves están en la mesa."],
["Home","","chair","silla","This chair is comfortable.","Esta silla es cómoda."],
["Home","","kitchen","cocina","We eat in the kitchen.","Comemos en la cocina."],
["Home","","bedroom","dormitorio","My bedroom is upstairs.","Mi dormitorio está arriba."],
["Home","","bathroom","baño","Where is the bathroom?","¿Dónde está el baño?"],
["Home","","bed","cama","I go to bed at eleven.","Me acuesto a las once."],
["Home","","key","llave","I can’t find my key.","No encuentro mi llave."],
["Home","","lamp","lámpara","Turn on the lamp.","Enciende la lámpara."],
["Home","","room","habitación / pieza","The room has two windows.","La habitación tiene dos ventanas."],
["Home","","living room","sala de estar / living","We watch TV in the living room.","Vemos tele en el living."],
["Home","","floor","piso / suelo","The book is on the floor.","El libro está en el suelo."],
["Home","","wall","pared","There is a picture on the wall.","Hay un cuadro en la pared."],
["Home","","fridge","refrigerador","The milk is in the fridge.","La leche está en el refrigerador."],
["Home","","shower","ducha","I take a shower every morning.","Me ducho cada mañana."],
["Home","","stairs","escaleras","Take the stairs, not the elevator.","Toma las escaleras, no el ascensor."],
["Home","","garden","jardín","The children play in the garden.","Los niños juegan en el jardín."],
["Home","","rent","arriendo / alquiler","The rent is very high.","El arriendo es muy caro."],
["Home","","neighbor","vecino","My neighbor is very friendly.","Mi vecino es muy simpático."],
["Home","","couch","sofá","The cat sleeps on the couch.","El gato duerme en el sofá."],
["Home","","towel","toalla","Can I have a clean towel?","¿Me das una toalla limpia?"],
["Travel","","train","tren","The train leaves at nine.","El tren sale a las nueve."],
["Travel","","station","estación","The station is near here.","La estación está cerca de aquí."],
["Travel","","ticket","boleto / pasaje","One ticket to London, please.","Un boleto a Londres, por favor."],
["Travel","","airport","aeropuerto","We need to be at the airport at six.","Tenemos que estar en el aeropuerto a las seis."],
["Travel","","plane","avión","The plane is late.","El avión viene atrasado."],
["Travel","","hotel","hotel","Our hotel is near the beach.","Nuestro hotel está cerca de la playa."],
["Travel","","suitcase","maleta","My suitcase is very heavy.","Mi maleta es muy pesada."],
["Travel","","passport","pasaporte","Don’t forget your passport!","¡No olvides tu pasaporte!"],
["Travel","","bus","bus","I take the bus to work.","Tomo el bus al trabajo."],
["Travel","","car","auto","He drives a red car.","Él maneja un auto rojo."],
["Travel","","bike","bicicleta","I go to work by bike.","Voy al trabajo en bicicleta."],
["Travel","","map","mapa","Do you have a map of the city?","¿Tienes un mapa de la ciudad?"],
["Travel","","trip","viaje","How was your trip?","¿Cómo estuvo tu viaje?"],
["Travel","","vacation","vacaciones","We are on vacation in July.","Estamos de vacaciones en julio."],
["Travel","","beach","playa","Let’s go to the beach.","Vamos a la playa."],
["Travel","","left","izquierda","Turn left at the bank.","Dobla a la izquierda en el banco."],
["Travel","","right","derecha","The hotel is on the right.","El hotel está a la derecha."],
["Travel","","straight ahead","derecho / todo recto","Go straight ahead.","Sigue derecho."],
["Travel","","reservation","reserva","I have a reservation for two nights.","Tengo una reserva para dos noches."],
["Travel","","delay","retraso","There is a delay of twenty minutes.","Hay un retraso de veinte minutos."],
["Travel","","platform","andén","The train leaves from platform 3.","El tren sale del andén 3."],
["Travel","","luggage","equipaje","Where can I leave my luggage?","¿Dónde puedo dejar mi equipaje?"],
["Travel","","abroad","en el extranjero","I want to work abroad.","Quiero trabajar en el extranjero."],
["Travel","","flight","vuelo","My flight is at 7 a.m.","Mi vuelo es a las 7 de la mañana."],
["People","","family","familia","My family lives in Chile.","Mi familia vive en Chile."],
["People","","mother","madre","My mother is a teacher.","Mi madre es profesora."],
["People","","father","padre","My father works in a bank.","Mi padre trabaja en un banco."],
["People","","brother","hermano","I have one brother.","Tengo un hermano."],
["People","","sister","hermana","My sister is younger than me.","Mi hermana es menor que yo."],
["People","","son","hijo","Their son is five years old.","Su hijo tiene cinco años."],
["People","","daughter","hija","Our daughter loves music.","A nuestra hija le encanta la música."],
["People","","child","niño / niña","The child is sleeping.","El niño está durmiendo."],
["People","","children","niños / hijos","Do you have children?","¿Tienes hijos?"],
["People","","friend","amigo / amiga","She is my best friend.","Ella es mi mejor amiga."],
["People","","man","hombre","Who is that man?","¿Quién es ese hombre?"],
["People","","woman","mujer","The woman with the red bag is my boss.","La mujer de la cartera roja es mi jefa."],
["People","","people","gente / personas","Many people live here.","Mucha gente vive aquí."],
["People","","husband","esposo","Her husband is from Spain.","Su esposo es de España."],
["People","","wife","esposa","My wife works at home.","Mi esposa trabaja desde casa."],
["People","","parents","padres","My parents are retired.","Mis padres están jubilados."],
["People","","boy","niño / chico","The boy plays soccer.","El niño juega fútbol."],
["People","","girl","niña / chica","The girl has a dog.","La niña tiene un perro."],
["People","","baby","bebé","The baby is crying.","El bebé está llorando."],
["People","","boyfriend","novio","Her boyfriend is very nice.","Su novio es muy simpático."],
["People","","girlfriend","novia","I’m meeting my girlfriend tonight.","Voy a ver a mi novia esta noche."],
["People","","grandmother","abuela","My grandmother is 90.","Mi abuela tiene 90 años."],
["People","","grandfather","abuelo","My grandfather tells great stories.","Mi abuelo cuenta historias geniales."],
["People","","cousin","primo / prima","My cousin lives in Canada.","Mi primo vive en Canadá."],
["Body","","head","cabeza","My head hurts.","Me duele la cabeza."],
["Body","","eye","ojo","She has blue eyes.","Ella tiene ojos azules."],
["Body","","ear","oreja / oído","My ear hurts.","Me duele el oído."],
["Body","","nose","nariz","He has a big nose.","Él tiene la nariz grande."],
["Body","","mouth","boca","Open your mouth, please.","Abra la boca, por favor."],
["Body","","hand","mano","Wash your hands.","Lávate las manos."],
["Body","","arm","brazo","I broke my arm.","Me quebré el brazo."],
["Body","","leg","pierna","My legs are tired.","Tengo las piernas cansadas."],
["Body","","foot","pie","My foot hurts.","Me duele el pie."],
["Body","","feet","pies","My feet are cold.","Tengo los pies fríos."],
["Body","","hair","pelo","She has long hair.","Ella tiene el pelo largo."],
["Body","","tooth","diente","I brush my teeth twice a day.","Me lavo los dientes dos veces al día."],
["Body","","back","espalda","My back hurts from sitting.","Me duele la espalda de estar sentado."],
["Body","","stomach","estómago","I have a stomachache.","Me duele el estómago."],
["Body","","heart","corazón","The heart is a muscle.","El corazón es un músculo."],
["Body","","face","cara","Wash your face.","Lávate la cara."],
["Body","","finger","dedo","I cut my finger.","Me corté el dedo."],
["Body","","sick","enfermo","I’m sick today.","Hoy estoy enfermo."],
["Body","","doctor","médico / doctor","I need to see a doctor.","Necesito ir al médico."],
["Body","","medicine","medicamento / remedio","Take this medicine twice a day.","Toma este remedio dos veces al día."],
["Body","","fever","fiebre","The child has a fever.","El niño tiene fiebre."],
["Body","","cold","resfriado","I have a cold.","Estoy resfriado."],
["Clothes","","shirt","camisa","I need a white shirt.","Necesito una camisa blanca."],
["Clothes","","T-shirt","polera / camiseta","This T-shirt is cheap.","Esta polera es barata."],
["Clothes","","pants","pantalones","These pants are too long.","Estos pantalones son muy largos."],
["Clothes","","jeans","jeans","I wear jeans every day.","Uso jeans todos los días."],
["Clothes","","dress","vestido","She is wearing a blue dress.","Ella lleva un vestido azul."],
["Clothes","","skirt","falda","The skirt is too short.","La falda es muy corta."],
["Clothes","","shoes","zapatos","My shoes are new.","Mis zapatos son nuevos."],
["Clothes","","jacket","chaqueta","Take a jacket, it’s cold.","Lleva una chaqueta, hace frío."],
["Clothes","","coat","abrigo","I need a warm coat for winter.","Necesito un abrigo para el invierno."],
["Clothes","","hat","sombrero / gorro","He always wears a hat.","Él siempre usa sombrero."],
["Clothes","","socks","calcetines","Where are my socks?","¿Dónde están mis calcetines?"],
["Clothes","","bag","bolso / bolsa","My bag is in the car.","Mi bolso está en el auto."],
["Clothes","","glasses","anteojos / lentes","I can’t read without my glasses.","No puedo leer sin mis lentes."],
["Clothes","","sweater","chaleco / suéter","This sweater is very warm.","Este chaleco es muy abrigador."],
["Clothes","","size","talla","What size are you?","¿Qué talla eres?"],
["Clothes","","to try on","probarse","Can I try on these shoes?","¿Puedo probarme estos zapatos?"],
["Clothes","","to wear","llevar puesto / usar","I wear a suit to work.","Uso traje para ir al trabajo."],
["Clothes","","umbrella","paraguas","Take an umbrella, it’s raining.","Lleva paraguas, está lloviendo."],
["Time","","day","día","Have a nice day!","¡Que tengas un buen día!"],
["Time","","week","semana","I work five days a week.","Trabajo cinco días a la semana."],
["Time","","month","mes","My birthday is next month.","Mi cumpleaños es el próximo mes."],
["Time","","year","año","I started English this year.","Empecé inglés este año."],
["Time","","today","hoy","Today is Monday.","Hoy es lunes."],
["Time","","tomorrow","mañana (el día siguiente)","See you tomorrow!","¡Nos vemos mañana!"],
["Time","","yesterday","ayer","Yesterday I was tired.","Ayer estaba cansado."],
["Time","","morning","mañana (parte del día)","I run in the morning.","Corro en la mañana."],
["Time","","afternoon","tarde","The meeting is in the afternoon.","La reunión es en la tarde."],
["Time","","evening","tarde-noche","We cook in the evening.","Cocinamos en la tarde-noche."],
["Time","","night","noche","I can’t sleep at night.","No puedo dormir en la noche."],
["Time","","hour","hora","The trip takes one hour.","El viaje dura una hora."],
["Time","","minute","minuto","Wait a minute, please.","Espera un minuto, por favor."],
["Time","","Monday","lunes","On Monday I go to the gym.","El lunes voy al gimnasio."],
["Time","","Tuesday","martes","The class is on Tuesday.","La clase es el martes."],
["Time","","Wednesday","miércoles","See you on Wednesday.","Nos vemos el miércoles."],
["Time","","Thursday","jueves","Thursday is a busy day.","El jueves es un día ocupado."],
["Time","","Friday","viernes","On Friday we go out.","El viernes salimos."],
["Time","","Saturday","sábado","I sleep late on Saturday.","El sábado duermo hasta tarde."],
["Time","","Sunday","domingo","On Sunday I visit my parents.","El domingo visito a mis padres."],
["Time","","weekend","fin de semana","What are you doing this weekend?","¿Qué haces este fin de semana?"],
["Time","","now","ahora","I’m busy now.","Ahora estoy ocupado."],
["Time","","always","siempre","I always drink coffee.","Siempre tomo café."],
["Time","","never","nunca","I never eat fast food.","Nunca como comida rápida."],
["Time","","often","a menudo","We often go to the park.","A menudo vamos al parque."],
["Time","","sometimes","a veces","Sometimes I work from home.","A veces trabajo desde casa."],
["Time","","usually","normalmente","I usually get up at seven.","Normalmente me levanto a las siete."],
["Time","","early","temprano","I get up early.","Me levanto temprano."],
["Time","","late","tarde (con retraso)","Sorry I’m late.","Perdón por llegar tarde."],
["Time","","soon","pronto","See you soon!","¡Hasta pronto!"],
["Time","","ago","hace (tiempo)","I came here two years ago.","Llegué aquí hace dos años."],
["Time","","already","ya","I have already eaten.","Ya comí."],
["Time","","yet","todavía (en negativo) / ya (en pregunta)","Have you finished yet?","¿Ya terminaste?"],
["Time","","o’clock","en punto","The class starts at nine o’clock.","La clase empieza a las nueve en punto."],
["Nature","","sun","sol","The sun is shining.","Brilla el sol."],
["Nature","","rain","lluvia","I like the sound of rain.","Me gusta el sonido de la lluvia."],
["Nature","","snow","nieve","There is snow on the mountains.","Hay nieve en las montañas."],
["Nature","","wind","viento","The wind is very strong today.","El viento está muy fuerte hoy."],
["Nature","","weather","clima / tiempo","How is the weather today?","¿Cómo está el clima hoy?"],
["Nature","","sky","cielo","The sky is blue.","El cielo está azul."],
["Nature","","sea","mar","We swim in the sea.","Nadamos en el mar."],
["Nature","","mountain","montaña","We climbed the mountain.","Subimos la montaña."],
["Nature","","river","río","The river is very long.","El río es muy largo."],
["Nature","","tree","árbol","There is a big tree in the park.","Hay un árbol grande en el parque."],
["Nature","","flower","flor","These flowers are for you.","Estas flores son para ti."],
["Nature","","dog","perro","My dog loves walks.","A mi perro le encantan los paseos."],
["Nature","","cat","gato","The cat is on the bed.","El gato está en la cama."],
["Nature","","bird","pájaro","A bird is singing.","Un pájaro está cantando."],
["Nature","","summer","verano","Summer is my favorite season.","El verano es mi estación favorita."],
["Nature","","winter","invierno","Winter here is very cold.","El invierno aquí es muy frío."],
["Nature","","spring","primavera","In spring the trees are green.","En primavera los árboles están verdes."],
["Nature","","fall","otoño","In fall the leaves change color.","En otoño las hojas cambian de color."],
["Nature","","hot","caluroso / caliente","It’s very hot today.","Hoy hace mucho calor."],
["Nature","","warm","templado / cálido","It’s warm outside.","Afuera está templado."],
["Nature","","cloudy","nublado","It’s cloudy this morning.","Esta mañana está nublado."],
["Nature","","sunny","soleado","Tomorrow will be sunny.","Mañana estará soleado."],
["Nature","","lake","lago","We had a picnic by the lake.","Hicimos un picnic junto al lago."],
["Nature","","forest","bosque","We walked in the forest.","Caminamos por el bosque."],
["Work","","work","trabajo","I start work at nine.","Empiezo a trabajar a las nueve."],
["Work","","job","empleo / trabajo","I have a new job.","Tengo un trabajo nuevo."],
["Work","","office","oficina","The office is on the fifth floor.","La oficina está en el quinto piso."],
["Work","","boss","jefe / jefa","My boss is on vacation.","Mi jefe está de vacaciones."],
["Work","","colleague","colega","My colleagues are very nice.","Mis colegas son muy simpáticos."],
["Work","","meeting","reunión","We have a meeting at ten.","Tenemos una reunión a las diez."],
["Work","","computer","computador","My computer is very slow.","Mi computador está muy lento."],
["Work","","email","correo electrónico","I’ll send you an email.","Te mando un correo."],
["Work","","phone","teléfono","Can I use your phone?","¿Puedo usar tu teléfono?"],
["Work","","money","dinero / plata","I don’t have much money.","No tengo mucha plata."],
["Work","","company","empresa","She works for a big company.","Ella trabaja para una empresa grande."],
["Work","","teacher","profesor / profesora","Our teacher is from London.","Nuestro profesor es de Londres."],
["Work","","student","estudiante","I’m a student.","Soy estudiante."],
["Work","","school","colegio / escuela","The children are at school.","Los niños están en el colegio."],
["Work","","university","universidad","He studies at the university.","Él estudia en la universidad."],
["Work","","salary","sueldo","The salary is good.","El sueldo es bueno."],
["Work","","interview","entrevista","I have a job interview tomorrow.","Mañana tengo una entrevista de trabajo."],
["Work","","customer","cliente","The customer is always right.","El cliente siempre tiene la razón."],
["Work","","deadline","plazo / fecha límite","The deadline is on Friday.","El plazo es el viernes."],
["Work","","team","equipo","Our team has six people.","Nuestro equipo tiene seis personas."],
["Work","","project","proyecto","We are starting a new project.","Estamos empezando un proyecto nuevo."],
["Work","","experience","experiencia","Do you have experience in sales?","¿Tienes experiencia en ventas?"],
["Work","","busy","ocupado","I’m very busy this week.","Estoy muy ocupado esta semana."],
["City","","city","ciudad","London is a big city.","Londres es una ciudad grande."],
["City","","street","calle","I live on this street.","Vivo en esta calle."],
["City","","shop","tienda","The shop opens at ten.","La tienda abre a las diez."],
["City","","supermarket","supermercado","I go to the supermarket on Saturday.","Voy al supermercado el sábado."],
["City","","bank","banco","The bank is closed today.","El banco está cerrado hoy."],
["City","","hospital","hospital","She works at the hospital.","Ella trabaja en el hospital."],
["City","","restaurant","restaurante","Let’s go to a Thai restaurant.","Vamos a un restaurante tailandés."],
["City","","park","parque","I run in the park.","Corro en el parque."],
["City","","church","iglesia","The church is very old.","La iglesia es muy antigua."],
["City","","museum","museo","The museum is free on Sundays.","El museo es gratis los domingos."],
["City","","cinema","cine","Do you want to go to the cinema?","¿Quieres ir al cine?"],
["City","","bridge","puente","Walk across the bridge.","Cruza el puente caminando."],
["City","","pharmacy","farmacia","Is there a pharmacy near here?","¿Hay una farmacia cerca de aquí?"],
["City","","post office","correo (oficina)","Where is the post office?","¿Dónde está el correo?"],
["City","","corner","esquina","The café is on the corner.","El café está en la esquina."],
["City","","traffic","tráfico","There is a lot of traffic today.","Hay mucho tráfico hoy."],
["City","","library","biblioteca","I study at the library.","Estudio en la biblioteca."],
["City","","market","mercado","We buy fruit at the market.","Compramos fruta en el mercado."],
["Verbs","","to be","ser / estar","I am happy.","Estoy feliz."],
["Verbs","","to have","tener","I have two sisters.","Tengo dos hermanas."],
["Verbs","","to go","ir","I go to work by bus.","Voy al trabajo en bus."],
["Verbs","","to come","venir","Can you come tomorrow?","¿Puedes venir mañana?"],
["Verbs","","to eat","comer","We eat at one o’clock.","Comemos a la una."],
["Verbs","","to drink","beber / tomar","I drink a lot of water.","Tomo mucha agua."],
["Verbs","","to speak","hablar","Do you speak English?","¿Hablas inglés?"],
["Verbs","","to live","vivir","I live in Santiago.","Vivo en Santiago."],
["Verbs","","to work","trabajar","She works in a bank.","Ella trabaja en un banco."],
["Verbs","","to learn","aprender","I’m learning English.","Estoy aprendiendo inglés."],
["Verbs","","to read","leer","I read before I sleep.","Leo antes de dormir."],
["Verbs","","to write","escribir","Write your name here.","Escribe tu nombre aquí."],
["Verbs","","to buy","comprar","I want to buy a new phone.","Quiero comprar un teléfono nuevo."],
["Verbs","","to pay","pagar","Can I pay by card?","¿Puedo pagar con tarjeta?"],
["Verbs","","to like","gustar","I like this song.","Me gusta esta canción."],
["Verbs","","to want","querer","I want a coffee.","Quiero un café."],
["Verbs","","to need","necesitar","I need a new laptop.","Necesito un notebook nuevo."],
["Verbs","","to know","saber / conocer","I don’t know.","No sé."],
["Verbs","","to see","ver","Can you see the sea?","¿Puedes ver el mar?"],
["Verbs","","to watch","mirar / ver (TV, series)","We watch a series every night.","Vemos una serie cada noche."],
["Verbs","","to listen","escuchar","Listen to me.","Escúchame."],
["Verbs","","to sleep","dormir","I sleep eight hours.","Duermo ocho horas."],
["Verbs","","to open","abrir","Open the door, please.","Abre la puerta, por favor."],
["Verbs","","to close","cerrar","The shop closes at eight.","La tienda cierra a las ocho."],
["Verbs","","to help","ayudar","Can you help me?","¿Me puedes ayudar?"],
["Verbs","","to cook","cocinar","I cook every evening.","Cocino cada tarde."],
["Verbs","","to play","jugar / tocar","They play soccer on Sundays.","Juegan fútbol los domingos."],
["Verbs","","to make","hacer (fabricar, preparar)","I make breakfast for my kids.","Hago el desayuno para mis hijos."],
["Verbs","","to do","hacer","What do you do?","¿A qué te dedicas?"],
["Verbs","","to get up","levantarse","I get up at seven.","Me levanto a las siete."],
["Verbs","","to start","empezar","The movie starts at eight.","La película empieza a las ocho."],
["Verbs","","to finish","terminar","I finish work at six.","Termino de trabajar a las seis."],
["Verbs","","to wait","esperar","Wait for me!","¡Espérame!"],
["Verbs","","to ask","preguntar","Can I ask you something?","¿Te puedo preguntar algo?"],
["Verbs","","to understand","entender","I understand you.","Te entiendo."],
["Verbs","","to think","pensar / creer","I think it’s a good idea.","Creo que es una buena idea."],
["Verbs","","to call","llamar","I’ll call you later.","Te llamo más tarde."],
["Verbs","","to send","enviar","Send me a message.","Envíame un mensaje."],
["Verbs","","to forget","olvidar","Don’t forget your keys.","No olvides tus llaves."],
["Verbs","","to remember","recordar / acordarse","I don’t remember his name.","No recuerdo su nombre."],
["Verbs","","to try","intentar / probar","Try again!","¡Inténtalo otra vez!"],
["Verbs","","to travel","viajar","I love to travel.","Me encanta viajar."],
["Verbs","","to visit","visitar","We visited my aunt.","Visitamos a mi tía."],
["Verbs","","to find","encontrar","I can’t find my phone.","No encuentro mi teléfono."],
["Verbs","","to lose","perder","I lost my wallet.","Perdí mi billetera."],
["Verbs","","to win","ganar","Our team won the game.","Nuestro equipo ganó el partido."],
["Verbs","","to choose","elegir","Choose one color.","Elige un color."],
["Verbs","","to explain","explicar","Can you explain it again?","¿Puedes explicarlo otra vez?"],
["Verbs","","to borrow","pedir prestado","Can I borrow your pen?","¿Me prestas tu lápiz?"],
["Verbs","","to look for","buscar","I’m looking for a job.","Estoy buscando trabajo."],
["Adjectives","","good","bueno","This is a good book.","Este es un buen libro."],
["Adjectives","","bad","malo","The weather is bad today.","Hoy el clima está malo."],
["Adjectives","","big","grande","They have a big house.","Tienen una casa grande."],
["Adjectives","","small","pequeño","My room is small.","Mi pieza es pequeña."],
["Adjectives","","new","nuevo","I have a new phone.","Tengo un teléfono nuevo."],
["Adjectives","","old","viejo / antiguo","This building is very old.","Este edificio es muy antiguo."],
["Adjectives","","young","joven","My boss is very young.","Mi jefe es muy joven."],
["Adjectives","","happy","feliz","I’m happy to see you.","Estoy feliz de verte."],
["Adjectives","","sad","triste","Why are you sad?","¿Por qué estás triste?"],
["Adjectives","","tired","cansado","I’m tired after work.","Estoy cansado después del trabajo."],
["Adjectives","","easy","fácil","English is not easy.","El inglés no es fácil."],
["Adjectives","","difficult","difícil","This exercise is difficult.","Este ejercicio es difícil."],
["Adjectives","","cheap","barato","This shirt is cheap.","Esta camisa es barata."],
["Adjectives","","expensive","caro","London is very expensive.","Londres es muy caro."],
["Adjectives","","beautiful","hermoso / lindo","What a beautiful day!","¡Qué día tan lindo!"],
["Adjectives","","long","largo","It’s a long story.","Es una historia larga."],
["Adjectives","","short","corto / bajo","The meeting was short.","La reunión fue corta."],
["Adjectives","","fast","rápido","This train is very fast.","Este tren es muy rápido."],
["Adjectives","","slow","lento","The internet is slow today.","Internet está lento hoy."],
["Adjectives","","hot","caliente","Careful, the soup is hot.","Cuidado, la sopa está caliente."],
["Adjectives","","cold","frío","It’s cold outside.","Afuera hace frío."],
["Adjectives","","open","abierto","Is the shop open?","¿Está abierta la tienda?"],
["Adjectives","","closed","cerrado","The museum is closed on Mondays.","El museo está cerrado los lunes."],
["Adjectives","","right","correcto","That’s right!","¡Eso es correcto!"],
["Adjectives","","wrong","equivocado / incorrecto","Sorry, wrong number.","Perdón, número equivocado."],
["Adjectives","","important","importante","This is very important.","Esto es muy importante."],
["Adjectives","","interesting","interesante","The book is very interesting.","El libro es muy interesante."],
["Adjectives","","red","rojo","I like red cars.","Me gustan los autos rojos."],
["Adjectives","","blue","azul","The sky is blue.","El cielo está azul."],
["Adjectives","","green","verde","The grass is green.","El pasto es verde."],
["Adjectives","","black","negro","I drink my coffee black.","Tomo el café negro."],
["Adjectives","","white","blanco","The snow is white.","La nieve es blanca."],
["Adjectives","","yellow","amarillo","The banana is yellow.","El plátano es amarillo."],
["Adjectives","","busy","ocupado (lugar, calle)","The street is very busy.","La calle está muy concurrida."],
["Adjectives","","quiet","tranquilo / silencioso","We live in a quiet area.","Vivimos en una zona tranquila."],
["Adjectives","","loud","ruidoso / fuerte","The music is too loud.","La música está demasiado fuerte."],
["Adjectives","","friendly","simpático / amable","The people here are very friendly.","La gente aquí es muy amable."],
["Adjectives","","angry","enojado","Don’t be angry with me.","No te enojes conmigo."],
["Adjectives","","bored","aburrido (persona)","I’m bored at home.","Estoy aburrido en casa."],
["Adjectives","","boring","aburrido (cosa)","This movie is boring.","Esta película es aburrida."],
["Adjectives","","dangerous","peligroso","This road is dangerous.","Este camino es peligroso."],
["Adjectives","","healthy","saludable / sano","I want to eat healthy food.","Quiero comer comida sana."],
["Adjectives","","different","diferente","Every day is different.","Cada día es diferente."],
["Adjectives","","same","mismo","We have the same phone.","Tenemos el mismo teléfono."],
["Adjectives","","ready","listo","Are you ready?","¿Estás listo?"],
["Basics","","actually","en realidad","Actually, I prefer tea.","En realidad, prefiero té."],
["Basics","","anyway","de todas formas","Anyway, let’s start.","De todas formas, empecemos."],
["Basics","","although","aunque","Although it was late, we kept working.","Aunque era tarde, seguimos trabajando."],
["Basics","","however","sin embargo","It’s cheap. However, the quality is poor.","Es barato. Sin embargo, la calidad es mala."],
["Basics","","unless","a menos que","I won’t go unless you come too.","No iré a menos que tú también vengas."],
["Basics","","instead","en cambio / en vez de eso","We didn’t fly. We took the train instead.","No volamos. Tomamos el tren en vez de eso."],
["Basics","","probably","probablemente","I’ll probably be late.","Probablemente llegue tarde."],
["Basics","","apparently","al parecer","Apparently, the meeting is cancelled.","Al parecer, la reunión está cancelada."],
["Basics","","by the way","por cierto","By the way, did you call Tom?","Por cierto, ¿llamaste a Tom?"],
["Basics","","it depends","depende","“Are you coming?” “It depends.”","“¿Vienes?” “Depende.”"],
["Basics","","on purpose","a propósito","He didn’t do it on purpose.","No lo hizo a propósito."],
["Basics","","in fact","de hecho","In fact, I’ve never been there.","De hecho, nunca he estado ahí."],
["Basics","","whereas","mientras que","I like the sea, whereas my wife prefers mountains.","A mí me gusta el mar, mientras que mi esposa prefiere la montaña."],
["Basics","","nevertheless","no obstante","It was risky. Nevertheless, we tried.","Era riesgoso. No obstante, lo intentamos."],
["Basics","","furthermore","además","Furthermore, the costs are lower.","Además, los costos son menores."],
["Basics","","therefore","por lo tanto","The data was wrong; therefore, the model failed.","Los datos estaban mal; por lo tanto, el modelo falló."],
["Basics","","regardless","de todos modos / sin importar","We’ll go regardless of the weather.","Iremos sin importar el clima."],
["Basics","","otherwise","de lo contrario","Hurry up, otherwise we’ll miss the train.","Apúrate, de lo contrario perderemos el tren."],
["Basics","","somewhat","algo, un tanto","The results were somewhat disappointing.","Los resultados fueron algo decepcionantes."],
["Basics","","hardly","apenas","I can hardly hear you.","Apenas te escucho."],
["Food","","recipe","receta","This is my grandmother’s recipe.","Esta es la receta de mi abuela."],
["Food","","ingredient","ingrediente","You only need four ingredients.","Solo necesitas cuatro ingredientes."],
["Food","","to boil","hervir","Boil the water first.","Primero hierve el agua."],
["Food","","to fry","freír","I fried some eggs.","Freí unos huevos."],
["Food","","spicy","picante","This curry is too spicy for me.","Este curry es demasiado picante para mí."],
["Food","","tasty","sabroso","The soup was really tasty.","La sopa estaba muy sabrosa."],
["Food","","leftovers","sobras","We had leftovers for lunch.","Almorzamos las sobras."],
["Food","","tip","propina","We left a 10% tip.","Dejamos un 10% de propina."],
["Food","","vegetarian","vegetariano","Do you have a vegetarian option?","¿Tienen una opción vegetariana?"],
["Food","","to go off","echarse a perder","The milk has gone off.","La leche se echó a perder."],
["Food","","craving","antojo","I have a craving for chocolate.","Tengo antojo de chocolate."],
["Food","","bland","soso, insípido","The sauce is a bit bland.","La salsa está un poco sosa."],
["Home","","landlord","dueño (del arriendo)","The landlord fixed the heating.","El dueño arregló la calefacción."],
["Home","","furniture","muebles","We bought new furniture.","Compramos muebles nuevos."],
["Home","","to move in","mudarse (a un lugar)","We moved in last week.","Nos mudamos la semana pasada."],
["Home","","heating","calefacción","The heating doesn’t work.","La calefacción no funciona."],
["Home","","washing machine","lavadora","The washing machine is broken.","La lavadora está mala."],
["Home","","mess","desorden","Sorry about the mess.","Perdón por el desorden."],
["Home","","to tidy up","ordenar","Can you tidy up your room?","¿Puedes ordenar tu pieza?"],
["Home","","housework","tareas de la casa","We share the housework.","Compartimos las tareas de la casa."],
["Home","","lease","contrato de arriendo","The lease ends in June.","El contrato de arriendo termina en junio."],
["Home","","deposit","garantía, depósito","We got our deposit back.","Nos devolvieron la garantía."],
["Home","","leak","filtración, gotera","There’s a leak in the bathroom.","Hay una filtración en el baño."],
["Home","","to refurbish","remodelar","They refurbished the old kitchen.","Remodelaron la cocina antigua."],
["Travel","","journey","trayecto, viaje","The journey takes four hours.","El trayecto dura cuatro horas."],
["Travel","","to book","reservar","I booked a table for two.","Reservé una mesa para dos."],
["Travel","","to check in","registrarse","You can check in after 3 p.m.","Puede registrarse después de las 3 p.m."],
["Travel","","sightseeing","turismo, visitar lugares","We went sightseeing in Rome.","Fuimos a recorrer Roma."],
["Travel","","destination","destino","Our final destination is Lisbon.","Nuestro destino final es Lisboa."],
["Travel","","to miss (a train)","perder (un tren)","Hurry, or we’ll miss the train.","Apúrate, o perderemos el tren."],
["Travel","","connection","conexión, escala","I have a short connection in Madrid.","Tengo una escala corta en Madrid."],
["Travel","","customs","aduana","We waited an hour at customs.","Esperamos una hora en la aduana."],
["Travel","","round trip","ida y vuelta","A round trip ticket, please.","Un pasaje de ida y vuelta, por favor."],
["Travel","","to cancel","cancelar","They cancelled our flight.","Cancelaron nuestro vuelo."],
["Travel","","itinerary","itinerario","Here is our itinerary for the week.","Aquí está nuestro itinerario de la semana."],
["Travel","","layover","escala (larga)","We had a ten-hour layover.","Tuvimos una escala de diez horas."],
["Travel","","off the beaten track","fuera de lo turístico","We love places off the beaten track.","Nos encantan los lugares fuera de lo turístico."],
["People","","relative","pariente","All my relatives came.","Vinieron todos mis parientes."],
["People","","stranger","desconocido","Don’t talk to strangers.","No hables con desconocidos."],
["People","","confident","seguro de sí mismo","She is very confident.","Ella es muy segura de sí misma."],
["People","","shy","tímido","He was shy as a child.","Era tímido de niño."],
["People","","reliable","confiable","He is a reliable colleague.","Es un colega confiable."],
["People","","lazy","flojo","Don’t be lazy!","¡No seas flojo!"],
["People","","honest","honesto","To be honest, I don’t like it.","Para ser honesto, no me gusta."],
["People","","to get along","llevarse bien","I get along with my boss.","Me llevo bien con mi jefe."],
["People","","to rely on","contar con, depender de","You can rely on me.","Puedes contar conmigo."],
["People","","to grow up","crecer (criarse)","I grew up in the south.","Crecí en el sur."],
["People","","stubborn","terco","My son is very stubborn.","Mi hijo es muy terco."],
["People","","outgoing","extrovertido","She is outgoing and funny.","Ella es extrovertida y divertida."],
["People","","acquaintance","conocido","He’s an acquaintance, not a friend.","Es un conocido, no un amigo."],
["People","","to look up to","admirar","I look up to my mother.","Admiro a mi madre."],
["People","","to put up with","aguantar, soportar","I can’t put up with the noise.","No soporto el ruido."],
["Body","","headache","dolor de cabeza","I have a terrible headache.","Tengo un dolor de cabeza terrible."],
["Body","","injury","lesión","He has a knee injury.","Tiene una lesión en la rodilla."],
["Body","","to hurt","doler / lastimar","My back hurts.","Me duele la espalda."],
["Body","","appointment","cita, hora (médica)","I have a doctor’s appointment.","Tengo hora al médico."],
["Body","","prescription","receta (médica)","You need a prescription for this.","Necesitas receta para esto."],
["Body","","allergic","alérgico","I’m allergic to cats.","Soy alérgico a los gatos."],
["Body","","to recover","recuperarse","She is recovering from the flu.","Se está recuperando de la gripe."],
["Body","","to sprain","torcerse","I sprained my ankle.","Me torcí el tobillo."],
["Body","","symptom","síntoma","What are your symptoms?","¿Cuáles son sus síntomas?"],
["Body","","exhausted","agotado","I’m absolutely exhausted.","Estoy completamente agotado."],
["Clothes","","fashion","moda","She works in fashion.","Ella trabaja en moda."],
["Clothes","","to suit","quedar bien","That colour suits you.","Ese color te queda bien."],
["Clothes","","to fit","quedar (de talla)","These jeans don’t fit me.","Estos jeans no me quedan."],
["Clothes","","casual","informal","The dress code is casual.","La vestimenta es informal."],
["Clothes","","to get dressed","vestirse","I get dressed quickly.","Me visto rápido."],
["Clothes","","to take off","sacarse (ropa)","Take off your shoes, please.","Sácate los zapatos, por favor."],
["Clothes","","second-hand","de segunda mano","I buy second-hand clothes.","Compro ropa de segunda mano."],
["Clothes","","outfit","tenida, conjunto","I love your outfit!","¡Me encanta tu tenida!"],
["Time","","recently","recientemente","I’ve recently moved.","Me mudé hace poco."],
["Time","","lately","últimamente","I’ve been tired lately.","Últimamente he estado cansado."],
["Time","","nowadays","hoy en día","Nowadays everyone has a phone.","Hoy en día todos tienen teléfono."],
["Time","","meanwhile","mientras tanto","Meanwhile, I’ll make coffee.","Mientras tanto, haré café."],
["Time","","eventually","finalmente, con el tiempo","Eventually, we found the hotel.","Finalmente, encontramos el hotel."],
["Time","","on time","a tiempo, puntual","The train arrived on time.","El tren llegó puntual."],
["Time","","in advance","con anticipación","Book your tickets in advance.","Reserva tus pasajes con anticipación."],
["Time","","from now on","de ahora en adelante","From now on, I’ll be on time.","De ahora en adelante, llegaré puntual."],
["Time","","in the long run","a la larga","It’s cheaper in the long run.","A la larga es más barato."],
["Time","","so far","hasta ahora","So far, so good.","Hasta ahora, todo bien."],
["Nature","","environment","medio ambiente","We must protect the environment.","Debemos proteger el medio ambiente."],
["Nature","","pollution","contaminación","Air pollution is a big problem.","La contaminación del aire es un gran problema."],
["Nature","","climate change","cambio climático","Climate change affects everyone.","El cambio climático nos afecta a todos."],
["Nature","","to recycle","reciclar","We recycle glass and paper.","Reciclamos vidrio y papel."],
["Nature","","storm","tormenta","The storm closed the airport.","La tormenta cerró el aeropuerto."],
["Nature","","earthquake","terremoto","Chile has many earthquakes.","Chile tiene muchos terremotos."],
["Nature","","wildlife","fauna silvestre","The park is full of wildlife.","El parque está lleno de fauna."],
["Nature","","drought","sequía","The drought lasted two years.","La sequía duró dos años."],
["Nature","","renewable","renovable","Solar power is renewable.","La energía solar es renovable."],
["Nature","","to waste","desperdiciar","Don’t waste water.","No desperdicies agua."],
["Nature","","sustainable","sostenible","We need sustainable cities.","Necesitamos ciudades sostenibles."],
["Work","","career","carrera (profesional)","She wants a career in finance.","Ella quiere hacer carrera en finanzas."],
["Work","","to apply for","postular a","I applied for a new job.","Postulé a un trabajo nuevo."],
["Work","","CV","currículum","Send us your CV.","Envíenos su currículum."],
["Work","","skills","habilidades","What skills do you have?","¿Qué habilidades tienes?"],
["Work","","to be in charge of","estar a cargo de","I’m in charge of the data team.","Estoy a cargo del equipo de datos."],
["Work","","promotion","ascenso","She got a promotion.","Ella consiguió un ascenso."],
["Work","","to get fired","ser despedido","He got fired last month.","Lo despidieron el mes pasado."],
["Work","","full-time","jornada completa","I work full-time.","Trabajo jornada completa."],
["Work","","part-time","media jornada","She has a part-time job.","Tiene un trabajo de media jornada."],
["Work","","to retire","jubilarse","My dad retired at 65.","Mi papá se jubiló a los 65."],
["Work","","contract","contrato","Read the contract carefully.","Lee el contrato con cuidado."],
["Work","","to negotiate","negociar","We negotiated a better price.","Negociamos un mejor precio."],
["Work","","workload","carga de trabajo","My workload is too heavy.","Mi carga de trabajo es demasiado pesada."],
["Work","","to delegate","delegar","A good manager delegates.","Un buen jefe delega."],
["Work","","remote work","trabajo remoto","Remote work saves time.","El trabajo remoto ahorra tiempo."],
["Work","","burnout","agotamiento laboral","Long hours can lead to burnout.","Las jornadas largas pueden llevar al agotamiento."],
["Work","","to meet expectations","cumplir las expectativas","The results met our expectations.","Los resultados cumplieron nuestras expectativas."],
["Work","","trade-off","compromiso, costo de oportunidad","There is a trade-off between speed and accuracy.","Hay un compromiso entre velocidad y precisión."],
["City","","neighbourhood","barrio","It’s a quiet neighbourhood.","Es un barrio tranquilo."],
["City","","crowded","lleno de gente","The metro is always crowded.","El metro siempre está lleno."],
["City","","rush hour","hora punta","Avoid the rush hour.","Evita la hora punta."],
["City","","downtown","centro (de la ciudad)","I work downtown.","Trabajo en el centro."],
["City","","public transport","transporte público","Public transport here is good.","El transporte público aquí es bueno."],
["City","","pedestrian","peatón","This street is for pedestrians only.","Esta calle es solo para peatones."],
["City","","suburbs","afueras, suburbios","They live in the suburbs.","Viven en las afueras."],
["City","","housing","vivienda","Housing is very expensive.","La vivienda es muy cara."],
["City","","infrastructure","infraestructura","The city needs better infrastructure.","La ciudad necesita mejor infraestructura."],
["Verbs","","to achieve","lograr","We achieved our goal.","Logramos nuestra meta."],
["Verbs","","to avoid","evitar","Avoid sugar if you can.","Evita el azúcar si puedes."],
["Verbs","","to compare","comparar","Let’s compare the prices.","Comparemos los precios."],
["Verbs","","to complain","quejarse","He always complains about work.","Siempre se queja del trabajo."],
["Verbs","","to improve","mejorar","My English is improving.","Mi inglés está mejorando."],
["Verbs","","to suggest","sugerir","I suggest we leave early.","Sugiero que salgamos temprano."],
["Verbs","","to agree","estar de acuerdo","I agree with you.","Estoy de acuerdo contigo."],
["Verbs","","to manage","lograr / administrar","I managed to finish on time.","Logré terminar a tiempo."],
["Verbs","","to realize","darse cuenta","I realized I was wrong.","Me di cuenta de que estaba equivocado."],
["Verbs","","to turn down","rechazar / bajar (volumen)","She turned down the offer.","Ella rechazó la oferta."],
["Verbs","","to give up","rendirse / dejar (un hábito)","Don’t give up!","¡No te rindas!"],
["Verbs","","to find out","averiguar, enterarse","I found out the truth.","Me enteré de la verdad."],
["Verbs","","to look forward to","esperar con ganas","I look forward to hearing from you.","Espero con ganas tu respuesta."],
["Verbs","","to run out of","quedarse sin","We ran out of milk.","Nos quedamos sin leche."],
["Verbs","","to deal with","lidiar con, encargarse de","I’ll deal with it tomorrow.","Me encargo de eso mañana."],
["Verbs","","to figure out","descifrar, entender","I can’t figure out this bug.","No logro entender este error."],
["Verbs","","to come up with","ocurrírsele, proponer","She came up with a great idea.","A ella se le ocurrió una gran idea."],
["Verbs","","to point out","señalar","He pointed out a mistake.","Él señaló un error."],
["Verbs","","to carry out","llevar a cabo","We carried out a survey.","Llevamos a cabo una encuesta."],
["Verbs","","to take into account","tener en cuenta","Take the costs into account.","Ten en cuenta los costos."],
["Verbs","","to rely heavily on","depender mucho de","We rely heavily on this data.","Dependemos mucho de estos datos."],
["Verbs","","to acknowledge","reconocer","He acknowledged his mistake.","Él reconoció su error."],
["Verbs","","to assess","evaluar","We need to assess the risks.","Necesitamos evaluar los riesgos."],
["Verbs","","to bring up","sacar (un tema)","Don’t bring up politics at dinner.","No saques el tema de la política en la cena."],
["Adjectives","","available","disponible","Is this room available?","¿Está disponible esta pieza?"],
["Adjectives","","worried","preocupado","I’m worried about the exam.","Estoy preocupado por el examen."],
["Adjectives","","disappointed","decepcionado","I was disappointed with the hotel.","Quedé decepcionado con el hotel."],
["Adjectives","","embarrassed","avergonzado","I felt embarrassed.","Me sentí avergonzado."],
["Adjectives","","surprised","sorprendido","I was surprised to see him.","Me sorprendió verlo."],
["Adjectives","","useful","útil","This app is very useful.","Esta app es muy útil."],
["Adjectives","","useless","inútil","This old phone is useless.","Este teléfono viejo es inútil."],
["Adjectives","","amazing","increíble","The view was amazing.","La vista era increíble."],
["Adjectives","","awful","horrible","The weather was awful.","El clima estaba horrible."],
["Adjectives","","convenient","conveniente, práctico","Is Monday convenient for you?","¿Te acomoda el lunes?"],
["Adjectives","","reasonable","razonable","The price is reasonable.","El precio es razonable."],
["Adjectives","","accurate","exacto, preciso","The forecast was accurate.","El pronóstico fue exacto."],
["Adjectives","","challenging","desafiante","It’s a challenging project.","Es un proyecto desafiante."],
["Adjectives","","straightforward","sencillo, directo","The process is straightforward.","El proceso es sencillo."],
["Adjectives","","overwhelming","abrumador","The amount of work is overwhelming.","La cantidad de trabajo es abrumadora."],
["Adjectives","","reluctant","reacio","He was reluctant to help.","Él estaba reacio a ayudar."],
["Adjectives","","thorough","minucioso","She did a thorough analysis.","Ella hizo un análisis minucioso."],
["Adjectives","","biased","sesgado","The sample is biased.","La muestra está sesgada."],
["Adjectives","","significant","significativo","There was a significant increase.","Hubo un aumento significativo."],
["Basics","","moreover","además (formal)","The plan is cheap. Moreover, it is fast.","El plan es barato. Además, es rápido."],
["Basics","","hence","por lo tanto, de ahí","The data was wrong; hence the strange results.","Los datos estaban mal; de ahí los resultados raros."],
["Basics","","arguably","posiblemente, se podría decir que","It is arguably the best café in town.","Se podría decir que es el mejor café de la ciudad."],
["People","","self-confident","seguro de sí mismo","He became more self-confident at work.","Se volvió más seguro de sí mismo en el trabajo."],
["People","","upbringing","crianza, educación (en casa)","She had a strict upbringing.","Ella tuvo una crianza estricta."],
["Work","","stakeholder","parte interesada","We presented the results to the stakeholders.","Presentamos los resultados a las partes interesadas."],
["Work","","outcome","resultado, desenlace","We are happy with the outcome.","Estamos contentos con el resultado."],
["Work","","bottleneck","cuello de botella","The database is the bottleneck.","La base de datos es el cuello de botella."],
["Work","","milestone","hito","We reached an important milestone.","Alcanzamos un hito importante."],
["Work","","assumption","supuesto","This model is based on a wrong assumption.","Este modelo se basa en un supuesto equivocado."],
["Work","","insight","hallazgo, idea clara","The analysis gave us useful insights.","El análisis nos dio hallazgos útiles."],
["Work","","bias","sesgo","The sample has a strong bias.","La muestra tiene un sesgo fuerte."],
["Work","","accountable","responsable (de rendir cuentas)","Who is accountable for this decision?","¿Quién es responsable de esta decisión?"],
["Work","","feasible","viable, factible","Is this plan feasible?","¿Es viable este plan?"],
["Work","","resignation","renuncia","He handed in his resignation.","Presentó su renuncia."],
["Nature","","flood","inundación","The flood destroyed many houses.","La inundación destruyó muchas casas."],
["Nature","","shortage","escasez","There is a water shortage in the north.","Hay escasez de agua en el norte."],
["Nature","","landscape","paisaje","The landscape in Patagonia is amazing.","El paisaje en la Patagonia es increíble."],
["City","","commute","trayecto diario al trabajo","My commute takes forty minutes.","Mi trayecto al trabajo toma cuarenta minutos."],
["City","","outskirts","las afueras","They live on the outskirts of the city.","Viven en las afueras de la ciudad."],
["Verbs","","to cope with","arreglárselas con, lidiar con","How do you cope with stress?","¿Cómo lidias con el estrés?"],
["Verbs","","to put off","posponer","Don’t put off the meeting again.","No vuelvas a posponer la reunión."],
["Verbs","","to get rid of","deshacerse de","We need to get rid of these old files.","Necesitamos deshacernos de estos archivos viejos."],
["Verbs","","to take over","hacerse cargo de, tomar el control","He took over the project in May.","Él se hizo cargo del proyecto en mayo."],
["Verbs","","to keep up with","mantenerse al día con","It’s hard to keep up with the news.","Es difícil mantenerse al día con las noticias."],
["Adjectives","","worthwhile","que vale la pena","The course was really worthwhile.","El curso realmente valió la pena."],
["Adjectives","","misleading","engañoso","This chart is misleading.","Este gráfico es engañoso."],
["Adjectives","","consistent","coherente, constante","The results are consistent.","Los resultados son coherentes."],
["Adjectives","","inevitable","inevitable","Some mistakes are inevitable.","Algunos errores son inevitables."],
["Adjectives","","eager","ansioso, con ganas","He is eager to learn.","Él tiene muchas ganas de aprender."],
["False friends","","currently","actualmente","I’m currently working in Santiago.","Actualmente trabajo en Santiago."],
["False friends","","pregnant","embarazada","She is six months pregnant.","Ella tiene seis meses de embarazo."],
["False friends","","to assist","ayudar (no “asistir”)","Can I assist you with your luggage?","¿Le puedo ayudar con su equipaje?"],
["False friends","","to attend","asistir (a una reunión, clase)","I attended a conference in Lima.","Asistí a una conferencia en Lima."],
["False friends","","bookshop","librería","There is a nice bookshop near my house.","Hay una librería bonita cerca de mi casa."],
["False friends","","to realise","darse cuenta (no “realizar”)","I realised my mistake too late.","Me di cuenta de mi error demasiado tarde."],
["False friends","","sensible","sensato (no “sensible”)","That’s a sensible decision.","Es una decisión sensata."],
["False friends","","sensitive","sensible","Her skin is very sensitive to the sun.","Su piel es muy sensible al sol."],
["False friends","","to support","apoyar (no “soportar”)","My family always supports me.","Mi familia siempre me apoya."],
["False friends","","to stand","soportar, aguantar","I can’t stand the heat.","No soporto el calor."],
["False friends","","degree","título, carrera universitaria","I have a degree in statistics.","Tengo un título en estadística."],
["False friends","","to remove","quitar, eliminar (no “remover”)","Please remove your shoes.","Por favor quítate los zapatos."],
["False friends","","fabric","tela (no “fábrica”)","This fabric is very soft.","Esta tela es muy suave."],
["False friends","","factory","fábrica","My uncle works in a car factory.","Mi tío trabaja en una fábrica de autos."],
["False friends","","to introduce","presentar (a alguien) (no “introducir”)","Let me introduce my colleague.","Déjame presentarte a mi colega."],
["False friends","","exit","salida (no “éxito”)","Where is the exit?","¿Dónde está la salida?"],
["False friends","","success","éxito","The project was a great success.","El proyecto fue un gran éxito."],
["False friends","","constipated","estreñido (no “resfriado”)","I feel a bit constipated.","Me siento un poco estreñido."],
["False friends","","to have a cold","estar resfriado","I can’t come, I have a cold.","No puedo ir, estoy resfriado."],
["False friends","","discussion","conversación, debate (no “pelea”)","We had a long discussion about the budget.","Tuvimos una larga conversación sobre el presupuesto."],
["False friends","","argument","discusión, pelea","They had an argument about money.","Discutieron por dinero."],
["Phrasal verbs","","to call off","cancelar","They called off the meeting.","Cancelaron la reunión."],
["Phrasal verbs","","to carry on","continuar","Carry on, I’m listening.","Sigue, te estoy escuchando."],
["Phrasal verbs","","to come across","encontrarse con, dar con","I came across an old photo.","Me encontré una foto antigua."],
["Phrasal verbs","","to fall through","fracasar, no concretarse","The deal fell through at the last minute.","El acuerdo fracasó a último minuto."],
["Phrasal verbs","","to follow up","hacer seguimiento","I’ll follow up with an email.","Haré seguimiento con un correo."],
["Phrasal verbs","","to get across","transmitir, hacer entender","It’s hard to get the message across.","Es difícil transmitir el mensaje."],
["Phrasal verbs","","to go over","revisar","Let’s go over the numbers again.","Revisemos los números otra vez."],
["Phrasal verbs","","to hold off","esperar, aplazar","Let’s hold off on the decision until Monday.","Esperemos el lunes para decidir."],
["Phrasal verbs","","to lay off","despedir (por recortes)","The company laid off 200 workers.","La empresa despidió a 200 trabajadores."],
["Phrasal verbs","","to look into","investigar, examinar","We’ll look into the problem.","Investigaremos el problema."],
["Phrasal verbs","","to make up for","compensar","I’ll make up for the lost time.","Compensaré el tiempo perdido."],
["Phrasal verbs","","to narrow down","acotar, reducir opciones","We narrowed it down to two candidates.","Lo redujimos a dos candidatos."],
["Phrasal verbs","","to pick up on","darse cuenta de, captar","She picked up on my nervousness.","Ella notó mi nerviosismo."],
["Phrasal verbs","","to rule out","descartar","We can’t rule out a hardware failure.","No podemos descartar una falla de hardware."],
["Phrasal verbs","","to set out","exponer, proponerse","The report sets out three options.","El informe expone tres opciones."],
["Phrasal verbs","","to sort out","resolver, arreglar","Don’t worry, I’ll sort it out.","No te preocupes, yo lo resuelvo."],
["Phrasal verbs","","to stand out","destacar","Her CV really stands out.","Su currículum realmente destaca."],
["Phrasal verbs","","to step down","renunciar a un cargo","The CEO stepped down last year.","El director general renunció el año pasado."],
["Phrasal verbs","","to take on","asumir, contratar","We are taking on two new analysts.","Vamos a contratar a dos analistas nuevos."],
["Phrasal verbs","","to wind down","relajarse, ir cerrando","I read a book to wind down.","Leo un libro para relajarme."],
["Phrasal verbs","","to back up","respaldar, hacer copia","Can you back up your claim with data?","¿Puedes respaldar tu afirmación con datos?"],
["Phrasal verbs","","to brush up on","repasar, refrescar","I need to brush up on my statistics.","Necesito refrescar mi estadística."],
["Phrasal verbs","","to iron out","limar, resolver detalles","We still need to iron out a few issues.","Todavía tenemos que resolver algunos detalles."],
["Phrasal verbs","","to gloss over","pasar por alto, minimizar","The report glosses over the risks.","El informe minimiza los riesgos."],
["Phrasal verbs","","to fob off","quitarse de encima (con excusas)","Don’t let them fob you off with excuses.","No dejes que te despachen con excusas."],
["Phrasal verbs","","to bank on","contar con","Don’t bank on getting a bonus this year.","No cuentes con recibir un bono este año."],
["Phrasal verbs","","to drag on","alargarse demasiado","The meeting dragged on for hours.","La reunión se alargó por horas."],
["Phrasal verbs","","to chip in","aportar, poner (dinero o ideas)","We all chipped in for her present.","Todos pusimos plata para su regalo."],
["Phrasal verbs","","to churn out","producir en masa","They churn out reports nobody reads.","Producen informes en serie que nadie lee."],
["Phrasal verbs","","to phase out","eliminar gradualmente","The old system will be phased out.","El sistema antiguo se eliminará gradualmente."],
["Phrasal verbs","","to play down","restar importancia","He played down the problem.","Él le restó importancia al problema."],
["Phrasal verbs","","to stem from","derivar de, tener origen en","The error stems from a bad assumption.","El error se origina en un supuesto equivocado."],
["Idioms","","to break the ice","romper el hielo","He told a joke to break the ice.","Contó un chiste para romper el hielo."],
["Idioms","","to be on the same page","estar de acuerdo, en sintonía","Let’s make sure we’re on the same page.","Asegurémonos de que estamos en sintonía."],
["Idioms","","to cut corners","hacer algo a la rápida, ahorrar a costa de la calidad","Don’t cut corners on testing.","No te saltes pasos en las pruebas."],
["Idioms","","to get the hang of","agarrarle la mano a","I’m getting the hang of it.","Le estoy agarrando la mano."],
["Idioms","","to hit the nail on the head","dar en el clavo","You hit the nail on the head.","Diste en el clavo."],
["Idioms","","to keep someone posted","mantener a alguien al tanto","Keep me posted on the results.","Mantenme al tanto de los resultados."],
["Idioms","","the ball is in your court","la pelota está en tu cancha","I’ve made my offer; the ball is in your court.","Hice mi oferta; ahora te toca a ti."],
["Idioms","","to be up in the air","estar en el aire, sin decidir","Our plans are still up in the air.","Nuestros planes todavía están en el aire."],
["Idioms","","to call it a day","dar por terminado el día","Let’s call it a day.","Terminemos por hoy."],
["Idioms","","a piece of cake","pan comido","The exam was a piece of cake.","El examen fue pan comido."],
["Idioms","","to go the extra mile","hacer un esfuerzo extra","She always goes the extra mile.","Ella siempre hace un esfuerzo extra."],
["Idioms","","to beat around the bush","andarse con rodeos","Stop beating around the bush.","Deja de andarte con rodeos."],
["Idioms","","once in a blue moon","muy de vez en cuando","I eat fast food once in a blue moon.","Como comida rápida muy de vez en cuando."],
["Idioms","","to be in hot water","estar en problemas","He’s in hot water with his boss.","Está en problemas con su jefe."],
["Idioms","","to bite off more than you can chew","abarcar más de lo que puedes","I bit off more than I could chew.","Abarqué más de lo que podía."],
["Idioms","","the elephant in the room","el tema incómodo que nadie menciona","The budget is the elephant in the room.","El presupuesto es el tema que nadie quiere tocar."],
["Idioms","","to move the goalposts","cambiar las reglas del juego","They keep moving the goalposts.","Siguen cambiando las reglas del juego."],
["Idioms","","a blessing in disguise","una bendición disfrazada, no hay mal que por bien no venga","Losing that job was a blessing in disguise.","Perder ese trabajo fue una bendición disfrazada."],
["Idioms","","to have a lot on your plate","tener mucho que hacer","I have a lot on my plate this week.","Tengo muchas cosas esta semana."],
["Idioms","","to sit on the fence","no tomar partido","You can’t sit on the fence forever.","No puedes quedarte sin tomar partido para siempre."],
["Idioms","","to read between the lines","leer entre líneas","Read between the lines: they’re not happy.","Lee entre líneas: no están contentos."],
["Idioms","","to cut to the chase","ir al grano","Let’s cut to the chase.","Vamos al grano."],
["Idioms","","to be a far cry from","estar muy lejos de","This is a far cry from what we promised.","Esto está muy lejos de lo que prometimos."],
["Idioms","","by the skin of your teeth","por un pelo","We met the deadline by the skin of our teeth.","Cumplimos el plazo por un pelo."],
["Collocations","","to make a decision","tomar una decisión","We need to make a decision today.","Necesitamos tomar una decisión hoy."],
["Collocations","","to make a mistake","cometer un error","Everyone makes mistakes.","Todos cometemos errores."],
["Collocations","","to do research","investigar, hacer investigación","She does research on climate data.","Ella investiga datos climáticos."],
["Collocations","","to take a break","tomar un descanso","Let’s take a ten-minute break.","Tomemos un descanso de diez minutos."],
["Collocations","","to pay attention","prestar atención","Please pay attention to the details.","Por favor presta atención a los detalles."],
["Collocations","","to raise a question","plantear una pregunta","This raises an important question.","Esto plantea una pregunta importante."],
["Collocations","","to draw a conclusion","sacar una conclusión","It’s too early to draw conclusions.","Es muy pronto para sacar conclusiones."],
["Collocations","","to meet a deadline","cumplir un plazo","We worked late to meet the deadline.","Trabajamos hasta tarde para cumplir el plazo."],
["Collocations","","to reach an agreement","llegar a un acuerdo","They finally reached an agreement.","Finalmente llegaron a un acuerdo."],
["Collocations","","to bear in mind","tener presente","Bear in mind that the data is incomplete.","Ten presente que los datos están incompletos."],
["Collocations","","to run a risk","correr un riesgo","You run the risk of losing everything.","Corres el riesgo de perderlo todo."],
["Collocations","","to set a goal","fijar una meta","We set clear goals for the quarter.","Fijamos metas claras para el trimestre."],
["Collocations","","heavy traffic","tráfico pesado","There was heavy traffic on the way.","Había mucho tráfico en el camino."],
["Collocations","","a strong argument","un argumento sólido","She made a strong argument for the change.","Ella dio un argumento sólido a favor del cambio."],
["Collocations","","highly unlikely","muy poco probable","It’s highly unlikely to rain today.","Es muy poco probable que llueva hoy."],
["Collocations","","bitterly disappointed","profundamente decepcionado","I was bitterly disappointed with the result.","Quedé profundamente decepcionado con el resultado."],
["Collocations","","to pose a threat","representar una amenaza","Outdated software poses a threat.","El software desactualizado representa una amenaza."],
["Collocations","","to shed light on","arrojar luz sobre","The study sheds light on the problem.","El estudio arroja luz sobre el problema."],
["Collocations","","a sweeping change","un cambio radical","The new law brings sweeping changes.","La nueva ley trae cambios radicales."],
["Work","","to look forward to hearing from you","quedo atento a su respuesta","I look forward to hearing from you.","Quedo atento a su respuesta."],
["Work","","please find attached","adjunto encontrará","Please find attached the report.","Adjunto encontrará el informe."],
["Work","","to reach out","contactar","Feel free to reach out if you have questions.","No dudes en contactarme si tienes preguntas."],
["Work","","agenda","orden del día, temario","The first item on the agenda is the budget.","El primer punto del temario es el presupuesto."],
["Work","","minutes","acta (de una reunión)","Who is taking the minutes?","¿Quién toma el acta?"],
["Work","","action item","tarea pendiente (de una reunión)","Let’s review the action items.","Revisemos las tareas pendientes."],
["Work","","headcount","número de empleados, dotación","We can’t increase headcount this year.","No podemos aumentar la dotación este año."],
["Work","","leverage","aprovechar, sacar partido","We can leverage our existing data.","Podemos aprovechar los datos que ya tenemos."],
["Work","","scope","alcance","That is outside the scope of the project.","Eso está fuera del alcance del proyecto."],
["Work","","to escalate","escalar (un problema a un superior)","If it isn’t fixed, I’ll escalate it.","Si no se arregla, lo escalaré."],
["Work","","roadmap","hoja de ruta","The roadmap for next year is ready.","La hoja de ruta para el próximo año está lista."],
["Work","","buy-in","apoyo, compromiso (de otros)","We need buy-in from management.","Necesitamos el apoyo de la gerencia."],
["Work","","deliverable","entregable","The main deliverable is a dashboard.","El entregable principal es un dashboard."],
["Work","","to touch base","ponerse en contacto brevemente","Let’s touch base next week.","Hablemos brevemente la próxima semana."],
["Work","","pushback","resistencia, objeciones","We got some pushback from the sales team.","Recibimos objeciones del equipo de ventas."],
["Work","","to streamline","optimizar, simplificar","We streamlined the approval process.","Simplificamos el proceso de aprobación."],
["Basics","","notwithstanding","no obstante, pese a","Notwithstanding the delays, the project succeeded.","Pese a los retrasos, el proyecto tuvo éxito."],
["Basics","","albeit","aunque, si bien","It worked, albeit slowly.","Funcionó, aunque lentamente."],
["Basics","","thereby","de ese modo","He saved money, thereby reducing the risk.","Ahorró dinero, reduciendo así el riesgo."],
["Basics","","whereby","por el cual, mediante el cual","a system whereby users rate each other","un sistema mediante el cual los usuarios se califican"],
["Basics","","insofar as","en la medida en que","It’s useful insofar as it saves time.","Es útil en la medida en que ahorra tiempo."],
["Basics","","to some extent","hasta cierto punto","I agree to some extent.","Estoy de acuerdo hasta cierto punto."],
["Basics","","by and large","en general","By and large, the results were good.","En general, los resultados fueron buenos."],
["Basics","","on the whole","en conjunto","On the whole, it was a good year.","En conjunto, fue un buen año."],
["Basics","","admittedly","hay que reconocer que","Admittedly, the plan has some weaknesses.","Hay que reconocer que el plan tiene debilidades."],
["Basics","","presumably","presumiblemente, supongo que","Presumably, they know about the change.","Supongo que saben del cambio."],
["Adjectives","","meticulous","meticuloso","She is meticulous about her code.","Ella es meticulosa con su código."],
["Adjectives","","ambiguous","ambiguo","The instructions were ambiguous.","Las instrucciones eran ambiguas."],
["Adjectives","","plausible","plausible, verosímil","That’s a plausible explanation.","Esa es una explicación plausible."],
["Adjectives","","tedious","tedioso","Data cleaning can be tedious.","Limpiar datos puede ser tedioso."],
["Adjectives","","unprecedented","sin precedentes","The growth was unprecedented.","El crecimiento no tuvo precedentes."],
["Adjectives","","compelling","convincente, fascinante","She made a compelling case.","Ella presentó un argumento convincente."],
["Adjectives","","daunting","abrumador, intimidante","Starting a new job abroad is daunting.","Empezar un trabajo en el extranjero intimida."],
["Adjectives","","resilient","resiliente","Children are often very resilient.","Los niños suelen ser muy resilientes."],
["Adjectives","","tentative","provisional, tentativo","We have a tentative date for the launch.","Tenemos una fecha provisional para el lanzamiento."],
["Adjectives","","blatant","descarado, flagrante","That’s a blatant lie.","Esa es una mentira descarada."],
["Adjectives","","ubiquitous","omnipresente","Smartphones are ubiquitous.","Los smartphones están en todas partes."],
["Adjectives","","cumbersome","engorroso","The old process was cumbersome.","El proceso antiguo era engorroso."],
["Adjectives","","pervasive","generalizado, omnipresente","There is a pervasive fear of change.","Hay un miedo generalizado al cambio."],
["Adjectives","","elusive","esquivo, difícil de alcanzar","A perfect model is elusive.","Un modelo perfecto es difícil de lograr."],
["Adjectives","","candid","franco, sincero","Thank you for your candid feedback.","Gracias por tus comentarios sinceros."],
["Adjectives","","scrupulous","escrupuloso","He is scrupulous about details.","Es escrupuloso con los detalles."],
["Work","","trade-off analysis","análisis de compensaciones","We did a trade-off analysis of both options.","Hicimos un análisis de compensaciones de ambas opciones."],
["Work","","benchmark","punto de referencia","We use last year as a benchmark.","Usamos el año pasado como referencia."],
["Work","","turnover","rotación (de personal); facturación","Staff turnover is very high.","La rotación de personal es muy alta."],
["Work","","shortfall","déficit, faltante","There is a shortfall in the budget.","Hay un déficit en el presupuesto."],
["Work","","overhead","gastos generales","We need to reduce overhead costs.","Necesitamos reducir los gastos generales."],
["Work","","to brief","informar, poner al día","I’ll brief the team tomorrow.","Pondré al día al equipo mañana."],
["Work","","to outsource","externalizar","They outsourced customer support.","Externalizaron la atención al cliente."],
["Work","","sought-after","muy solicitado","Data scientists are highly sought-after.","Los científicos de datos son muy solicitados."],
["Work","","to underpin","sustentar","Strong data underpins good decisions.","Los datos sólidos sustentan las buenas decisiones."],
["Work","","to spearhead","encabezar, liderar","She spearheaded the new strategy.","Ella encabezó la nueva estrategia."],
["Work","","rationale","razonamiento, fundamento","What is the rationale behind this choice?","¿Cuál es el fundamento de esta elección?"],
["Work","","contingency plan","plan de contingencia","We need a contingency plan.","Necesitamos un plan de contingencia."],
["People","","to empathise","empatizar","It’s important to empathise with users.","Es importante empatizar con los usuarios."],
["People","","integrity","integridad","She is a person of great integrity.","Ella es una persona muy íntegra."],
["People","","to undermine","socavar, debilitar","His comments undermined my confidence.","Sus comentarios socavaron mi confianza."],
["People","","to cherish","valorar, atesorar","I cherish those memories.","Atesoro esos recuerdos."],
["People","","to resent","resentir, molestarse por","She resents being told what to do.","Le molesta que le digan qué hacer."],
["People","","grudge","rencor","He still holds a grudge against me.","Todavía me guarda rencor."],
["People","","peer","par, colega del mismo nivel","Peer reviews improve the code.","Las revisiones entre pares mejoran el código."],
["People","","to bond","crear lazos","The team bonded during the trip.","El equipo creó lazos durante el viaje."],
["People","","complacent","confiado, conformista","We can’t become complacent.","No podemos volvernos conformistas."],
["People","","gregarious","sociable","He is a gregarious, friendly person.","Es una persona sociable y amable."],
["People","","aloof","distante","She seemed aloof at first.","Al principio parecía distante."],
["Nature","","emissions","emisiones","Emissions fell by ten percent.","Las emisiones bajaron un diez por ciento."],
["Nature","","to deplete","agotar (recursos)","We are depleting natural resources.","Estamos agotando los recursos naturales."],
["Nature","","biodiversity","biodiversidad","The region has rich biodiversity.","La región tiene una gran biodiversidad."],
["Nature","","to mitigate","mitigar","How can we mitigate the impact?","¿Cómo podemos mitigar el impacto?"],
["Nature","","irreversible","irreversible","Some damage is irreversible.","Algunos daños son irreversibles."],
["Nature","","to thrive","prosperar","Plants thrive in this climate.","Las plantas prosperan en este clima."],
["Nature","","scarcity","escasez","Water scarcity is a global problem.","La escasez de agua es un problema global."],
["Nature","","to exacerbate","agravar","The drought exacerbated the crisis.","La sequía agravó la crisis."],
["City","","gentrification","gentrificación","Gentrification has raised the rents.","La gentrificación ha subido los arriendos."],
["City","","congestion","congestión","Traffic congestion costs millions.","La congestión vehicular cuesta millones."],
["City","","urban sprawl","expansión urbana descontrolada","Urban sprawl is a problem in big cities.","La expansión urbana es un problema en las grandes ciudades."],
["Verbs","","to acknowledge receipt","acusar recibo","Please acknowledge receipt of this email.","Por favor acuse recibo de este correo."],
["Verbs","","to advocate","abogar por, defender","She advocates remote work.","Ella defiende el trabajo remoto."],
["Verbs","","to comply with","cumplir con (normas)","We must comply with the new rules.","Debemos cumplir con las nuevas normas."],
["Verbs","","to convey","transmitir","It’s hard to convey emotions in an email.","Es difícil transmitir emociones en un correo."],
["Verbs","","to discern","discernir, distinguir","It’s hard to discern a pattern.","Es difícil distinguir un patrón."],
["Verbs","","to endorse","respaldar","The board endorsed the plan.","El directorio respaldó el plan."],
["Verbs","","to foster","fomentar","We want to foster collaboration.","Queremos fomentar la colaboración."],
["Verbs","","to hinder","obstaculizar","Bad data hinders progress.","Los datos malos obstaculizan el avance."],
["Verbs","","to outline","esbozar, resumir","Let me outline the plan.","Déjame resumir el plan."],
["Verbs","","to refine","perfeccionar, afinar","We refined the model last week.","Afinamos el modelo la semana pasada."],
["Verbs","","to tackle","abordar, enfrentar","We need to tackle this issue now.","Necesitamos abordar este problema ahora."],
["Verbs","","to warrant","justificar, merecer","The results warrant further study.","Los resultados justifican más estudio."],
["Verbs","","to substantiate","fundamentar, probar","Can you substantiate that claim?","¿Puedes fundamentar esa afirmación?"],
["Verbs","","to circumvent","eludir, sortear","They found a way to circumvent the rules.","Encontraron una forma de eludir las reglas."],
["Verbs","","to alleviate","aliviar","The medicine alleviates the pain.","El remedio alivia el dolor."],
["Verbs","","to corroborate","corroborar","The new data corroborates our theory.","Los datos nuevos corroboran nuestra teoría."],
["Verbs","","to galvanise","impulsar, movilizar","The speech galvanised the team.","El discurso movilizó al equipo."],
["Verbs","","to relinquish","renunciar a, ceder","He refused to relinquish control.","Se negó a ceder el control."],
["Verbs","","to scrutinise","examinar a fondo","Every number will be scrutinised.","Cada número será examinado a fondo."],
["Verbs","","to reconcile","conciliar","It’s hard to reconcile work and family.","Es difícil conciliar trabajo y familia."],
["Adjectives","","nuanced","matizado","She gave a nuanced answer.","Ella dio una respuesta matizada."],
["Adjectives","","arbitrary","arbitrario","The threshold seems arbitrary.","El umbral parece arbitrario."],
["Adjectives","","comprehensive","completo, exhaustivo","We need a comprehensive review.","Necesitamos una revisión completa."],
["Adjectives","","conspicuous","llamativo, evidente","He felt conspicuous in his suit.","Se sentía llamativo con su traje."],
["Adjectives","","detrimental","perjudicial","Stress is detrimental to health.","El estrés es perjudicial para la salud."],
["Adjectives","","erratic","errático","The results were erratic.","Los resultados fueron erráticos."],
["Adjectives","","frugal","austero, ahorrativo","They live a frugal life.","Llevan una vida austera."],
["Adjectives","","inherent","inherente","There are inherent risks in any model.","Hay riesgos inherentes en cualquier modelo."],
["Adjectives","","intricate","intrincado","The plot is very intricate.","La trama es muy intrincada."],
["Adjectives","","mundane","mundano, rutinario","We automated the mundane tasks.","Automatizamos las tareas rutinarias."],
["Adjectives","","prolific","prolífico","She is a prolific writer.","Es una escritora prolífica."],
["Adjectives","","spurious","espurio, falso","That correlation is spurious.","Esa correlación es espuria."],
["Adjectives","","succinct","conciso","Keep your answer succinct.","Mantén tu respuesta concisa."],
["Adjectives","","tenuous","débil, poco sólido","The link between the two is tenuous.","La relación entre ambos es débil."],
["Food","","grape","uva","These grapes are very sweet.","Estas uvas están muy dulces."],
["Food","","lemon","limón","Add a little lemon to the fish.","Agrégale un poco de limón al pescado."],
["Food","","garlic","ajo","The sauce has too much garlic.","La salsa tiene demasiado ajo."],
["Food","","pepper","pimienta","Could you pass the pepper, please?","¿Me pasas la pimienta, por favor?"],
["Food","","snack","colación, algo para picar","I always take a snack to work.","Siempre llevo una colación al trabajo."],
["Food","","dessert","postre","What would you like for dessert?","¿Qué te gustaría de postre?"],
["Food","","fried","frito","I don’t eat fried food very often.","No como comida frita muy seguido."],
["Food","","onion","cebolla","Chop the onion into small pieces.","Pica la cebolla en trozos pequeños."],
["Food","","carrot","zanahoria","Rabbits love carrots.","A los conejos les encantan las zanahorias."],
["Food","","butter","mantequilla","I put butter on my toast.","Le pongo mantequilla a mi tostada."],
["Food","","plate","plato","Put the plates on the table, please.","Pon los platos en la mesa, por favor."],
["Food","","fork","tenedor","Can I have a fork, please?","¿Me da un tenedor, por favor?"],
["Food","","knife","cuchillo","Be careful, the knife is sharp.","Cuidado, el cuchillo está afilado."],
["Food","","bottle","botella","I bought a bottle of water.","Compré una botella de agua."],
["Home","","ceiling","techo (interior)","The ceiling in this room is very high.","El techo de esta pieza es muy alto."],
["Home","","roof","techo (exterior)","There’s a cat on the roof.","Hay un gato en el techo."],
["Home","","rubbish","basura","Please take out the rubbish.","Por favor, saca la basura."],
["Home","","pillow","almohada","I can’t sleep without my pillow.","No puedo dormir sin mi almohada."],
["Home","","blanket","frazada","It’s cold, take another blanket.","Hace frío, sácate otra frazada."],
["Home","","mirror","espejo","She looked in the mirror.","Ella se miró al espejo."],
["Home","","shelf","repisa, estante","The books are on the top shelf.","Los libros están en la repisa de arriba."],
["Home","","balcony","balcón","We have breakfast on the balcony.","Desayunamos en el balcón."],
["Travel","","souvenir","recuerdo (de viaje)","I bought a souvenir for my mum.","Le compré un recuerdo a mi mamá."],
["People","","guest","invitado, huésped","We have guests for dinner tonight.","Esta noche tenemos invitados a cenar."],
["People","","wedding","matrimonio, boda","The wedding is in June.","El matrimonio es en junio."],
["People","","couple","pareja","They are a lovely couple.","Son una pareja encantadora."],
["People","","teenager","adolescente","My son is a teenager now.","Mi hijo ya es adolescente."],
["People","","grandparents","abuelos","I visit my grandparents every Sunday.","Visito a mis abuelos todos los domingos."],
["Body","","throat","garganta","I have a sore throat.","Me duele la garganta."],
["Body","","knee","rodilla","I hurt my knee playing football.","Me lesioné la rodilla jugando fútbol."],
["Body","","shoulder","hombro","My shoulder hurts after the gym.","Me duele el hombro después del gimnasio."],
["Clothes","","belt","cinturón","This belt is too long.","Este cinturón es demasiado largo."],
["Clothes","","boots","botas","I need new boots for the winter.","Necesito botas nuevas para el invierno."],
["Clothes","","gloves","guantes","Wear gloves, it’s freezing.","Ponte guantes, hace un frío terrible."],
["Clothes","","scarf","bufanda","That scarf looks warm.","Esa bufanda se ve abrigadora."],
["Time","","weekday","día de semana","The shop is open on weekdays.","La tienda abre los días de semana."],
["Time","","fortnight","dos semanas, quincena","I’ll be away for a fortnight.","Voy a estar fuera dos semanas."],
["Time","","midnight","medianoche","The party ended at midnight.","La fiesta terminó a medianoche."],
["Time","","noon","mediodía","Let’s meet at noon.","Juntémonos al mediodía."],
["Nature","","island","isla","They live on a small island.","Viven en una isla pequeña."],
["Nature","","desert","desierto","The Atacama is the driest desert in the world.","El Atacama es el desierto más seco del mundo."],
["Nature","","hill","cerro, colina","We walked up the hill.","Subimos el cerro caminando."],
["Nature","","field","campo","The cows are in the field.","Las vacas están en el campo."],
["Nature","","animal","animal","What’s your favourite animal?","¿Cuál es tu animal favorito?"],
["Nature","","horse","caballo","She rides a horse every weekend.","Ella anda a caballo todos los fines de semana."],
["City","","town hall","municipalidad","The town hall is next to the square.","La municipalidad está al lado de la plaza."],
["City","","square","plaza","There’s a market in the square.","Hay una feria en la plaza."],
["City","","bakery","panadería","The bakery opens at seven.","La panadería abre a las siete."],
["City","","gym","gimnasio","I go to the gym after work.","Voy al gimnasio después del trabajo."],
["City","","police station","comisaría","Where is the nearest police station?","¿Dónde está la comisaría más cercana?"],
["Verbs","","to lend","prestar","Could you lend me some money?","¿Me podrías prestar algo de plata?"],
["Verbs","","to fix","arreglar","Can you fix my bike?","¿Puedes arreglar mi bicicleta?"],
["Verbs","","to laugh","reírse","We laughed all evening.","Nos reímos toda la noche."],
["Verbs","","to cry","llorar","Don’t cry, everything will be fine.","No llores, todo va a estar bien."],
["Verbs","","to smile","sonreír","Smile for the photo!","¡Sonríe para la foto!"],
["Verbs","","to hurry","apurarse","Hurry up, we’re late!","¡Apúrate, vamos tarde!"],
["Adjectives","","comfortable","cómodo","These shoes are really comfortable.","Estos zapatos son muy cómodos."],
["Adjectives","","lonely","solo (sentimiento)","He felt lonely in the new city.","Se sentía solo en la nueva ciudad."],
["Adjectives","","funny","divertido, gracioso","He’s really funny.","Él es muy gracioso."],
["Adjectives","","careful","cuidadoso","Be careful on the stairs.","Ten cuidado en la escalera."],
["Adjectives","","full","lleno","The bus is full.","El bus va lleno."],
["Adjectives","","empty","vacío","The fridge is empty.","El refrigerador está vacío."],
["Adjectives","","clean","limpio","The kitchen is clean now.","La cocina ya está limpia."],
["Adjectives","","dirty","sucio","My shoes are dirty.","Mis zapatos están sucios."],
["Adjectives","","strong","fuerte","This coffee is very strong.","Este café está muy cargado."],
["Work","","redundancy","despido (por reducción de personal)","There were fifty redundancies at the factory.","Hubo cincuenta despidos en la fábrica."],
["Work","","budget","presupuesto","We’re over budget again.","Nos pasamos del presupuesto otra vez."],
["Work","","loan","préstamo","They took out a loan to buy a car.","Pidieron un préstamo para comprar un auto."],
["Work","","mortgage","crédito hipotecario","Our mortgage lasts twenty years.","Nuestro crédito hipotecario dura veinte años."],
["Work","","debt","deuda","He finally paid off his debt.","Por fin pagó su deuda."],
["Work","","refund","reembolso","I asked for a refund.","Pedí un reembolso."],
["Work","","warranty","garantía","The laptop is still under warranty.","El notebook todavía está en garantía."],
["Work","","complaint","reclamo","We received a complaint from a customer.","Recibimos un reclamo de un cliente."],
["Society","","inequality","desigualdad","Inequality has grown in recent years.","La desigualdad ha aumentado en los últimos años."],
["Society","","welfare","bienestar social","The welfare system needs reform.","El sistema de bienestar social necesita una reforma."],
["Society","","election","elección","The election is next month.","La elección es el próximo mes."],
["Society","","government","gobierno","The government announced new measures.","El gobierno anunció nuevas medidas."],
["Society","","law","ley","The new law comes into force in May.","La nueva ley entra en vigor en mayo."],
["Society","","recession","recesión","The country is in a recession.","El país está en recesión."],
["Society","","inflation","inflación","Inflation has slowed down this year.","La inflación bajó este año."],
["People","","self-conscious","cohibido, inseguro","He feels self-conscious about his accent.","Se siente cohibido por su acento."],
["People","","flatmate","compañero de departamento","My flatmate cooks every Sunday.","Mi compañero de departamento cocina todos los domingos."],
["People","","ambitious","ambicioso","She’s ambitious and wants to lead the team.","Es ambiciosa y quiere liderar el equipo."],
["People","","cautious","cauteloso","Investors are being cautious.","Los inversionistas están siendo cautelosos."],
["People","","generous","generoso","Thank you, that’s very generous.","Gracias, eres muy generoso."],
["People","","rude","maleducado","It’s rude to interrupt.","Es de mala educación interrumpir."],
["Adjectives","","noticeable","notorio, perceptible","There’s a noticeable improvement.","Hay una mejora notoria."],
["Adjectives","","temporary","temporal","It’s only a temporary solution.","Es solo una solución temporal."],
["Work","","leeway","margen de maniobra","We have some leeway on the budget.","Tenemos algo de margen con el presupuesto."],
["Work","","oversight","descuido","It was an oversight on my part.","Fue un descuido de mi parte."],
["Work","","groundwork","bases, trabajo preliminar","We laid the groundwork for the project.","Sentamos las bases del proyecto."],
["Work","","fallout","consecuencias (negativas)","The political fallout was huge.","Las consecuencias políticas fueron enormes."],
["Work","","backlog","trabajo acumulado","We have a backlog of two hundred tickets.","Tenemos doscientos tickets acumulados."],
["Work","","pitfall","escollo, error típico","Here are the most common pitfalls.","Estos son los errores más comunes."],
["Work","","setback","revés, contratiempo","The delay was a major setback.","El retraso fue un gran revés."],
["Work","","downside","desventaja","The downside is the long commute.","La desventaja es el largo trayecto."],
["Work","","track record","historial, trayectoria","She has an excellent track record.","Tiene una excelente trayectoria."],
["Work","","foresight","previsión, visión de futuro","Thanks to her foresight, we were ready.","Gracias a su previsión, estábamos listos."],
["Adjectives","","far-reaching","de gran alcance","The decision will have far-reaching consequences.","La decisión tendrá consecuencias de gran alcance."],
["Adjectives","","inconclusive","no concluyente","The results were inconclusive.","Los resultados no fueron concluyentes."],
["Adjectives","","seamless","fluido, sin interrupciones","The move to the new system was seamless.","El cambio al nuevo sistema fue fluido."],
["Adjectives","","viable","viable","Is this business model viable?","¿Es viable este modelo de negocio?"],
["Adjectives","","widespread","generalizado","There is widespread support for the reform.","Hay un apoyo generalizado a la reforma."],
["Adjectives","","adept","hábil","He’s adept at handling difficult clients.","Es hábil manejando clientes difíciles."],
["Adjectives","","conducive","propicio","The office isn’t conducive to concentration.","La oficina no es propicia para concentrarse."],
["Adjectives","","prone","propenso","This old laptop is prone to crashing.","Este notebook viejo es propenso a colgarse."],
["Adjectives","","robust","sólido, robusto","We need a more robust method.","Necesitamos un método más sólido."],
["Adjectives","","prevalent","frecuente, extendido","The disease is more prevalent in winter.","La enfermedad es más frecuente en invierno."],
["Basics","","nonetheless","no obstante","It was expensive; nonetheless, we bought it.","Era caro; no obstante, lo compramos."],
["People","","rapport","buena sintonía","She quickly built a rapport with the clients.","Rápidamente creó buena sintonía con los clientes."],
["People","","hindsight","retrospectiva","In hindsight, we should have waited.","En retrospectiva, deberíamos haber esperado."],
["Adjectives","","pragmatic","pragmático","We need a pragmatic solution.","Necesitamos una solución pragmática."],
["Adjectives","","cogent","sólido, convincente","He presented a cogent case.","Presentó un caso sólido."],
["Adjectives","","salient","más relevante, destacado","Let me summarize the salient points.","Permítanme resumir los puntos más relevantes."],
["Adjectives","","tangible","tangible, concreto","We need tangible results.","Necesitamos resultados concretos."],
["Adjectives","","volatile","volátil","The market is extremely volatile.","El mercado es extremadamente volátil."],
["Adjectives","","contentious","polémico","It’s a contentious issue.","Es un tema polémico."],
["Adjectives","","discerning","exigente, perspicaz","Discerning customers notice the difference.","Los clientes exigentes notan la diferencia."],
["Adjectives","","ostensible","aparente","The ostensible reason was the budget.","La razón aparente fue el presupuesto."],
["Adjectives","","ephemeral","efímero","Fame on social media is often ephemeral.","La fama en redes sociales suele ser efímera."],
["Adjectives","","innocuous","inocuo, inofensivo","It was an innocuous question.","Fue una pregunta inofensiva."],
["Adjectives","","intractable","insoluble, muy difícil de resolver","It seemed an intractable problem.","Parecía un problema insoluble."],
["Adjectives","","laconic","lacónico","His reply was laconic: “No.”","Su respuesta fue lacónica: “No”."],
["Adjectives","","obsolete","obsoleto","The old software is now obsolete.","El software antiguo ya está obsoleto."],
["Adjectives","","perfunctory","superficial, por cumplir","He gave a perfunctory apology.","Pidió disculpas solo por cumplir."],
["Adjectives","","pertinent","pertinente","That’s a pertinent question.","Esa es una pregunta pertinente."],
["Adjectives","","quintessential","por excelencia","It’s the quintessential English pub.","Es el pub inglés por excelencia."],
["Adjectives","","untenable","insostenible","The situation has become untenable.","La situación se ha vuelto insostenible."],
["Adjectives","","unwieldy","difícil de manejar","The spreadsheet has become unwieldy.","La planilla se ha vuelto difícil de manejar."],
["Adjectives","","verbose","verboso, que usa demasiadas palabras","The report is far too verbose.","El informe tiene demasiada palabrería."],
["Basics","","hitherto","hasta ahora","A hitherto unknown species was discovered.","Se descubrió una especie hasta ahora desconocida."],
["Basics","","henceforth","de ahora en adelante","Henceforth, all reports must be checked twice.","De ahora en adelante, todos los informes deben revisarse dos veces."],
["Basics","","inasmuch as","ya que, en tanto que","He is responsible, inasmuch as he approved it.","Él es responsable, ya que él lo aprobó."],
["Basics","","conundrum","dilema, enigma","Pricing the product is a real conundrum.","Ponerle precio al producto es un verdadero dilema."],
["Basics","","dichotomy","dicotomía","There’s a false dichotomy between speed and quality.","Hay una falsa dicotomía entre rapidez y calidad."],
["Basics","","panacea","panacea","Technology is not a panacea.","La tecnología no es una panacea."],
["Work","","caveat","salvedad","There is one important caveat.","Hay una salvedad importante."],
["Work","","paradigm shift","cambio de paradigma","Remote work was a paradigm shift.","El trabajo remoto fue un cambio de paradigma."],
["Work","","headwind","viento en contra, dificultad","The company faces strong economic headwinds.","La empresa enfrenta fuertes dificultades económicas."],
["Work","","due diligence","revisión exhaustiva (diligencia debida)","Do your due diligence before you invest.","Haz una revisión exhaustiva antes de invertir."],
["Verbs","","to bolster","reforzar","The results bolster our argument.","Los resultados refuerzan nuestro argumento."],
["Verbs","","to curtail","recortar, restringir","The company curtailed travel spending.","La empresa recortó los gastos de viaje."],
["Verbs","","to dwindle","menguar","Our savings dwindled over the years.","Nuestros ahorros fueron menguando con los años."],
["Verbs","","to entail","implicar, conllevar","What does the job entail?","¿Qué implica el trabajo?"],
["Verbs","","to hamper","dificultar","Bad weather hampered the rescue.","El mal tiempo dificultó el rescate."],
["Verbs","","to preclude","impedir","The rules preclude us from sharing the data.","Las reglas nos impiden compartir los datos."],
["Verbs","","to wane","decaer","Interest in the topic has waned.","El interés en el tema ha decaído."],
["Verbs","","to waver","vacilar","She never wavered in her support.","Ella nunca vaciló en su apoyo."]
];
// Plural of every built-in noun. '-' = no plural in normal use, 'pl' = the word is already plural.
var PLURAL={};
var BASE=RAW.map(function(r,i){return {id:'b'+i,cat:r[0],art:r[1],de:r[2],en:r[3],ex:r[4],exEn:r[5],pl:PLURAL[r[2]]}});

// Job vocabulary packs. Ids are 'j'+key+index, so append new words at the end of a pack.
var JOB_CAT='My job';
var JOBS=[
{key:"data",name:"Data science",words:[
["","dataset","conjunto de datos","The dataset has a million rows.","El conjunto de datos tiene un millón de filas."],
["","model","modelo","We trained a new model.","Entrenamos un modelo nuevo."],
["","to train","entrenar","It takes two hours to train the model.","Entrenar el modelo toma dos horas."],
["","accuracy","exactitud, precisión","The accuracy is 92 percent.","La exactitud es 92 por ciento."],
["","feature","variable, característica","Age is an important feature.","La edad es una variable importante."],
["","missing values","valores faltantes","Many rows have missing values.","Muchas filas tienen valores faltantes."],
["","outlier","valor atípico","Remove the outliers first.","Primero quita los valores atípicos."],
["","chart","gráfico","This chart shows the sales.","Este gráfico muestra las ventas."],
["","forecast","pronóstico","The forecast for next month looks good.","El pronóstico para el próximo mes se ve bien."],
["","average","promedio","The average age is 35.","La edad promedio es 35."],
["","sample","muestra","We need a bigger sample.","Necesitamos una muestra más grande."],
["","bias","sesgo","The data has a strong bias.","Los datos tienen un sesgo fuerte."],
["","database","base de datos","The data is in the database.","Los datos están en la base de datos."],
["","query","consulta","This query is very slow.","Esta consulta es muy lenta."],
["","dashboard","panel, tablero","I built a dashboard for sales.","Armé un tablero para ventas."],
["","insight","hallazgo","The main insight is simple.","El hallazgo principal es simple."],
["","stakeholder","parte interesada","We present the results to the stakeholders.","Presentamos los resultados a las partes interesadas."],
["","pipeline","flujo de procesamiento","The data pipeline runs every night.","El flujo de datos corre cada noche."],
["","to clean data","limpiar datos","Cleaning data takes most of the time.","Limpiar datos toma casi todo el tiempo."],
["","trend","tendencia","There is an upward trend.","Hay una tendencia al alza."]]},
{key:"office",name:"Business / Office",words:[
["","schedule","agenda, horario","My schedule is full today.","Hoy tengo la agenda llena."],
["","to schedule a meeting","agendar una reunión","Can we schedule a meeting for Monday?","¿Podemos agendar una reunión para el lunes?"],
["","agenda","temario de la reunión","What’s on the agenda?","¿Qué hay en el temario?"],
["","report","informe","I’m writing the monthly report.","Estoy escribiendo el informe mensual."],
["","budget","presupuesto","We are over budget.","Estamos sobre el presupuesto."],
["","invoice","factura","Please send me the invoice.","Por favor envíame la factura."],
["","to follow up","hacer seguimiento","I’ll follow up next week.","Haré seguimiento la próxima semana."],
["","attachment","archivo adjunto","Please see the attachment.","Por favor revisa el adjunto."],
["","to reply","responder","I’ll reply to your email today.","Responderé tu correo hoy."],
["","manager","gerente, jefe","My manager is in a meeting.","Mi jefe está en una reunión."],
["","to hire","contratar","We are hiring two engineers.","Estamos contratando a dos ingenieros."],
["","to quit","renunciar","She quit her job last week.","Renunció a su trabajo la semana pasada."],
["","day off","día libre","I’m taking a day off on Friday.","Me tomo el viernes libre."],
["","goal","meta, objetivo","Our goal is to grow 10 percent.","Nuestra meta es crecer 10 por ciento."],
["","feedback","comentarios, retroalimentación","Thanks for the feedback.","Gracias por los comentarios."]]}
];
var JOB_WORDS={};
JOBS.forEach(function(j){JOB_WORDS[j.key]=j.words.map(function(r,i){return {id:'j'+j.key+i,cat:JOB_CAT,art:r[0],de:r[1],en:r[2],ex:r[3],exEn:r[4],pl:''}})});
function jobName(){var j=JOBS.find(function(x){return x.key===S.job});return j?catL(j.name):''}

function fresh(){return {progress:{},custom:[],streak:0,lastDay:'',reverse:false,job:'',verbs:{},lang:'es',onbStep:2}}
function load(){
  try{
    var r=localStorage.getItem(KEY);
    if(!r) return fresh();
    var o=JSON.parse(r), d=fresh();
    for(var k in d){ if(o[k]===undefined) o[k]=d[k]; }
    return o;
  }catch(e){return fresh()}
}
var S=load();
function save(){S.savedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){};cloudSoon()}

var ui={vmode:'learn',vl:null,vlesson:false,lsub:'learn',rdl:'A1',rd:null,pl:null,wsub:'translate',msub:'prog',hub:'today',cvl:'A1',cv:null,vg:'all',vt:'pres',vq:null,help:false,pickJob:false,tab:'today',cat:'All',session:null,flipped:false,pop:false,quiz:null,mode:'meaning',msg:'',search:'',adding:false,err:'',confirmDel:null};

function plText(w){
  if(!w.art||!w.pl) return '';
  if(w.pl==='-') return tl('no plural');
  if(w.pl==='pl') return tl('plural only');
  return tl('plural: die ')+w.pl;
}
function plHtml(w,cls){var t=plText(w);return t?'<p class="'+(cls||'pl')+'">'+esc(t)+'</p>':''}
// CEFR level of each built-in word and verb. Job packs count as B1, idioms as B2; your own words have no level.
var WLV={"b0":"A1","b1":"A1","b2":"A1","b3":"A1","b4":"A1","b5":"A1","b6":"A1","b7":"A1","b8":"A1","b9":"A1","b10":"A1","b11":"A1","b12":"A1","b13":"A1","b14":"A1","b15":"A1","b16":"A1","b17":"A1","b18":"A1","b19":"A1","b20":"A1","b21":"A1","b22":"A1","b23":"A1","b24":"A2","b25":"A2","b26":"A1","b27":"A1","b28":"A1","b29":"A1","b30":"A1","b31":"A1","b32":"A1","b33":"A1","b34":"A1","b35":"A1","b36":"A1","b37":"A1","b38":"A1","b39":"A1","b40":"A1","b41":"A1","b42":"A1","b43":"A1","b44":"A1","b45":"A1","b46":"A1","b47":"A2","b48":"A2","b49":"A2","b50":"A1","b51":"A2","b52":"A1","b53":"A1","b54":"A2","b55":"A2","b56":"A1","b57":"A1","b58":"A1","b59":"A1","b60":"A1","b61":"A1","b62":"A1","b63":"A1","b64":"A1","b65":"A1","b66":"A1","b67":"A1","b68":"A1","b69":"A1","b70":"A1","b71":"A1","b72":"A1","b73":"A1","b74":"A2","b75":"A1","b76":"A2","b77":"A2","b78":"A2","b79":"A2","b80":"A1","b81":"A1","b82":"A1","b83":"A1","b84":"A1","b85":"A1","b86":"A1","b87":"A1","b88":"A1","b89":"A1","b90":"A1","b91":"A1","b92":"A1","b93":"A1","b94":"A1","b95":"A1","b96":"A1","b97":"A1","b98":"A2","b99":"A2","b100":"A2","b101":"A2","b102":"A2","b103":"A2","b104":"A1","b105":"A1","b106":"A1","b107":"A1","b108":"A1","b109":"A1","b110":"A1","b111":"A1","b112":"A1","b113":"A1","b114":"A1","b115":"A1","b116":"A1","b117":"A1","b118":"A1","b119":"A1","b120":"A1","b121":"A1","b122":"A1","b123":"A2","b124":"A2","b125":"A2","b126":"A2","b127":"A2","b128":"A1","b129":"A1","b130":"A1","b131":"A1","b132":"A1","b133":"A1","b134":"A1","b135":"A1","b136":"A1","b137":"A1","b138":"A1","b139":"A1","b140":"A1","b141":"A1","b142":"A1","b143":"A1","b144":"A1","b145":"A2","b146":"A1","b147":"A2","b148":"A2","b149":"A2","b150":"A1","b151":"A1","b152":"A1","b153":"A1","b154":"A1","b155":"A1","b156":"A1","b157":"A1","b158":"A1","b159":"A1","b160":"A1","b161":"A1","b162":"A1","b163":"A1","b164":"A2","b165":"A2","b166":"A2","b167":"A2","b168":"A1","b169":"A1","b170":"A1","b171":"A1","b172":"A1","b173":"A1","b174":"A1","b175":"A1","b176":"A1","b177":"A1","b178":"A1","b179":"A1","b180":"A1","b181":"A1","b182":"A1","b183":"A1","b184":"A1","b185":"A1","b186":"A1","b187":"A1","b188":"A1","b189":"A1","b190":"A1","b191":"A1","b192":"A2","b193":"A1","b194":"A2","b195":"A1","b196":"A1","b197":"A1","b198":"A2","b199":"A2","b200":"A2","b201":"A1","b202":"A1","b203":"A1","b204":"A1","b205":"A1","b206":"A1","b207":"A1","b208":"A1","b209":"A1","b210":"A1","b211":"A1","b212":"A1","b213":"A1","b214":"A1","b215":"A1","b216":"A1","b217":"A1","b218":"A1","b219":"A2","b220":"A1","b221":"A1","b222":"A2","b223":"A2","b224":"A2","b225":"A2","b226":"A1","b227":"A1","b228":"A1","b229":"A1","b230":"A1","b231":"A1","b232":"A1","b233":"A1","b234":"A1","b235":"A1","b236":"A1","b237":"A1","b238":"A1","b239":"A1","b240":"A1","b241":"A2","b242":"A2","b243":"A2","b244":"A2","b245":"A2","b246":"A2","b247":"A2","b248":"A2","b249":"A1","b250":"A1","b251":"A1","b252":"A1","b253":"A1","b254":"A1","b255":"A1","b256":"A1","b257":"A1","b258":"A1","b259":"A1","b260":"A2","b261":"A2","b262":"A2","b263":"A2","b264":"A2","b265":"A2","b266":"A1","b267":"A1","b268":"A1","b269":"A1","b270":"A1","b271":"A1","b272":"A1","b273":"A1","b274":"A1","b275":"A1","b276":"A1","b277":"A1","b278":"A1","b279":"A1","b280":"A1","b281":"A1","b282":"A1","b283":"A1","b284":"A1","b285":"A1","b286":"A1","b287":"A1","b288":"A1","b289":"A1","b290":"A1","b291":"A1","b292":"A1","b293":"A1","b294":"A1","b295":"A1","b296":"A1","b297":"A1","b298":"A1","b299":"A1","b300":"A1","b301":"A1","b302":"A1","b303":"A2","b304":"A2","b305":"A2","b306":"A2","b307":"A2","b308":"A2","b309":"A2","b310":"A2","b311":"A2","b312":"A2","b313":"A2","b314":"A2","b315":"A2","b316":"A2","b317":"A1","b318":"A1","b319":"A1","b320":"A1","b321":"A1","b322":"A1","b323":"A1","b324":"A1","b325":"A1","b326":"A1","b327":"A1","b328":"A1","b329":"A1","b330":"A1","b331":"A1","b332":"A1","b333":"A1","b334":"A1","b335":"A1","b336":"A1","b337":"A1","b338":"A1","b339":"A1","b340":"A1","b341":"A1","b342":"A1","b343":"A1","b344":"A1","b345":"A1","b346":"A1","b347":"A1","b348":"A1","b349":"A1","b350":"A2","b351":"A2","b352":"A2","b353":"A2","b354":"A2","b355":"A2","b356":"A2","b357":"A2","b358":"A2","b359":"A2","b360":"A2","b361":"A2","b362":"B1","b363":"B1","b364":"B1","b365":"B1","b366":"B1","b367":"B1","b368":"B1","b369":"B1","b370":"B1","b371":"B1","b372":"B1","b373":"B1","b374":"B2","b375":"B2","b376":"B2","b377":"B2","b378":"B2","b379":"B2","b380":"B2","b381":"B2","b382":"B1","b383":"B1","b384":"B1","b385":"B1","b386":"B1","b387":"B1","b388":"B1","b389":"B1","b390":"B1","b391":"B2","b392":"B2","b393":"B2","b394":"B1","b395":"B1","b396":"B1","b397":"B1","b398":"B1","b399":"B1","b400":"B1","b401":"B1","b402":"B2","b403":"B2","b404":"B2","b405":"B2","b406":"B1","b407":"B1","b408":"B1","b409":"B1","b410":"B1","b411":"B1","b412":"B1","b413":"B1","b414":"B1","b415":"B1","b416":"B2","b417":"B2","b418":"B2","b419":"B1","b420":"B1","b421":"B1","b422":"B1","b423":"B1","b424":"B1","b425":"B1","b426":"B1","b427":"B1","b428":"B1","b429":"B2","b430":"B2","b431":"B2","b432":"B2","b433":"B2","b434":"B1","b435":"B1","b436":"B1","b437":"B1","b438":"B1","b439":"B1","b440":"B1","b441":"B2","b442":"B2","b443":"B2","b444":"B1","b445":"B1","b446":"B1","b447":"B1","b448":"B1","b449":"B1","b450":"B2","b451":"B2","b452":"B1","b453":"B1","b454":"B1","b455":"B1","b456":"B1","b457":"B1","b458":"B1","b459":"B2","b460":"B2","b461":"B2","b462":"B1","b463":"B1","b464":"B1","b465":"B1","b466":"B1","b467":"B1","b468":"B1","b469":"B2","b470":"B2","b471":"B2","b472":"B2","b473":"B1","b474":"B1","b475":"B1","b476":"B1","b477":"B1","b478":"B1","b479":"B1","b480":"B1","b481":"B1","b482":"B1","b483":"B1","b484":"B2","b485":"B2","b486":"B2","b487":"B2","b488":"B2","b489":"B2","b490":"B2","b491":"B1","b492":"B1","b493":"B1","b494":"B1","b495":"B1","b496":"B1","b497":"B2","b498":"B2","b499":"B2","b500":"B1","b501":"B1","b502":"B1","b503":"B1","b504":"B1","b505":"B1","b506":"B1","b507":"B1","b508":"B1","b509":"B1","b510":"B1","b511":"B1","b512":"B1","b513":"B1","b514":"B2","b515":"B2","b516":"B2","b517":"B2","b518":"B2","b519":"B2","b520":"B2","b521":"B2","b522":"B2","b523":"B2","b524":"B1","b525":"B1","b526":"B1","b527":"B1","b528":"B1","b529":"B1","b530":"B1","b531":"B1","b532":"B1","b533":"B1","b534":"B1","b535":"B2","b536":"B2","b537":"B2","b538":"B2","b539":"B2","b540":"B2","b541":"B2","b542":"B2","b543":"B2","b544":"B2","b545":"B2","b546":"B2","b547":"B2","b548":"B2","b549":"B2","b550":"B2","b551":"B2","b552":"B2","b553":"B2","b554":"B2","b555":"B2","b556":"B2","b557":"B2","b558":"B2","b559":"B2","b560":"B2","b561":"B2","b562":"B2","b563":"B2","b564":"B2","b565":"B2","b566":"B2","b567":"B2","b568":"B2","b569":"B2","b570":"B2","b571":"B2","b572":"B2","b573":"B1","b574":"B1","b575":"B1","b576":"B1","b577":"B1","b578":"B1","b579":"B1","b580":"B1","b581":"B1","b582":"B1","b583":"B1","b584":"B1","b585":"B1","b586":"B1","b587":"B1","b588":"B1","b589":"B1","b590":"B2","b591":"B1","b592":"B2","b593":"B2","b594":"C1","b595":"C1","b596":"C1","b597":"C1","b598":"C1","b599":"C1","b600":"C1","b601":"C1","b602":"C1","b603":"C1","b604":"C1","b605":"C1","b606":"C1","b607":"C1","b608":"C1","b609":"C1","b610":"C1","b611":"C1","b612":"C1","b613":"C1","b614":"C1","b615":"C1","b616":"C2","b617":"C2","b618":"C2","b619":"C2","b620":"C2","b621":"C2","b622":"C2","b623":"C2","b624":"C2","b625":"C2","b626":"C1","b627":"C1","b628":"C1","b629":"C1","b630":"C1","b631":"C1","b632":"C1","b633":"C1","b634":"C1","b635":"C1","b636":"C1","b637":"C1","b638":"C1","b639":"C1","b640":"C2","b641":"C2","b642":"C2","b643":"C2","b644":"C2","b645":"C2","b646":"C2","b647":"C2","b648":"C2","b649":"C2","b650":"B2","b651":"B2","b652":"B2","b653":"B2","b654":"B2","b655":"C1","b656":"C1","b657":"C1","b658":"C1","b659":"C1","b660":"C1","b661":"C1","b662":"C1","b663":"C1","b664":"C1","b665":"C2","b666":"C2","b667":"C2","b668":"C2","b669":"C1","b670":"C1","b671":"C1","b672":"C1","b673":"C1","b674":"C1","b675":"C1","b676":"C1","b677":"C1","b678":"C1","b679":"C1","b680":"C2","b681":"C1","b682":"C1","b683":"C2","b684":"C2","b685":"C2","b686":"C2","b687":"C1","b688":"C2","b689":"C2","b690":"C1","b691":"C1","b692":"C1","b693":"C1","b694":"C1","b695":"C1","b696":"C1","b697":"C1","b698":"C1","b699":"C1","b700":"C1","b701":"C1","b702":"C1","b703":"C1","b704":"C2","b705":"C2","b706":"C2","b707":"C2","b708":"C2","b709":"C2","b710":"C2","b711":"C1","b712":"C1","b713":"C1","b714":"C1","b715":"C1","b716":"C1","b717":"C1","b718":"C1","b719":"C2","b720":"C2","b721":"C2","b722":"C2","b723":"C1","b724":"C1","b725":"C1","b726":"C1","b727":"C1","b728":"C1","b729":"C1","b730":"C1","b731":"C2","b732":"C2","b733":"C2","b734":"C1","b735":"C1","b736":"C1","b737":"C1","b738":"C1","b739":"C1","b740":"C2","b741":"C2","b742":"C1","b743":"C1","b744":"C2","b745":"C1","b746":"C1","b747":"C1","b748":"C1","b749":"C1","b750":"C1","b751":"C1","b752":"C1","b753":"C1","b754":"C1","b755":"C1","b756":"C2","b757":"C2","b758":"C2","b759":"C2","b760":"C2","b761":"C2","b762":"C2","b763":"C2","b764":"C2","b765":"C1","b766":"C1","b767":"C1","b768":"C2","b769":"C2","b770":"C2","b771":"C2","b772":"C2","b773":"C2","b774":"C2","b775":"C2","b776":"C2","b777":"C2","b778":"C2","b779":"A2","b780":"A2","b781":"A2","b782":"A2","b783":"A2","b784":"A2","b785":"A2","b786":"A2","b787":"A2","b788":"A2","b789":"A2","b790":"A2","b791":"A2","b792":"A2","b793":"A2","b794":"A2","b795":"A2","b796":"A2","b797":"A2","b798":"A2","b799":"A2","b800":"A2","b801":"A2","b802":"A2","b803":"A2","b804":"A2","b805":"A2","b806":"A2","b807":"A2","b808":"A2","b809":"A2","b810":"A2","b811":"A2","b812":"A2","b813":"A2","b814":"A2","b815":"A2","b816":"A2","b817":"A2","b818":"A2","b819":"A2","b820":"A2","b821":"A2","b822":"A2","b823":"A2","b824":"A2","b825":"A2","b826":"A2","b827":"A2","b828":"A2","b829":"A2","b830":"A2","b831":"A2","b832":"A2","b833":"A2","b834":"A2","b835":"A2","b836":"A2","b837":"A2","b838":"A2","b839":"A2","b840":"A2","b841":"A2","b842":"A2","b843":"A2","b844":"B2","b845":"B2","b846":"B2","b847":"B2","b848":"B2","b849":"B2","b850":"B2","b851":"B2","b852":"B2","b853":"B2","b854":"B2","b855":"B2","b856":"B2","b857":"B2","b858":"B2","b859":"B2","b860":"B2","b861":"B2","b862":"B2","b863":"B2","b864":"B2","b865":"B2","b866":"B2","b867":"C1","b868":"C1","b869":"C1","b870":"C1","b871":"C1","b872":"C1","b873":"C1","b874":"C1","b875":"C1","b876":"C1","b877":"C1","b878":"C1","b879":"C1","b880":"C1","b881":"C1","b882":"C1","b883":"C1","b884":"C1","b885":"C1","b886":"C1","b887":"C1","b888":"C1","b889":"C1","b890":"C2","b891":"C2","b892":"C2","b893":"C2","b894":"C2","b895":"C2","b896":"C2","b897":"C2","b898":"C2","b899":"C2","b900":"C2","b901":"C2","b902":"C2","b903":"C2","b904":"C2","b905":"C2","b906":"C2","b907":"C2","b908":"C2","b909":"C2","b910":"C2","b911":"C2","b912":"C2","b913":"C2","b914":"C2","b915":"C2","b916":"C2","b917":"C2","b918":"C2","b919":"C2","b920":"C2","b921":"C2","b922":"C2","b923":"C2","b924":"C2","b925":"C2","b926":"C2"};
var VLV={"be":"A1","have":"A1","do":"A1","go":"A1","come":"A1","get":"A1","make":"A1","eat":"A1","drink":"A1","see":"A1","say":"A1","speak":"A1","read":"A1","write":"A1","buy":"A1","sleep":"A1","know":"A1","take":"A1","give":"A1","find":"A1","think":"A1","tell":"A1","get up":"A1","have breakfast":"A1","run":"A1","swim":"A1","sit":"A1","meet":"A2","leave":"A2","pay":"A2","send":"A2","spend":"A2","feel":"A2","bring":"A2","teach":"A2","catch":"A2","lose":"A2","win":"A2","begin":"A2","break":"A2","choose":"A2","drive":"A2","fly":"A2","forget":"A2","understand":"A2","sell":"A2","wear":"A2","sing":"A2","hear":"A2","put":"A2","cost":"A2","cut":"A2","let":"A2","become":"B1","keep":"B1","hold":"B1","build":"B1","grow":"B1","fall":"B1","steal":"B1","work":"A1","live":"A1","play":"A1","like":"A1","want":"A1","need":"A1","watch":"A1","listen":"A1","cook":"A1","study":"A1","open":"A1","close":"A1","help":"A1","start":"A1","finish":"A1","wait":"A1","ask":"A1","walk":"A1","talk":"A1","love":"A1","stay":"A1","call":"A2","travel":"A2","visit":"A2","try":"A2","arrive":"A2","move":"A2","decide":"A2","plan":"A2","stop":"A2","enjoy":"A2","hope":"A2","change":"A2","clean":"A2","use":"A2","carry":"A2","answer":"A2","happen":"A2","analyze":"B1","predict":"B1","measure":"B1","share":"B1","deploy":"B1","set up":"B1","lead":"B1","forgive":"B1","hide":"B1","hit":"B1","hurt":"B1","lend":"B1","ride":"B1","throw":"B1","wake up":"B1","shut":"B1","feed":"B1","fight":"B1","hang":"B1","shake":"B1","bite":"B1","seek":"B2","overcome":"B2","withdraw":"B2","arise":"B2","bear":"B2","forbid":"B2","strike":"B2","spread":"B2","undertake":"B2","swear":"B2","improve":"B1","suggest":"B1","prefer":"B1","allow":"B1","avoid":"B1","manage":"B1","explain":"B1","compare":"B1","describe":"B1","expect":"B1","offer":"B1","prepare":"B1","agree":"B1","complain":"B1","remember":"B1","realize":"B1","achieve":"B2","assume":"B2","claim":"B2","encourage":"B2","ensure":"B2","require":"B2","acknowledge":"B2","postpone":"B2","rely":"B2","deny":"B2","schedule":"B1","review":"B1","test":"B1","estimate":"B1","forecast":"B2","assess":"B2","negotiate":"B2","delegate":"B2","prioritize":"B2","implement":"B2","validate":"B2","foresee":"C1","withstand":"C1","override":"C1","uphold":"C1","mislead":"C1","undergo":"C1","oversee":"C1","outgrow":"C1","forgo":"C2","cling":"C2","tread":"C2","weave":"C2","wring":"C2","stride":"C2","abide":"C2","bid":"C2","mitigate":"C1","leverage":"C1","streamline":"C1","undermine":"C1","advocate":"C1","allocate":"C1","anticipate":"C1","clarify":"C1","consolidate":"C1","convey":"C1","endorse":"C1","facilitate":"C1","hinder":"C1","reconcile":"C1","scrutinize":"C1","tackle":"C1","yield":"C1","outdo":"C1","overtake":"C1","withhold":"C1","overhear":"C1","mislay":"C1","overdo":"C1","undo":"C1","forsake":"C1","benchmark":"C1","deprecate":"C1","onboard":"C1","beset":"C2","forswear":"C2","smite":"C2","slay":"C2","strive":"C2","befall":"C2","underlie":"C2","foretell":"C2","forbear":"C2","rend":"C2","shear":"C2","thrive":"C2","exacerbate":"C2","substantiate":"C2","circumvent":"C2","corroborate":"C2","alleviate":"C2","reiterate":"C2","epitomize":"C2","obfuscate":"C2","placate":"C2","relinquish":"C2","galvanize":"C2","extrapolate":"C2","juxtapose":"C2","operationalize":"C2","persuade":"B2","appreciate":"B2","obtain":"B2","emphasize":"B2","justify":"B2","outweigh":"B2","bend":"B2","sew":"B2","swing":"B2","sting":"B2"};
function wLevel(w){var c=String(w.id).charAt(0);return c==='b'?(WLV[w.id]||'B1'):c==='j'?'B1':c==='u'?'B2':null}
function vLevel(v){return VLV[v.inf]||'B1'}
function allWordsRaw(){return BASE.concat([].concat.apply([],JOBS.map(function(j){return JOB_WORDS[j.key]||[]})),IDIOMS)}
function allWords(){return BASE.concat(JOB_WORDS[S.job]||[],typeof IDIOMS!=='undefined'&&unlocked('idioms')?IDIOMS:[],S.custom)}
function byId(id){return allWords().find(function(w){return w.id===id})}
function pool(){if(ui.only){var o=ui.only;return allWords().filter(function(w){return o.indexOf(w.id)>-1})}var p=allWords().filter(function(w){return ui.cat==='All'||w.cat===ui.cat});if(ui.lvf){var f=p.filter(function(w){return wLevel(w)===ui.lvf});if(f.length)p=f}return p}
function lvfBar(){if(ui.only)return '<p class="note">'+tl('Only the words of this unit.')+' <button class="link" data-a="onlyx">'+tl('Practice everything')+'</button></p>';return ui.lvf?'<p class="note">'+tl('Only LV content, for your path goal.').replace('LV',ui.lvf)+' <button class="link" data-a="lvfx">'+tl('Practice everything')+'</button></p>':''}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ac(a){return a?'a-'+a:'a-none'}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
// Streak freezes (from the mystery chest) bridge missed days
function dnum(s){var a=s.split('-');return Math.round(new Date(+a[0],a[1]-1,+a[2]).getTime()/864e5)}
function missed(){return S.lastDay?dnum(fmt(new Date()))-dnum(S.lastDay)-1:99}
function touch(){
  var t=fmt(new Date());
  if(S.lastDay!==t){
    var g=missed(), fz=(S.ch&&S.ch.freeze)||0;
    if(g===0) S.streak++;
    else if(g>0&&g<=fz&&S.streak){S.ch.freeze-=g;S.streak++;setTimeout(function(){toast(tl('❄️ Streak freeze used'))},500)}
    else S.streak=1;
    S.lastDay=t;
  }
}
function shownStreak(){
  var g=missed();
  return (g<=0||(S.streak&&g<=((S.ch&&S.ch.freeze)||0)))?S.streak:0;
}
function speak(text){
  if(S.mute){var now=Date.now();if(now-(speak._t||0)>4000){speak._t=now;toast(tl('Sound is off. Turn it on in Me → Progress.'))}return}
  try{
    var u=new SpeechSynthesisUtterance(text);
    u.lang=voiceLang(); u.rate=voiceRate(); var vv=pickVoice(u.lang); if(vv) u.voice=vv;
    // cancel() right before speak() makes some engines (Chrome on Android) start late: only stop what is actually playing
    if(speechSynthesis.speaking||speechSynthesis.pending) speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }catch(e){}
}
// Faster first playback: wake the speech engine with a silent utterance on the first touch
var ttsWarmed=0;
function ttsWarm(){
  if(ttsWarmed||S.mute) return;
  try{ttsWarmed=1;var u=new SpeechSynthesisUtterance(' ');u.lang=voiceLang();u.volume=0;var vv=pickVoice(u.lang);if(vv)u.voice=vv;speechSynthesis.speak(u)}catch(e){}
}
try{if('speechSynthesis' in window)['pointerdown','touchstart','keydown'].forEach(function(ev){document.addEventListener(ev,ttsWarm,{capture:true,passive:true})})}catch(e){}
var ICON='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

function buildSession(practice){
  var now=Date.now(), p=pool(), due=[], fr=[];
  p.forEach(function(w){
    var g=S.progress[w.id];
    if(!g) fr.push(w.id); else if(g.due<=now) due.push(w.id);
  });
  var q=practice?shuffle(p.map(function(w){return w.id})).slice(0,15):shuffle(due).concat(shuffle(fr).slice(0,8));
  ui.session={queue:q,total:q.length,done:0,practice:!!practice};
  ui.flipped=false;
}
// Mistakes: S.mist[key]={n:times wrong, ok:right answers in a row since}. Keys: mean:id, art:id, gap:id, tr:id, verb:inf|tense|person
var MIST_CLEAR=2;
// Honest progress: S.know[id]={r: checked correct answers (net), pd: days with a correct typed answer EN→DE incl. article}
// Recognized = at least one checked correct answer. Mastered = typed correctly on 2 different days. Flashcards only schedule reviews.
var MASTER_DAYS=2, _selfGrade=false;
function kn(id){S.know=S.know||{};return S.know[id]||(S.know[id]={r:0,pd:[]})}
function isMastered(id){var k=S.know&&S.know[id];return !!(k&&k.pd&&k.pd.length>=MASTER_DAYS)}
function isRecognized(id){var k=S.know&&S.know[id];return !!(k&&(k.r>0||isMastered(id)))}
function recog(id,ok){var k=kn(id);if(ok)k.r++;else k.r=Math.max(0,k.r-1)}
function prodAns(id,ok){
  var k=kn(id);
  if(!ok){k.pd=[];return}
  var d=today(); if(k.pd.indexOf(d)>-1) return;
  var was=isMastered(id); k.pd.push(d); if(k.pd.length>MASTER_DAYS+1) k.pd.shift();
  if(!was&&isMastered(id)){dayRec().l++;var w=byId(id);setTimeout(function(){toast(tl('⭐ Mastered: ')+(w?wordKey(w):tl('a new word')))},400)}
}
function migrateKnow(){
  if(S.knowV) return;
  S.know=S.know||{};
  for(var id in S.progress){var g=S.progress[id];if(g&&g.box>=3&&!(S.know[id]&&S.know[id].r))kn(id).r=1}
  S.knowV=1;
}
migrateKnow();
function mist(key,ok){
  sfx(ok);
  if(ui.tab==='chal'&&!_selfGrade) chCombo(ok);
  if(!_selfGrade){var kk=key.split(':')[0];if(['mean','art','gap','tr','prod'].indexOf(kk)>-1)recog(key.slice(kk.length+1),ok)}
  S.mist=S.mist||{}; var m=S.mist[key];
  if(!ok){ if(!m) m=S.mist[key]={n:0,ok:0}; m.n++; m.ok=0; m.at=Date.now(); }
  else if(m){ m.ok++; if(!_selfGrade) addXp(5); if(m.ok>=MIST_CLEAR){ delete S.mist[key]; if(!_selfGrade){ addXp(10); recovered(key); } } }
  save();
}
// An opportunity taken: the item left the list after MIST_CLEAR right answers in a row
function recovered(key){
  var kind=key.split(':')[0], rest=key.slice(kind.length+1), name='';
  if(kind==='verb') name=rest.split('|')[0]; else if(kind==='conv') name=''; else {var w=byId(rest.split('|')[0]); if(w) name=wordKey(w)}
  dayRec().rc=(dayRec().rc||0)+1;
  setTimeout(function(){toast(tl('🎉 You recovered it! ')+(name?name+' · ':'')+'+10 XP')},500);
}
function mistKeys(kind){return Object.keys(S.mist||{}).filter(function(k){return !kind||k.indexOf(kind+':')===0})}
function grade(good){
  var s=ui.session, id=s.queue.shift();
  _selfGrade=true; mist('mean:'+id,good); _selfGrade=false;
  if(!s.practice){
    var g=S.progress[id]||{box:0,due:0}, was=g.box;
    g.box=good?Math.min(5,g.box+1):0;
    g.due=Date.now()+(good?DAYS[g.box]:0)*864e5;
    S.progress[id]=g;
  }
  if(good) s.done++; else s.queue.push(id);
  tick();
  ui.flipped=false; ui.pop=true;
  render();
}

var FIL='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
// Categories stay folded behind one Filter button so the exercise sits at the top
function chips(){
  var cur=ui.cat===JOB_CAT&&S.job?tl('My job: ')+jobName():catL(ui.cat);
  var fb='<div class="fbar"><button class="fbtn" data-a="fopen" aria-expanded="'+!!ui.fopen+'">'+FIL+tl('Filter')+': <b>'+esc(cur)+'</b> '+(ui.fopen?'▴':'▾')+'</button></div>';
  if(!ui.fopen) return fb;
  return fb+'<div class="chips" role="group" aria-label="Category">'+['All',JOB_CAT].concat(CATS,unlocked('idioms')?['Idioms']:[]).map(function(c){
    var label=c===JOB_CAT&&S.job?tl('My job: ')+jobName():catL(c);
    return '<button class="chip" data-a="cat" data-v="'+c+'" aria-pressed="'+(ui.cat===c)+'">'+esc(label)+'</button>';
  }).join('')+'</div>';
}

function jobGate(){
  if(ui.cat!==JOB_CAT) return '';
  if(!S.job||ui.pickJob){
    return tl('<div class="panel"><h2>Vocabulary for your job</h2><p class="sub">Pick your field to get German words you will use at work. You can change it any time; your progress in each field is kept.</p><div class="seg" role="group" aria-label="Job">')+
      JOBS.map(function(j){return '<button data-a="setjob" data-v="'+j.key+'" aria-pressed="'+(S.job===j.key)+'">'+esc(catL(j.name))+'</button>'}).join('')+
      '</div>'+(S.job?tl('<button class="btn ghost wide" data-a="pickjob">Cancel</button>'):'')+'</div>';
  }
  return null;
}
function fhead(){return (ui.only||ui.planCur?'':chips()+jobMeta())+lvfBar()}
function jobMeta(){
  return ui.cat===JOB_CAT&&S.job?'<div class="meta"><span>'+esc(jobName())+' · '+JOB_WORDS[S.job].length+tl(' words</span><button class="link" data-a="pickjob">Change job</button></div>'):'';
}
function vLearn(){
  var g=jobGate(); if(g) return chips()+g;
  if(!ui.session) buildSession(false);
  var s=ui.session, p=pool(), now=Date.now();
  var dueN=p.filter(function(w){var g=S.progress[w.id];return g&&g.due<=now}).length;
  var newN=p.filter(function(w){return !S.progress[w.id]}).length;
  var h=(ui.planCur||ui.only)?'':chips()+jobMeta();
  h+='<div class="meta"><span>'+dueN+tl(' to review, ')+newN+tl(' new</span><button class="link" data-a="rev">')+(S.reverse?tl('English to German'):tl('German to English'))+'</button></div>';
  if(s.exited){
    return h+tl('<div class="done"><h2>Session ended</h2><p class="sub">')+(s.practice?tl('Practice rounds don’t change your progress.'):tl('Your answers so far are saved. You went through ')+s.done+tl(' of ')+s.total+tl(' words.'))+tl('</p><button class="btn wide" data-a="lresume">Start learning again</button><button class="btn ghost wide" data-a="practice">Practice 15 random words</button></div>');
  }
  if(!s.queue.length){
    return h+planHit(['rev','new'])+(s.unit&&s.total?'<button class="btn wide" data-a="uquiz">'+tl('Practice these words')+'</button>':'')+'<div class="done"><h2>'+(s.total?tl('Session complete'):tl('Nothing to review here'))+'</h2><p class="sub">'+(s.total?(s.practice?tl('Practice rounds don’t change your progress. '):'')+tl('You went through ')+s.total+tl(' words. Flashcards plan your reviews. To make words count as Recognized and Mastered, practise them in Practice, especially Write the word.'):tl('Come back later, pick another category, or practice now.'))+tl('</p><button class="btn wide" data-a="go" data-v="write">Write these words in German</button><button class="btn ghost wide" data-a="practice">Practice 15 random words</button></div>');
  }
  var w=byId(s.queue[0]);
  if(!w){s.queue.shift();return vLearn()}
  var de=(w.art?'<span class="art">'+w.art+'</span> ':'')+esc(w.de), en=esc(w.en);
  var prompt=S.reverse?en:de, answer=S.reverse?de:en;
  var c=(S.reverse&&!ui.flipped)?'a-none':ac(w.art);
  h+=tl('<div class="qtop"><button class="link exit" data-a="lexit">✕ Exit</button></div>')+'<div class="prog"><i style="width:'+(s.total?Math.round(s.done/s.total*100):0)+'%"></i></div>';
  h+='<div class="card '+c+(ui.pop?' pop':'')+'" data-a="flip" tabindex="0" role="button" aria-label="Flip card">';
  h+='<div class="top"><span>'+esc(catL(w.cat))+tl('</span><button class="icon" data-a="say" aria-label="Pronounce">')+ICON+'</button></div>';
  h+='<div class="prompt">'+prompt+'</div>';
  if(!S.reverse) h+=plHtml(w);
  if(ui.flipped){
    h+='<div class="rev"><div class="ans">'+answer+'</div>'+(S.reverse?plHtml(w):'')+ruleHtml(w)+(w.ex?'<div class="exrow"><p class="ex">'+esc(w.ex)+tl('</p><button class="icon" data-a="say" data-ex="1" aria-label="Pronounce sentence">')+ICON+'</button></div><p class="exen">'+esc(w.exEn||'')+'</p>'+exMore(w):'')+'</div>';
  }
  h+='</div>';
  if(!ui.flipped) h+=tl('<button class="btn wide" data-a="flip">Show answer</button>');
  else h+=tl('<div class="row"><button class="btn ghost" data-a="again">Again</button><button class="btn" data-a="good">Got it</button></div>');
  ui.pop=false;
  return h;
}

// Fill the gap: find the word (or its inflected form) in the example sentence and blank it out
function nfold(x){try{return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}catch(e){return x.toLowerCase()}}
function fold(x){return x.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss')}
function gapFor(w){
  if(!w.ex) return null;
  var ex=w.ex, de=w.de.replace(/^to /,'').replace(/[?!.]$/,'').trim();
  if(!de) return null;
  var i=ex.toLowerCase().indexOf(de.toLowerCase());
  if(de.indexOf(' ')>-1){
    if(i<0||de.length>ex.length*0.6) return null;
    return {before:ex.slice(0,i),ans:ex.substr(i,de.length),after:ex.slice(i+de.length)};
  }
  var re=/[A-Za-z’']+/g, m, lo=de.toLowerCase(), stem=lo.length>3?lo.replace(/(e|y)$/,''):lo;
  while((m=re.exec(ex))){
    var t=m[0].toLowerCase();
    if(t===lo||(stem.length>=3&&t.indexOf(stem)===0&&/^(s|es|ies|d|ed|ied|ing|\w?ed|\w?ing)$/.test(t.slice(stem.length))))
      return {before:ex.slice(0,m.index),ans:m[0],after:ex.slice(m.index+m[0].length)};
  }
  return null;
}
// Answer normalizer for every typed exercise: case, umlauts (ä=ae), ß=ss, punctuation, … vs ..., smart quotes and extra spaces don't matter
function expandC(x){return String(x).replace(/[’‘`´]/g,"'").replace(/\bwon't\b/gi,'will not').replace(/\bcan't\b/gi,'can not').replace(/\bcannot\b/gi,'can not').replace(/n't\b/gi,' not').replace(/'m\b/gi,' am').replace(/'re\b/gi,' are').replace(/'ll\b/gi,' will').replace(/'ve\b/gi,' have')}
function norm(x){x=expandC(x);try{x=x.normalize('NFC')}catch(e){}return x.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.,!?…;:¿¡"“”„‚‘’'`´«»()]/g,'').replace(/\s+/g,' ').trim()}
function makeQ(w,mode){
  mode=mode||ui.mode;
  if(mode==='gap') return {mode:mode,w:w,gap:gapFor(w),ans:gapFor(w).ans};
  if(mode==='write') return {mode:mode,w:w,ans:wordKey(w)};
  if(mode==='case') return makeCase(w);
  if(mode==='article') return {mode:mode,w:w,opts:['der','die','das'],ans:w.art,prompt:w.de};
  var all=allWords().filter(function(x){return x.id!==w.id&&x.en!==w.en});
  var same=shuffle(all.filter(function(x){return x.cat===w.cat}));
  var rest=shuffle(all.filter(function(x){return x.cat!==w.cat}));
  var others=same.concat(rest).slice(0,3).map(function(x){return x.en});
  return {mode:'meaning',w:w,opts:shuffle([w.en].concat(others)),ans:w.en,prompt:(w.art?w.art+' ':'')+w.de};
}
function startQuiz(){
  var p=pool();
  if(ui.mode==='article') p=p.filter(function(w){return w.art});
  if(ui.mode==='gap') p=p.filter(function(w){return gapFor(w)});
  if(ui.mode==='case') p=p.filter(caseNoun);
  if(!p.length){ui.msg=ui.mode==='gap'?tl('This category has no example sentences to use. Pick another one.'):tl('This category has no nouns with articles. Pick another one.');return}
  ui.msg='';
  var order=shuffle(p);
  if(ui.mode==='write'){var a=order.filter(function(w){return isRecognized(w.id)&&!isMastered(w.id)}),b=order.filter(function(w){return !isMastered(w.id)&&!isRecognized(w.id)}),c=order.filter(function(w){return isMastered(w.id)});order=a.concat(b,c)}
  ui.quiz={qs:order.slice(0,10).map(function(w){return makeQ(w)}),i:0,score:0,picked:null};
}
function vQuiz(){
  var q=ui.quiz, h='';
  if(q&&q.ch){if(q.i>=q.qs.length) return chDone(q)}
  else {var g=jobGate(); if(g) return chips()+g; h=fhead()}
  if(!q){
    h+=tl('<div class="panel"><h2>Quick quiz</h2><p class="sub">Up to 10 questions from the selected category.</p><div class="seg" role="group" aria-label="Quiz type">');
    h+='<button data-a="mode" data-v="meaning" aria-pressed="'+(ui.mode==='meaning')+'">'+tl('Meanings')+'</button>';
    h+='<button data-a="mode" data-v="gap" aria-pressed="'+(ui.mode==='gap')+tl('">Fill the gap</button>');
    h+='<button data-a="mode" data-v="write" aria-pressed="'+(ui.mode==='write')+tl('">Write the word</button>');
    h+='</div>';
    if(ui.mode==='write') h+='<p class="sub" style="margin:12px 0 0">Ves el significado en español y escribes la palabra en inglés. Así una palabra pasa a <b>Dominada</b>: escríbela bien en '+MASTER_DAYS+' días distintos. Primero salen las palabras que ya reconoces.</p>';if(0) h+=tl('<p class="sub" style="margin:12px 0 0">You see the English meaning and type the German word. Write nouns with their article, for example “der Tisch”. This is how a word becomes <b>Mastered</b>: type it exactly on ')+MASTER_DAYS+tl(' different days. Words you already recognize come first.</p>');
    if(ui.mode==='case') h+=tl('<p class="sub" style="margin:12px 0 0">Pick the right article for the sentence: Nominativ, Akkusativ or Dativ. The rules are in Learn → Rules → Cases.</p>');
    if(ui.mode==='gap') h+='<p class="sub" style="margin:12px 0 0">Escribe la palabra en inglés que falta en la frase.</p>';if(0) h+=tl('<p class="sub" style="margin:12px 0 0">Type the missing German word in the sentence. Umlauts can be typed as ae, oe, ue and ß as ss.</p>');
    h+=tl('<button class="btn wide" data-a="qstart">Start quiz</button>')+(ui.msg?'<p class="note">'+esc(ui.msg)+'</p>':'')+'</div>';
    return h;
  }
  if(q.i>=q.qs.length&&q.review) return h+doneReview(q.score,q.qs.length);
  if(q.i>=q.qs.length){
    return h+tl('<div class="done"><h2>Quiz finished</h2><div class="score">')+q.score+'/'+q.qs.length+'</div><p class="sub">'+(q.score===q.qs.length?tl('Perfect run.'):q.score>=q.qs.length*0.7?tl('Solid. Keep going.'):tl('Review these words in Learn, then try again.'))+tl('</p><button class="btn wide" data-a="qstart">Play again</button><button class="btn ghost wide" data-a="qreset">Change settings</button></div>');
  }
  var cur=q.qs[q.i];
  if(cur.gap) return h+vGap(q,cur);
  if(cur.mode==='write') return h+vWrite(q,cur);
  if(cur.mode==='case') return h+vCase(q,cur);
  h+=tl('<div class="qtop"><button class="link exit" data-a="qexit">✕ Exit</button></div>')+'<div class="prog"><i style="width:'+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Question ')+(q.i+1)+tl(' of ')+q.qs.length+'</p>';
  h+='<p class="qlabel">'+(cur.mode==='article'?tl('Which article goes with this noun?'):tl('What does it mean?'))+'</p>';
  var sayT=(cur.mode==='article'&&q.picked===null)?cur.w.de:(cur.w.art?cur.w.art+' ':'')+cur.w.de;
  h+='<div class="vhead"><div class="qprompt">'+esc(cur.prompt)+'</div><button class="icon" data-a="vsay" data-t="'+esc(sayT)+tl('" aria-label="Pronounce ')+esc(sayT)+'">'+ICON+'</button></div>'+(cur.mode==='article'?'<p class="ghint" style="margin:-4px 0 14px">'+esc(cur.w.en)+'</p>':'')+'<div class="opts">';
  cur.opts.forEach(function(o){
    var cls='opt';
    if(q.picked!==null){ if(o===cur.ans) cls+=' ok'; else if(o===q.picked) cls+=' bad'; }
    h+='<button class="'+cls+'" data-a="qpick" data-v="'+esc(o)+'"'+(q.picked!==null?' disabled':'')+'>'+esc(o)+'</button>';
  });
  h+='</div>';
  if(q.picked!==null) h+=fbk(q.picked===cur.ans,cur.mode==='article'?cur.ans+' '+cur.w.de:cur.ans);
  if(q.picked!==null&&cur.mode==='article') h+=ruleHtml(cur.w)+(q.picked!==cur.ans?ruleLink('go','rules','details.rule.a-'+cur.w.art):'');
  if(q.picked!==null) h+='<button class="btn wide" data-a="qnext">'+(q.i+1>=q.qs.length?tl('See score'):tl('Next question'))+'</button>';
  return h;
}

function vWrite(q,cur){
  var w=cur.w, done=q.picked!==null, r=done?q.res:null;
  var h=tl('<div class="qtop"><button class="link exit" data-a="qexit">✕ Exit</button></div><div class="prog"><i style="width:')+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Question ')+(q.i+1)+tl(' of ')+q.qs.length+tl('</p><p class="qlabel">Write it in German')+''+'</p>';
  h+='<div class="qprompt">'+esc(w.en)+'</div><p class="ghint" style="margin:-2px 0 12px">'+esc(catL(w.cat))+'</p>';
  if(!done){
    h+='<div class="bar"><input id="w-in" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="'+'palabra en inglés'+tl('" aria-label="German word"><button class="btn small" data-a="wcheck">Check</button></div>');
    h+=tl('<button class="link" data-a="wskip">I don’t know</button>');
  } else {
    h+='<div class="gres '+ac(w.art)+'"><p><b>'+(r.ok?(r.typo?tl('Correct, with a small typo. Type it exactly to count toward Mastered.'):tl('Correct!')):(q.picked?(r.note||tl('Not quite.'))+tl(' You wrote “')+esc(q.picked)+'”.':tl('Here is the answer.')))+'</b></p>'+
      '<div class="exrow" style="margin-top:4px"><p class="trs"><b>'+esc(wordKey(w))+'</b></p><button class="icon" data-a="vsay" data-t="'+esc(wordKey(w))+tl('" aria-label="Pronounce">')+ICON+'</button></div>'+plHtml(w,'pl small')+ruleHtml(w)+(w.art&&!r.ok&&q.picked&&norm(q.picked).split(' ')[0]!==norm(w.art)?ruleLink('go','rules','details.rule.a-'+w.art):'')+'</div>';
    h+='<button class="btn wide" data-a="qnext">'+(q.i+1>=q.qs.length?tl('See score'):tl('Next question'))+'</button>';
  }
  return h;
}
function vCase(q,cur){
  var done=q.picked!==null, parts=cur.sent.split('___');
  var h=tl('<div class="qtop"><button class="link exit" data-a="qexit">✕ Exit</button></div><div class="prog"><i style="width:')+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Question ')+(q.i+1)+tl(' of ')+q.qs.length+tl('</p><p class="qlabel">Which article fits?</p>');
  h+='<p class="gaps">'+esc(parts[0])+(done?'<b class="gapw '+(q.picked===cur.ans?'gok':'gbad')+'">'+esc(cur.ans)+'</b>':'<span class="gapb">___</span>')+esc(parts[1])+'</p>';
  h+='<p class="ghint"><span class="art '+ac(cur.w.art)+'">'+cur.w.art+'</span> '+esc(cur.w.de)+' = '+esc(cur.w.en)+'</p><div class="opts">';
  cur.opts.forEach(function(o){var cls='opt';if(done){if(o===cur.ans)cls+=' ok';else if(o===q.picked)cls+=' bad'}h+='<button class="'+cls+'" data-a="qpick" data-v="'+esc(o)+'"'+(done?' disabled':'')+'>'+esc(o)+'</button>'});
  h+='</div>';
  if(done){
    var full=parts[0]+cur.ans+parts[1];
    h+='<div class="gres '+ac(cur.w.art)+'" style="margin-top:12px"><p><b>'+CASE_NAME[cur.cs]+'</b></p><p>'+esc(cur.why)+'</p><div class="exrow"><p class="ex">'+esc(full)+'</p><button class="icon" data-a="vsay" data-t="'+esc(full)+tl('" aria-label="Pronounce sentence">')+ICON+'</button></div>'+(q.picked!==cur.ans?ruleLink('go','rules','#rf-cases'):'')+'</div>';
    h+='<button class="btn wide" data-a="qnext">'+(q.i+1>=q.qs.length?tl('See score'):tl('Next question'))+'</button>';
  }
  return h;
}
function vGap(q,cur){
  var w=cur.w, g=cur.gap, done=q.picked!==null, ok=done&&norm(q.picked)===norm(g.ans);
  var h=tl('<div class="qtop"><button class="link exit" data-a="qexit">✕ Exit</button></div>')+'<div class="prog"><i style="width:'+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Question ')+(q.i+1)+tl(' of ')+q.qs.length+'</p>';
  h+=tl('<p class="qlabel">Fill the gap</p>');
  var blank=done?'<b class="gapw '+(ok?'gok':'gbad')+'">'+esc(g.ans)+'</b>':'<span class="gapb">'+esc(g.ans.charAt(0))+'<span aria-hidden="true">'+'_'.repeat(Math.max(2,g.ans.length-1))+'</span></span>';
  h+='<p class="gaps">'+esc(g.before)+blank+esc(g.after)+'</p>';
  h+='<p class="exen">'+esc(w.exEn||'')+'</p>';
  h+=tl('<p class="ghint">Missing word: <b>')+esc(w.en)+tl('</b> · starts with <b>')+esc(g.ans.charAt(0))+'</b>, '+g.ans.length+' letras</p>';
  if(!done){
    h+=tl('<div class="bar"><input id="gap-in" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Type the word" aria-label="Missing word"><button class="btn small" data-a="gcheck">Check</button></div>');
    h+=tl('<button class="link" data-a="gskip">I don’t know</button>');
  } else {
    h+='<div class="gres '+ac(w.art)+'"><p><b>'+(ok?tl('Correct!'):(q.picked?tl('Not quite. You wrote “')+esc(q.picked)+'”.':tl('Here is the answer.')))+'</b></p>'+
      '<p>'+(w.art?'<span class="art">'+w.art+'</span> ':'')+esc(w.de)+' = '+esc(w.en)+(w.art&&fold(g.ans)!==fold(w.de)?tl(' <span class="exen">(in this sentence: ')+esc(g.ans)+')</span>':'')+'</p>'+plHtml(w,'pl small')+
      '<div class="exrow"><p class="ex">'+esc(w.ex)+'</p><button class="icon" data-a="say" data-id="'+w.id+(w.sx?'" data-sx="'+w.sx:'')+tl('" data-ex="1" aria-label="Pronounce sentence">')+ICON+'</button></div></div>';
    h+='<button class="btn wide" data-a="qnext">'+(q.i+1>=q.qs.length?tl('See score'):tl('Next question'))+'</button>';
  }
  return h;
}
// Translate: English sentence -> type German. Checked word by word against the example sentence.
function toks(x){return expandC(x).split(/\s+/).map(function(t){return {raw:t,n:norm(t)}}).filter(function(t){return t.n})}
function lev(a,b){
  if(Math.abs(a.length-b.length)>1) return 2;
  var d=[],i,j;for(i=0;i<=a.length;i++){d[i]=[i]}for(j=1;j<=b.length;j++)d[0][j]=j;
  for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length];
}
function same(a,b){return a===b?2:(a.length>=4&&lev(a,b)<=1?1:0)}
function checkTrans(user,target){
  var u=toks(user), t=toks(target), n=t.length, m=u.length, L=[], i, j;
  for(i=0;i<=n;i++){L[i]=[];for(j=0;j<=m;j++)L[i][j]=0}
  for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)
    L[i][j]=same(t[i].n,u[j].n)?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  var tm=t.map(function(){return 'miss'}), um=u.map(function(){return 'extra'}), tp=[];
  i=0;j=0;
  while(i<n&&j<m){
    var s=same(t[i].n,u[j].n);
    if(s&&L[i][j]===L[i+1][j+1]+1){tm[i]=um[j]=s===2?'ok':'near';tp[i]=j;i++;j++}
    else if(L[i+1][j]>=L[i][j+1]) i++; else j++;
  }
  var ok=tm.filter(function(x){return x==='ok'}).length, near=tm.filter(function(x){return x==='near'}).length;
  var extra=um.filter(function(x){return x==='extra'}).length;
  var pct=Math.max(0,(ok+near*0.5-extra*0.5)/n);
  return {t:t,u:u,tm:tm,um:um,tp:tp,pct:pct,perfect:ok===n&&extra===0&&m===n};
}
// Sentences: write, build from word tiles, or say out loud. Uses each word's example sentence, up to your level.
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
var MIC='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function trm(){return ui.trmo||S.trm||'type'}
function srOk(){return !!SR&&!ui.srOff}
// Seen items: S.seen[key]=order number of the last time it was asked. Unseen first, then the oldest.
function seenMark(k){S.seen=S.seen||{};S.seenN=(S.seenN||0)+1;S.seen[k]=S.seenN}
function freshFirst(a,kf){var m=S.seen||{};a=shuffle(a);return a.filter(function(x){return !m[kf(x)]}).concat(a.filter(function(x){return m[kf(x)]}).sort(function(x,y){return m[kf(x)]-m[kf(y)]}))}
function trKey(w){return 'tr:'+w.id+(w.sx?'.'+w.sx:'')}
// Extra example sentences per word (EXS), so the same word comes back in new sentences
var EXS={"b0":[["Hello, is anybody home?","Hola, ¿hay alguien en casa?"],["Say hello to your sister for me.","Saluda a tu hermana de mi parte."]],"b1":[["Thank you for the lovely dinner.","Gracias por la cena tan rica."],["Thank you, that’s very kind of you.","Gracias, es muy amable de tu parte."]],"b2":[["Please sit down.","Siéntese, por favor."],["Can you help me, please?","¿Me puedes ayudar, por favor?"]],"b3":[["Excuse me, is this seat free?","Disculpe, ¿está libre este asiento?"],["Excuse me, what time is it?","Disculpe, ¿qué hora es?"]],"b4":[["I’m sorry, I forgot your birthday.","Lo siento, olvidé tu cumpleaños."],["Sorry, can you repeat that?","Perdón, ¿puedes repetir eso?"]],"b5":[["Yes, I’m ready.","Sí, estoy listo."],["Yes, that’s right.","Sí, es correcto."]],"b6":[["No, I don’t have a car.","No, no tengo auto."],["No problem at all.","No hay ningún problema."]],"b7":[["Good morning! Did you sleep well?","¡Buenos días! ¿Dormiste bien?"],["Good morning, everyone.","Buenos días a todos."]],"b8":[["Good night, see you tomorrow.","Buenas noches, nos vemos mañana."],["Say good night to your dad.","Dale las buenas noches a tu papá."]],"b9":[["Goodbye and thanks for everything.","Adiós y gracias por todo."],["We said goodbye at the airport.","Nos despedimos en el aeropuerto."]],"b10":[["I don’t understand this word.","No entiendo esta palabra."],["I don’t understand why he’s angry.","No entiendo por qué está enojado."]],"b11":[["You’re welcome, it was no problem.","De nada, no fue ningún problema."],["You’re always welcome here.","Aquí siempre eres bienvenido."]],"b12":[["How are you today?","¿Cómo estás hoy?"],["How are you feeling?","¿Cómo te sientes?"]],"b13":[["Everything is fine.","Todo está bien."],["The weather is fine today.","Hoy hace buen tiempo."]],"b14":[["It was nice to meet you.","Fue un gusto conocerte."],["Nice to meet you too.","Igualmente, mucho gusto."]],"b15":[["See you later at the office.","Nos vemos más tarde en la oficina."],["OK, see you later!","¡Bueno, nos vemos!"]],"b16":[["My name is Luis.","Me llamo Luis."],["I forgot her name.","Olvidé su nombre."]],"b17":[["That’s a good question.","Es una buena pregunta."],["Do you have any questions?","¿Tienen alguna pregunta?"]],"b18":[["Please answer the question.","Responde la pregunta, por favor."],["I’m still waiting for an answer.","Todavía estoy esperando una respuesta."]],"b19":[["I learn ten new words every day.","Aprendo diez palabras nuevas cada día."],["How do you spell this word?","¿Cómo se escribe esta palabra?"]],"b20":[["How many languages do you speak?","¿Cuántos idiomas hablas?"],["Spanish is my first language.","El español es mi lengua materna."]],"b21":[["Thanks for your help.","Gracias por tu ayuda."],["Can I help you?","¿Le puedo ayudar?"]],"b22":[["Maybe it will rain later.","Quizás llueva más tarde."],["Maybe you’re right.","Quizás tienes razón."]],"b23":[["Of course I remember you!","¡Claro que me acuerdo de ti!"],["“Can I sit here?” “Of course.”","«¿Me puedo sentar aquí?» «Claro.»"]],"b24":[["I lost my keys again.","Perdí las llaves otra vez."],["Let’s try again.","Intentémoslo de nuevo."]],"b25":[["Drive slowly, the road is wet.","Maneja despacio, el camino está mojado."],["He walks slowly because his leg hurts.","Camina despacio porque le duele la pierna."]],"b26":[["The bread is still warm.","El pan todavía está caliente."],["Can you buy some bread on the way home?","¿Puedes comprar pan de camino a casa?"]],"b27":[["I’d like a cheese sandwich.","Quisiera un sándwich de queso."],["We need cheese for the pizza.","Necesitamos queso para la pizza."]],"b28":[["The water is too cold to swim.","El agua está demasiado fría para nadar."],["Drink more water.","Toma más agua."]],"b29":[["This apple is very sweet.","Esta manzana es muy dulce."],["We have apples and bananas.","Tenemos manzanas y plátanos."]],"b30":[["We need milk and eggs.","Necesitamos leche y huevos."],["I’m going to buy some milk.","Voy a comprar leche."]],"b31":[["Let’s get a coffee.","Vamos por un café."],["This coffee is too strong.","Este café está muy cargado."]],"b32":[["I drink green tea in the afternoon.","Tomo té verde en la tarde."],["The tea is still too hot.","El té todavía está muy caliente."]],"b33":[["My mother makes great chicken soup.","Mi mamá hace una sopa de pollo buenísima."],["I eat soup when I’m sick.","Como sopa cuando estoy enfermo."]],"b34":[["The meat is a little dry.","La carne está un poco seca."],["Do you eat meat or fish?","¿Comes carne o pescado?"]],"b35":[["The fish is very fresh.","El pescado está muy fresco."],["He caught a big fish.","Pescó un pez grande."]],"b36":[["We’re having chicken and rice.","Comemos pollo con arroz."],["The chicken needs more salt.","Al pollo le falta sal."]],"b37":[["The rice is ready.","El arroz está listo."],["I cook rice twice a week.","Cocino arroz dos veces por semana."]],"b38":[["How do you like your eggs?","¿Cómo te gustan los huevos?"],["We need six eggs for the cake.","Necesitamos seis huevos para el pastel."]],"b39":[["Do you take sugar in your coffee?","¿Le pones azúcar al café?"],["Too much sugar is bad for your teeth.","Demasiada azúcar es mala para los dientes."]],"b40":[["The soup needs more salt.","A la sopa le falta sal."],["Don’t add salt, it’s already salty.","No le pongas sal, ya está salado."]],"b41":[["I’m making mashed potatoes.","Estoy haciendo puré de papas."],["Peel the potatoes, please.","Pela las papas, por favor."]],"b42":[["I buy vegetables at the market.","Compro verduras en el mercado."],["My kids don’t like vegetables.","A mis hijos no les gustan las verduras."]],"b43":[["Fruit is good for you.","La fruta es buena para la salud."],["There’s fruit in the kitchen.","Hay fruta en la cocina."]],"b44":[["I don’t have time for breakfast.","No tengo tiempo para desayunar."],["What do you eat for breakfast?","¿Qué comes al desayuno?"]],"b45":[["I have lunch at one.","Almuerzo a la una."],["What did you have for lunch?","¿Qué almorzaste?"]],"b46":[["Dinner is ready!","¡La cena está lista!"],["Let’s go out for dinner tonight.","Salgamos a cenar esta noche."]],"b47":[["I’ll pay the bill.","Yo pago la cuenta."],["The bill is too high.","La cuenta es demasiado alta."]],"b48":[["The menu is also in Spanish.","La carta también está en español."],["What’s on the menu today?","¿Qué hay en el menú hoy?"]],"b49":[["The food was delicious, thank you.","La comida estuvo deliciosa, gracias."],["This soup smells delicious.","Esta sopa huele delicioso."]],"b50":[["Are you hungry?","¿Tienes hambre?"],["I’m not hungry yet.","Todavía no tengo hambre."]],"b51":[["I’m thirsty, can I have some water?","Tengo sed, ¿me das agua?"],["Running makes me thirsty.","Correr me da sed."]],"b52":[["I drink orange juice every morning.","Tomo jugo de naranja todas las mañanas."],["The orange juice is fresh.","El jugo de naranja es natural."]],"b53":[["Let’s have a beer after work.","Tomemos una cerveza después del trabajo."],["The beer is very cold.","La cerveza está muy fría."]],"b54":[["Chile makes very good wine.","Chile produce muy buen vino."],["Would you like a glass of wine?","¿Quieres una copa de vino?"]],"b55":[["Who wants a piece of cake?","¿Quién quiere un pedazo de pastel?"],["We bought a cake for her birthday.","Compramos un pastel para su cumpleaños."]],"b56":[["They’re building a new house.","Están construyendo una casa nueva."],["Come to my house on Saturday.","Ven a mi casa el sábado."]],"b57":[["The apartment has two bedrooms.","El departamento tiene dos dormitorios."],["We’re looking for a bigger apartment.","Buscamos un departamento más grande."]],"b58":[["Someone is at the door.","Hay alguien en la puerta."],["Don’t forget to lock the door.","No olvides cerrar la puerta con llave."]],"b59":[["Can you close the window, please?","¿Puedes cerrar la ventana, por favor?"],["I can see the sea from my window.","Veo el mar desde mi ventana."]],"b60":[["We need a bigger table.","Necesitamos una mesa más grande."],["Can you set the table?","¿Puedes poner la mesa?"]],"b61":[["Please take a chair.","Toma una silla, por favor."],["There are four chairs in the kitchen.","Hay cuatro sillas en la cocina."]],"b62":[["The kitchen is very small.","La cocina es muy pequeña."],["Dad is cooking in the kitchen.","Papá está cocinando en la cocina."]],"b63":[["The bedroom has a big window.","El dormitorio tiene una ventana grande."],["The kids share a bedroom.","Los niños comparten dormitorio."]],"b64":[["The bathroom is next to the kitchen.","El baño está al lado de la cocina."],["Someone is in the bathroom.","Hay alguien en el baño."]],"b65":[["The bed is too soft.","La cama es demasiado blanda."],["The children are already in bed.","Los niños ya están en la cama."]],"b66":[["Where did you put the car key?","¿Dónde dejaste la llave del auto?"],["I have a key to the office.","Tengo una llave de la oficina."]],"b67":[["The lamp is next to the bed.","La lámpara está al lado de la cama."],["We bought a new lamp for the living room.","Compramos una lámpara nueva para el living."]],"b68":[["I’d like a room for two nights.","Quisiera una habitación por dos noches."],["Clean your room!","¡Ordena tu pieza!"]],"b69":[["The living room is very bright.","La sala es muy luminosa."],["We have a big sofa in the living room.","Tenemos un sofá grande en la sala."]],"b70":[["The bathroom floor is wet.","El piso del baño está mojado."],["We live on the third floor.","Vivimos en el tercer piso."]],"b71":[["We painted the walls white.","Pintamos las paredes de blanco."],["The clock is on the wall.","El reloj está en la pared."]],"b72":[["There’s nothing in the fridge.","No hay nada en el refrigerador."],["Put the butter back in the fridge.","Vuelve a poner la mantequilla en el refrigerador."]],"b73":[["The shower is broken.","La ducha está descompuesta."],["I sing in the shower.","Canto en la ducha."]],"b74":[["He fell down the stairs.","Se cayó por la escalera."],["The stairs are very steep.","La escalera es muy empinada."]],"b75":[["We grow tomatoes in the garden.","Cultivamos tomates en el jardín."],["The house has a small garden.","La casa tiene un jardín pequeño."]],"b76":[["I pay the rent on the first of the month.","Pago el arriendo el primero de cada mes."],["How much is the rent?","¿Cuánto es el arriendo?"]],"b77":[["Our neighbors have a dog.","Nuestros vecinos tienen un perro."],["The neighbors are having a party.","Los vecinos están de fiesta."]],"b78":[["Sit on the couch, please.","Siéntate en el sofá, por favor."],["I fell asleep on the couch.","Me quedé dormido en el sofá."]],"b79":[["The towels are in the bathroom.","Las toallas están en el baño."],["Don’t forget your beach towel.","No olvides tu toalla de playa."]],"b80":[["I go to work by train.","Voy al trabajo en tren."],["The train is very crowded.","El tren está muy lleno."]],"b81":[["I’ll meet you at the station.","Te veo en la estación."],["How far is the bus station?","¿A qué distancia está el terminal de buses?"]],"b82":[["How much is a ticket to the city?","¿Cuánto cuesta un boleto al centro?"],["I bought the tickets online.","Compré los boletos por internet."]],"b83":[["The airport is very big.","El aeropuerto es muy grande."],["I’ll pick you up at the airport.","Te paso a buscar al aeropuerto."]],"b84":[["The plane lands at ten.","El avión aterriza a las diez."],["I can’t sleep on a plane.","No puedo dormir en el avión."]],"b85":[["The hotel has a pool.","El hotel tiene piscina."],["We stayed at a cheap hotel.","Nos quedamos en un hotel barato."]],"b86":[["I need to pack my suitcase.","Tengo que hacer la maleta."],["My suitcase didn’t arrive.","Mi maleta no llegó."]],"b87":[["My passport expires next year.","Mi pasaporte vence el próximo año."],["Can I see your passport, please?","¿Me muestra su pasaporte, por favor?"]],"b88":[["The bus is late again.","El bus viene atrasado otra vez."],["Which bus goes to the center?","¿Qué bus va al centro?"]],"b89":[["We went there by car.","Fuimos en auto."],["My car is in the garage.","Mi auto está en el taller."]],"b90":[["Someone stole my bike.","Alguien me robó la bicicleta."],["Can you ride a bike?","¿Sabes andar en bicicleta?"]],"b91":[["Look at the map.","Mira el mapa."],["I use the map on my phone.","Uso el mapa del celular."]],"b92":[["We’re planning a trip to Peru.","Estamos planeando un viaje a Perú."],["Have a good trip!","¡Buen viaje!"]],"b93":[["I need a vacation.","Necesito vacaciones."],["Where did you go on vacation?","¿Adónde fuiste de vacaciones?"]],"b94":[["The beach is very crowded today.","La playa está muy llena hoy."],["We walked along the beach.","Caminamos por la playa."]],"b95":[["The bank is on the left.","El banco está a la izquierda."],["I write with my left hand.","Escribo con la mano izquierda."]],"b96":[["Turn right at the corner.","Dobla a la derecha en la esquina."],["The office is the second door on the right.","La oficina es la segunda puerta a la derecha."]],"b97":[["Walk straight ahead for two blocks.","Camina derecho dos cuadras."],["The station is straight ahead.","La estación está todo derecho."]],"b98":[["I’d like to make a reservation.","Quisiera hacer una reserva."],["Do you have a reservation?","¿Tiene reserva?"]],"b99":[["Sorry for the delay.","Perdón por el retraso."],["The flight has a two-hour delay.","El vuelo tiene dos horas de retraso."]],"b100":[["The train to Oxford is on platform 5.","El tren a Oxford está en el andén 5."],["Wait for me on the platform.","Espérame en el andén."]],"b101":[["You can take one piece of luggage.","Puede llevar una pieza de equipaje."],["My luggage is too heavy.","Mi equipaje es demasiado pesado."]],"b102":[["She studied abroad for a year.","Estudió en el extranjero durante un año."],["Have you ever lived abroad?","¿Alguna vez has vivido en el extranjero?"]],"b103":[["The flight was very long.","El vuelo fue muy largo."],["I booked a cheap flight to Madrid.","Reservé un vuelo barato a Madrid."]],"b104":[["I have a big family.","Tengo una familia grande."],["I spend Christmas with my family.","Paso la Navidad con mi familia."]],"b105":[["My mother calls me every Sunday.","Mi mamá me llama todos los domingos."],["She’s a mother of three.","Es madre de tres hijos."]],"b106":[["My father taught me to cook.","Mi papá me enseñó a cocinar."],["His father is a doctor.","Su padre es médico."]],"b107":[["My brother lives in Santiago.","Mi hermano vive en Santiago."],["Do you have any brothers or sisters?","¿Tienes hermanos?"]],"b108":[["My sister is getting married.","Mi hermana se va a casar."],["I share a room with my sister.","Comparto la pieza con mi hermana."]],"b109":[["My son is learning to swim.","Mi hijo está aprendiendo a nadar."],["They have a son and a daughter.","Tienen un hijo y una hija."]],"b110":[["Her daughter is a nurse.","Su hija es enfermera."],["My daughter starts school in March.","Mi hija entra al colegio en marzo."]],"b111":[["Every child needs love.","Todo niño necesita amor."],["I lived in Spain as a child.","De niño viví en España."]],"b112":[["The children are playing outside.","Los niños están jugando afuera."],["We have three children.","Tenemos tres hijos."]],"b113":[["I’m going out with friends tonight.","Esta noche salgo con amigos."],["He’s a friend from work.","Es un amigo del trabajo."]],"b114":[["The man at the door wants to talk to you.","El hombre de la puerta quiere hablar contigo."],["He’s a very kind man.","Es un hombre muy amable."]],"b115":[["That woman is my teacher.","Esa mujer es mi profesora."],["A woman asked me for directions.","Una mujer me preguntó cómo llegar."]],"b116":[["People here are very friendly.","La gente aquí es muy amable."],["How many people are coming?","¿Cuántas personas vienen?"]],"b117":[["Her husband cooks every day.","Su esposo cocina todos los días."],["This is my husband, Mark.","Él es mi esposo, Mark."]],"b118":[["His wife is a lawyer.","Su esposa es abogada."],["I met my wife at university.","Conocí a mi esposa en la universidad."]],"b119":[["I call my parents every week.","Llamo a mis padres todas las semanas."],["My parents live near the sea.","Mis padres viven cerca del mar."]],"b120":[["The boy is ten years old.","El niño tiene diez años."],["There are twelve boys in the class.","Hay doce niños en el curso."]],"b121":[["The girl is reading a book.","La niña está leyendo un libro."],["That little girl is my niece.","Esa niñita es mi sobrina."]],"b122":[["The baby is sleeping now.","La guagua está durmiendo ahora."],["They just had a baby.","Acaban de tener un bebé."]],"b123":[["She’s going to Paris with her boyfriend.","Se va a París con su novio."],["Do you have a boyfriend?","¿Tienes novio?"]],"b124":[["His girlfriend lives in London.","Su novia vive en Londres."],["I bought flowers for my girlfriend.","Le compré flores a mi novia."]],"b125":[["My grandmother makes the best bread.","Mi abuela hace el mejor pan."],["I visit my grandmother on Sundays.","Visito a mi abuela los domingos."]],"b126":[["My grandfather was a farmer.","Mi abuelo era agricultor."],["My grandfather still drives.","Mi abuelo todavía maneja."]],"b127":[["I have lots of cousins.","Tengo muchos primos."],["My cousin is getting married in May.","Mi primo se casa en mayo."]],"b128":[["He shook his head.","Negó con la cabeza."],["Wear a hat on your head, it’s cold.","Ponte un gorro en la cabeza, hace frío."]],"b129":[["Close your eyes.","Cierra los ojos."],["My eyes are tired from the screen.","Tengo los ojos cansados de la pantalla."]],"b130":[["I can’t hear well in my left ear.","No escucho bien del oído izquierdo."],["The dog has long ears.","El perro tiene orejas largas."]],"b131":[["My nose is running.","Me gotea la nariz."],["Breathe through your nose.","Respira por la nariz."]],"b132":[["Don’t talk with your mouth full.","No hables con la boca llena."],["The baby put the toy in her mouth.","La bebé se metió el juguete a la boca."]],"b133":[["Raise your hand if you know the answer.","Levanta la mano si sabes la respuesta."],["Can you give me a hand?","¿Me echas una mano?"]],"b134":[["She took my arm.","Me tomó del brazo."],["My arms are tired from swimming.","Tengo los brazos cansados de nadar."]],"b135":[["He broke his leg skiing.","Se quebró la pierna esquiando."],["The table has three legs.","La mesa tiene tres patas."]],"b136":[["I hurt my foot playing soccer.","Me lastimé el pie jugando fútbol."],["We went on foot.","Fuimos a pie."]],"b137":[["Take your feet off the table!","¡Saca los pies de la mesa!"],["My feet hurt after the walk.","Me duelen los pies después de la caminata."]],"b138":[["I need a haircut.","Necesito cortarme el pelo."],["He has short black hair.","Tiene el pelo corto y negro."]],"b139":[["I have a bad tooth.","Tengo una muela mala."],["The baby has her first tooth.","La guagua tiene su primer diente."]],"b140":[["Lie on your back.","Acuéstate de espaldas."],["I’ll be back in five minutes.","Vuelvo en cinco minutos."]],"b141":[["My stomach hurts.","Me duele el estómago."],["Don’t swim on a full stomach.","No nades con el estómago lleno."]],"b142":[["My heart is beating fast.","El corazón me late rápido."],["She has a big heart.","Tiene un gran corazón."]],"b143":[["I’ll never forget her face.","Nunca olvidaré su cara."],["Why the long face?","¿Por qué esa cara larga?"]],"b144":[["She wears a ring on her finger.","Lleva un anillo en el dedo."],["Don’t point your finger.","No apuntes con el dedo."]],"b145":[["She’s sick in bed.","Está enferma en cama."],["I feel sick.","Me siento mal."]],"b146":[["The doctor says I need to rest.","El médico dice que necesito descansar."],["I have a doctor’s appointment at four.","Tengo hora al médico a las cuatro."]],"b147":[["Did you take your medicine?","¿Tomaste tu remedio?"],["This medicine makes me sleepy.","Este remedio me da sueño."]],"b148":[["I have a high fever.","Tengo fiebre alta."],["Her fever went down.","Le bajó la fiebre."]],"b149":[["Drink tea for your cold.","Toma té para el resfriado."],["I caught a cold last week.","Me resfrié la semana pasada."]],"b150":[["This shirt is too small.","Esta camisa es demasiado chica."],["He’s wearing a blue shirt.","Lleva una camisa azul."]],"b151":[["I bought a T-shirt at the concert.","Compré una polera en el concierto."],["Wear a T-shirt, it’s hot.","Ponte una polera, hace calor."]],"b152":[["I need new pants for work.","Necesito pantalones nuevos para el trabajo."],["These pants don’t fit me.","Estos pantalones no me quedan."]],"b153":[["These jeans are too tight.","Estos jeans son demasiado apretados."],["You can wear jeans to the party.","Puedes ir con jeans a la fiesta."]],"b154":[["She bought a dress for the wedding.","Compró un vestido para la boda."],["That dress looks great on you.","Ese vestido te queda genial."]],"b155":[["She’s wearing a black skirt.","Lleva una falda negra."],["Do you like this skirt?","¿Te gusta esta falda?"]],"b156":[["These shoes hurt my feet.","Estos zapatos me aprietan."],["I need running shoes.","Necesito zapatillas para correr."]],"b157":[["Where’s my jacket?","¿Dónde está mi chaqueta?"],["This jacket is waterproof.","Esta chaqueta es impermeable."]],"b158":[["Hang your coat here.","Cuelga tu abrigo aquí."],["Put on your coat, it’s freezing.","Ponte el abrigo, hace un frío tremendo."]],"b159":[["I lost my hat on the bus.","Perdí mi sombrero en el bus."],["Wear a hat in the sun.","Usa sombrero al sol."]],"b160":[["I need clean socks.","Necesito calcetines limpios."],["These socks are very warm.","Estos calcetines son muy abrigados."]],"b161":[["My bag is very heavy.","Mi bolso es muy pesado."],["Do you need a bag?","¿Necesita bolsa?"]],"b162":[["Where are my glasses?","¿Dónde están mis lentes?"],["She wears glasses to drive.","Usa lentes para manejar."]],"b163":[["I’m wearing a sweater today.","Hoy llevo un suéter."],["My grandmother knitted this sweater.","Mi abuela tejió este suéter."]],"b164":[["Do you have this in a bigger size?","¿Tiene esto en una talla más grande?"],["What size shoes do you wear?","¿Qué número de zapatos usas?"]],"b165":[["Where can I try on this dress?","¿Dónde me puedo probar este vestido?"],["Try on the blue one.","Pruébate el azul."]],"b166":[["What are you wearing to the party?","¿Qué te vas a poner para la fiesta?"],["She always wears red.","Siempre se viste de rojo."]],"b167":[["I left my umbrella at the office.","Dejé el paraguas en la oficina."],["Can I borrow your umbrella?","¿Me prestas tu paraguas?"]],"b168":[["It was a long day.","Fue un día largo."],["I study English every day.","Estudio inglés todos los días."]],"b169":[["See you next week.","Nos vemos la próxima semana."],["I go swimming twice a week.","Voy a nadar dos veces por semana."]],"b170":[["We’re moving next month.","Nos mudamos el próximo mes."],["I pay the bills every month.","Pago las cuentas cada mes."]],"b171":[["Happy New Year!","¡Feliz año nuevo!"],["I visit Chile every year.","Visito Chile todos los años."]],"b172":[["What day is it today?","¿Qué día es hoy?"],["I’m not working today.","Hoy no trabajo."]],"b173":[["I’ll call you tomorrow.","Te llamo mañana."],["Tomorrow is a holiday.","Mañana es feriado."]],"b174":[["I saw her yesterday.","La vi ayer."],["Yesterday it rained all day.","Ayer llovió todo el día."]],"b175":[["I have a meeting tomorrow morning.","Tengo una reunión mañana en la mañana."],["Good morning, how can I help you?","Buenos días, ¿en qué le puedo ayudar?"]],"b176":[["I’ll call you in the afternoon.","Te llamo en la tarde."],["We had a lazy Sunday afternoon.","Tuvimos una tarde de domingo tranquila."]],"b177":[["What are you doing this evening?","¿Qué haces esta noche?"],["Good evening, ladies and gentlemen.","Buenas noches, señoras y señores."]],"b178":[["We stayed up all night.","Nos quedamos despiertos toda la noche."],["It’s cold at night.","Hace frío en la noche."]],"b179":[["I’ll be there in an hour.","Llego en una hora."],["I work eight hours a day.","Trabajo ocho horas al día."]],"b180":[["The bus comes in five minutes.","El bus pasa en cinco minutos."],["Do you have a minute?","¿Tienes un minuto?"]],"b181":[["The shop is closed on Monday.","La tienda está cerrada el lunes."],["I hate Monday mornings.","Odio los lunes en la mañana."]],"b182":[["We have English on Tuesday and Thursday.","Tenemos inglés el martes y el jueves."],["Next Tuesday is my birthday.","El próximo martes es mi cumpleaños."]],"b183":[["The meeting moved to Wednesday.","La reunión se cambió al miércoles."],["On Wednesday I work from home.","El miércoles trabajo desde casa."]],"b184":[["I play tennis on Thursday.","Juego tenis el jueves."],["The package arrives on Thursday.","El paquete llega el jueves."]],"b185":[["Thank God it’s Friday!","¡Por fin es viernes!"],["We finish early on Friday.","El viernes salimos temprano."]],"b186":[["On Saturday we go to the market.","El sábado vamos al mercado."],["The party is on Saturday night.","La fiesta es el sábado en la noche."]],"b187":[["The shops are closed on Sunday.","Las tiendas están cerradas el domingo."],["We have a family lunch every Sunday.","Almorzamos en familia todos los domingos."]],"b188":[["Have a nice weekend!","¡Buen fin de semana!"],["I don’t work at the weekend.","No trabajo el fin de semana."]],"b189":[["Where are you now?","¿Dónde estás ahora?"],["Let’s go now.","Vámonos ahora."]],"b190":[["She’s always late.","Siempre llega tarde."],["I always take the bus.","Siempre tomo el bus."]],"b191":[["I’ve never been to Europe.","Nunca he estado en Europa."],["It’s never too late to learn.","Nunca es tarde para aprender."]],"b192":[["How often do you exercise?","¿Con qué frecuencia haces ejercicio?"],["It often rains in winter.","En invierno llueve a menudo."]],"b193":[["Sometimes I forget my keys.","A veces olvido las llaves."],["We sometimes eat out.","A veces comemos afuera."]],"b194":[["We usually have dinner at eight.","Normalmente cenamos a las ocho."],["She usually walks to work.","Normalmente camina al trabajo."]],"b195":[["The shop opens early.","La tienda abre temprano."],["We arrived too early.","Llegamos demasiado temprano."]],"b196":[["It’s late, let’s go home.","Es tarde, vamos a casa."],["I worked late last night.","Anoche trabajé hasta tarde."]],"b197":[["The doctor will be here soon.","El médico llega pronto."],["Get well soon!","¡Que te mejores pronto!"]],"b198":[["She left ten minutes ago.","Se fue hace diez minutos."],["We met a long time ago.","Nos conocimos hace mucho tiempo."]],"b199":[["It’s already dark.","Ya está oscuro."],["I’ve already seen this movie.","Ya vi esta película."]],"b200":[["I haven’t eaten yet.","Todavía no he comido."],["Is he here yet?","¿Ya llegó?"]],"b201":[["The shop opens at ten o’clock.","La tienda abre a las diez."],["I’ll see you at six o’clock.","Te veo a las seis."]],"b202":[["Don’t look at the sun.","No mires el sol."],["We sat in the sun all afternoon.","Estuvimos al sol toda la tarde."]],"b203":[["It’s going to rain tomorrow.","Mañana va a llover."],["We walked home in the rain.","Caminamos a casa bajo la lluvia."]],"b204":[["The kids are playing in the snow.","Los niños están jugando en la nieve."],["It snowed all night.","Nevó toda la noche."]],"b205":[["The wind blew my hat away.","El viento se me llevó el sombrero."],["There’s a cold wind from the south.","Hay un viento frío del sur."]],"b206":[["The weather is terrible today.","Hoy hace un tiempo horrible."],["What’s the weather like in London?","¿Cómo está el tiempo en Londres?"]],"b207":[["There are no clouds in the sky.","No hay nubes en el cielo."],["The sky is gray today.","Hoy el cielo está gris."]],"b208":[["The hotel has a view of the sea.","El hotel tiene vista al mar."],["The sea is very calm today.","Hoy el mar está muy tranquilo."]],"b209":[["The mountains are beautiful in winter.","Las montañas son preciosas en invierno."],["We live near the mountains.","Vivimos cerca de la cordillera."]],"b210":[["We swam in the river.","Nadamos en el río."],["The city is on a river.","La ciudad está a orillas de un río."]],"b211":[["The cat climbed the tree.","El gato se subió al árbol."],["We planted a tree in the garden.","Plantamos un árbol en el jardín."]],"b212":[["The flowers smell lovely.","Las flores huelen muy rico."],["Don’t forget to water the flowers.","No olvides regar las flores."]],"b213":[["I take my dog for a walk every morning.","Saco a pasear a mi perro todas las mañanas."],["Is your dog friendly?","¿Tu perro es manso?"]],"b214":[["Our cat is called Luna.","Nuestra gata se llama Luna."],["The cat is sleeping in the sun.","El gato está durmiendo al sol."]],"b215":[["The birds sing in the morning.","Los pájaros cantan en la mañana."],["There’s a bird on the window.","Hay un pájaro en la ventana."]],"b216":[["We go to the beach every summer.","Vamos a la playa todos los veranos."],["Summer is too hot here.","El verano aquí es demasiado caluroso."]],"b217":[["I love winter evenings at home.","Me encantan las tardes de invierno en casa."],["It snows a lot in winter.","En invierno nieva mucho."]],"b218":[["Spring is coming.","Ya viene la primavera."],["We got married in the spring.","Nos casamos en primavera."]],"b219":[["Fall is my favorite season.","El otoño es mi estación favorita."],["School starts in the fall.","Las clases empiezan en otoño."]],"b220":[["Be careful, the plate is hot.","Cuidado, el plato está caliente."],["I need a hot shower.","Necesito una ducha caliente."]],"b221":[["Wear something warm.","Ponte algo abrigado."],["The water is nice and warm.","El agua está tibiecita."]],"b222":[["It’s cloudy, but it won’t rain.","Está nublado, pero no va a llover."],["London is often cloudy.","Londres suele estar nublado."]],"b223":[["It’s a sunny day.","Es un día soleado."],["Our apartment is very sunny.","Nuestro departamento es muy soleado."]],"b224":[["The lake is frozen.","El lago está congelado."],["Let’s go swimming in the lake.","Vamos a nadar al lago."]],"b225":[["There are bears in this forest.","En este bosque hay osos."],["The house is next to a forest.","La casa está al lado de un bosque."]],"b226":[["I walk to work.","Camino al trabajo."],["I have a lot of work today.","Hoy tengo mucho trabajo."]],"b227":[["She’s looking for a job.","Está buscando trabajo."],["I love my job.","Me encanta mi trabajo."]],"b228":[["I’m still at the office.","Todavía estoy en la oficina."],["Our office is in the city center.","Nuestra oficina está en el centro."]],"b229":[["I need to talk to my boss.","Tengo que hablar con mi jefe."],["The boss wants to see you.","El jefe quiere verte."]],"b230":[["I’m having lunch with a colleague.","Almuerzo con un colega."],["My colleague helped me with the report.","Mi colega me ayudó con el informe."]],"b231":[["The meeting is canceled.","La reunión está cancelada."],["I’m in a meeting, I’ll call you later.","Estoy en una reunión, te llamo después."]],"b232":[["Turn off the computer, please.","Apaga el computador, por favor."],["I work on a computer all day.","Trabajo todo el día en el computador."]],"b233":[["Did you get my email?","¿Recibiste mi correo?"],["I write a lot of emails at work.","Escribo muchos correos en el trabajo."]],"b234":[["My phone is dead.","Mi celular se quedó sin batería."],["Turn off your phone, please.","Apaga tu celular, por favor."]],"b235":[["I’m saving money for a trip.","Estoy ahorrando dinero para un viaje."],["Can you lend me some money?","¿Me prestas algo de plata?"]],"b236":[["The company has 200 employees.","La empresa tiene 200 empleados."],["I started my own company.","Fundé mi propia empresa."]],"b237":[["The teacher gave us homework.","El profesor nos dio tarea."],["My mother was a math teacher.","Mi mamá era profesora de matemáticas."]],"b238":[["The students are on vacation.","Los estudiantes están de vacaciones."],["She’s a good student.","Es una buena alumna."]],"b239":[["I walk to school.","Voy al colegio a pie."],["School starts at eight.","El colegio empieza a las ocho."]],"b240":[["She went to university in Madrid.","Fue a la universidad en Madrid."],["The university library is open late.","La biblioteca de la universidad abre hasta tarde."]],"b241":[["They offered me a higher salary.","Me ofrecieron un sueldo más alto."],["My salary comes at the end of the month.","Mi sueldo llega a fin de mes."]],"b242":[["How was the interview?","¿Cómo te fue en la entrevista?"],["I’m nervous about the interview.","Estoy nervioso por la entrevista."]],"b243":[["We have a lot of customers today.","Hoy tenemos muchos clientes."],["The customer wants a refund.","El cliente quiere un reembolso."]],"b244":[["We missed the deadline.","No cumplimos el plazo."],["Can we extend the deadline?","¿Podemos extender el plazo?"]],"b245":[["She’s the best player on the team.","Es la mejor jugadora del equipo."],["We work well as a team.","Trabajamos bien en equipo."]],"b246":[["The project is almost finished.","El proyecto está casi terminado."],["Who’s in charge of the project?","¿Quién está a cargo del proyecto?"]],"b247":[["I have five years of experience.","Tengo cinco años de experiencia."],["Traveling is a great experience.","Viajar es una gran experiencia."]],"b248":[["The restaurant is always busy.","El restaurante siempre está lleno."],["Sorry, I’m busy right now.","Perdón, ahora estoy ocupado."]],"b249":[["I prefer the city to the countryside.","Prefiero la ciudad al campo."],["The city center is very busy.","El centro de la ciudad tiene mucho movimiento."]],"b250":[["The street is closed for repairs.","La calle está cerrada por reparaciones."],["Look both ways before you cross the street.","Mira a ambos lados antes de cruzar la calle."]],"b251":[["The shop on the corner sells fresh bread.","La tienda de la esquina vende pan fresco."],["This shop is closed on Sundays.","Esta tienda cierra los domingos."]],"b252":[["The supermarket is open until ten.","El supermercado está abierto hasta las diez."],["I need to go to the supermarket.","Tengo que ir al supermercado."]],"b253":[["I need to go to the bank.","Tengo que ir al banco."],["They sat on a bank of the river.","Se sentaron a la orilla del río."]],"b254":[["He’s still in the hospital.","Todavía está en el hospital."],["The hospital is next to the park.","El hospital está al lado del parque."]],"b255":[["The restaurant is full tonight.","El restaurante está lleno esta noche."],["Do you know a good restaurant near here?","¿Conoces un buen restaurante cerca de aquí?"]],"b256":[["Let’s have a picnic in the park.","Hagamos un picnic en el parque."],["The kids are playing in the park.","Los niños están jugando en el parque."]],"b257":[["They got married in a small church.","Se casaron en una iglesia pequeña."],["The church bells ring every hour.","Las campanas de la iglesia suenan cada hora."]],"b258":[["We spent the morning at the museum.","Pasamos la mañana en el museo."],["The museum has a famous painting.","El museo tiene un cuadro famoso."]],"b259":[["The cinema is very cold.","El cine está muy helado."],["We went to the cinema last night.","Anoche fuimos al cine."]],"b260":[["The bridge is closed today.","El puente está cerrado hoy."],["There’s an old bridge over the river.","Hay un puente antiguo sobre el río."]],"b261":[["The pharmacy is open 24 hours.","La farmacia está abierta las 24 horas."],["I bought cough medicine at the pharmacy.","Compré un jarabe para la tos en la farmacia."]],"b262":[["I need to send a package from the post office.","Tengo que enviar un paquete desde el correo."],["The post office closes at five.","El correo cierra a las cinco."]],"b263":[["Turn left at the next corner.","Dobla a la izquierda en la próxima esquina."],["He’s waiting at the corner.","Está esperando en la esquina."]],"b264":[["The traffic was terrible this morning.","El tráfico estaba terrible esta mañana."],["I was stuck in traffic for an hour.","Estuve atrapado en el tráfico una hora."]],"b265":[["The library is quiet.","La biblioteca está tranquila."],["I borrowed this book from the library.","Saqué este libro de la biblioteca."]],"b266":[["The market is open on Saturday mornings.","El mercado abre los sábados en la mañana."],["Fruit is cheaper at the market.","La fruta es más barata en el mercado."]],"b267":[["We are at home.","Estamos en casa."],["Where were you yesterday?","¿Dónde estabas ayer?"]],"b268":[["Do you have a pen?","¿Tienes un lápiz?"],["We had a great time.","Lo pasamos muy bien."]],"b269":[["It’s time to go.","Es hora de irse."],["Where did you go last weekend?","¿Adónde fuiste el fin de semana pasado?"]],"b270":[["Come here, please.","Ven aquí, por favor."],["She comes from Mexico.","Ella es de México."]],"b271":[["What do you want to eat?","¿Qué quieres comer?"],["We ate pizza last night.","Anoche comimos pizza."]],"b272":[["What would you like to drink?","¿Qué te gustaría tomar?"],["He doesn’t drink alcohol.","No toma alcohol."]],"b273":[["She speaks three languages.","Habla tres idiomas."],["Can I speak to the manager?","¿Puedo hablar con el gerente?"]],"b274":[["Where do you live?","¿Dónde vives?"],["They live near the beach.","Viven cerca de la playa."]],"b275":[["I work from home on Fridays.","Los viernes trabajo desde casa."],["The elevator doesn’t work.","El ascensor no funciona."]],"b276":[["I learn something new every day.","Aprendo algo nuevo todos los días."],["She learned to drive at eighteen.","Aprendió a manejar a los dieciocho."]],"b277":[["Do you like to read?","¿Te gusta leer?"],["I read the news on my phone.","Leo las noticias en el celular."]],"b278":[["I write in my diary every night.","Escribo en mi diario todas las noches."],["Can you write it down for me?","¿Me lo puedes anotar?"]],"b279":[["We bought a new car.","Compramos un auto nuevo."],["Where did you buy that jacket?","¿Dónde compraste esa chaqueta?"]],"b280":[["How much did you pay for it?","¿Cuánto pagaste por eso?"],["I’ll pay for dinner.","Yo pago la cena."]],"b281":[["Do you like Italian food?","¿Te gusta la comida italiana?"],["I don’t like getting up early.","No me gusta levantarme temprano."]],"b282":[["What do you want for your birthday?","¿Qué quieres para tu cumpleaños?"],["I want to learn English.","Quiero aprender inglés."]],"b283":[["We need more time.","Necesitamos más tiempo."],["Do you need anything from the shop?","¿Necesitas algo de la tienda?"]],"b284":[["Do you know where the station is?","¿Sabes dónde está la estación?"],["I know her from school.","La conozco del colegio."]],"b285":[["I can’t see without my glasses.","No veo sin mis lentes."],["See you on Monday!","¡Nos vemos el lunes!"]],"b286":[["Watch out!","¡Cuidado!"],["I watched the game on TV.","Vi el partido en la tele."]],"b287":[["I listen to podcasts in the car.","Escucho podcasts en el auto."],["Are you listening to me?","¿Me estás escuchando?"]],"b288":[["Did you sleep well?","¿Dormiste bien?"],["The baby sleeps a lot.","La guagua duerme mucho."]],"b289":[["The bank opens at nine.","El banco abre a las nueve."],["Can you open this jar?","¿Puedes abrir este frasco?"]],"b290":[["Close your eyes and relax.","Cierra los ojos y relájate."],["Please close the window.","Cierra la ventana, por favor."]],"b291":[["Thank you for helping me.","Gracias por ayudarme."],["I help my dad in the garden.","Ayudo a mi papá en el jardín."]],"b292":[["Who’s cooking tonight?","¿Quién cocina esta noche?"],["My husband cooks better than me.","Mi esposo cocina mejor que yo."]],"b293":[["Do you play an instrument?","¿Tocas algún instrumento?"],["The kids are playing outside.","Los niños están jugando afuera."]],"b294":[["Don’t make so much noise.","No hagas tanto ruido."],["She made a cake for us.","Nos hizo un pastel."]],"b295":[["I do my homework after dinner.","Hago la tarea después de cenar."],["Can you do me a favor?","¿Me haces un favor?"]],"b296":[["What time do you get up?","¿A qué hora te levantas?"],["I got up late this morning.","Hoy me levanté tarde."]],"b297":[["When do you start your new job?","¿Cuándo empiezas tu nuevo trabajo?"],["It started to rain.","Empezó a llover."]],"b298":[["Did you finish your homework?","¿Terminaste la tarea?"],["The game finished at ten.","El partido terminó a las diez."]],"b299":[["I’m waiting for the bus.","Estoy esperando el bus."],["We waited for an hour.","Esperamos una hora."]],"b300":[["Ask the teacher.","Pregúntale al profesor."],["She asked me for help.","Me pidió ayuda."]],"b301":[["I don’t understand the question.","No entiendo la pregunta."],["Do you understand Spanish?","¿Entiendes español?"]],"b302":[["What do you think about the plan?","¿Qué piensas del plan?"],["I’m thinking about you.","Estoy pensando en ti."]],"b303":[["Call me when you arrive.","Llámame cuando llegues."],["What do you call this in English?","¿Cómo se llama esto en inglés?"]],"b304":[["I sent the file this morning.","Envié el archivo esta mañana."],["Send my love to your family.","Dale cariños a tu familia."]],"b305":[["I forgot my password again.","Olvidé mi contraseña otra vez."],["I’ll never forget this trip.","Nunca olvidaré este viaje."]],"b306":[["Do you remember me?","¿Te acuerdas de mí?"],["Remember to buy milk.","Acuérdate de comprar leche."]],"b307":[["Try this cake, it’s delicious.","Prueba este pastel, está delicioso."],["I’m trying to learn Python.","Estoy intentando aprender Python."]],"b308":[["We traveled across Chile by bus.","Recorrimos Chile en bus."],["She travels a lot for work.","Viaja mucho por trabajo."]],"b309":[["Come and visit us in the summer.","Ven a visitarnos en el verano."],["We visited the museum yesterday.","Ayer visitamos el museo."]],"b310":[["Did you find your keys?","¿Encontraste tus llaves?"],["I found a great apartment.","Encontré un departamento genial."]],"b311":[["Don’t lose your ticket.","No pierdas tu boleto."],["We lost the game.","Perdimos el partido."]],"b312":[["Who won the election?","¿Quién ganó las elecciones?"],["She won a prize.","Ganó un premio."]],"b313":[["You can choose any seat.","Puede elegir cualquier asiento."],["It’s hard to choose.","Es difícil elegir."]],"b314":[["Let me explain.","Déjame explicarte."],["The teacher explained the rule.","El profesor explicó la regla."]],"b315":[["I borrowed my brother’s car.","Le pedí prestado el auto a mi hermano."],["Can I borrow some money?","¿Me prestas algo de dinero?"]],"b316":[["What are you looking for?","¿Qué estás buscando?"],["We’re looking for a cheap hotel.","Buscamos un hotel barato."]],"b317":[["You speak very good English.","Hablas muy buen inglés."],["Good luck with your exam!","¡Suerte en el examen!"]],"b318":[["I have bad news.","Tengo malas noticias."],["Smoking is bad for you.","Fumar te hace mal."]],"b319":[["That’s a big problem.","Ese es un gran problema."],["My brother is big and strong.","Mi hermano es grande y fuerte."]],"b320":[["We have a small garden.","Tenemos un jardín pequeño."],["These shoes are too small.","Estos zapatos son demasiado pequeños."]],"b321":[["I love your new haircut.","Me encanta tu nuevo corte de pelo."],["She’s new here.","Ella es nueva aquí."]],"b322":[["How old are you?","¿Cuántos años tienes?"],["I gave my old clothes away.","Regalé mi ropa vieja."]],"b323":[["You’re never too young to learn.","Nunca eres demasiado joven para aprender."],["When I was young, I lived in Peru.","Cuando era joven, viví en Perú."]],"b324":[["Happy birthday!","¡Feliz cumpleaños!"],["Are you happy with your new job?","¿Estás contento con tu nuevo trabajo?"]],"b325":[["It’s a very sad movie.","Es una película muy triste."],["I was sad when she left.","Me puse triste cuando se fue."]],"b326":[["You look tired.","Te ves cansado."],["I’m tired of waiting.","Estoy cansado de esperar."]],"b327":[["The test was easy.","La prueba fue fácil."],["Take it easy!","¡Tómalo con calma!"]],"b328":[["It’s difficult to say no.","Es difícil decir que no."],["The exam was very difficult.","El examen fue muy difícil."]],"b329":[["The bus is cheaper than the train.","El bus es más barato que el tren."],["I found a cheap flight.","Encontré un vuelo barato."]],"b330":[["That watch looks expensive.","Ese reloj se ve caro."],["Eating out is expensive here.","Comer afuera es caro aquí."]],"b331":[["You have a beautiful garden.","Tienes un jardín precioso."],["The view is beautiful.","La vista es preciosa."]],"b332":[["She has long black hair.","Tiene el pelo largo y negro."],["It was a long week.","Fue una semana larga."]],"b333":[["I’m short of money this month.","Este mes ando corto de plata."],["He’s short and has a beard.","Es bajo y tiene barba."]],"b334":[["She’s a fast runner.","Corre muy rápido."],["Don’t drive so fast!","¡No manejes tan rápido!"]],"b335":[["The service here is very slow.","El servicio aquí es muy lento."],["My computer is so slow.","Mi computador es lentísimo."]],"b336":[["I like hot chocolate.","Me gusta el chocolate caliente."],["It’s too hot to work.","Hace demasiado calor para trabajar."]],"b337":[["My hands are cold.","Tengo las manos frías."],["Would you like a cold drink?","¿Quieres algo frío para tomar?"]],"b338":[["The door is open.","La puerta está abierta."],["The pool is open in summer.","La piscina abre en verano."]],"b339":[["The road is closed.","El camino está cerrado."],["The bank is closed on Sundays.","El banco está cerrado los domingos."]],"b340":[["You’re right.","Tienes razón."],["Is this the right bus?","¿Es este el bus correcto?"]],"b341":[["What’s wrong?","¿Qué pasa?"],["You took the wrong train.","Tomaste el tren equivocado."]],"b342":[["It’s important to sleep well.","Es importante dormir bien."],["I have an important meeting today.","Hoy tengo una reunión importante."]],"b343":[["That’s an interesting idea.","Es una idea interesante."],["Her job sounds really interesting.","Su trabajo suena muy interesante."]],"b344":[["The light is red.","El semáforo está en rojo."],["She’s wearing a red dress.","Lleva un vestido rojo."]],"b345":[["I have blue eyes.","Tengo los ojos azules."],["My car is dark blue.","Mi auto es azul oscuro."]],"b346":[["Wait for the green light.","Espera la luz verde."],["I drink green tea.","Tomo té verde."]],"b347":[["She always wears black.","Siempre se viste de negro."],["I have a black cat.","Tengo un gato negro."]],"b348":[["I’d like white wine, please.","Quisiera vino blanco, por favor."],["The walls are white.","Las paredes son blancas."]],"b349":[["My favorite color is yellow.","Mi color favorito es el amarillo."],["The taxis in New York are yellow.","Los taxis de Nueva York son amarillos."]],"b350":[["I’m busy all week.","Estoy ocupado toda la semana."],["The phone line is busy.","La línea está ocupada."]],"b351":[["Please be quiet, the baby is sleeping.","Silencio, por favor, la guagua está durmiendo."],["It’s very quiet here at night.","Aquí en la noche es muy tranquilo."]],"b352":[["Our neighbors are very loud.","Nuestros vecinos son muy ruidosos."],["Can you read it out loud?","¿Lo puedes leer en voz alta?"]],"b353":[["Our new neighbors are friendly.","Nuestros nuevos vecinos son simpáticos."],["The hotel staff was very friendly.","El personal del hotel fue muy amable."]],"b354":[["Why are you angry?","¿Por qué estás enojado?"],["My dad was angry with me.","Mi papá estaba enojado conmigo."]],"b355":[["The kids get bored on long trips.","Los niños se aburren en los viajes largos."],["I was bored in the meeting.","Me aburrí en la reunión."]],"b356":[["The class was so boring.","La clase fue muy aburrida."],["My job isn’t boring at all.","Mi trabajo no es nada aburrido."]],"b357":[["It’s dangerous to swim here.","Es peligroso nadar aquí."],["Is this city dangerous at night?","¿Es peligrosa esta ciudad de noche?"]],"b358":[["She has a very healthy lifestyle.","Tiene un estilo de vida muy sano."],["Vegetables are healthy.","Las verduras son sanas."]],"b359":[["We have different opinions.","Tenemos opiniones distintas."],["This city is very different from Santiago.","Esta ciudad es muy distinta a Santiago."]],"b360":[["We were born on the same day.","Nacimos el mismo día."],["I’ll have the same, please.","Para mí lo mismo, por favor."]],"b361":[["Dinner is ready.","La cena está lista."],["I’m not ready yet.","Todavía no estoy listo."]],"b362":[["Actually, I’m from Chile, not Spain.","En realidad, soy de Chile, no de España."],["What did he actually say?","¿Qué dijo exactamente?"]],"b363":[["It was expensive, but I bought it anyway.","Era caro, pero igual lo compré."],["Anyway, how was your weekend?","En fin, ¿cómo estuvo tu fin de semana?"]],"b364":[["Although he’s rich, he lives simply.","Aunque es rico, vive con sencillez."],["I enjoyed the trip, although it rained a lot.","Disfruté el viaje, aunque llovió mucho."]],"b365":[["I like the job. However, the pay is low.","Me gusta el trabajo. Sin embargo, el sueldo es bajo."],["However hard I try, I can’t sleep.","Por más que lo intento, no puedo dormir."]],"b366":[["Don’t call me unless it’s urgent.","No me llames a menos que sea urgente."],["You can’t enter unless you have a ticket.","No puedes entrar a menos que tengas entrada."]],"b367":[["Let’s walk instead of taking the bus.","Caminemos en vez de tomar el bus."],["I had tea instead of coffee.","Tomé té en vez de café."]],"b368":[["It will probably rain tomorrow.","Probablemente llueva mañana."],["She’s probably at work.","Probablemente está en el trabajo."]],"b369":[["Apparently, he quit his job.","Al parecer, renunció a su trabajo."],["The shop is closed, apparently.","Parece que la tienda está cerrada."]],"b370":[["By the way, I love your shoes.","Por cierto, me encantan tus zapatos."],["By the way, the meeting is at three.","Por cierto, la reunión es a las tres."]],"b371":[["It depends on the weather.","Depende del clima."],["“Do you like spicy food?” “It depends.”","«¿Te gusta la comida picante?» «Depende.»"]],"b372":[["Did you leave the door open on purpose?","¿Dejaste la puerta abierta a propósito?"],["I’m sorry, it wasn’t on purpose.","Perdón, no fue a propósito."]],"b373":[["He says he’s tired. In fact, he’s just lazy.","Dice que está cansado. En realidad, es flojo."],["In fact, the test was easier than I thought.","De hecho, la prueba fue más fácil de lo que pensaba."]],"b374":[["He loves coffee, whereas I can’t stand it.","A él le encanta el café, mientras que yo no lo soporto."]],"b375":[["The hotel was old. Nevertheless, it was comfortable.","El hotel era antiguo. Aun así, era cómodo."]],"b376":[["The flat is central. Furthermore, it’s cheap.","El departamento es céntrico. Además, es barato."]],"b377":[["I missed the bus; therefore, I was late.","Perdí el bus; por lo tanto, llegué tarde."]],"b378":[["She went to work regardless of her cold.","Fue a trabajar a pesar del resfriado."]],"b379":[["Write it down, otherwise you’ll forget.","Anótalo; si no, se te va a olvidar."]],"b380":[["I’m somewhat tired today.","Hoy estoy algo cansado."]],"b381":[["We hardly ever go out.","Casi nunca salimos."]],"b382":[["Can you send me the recipe?","¿Me mandas la receta?"],["I followed the recipe exactly.","Seguí la receta al pie de la letra."]],"b383":[["What’s the secret ingredient?","¿Cuál es el ingrediente secreto?"],["Buy fresh ingredients at the market.","Compra ingredientes frescos en el mercado."]],"b384":[["Boil the eggs for ten minutes.","Cuece los huevos diez minutos."],["The water is boiling.","El agua está hirviendo."]],"b385":[["Fry the onions until they’re golden.","Fríe la cebolla hasta que esté dorada."],["I don’t eat fried food.","No como frituras."]],"b386":[["Do you like spicy food?","¿Te gusta la comida picante?"],["Mexican food can be very spicy.","La comida mexicana puede ser muy picante."]],"b387":[["The street food was really tasty.","La comida callejera estaba muy rica."],["She makes tasty salads.","Hace ensaladas muy ricas."]],"b388":[["Put the leftovers in the fridge.","Guarda las sobras en el refrigerador."],["I’m taking the leftovers to work.","Me llevo las sobras al trabajo."]],"b389":[["Is the tip included?","¿Está incluida la propina?"],["In Chile we usually leave a ten percent tip.","En Chile normalmente dejamos un diez por ciento de propina."]],"b390":[["My sister has been vegetarian for years.","Mi hermana es vegetariana hace años."],["The restaurant has a vegetarian menu.","El restaurante tiene un menú vegetariano."]],"b391":[["The alarm went off at six.","La alarma sonó a las seis."]],"b392":[["Pregnant women often have strange cravings.","Las embarazadas suelen tener antojos raros."]],"b393":[["Hospital food is usually bland.","La comida de hospital suele ser insípida."]],"b394":[["Our landlord lives upstairs.","Nuestro arrendador vive en el piso de arriba."],["I called the landlord about the leak.","Llamé al arrendador por la filtración."]],"b395":[["The apartment comes with furniture.","El departamento viene amoblado."],["We need to move the furniture.","Tenemos que mover los muebles."]],"b396":[["When can we move in?","¿Cuándo nos podemos cambiar?"],["My girlfriend moved in with me.","Mi novia se vino a vivir conmigo."]],"b397":[["Turn the heating down, please.","Baja la calefacción, por favor."],["Heating is expensive in winter.","La calefacción es cara en invierno."]],"b398":[["Put the towels in the washing machine.","Mete las toallas a la lavadora."],["The washing machine is very noisy.","La lavadora es muy ruidosa."]],"b399":[["Your room is a mess!","¡Tu pieza es un desastre!"],["I made a mess in the kitchen.","Dejé la cocina hecha un desastre."]],"b400":[["Let’s tidy up before the guests arrive.","Ordenemos antes de que lleguen los invitados."],["I tidied up my desk.","Ordené mi escritorio."]],"b401":[["I hate doing housework.","Odio hacer las tareas de la casa."],["He does most of the housework.","Él hace la mayoría de las tareas de la casa."]],"b402":[["We signed a one-year lease.","Firmamos un contrato de arriendo por un año."]],"b403":[["We paid a deposit of one month’s rent.","Pagamos una garantía de un mes de arriendo."]],"b404":[["The roof has a leak.","El techo tiene una gotera."]],"b405":[["The hotel was refurbished last year.","El hotel fue renovado el año pasado."]],"b406":[["Have a safe journey!","¡Que tengas un buen viaje!"],["The journey to work takes an hour.","El trayecto al trabajo dura una hora."]],"b407":[["Did you book the hotel?","¿Reservaste el hotel?"],["The flight is fully booked.","El vuelo está completo."]],"b408":[["We checked in at the airport two hours early.","Hicimos el check-in en el aeropuerto dos horas antes."],["What time can we check in?","¿A qué hora podemos registrarnos?"]],"b409":[["We did some sightseeing in the morning.","En la mañana recorrimos la ciudad."],["Sightseeing in Paris is expensive.","Hacer turismo en París es caro."]],"b410":[["Bali is a popular destination.","Bali es un destino popular."],["We arrived at our destination at midnight.","Llegamos a nuestro destino a medianoche."]],"b411":[["I missed my flight.","Perdí el vuelo."],["If you don’t hurry, you’ll miss the bus.","Si no te apuras, vas a perder el bus."]],"b412":[["I missed my connection in Lima.","Perdí mi conexión en Lima."],["The internet connection is bad.","La conexión a internet es mala."]],"b413":[["You have to go through customs.","Tienes que pasar por aduana."],["Customs checked my suitcase.","En la aduana revisaron mi maleta."]],"b414":[["A round trip is cheaper than two one-way tickets.","Un boleto de ida y vuelta es más barato que dos de ida."],["How much is a round trip to Valparaíso?","¿Cuánto cuesta un boleto de ida y vuelta a Valparaíso?"]],"b415":[["I had to cancel my appointment.","Tuve que cancelar mi cita."],["The concert was cancelled because of the rain.","El concierto se canceló por la lluvia."]],"b416":[["Our itinerary includes three cities.","Nuestro itinerario incluye tres ciudades."]],"b417":[["We have a two-hour layover in Miami.","Tenemos una escala de dos horas en Miami."]],"b418":[["We found a small beach off the beaten track.","Encontramos una playa pequeña lejos de las rutas turísticas."]],"b419":[["We’re staying with relatives in Spain.","Nos quedamos con unos parientes en España."],["Is she a relative of yours?","¿Es pariente tuya?"]],"b420":[["A stranger helped me with my bags.","Un desconocido me ayudó con las maletas."],["I felt like a stranger in my own city.","Me sentí un extraño en mi propia ciudad."]],"b421":[["I feel confident about the exam.","Me siento seguro con el examen."],["Speak slowly and sound confident.","Habla despacio y con seguridad."]],"b422":[["Don’t be shy, come in!","¡No seas tímido, pasa!"],["She’s too shy to sing in public.","Es demasiado tímida para cantar en público."]],"b423":[["My old car isn’t very reliable.","Mi auto viejo no es muy confiable."],["We need reliable data.","Necesitamos datos confiables."]],"b424":[["I feel lazy today.","Hoy ando flojo."],["My cat is fat and lazy.","Mi gato es gordo y flojo."]],"b425":[["Thank you for being honest.","Gracias por ser honesto."],["Give me your honest opinion.","Dame tu opinión sincera."]],"b426":[["Do you get along with your brother?","¿Te llevas bien con tu hermano?"],["The two dogs don’t get along.","Los dos perros no se llevan bien."]],"b427":[["You can’t rely on the weather here.","Aquí no se puede confiar en el clima."],["I rely on my phone too much.","Dependo demasiado de mi celular."]],"b428":[["Where did you grow up?","¿Dónde te criaste?"],["Kids grow up so fast.","Los niños crecen muy rápido."]],"b429":[["Don’t be so stubborn!","¡No seas tan terco!"]],"b430":[["Outgoing people make friends easily.","Las personas extrovertidas hacen amigos fácilmente."]],"b431":[["I met an old acquaintance at the station.","Me encontré con un viejo conocido en la estación."]],"b432":[["Who do you look up to?","¿A quién admiras?"]],"b433":[["I won’t put up with this anymore.","No voy a aguantar esto más."]],"b434":[["Too much screen time gives me a headache.","Demasiado tiempo frente a la pantalla me da dolor de cabeza."],["Do you have something for a headache?","¿Tienes algo para el dolor de cabeza?"]],"b435":[["The player is out with an injury.","El jugador está fuera por una lesión."],["Luckily, there were no injuries.","Por suerte, no hubo heridos."]],"b436":[["Where does it hurt?","¿Dónde te duele?"],["I hurt my hand at work.","Me lastimé la mano en el trabajo."]],"b437":[["I need to make an appointment.","Tengo que pedir una hora."],["I’m late for my appointment.","Voy atrasado a mi cita."]],"b438":[["The doctor gave me a prescription.","El médico me dio una receta."],["Can I get this without a prescription?","¿Puedo comprar esto sin receta?"]],"b439":[["Are you allergic to anything?","¿Eres alérgico a algo?"],["She’s allergic to nuts.","Es alérgica a los frutos secos."]],"b440":[["He recovered quickly after the operation.","Se recuperó rápido después de la operación."],["It took me a week to recover.","Me demoré una semana en recuperarme."]],"b441":[["She sprained her wrist playing tennis.","Se torció la muñeca jugando tenis."]],"b442":[["The symptoms started yesterday.","Los síntomas empezaron ayer."],["A fever is a common symptom of the flu.","La fiebre es un síntoma común de la gripe."]],"b443":[["After the hike we were exhausted.","Después de la caminata estábamos agotados."],["You look exhausted, go to bed.","Te ves agotado, ve a acostarte."]],"b444":[["Fashion changes every year.","La moda cambia cada año."],["Long coats are in fashion again.","Los abrigos largos están de moda otra vez."]],"b445":[["Short hair really suits you.","El pelo corto te queda muy bien."],["Does Friday suit you?","¿Te acomoda el viernes?"]],"b446":[["The jacket fits perfectly.","La chaqueta queda perfecta."],["Will the suitcase fit in the car?","¿Cabrá la maleta en el auto?"]],"b447":[["We had a casual dinner at home.","Tuvimos una cena informal en casa."],["I wear casual clothes on Fridays.","Los viernes me visto informal."]],"b448":[["Hurry up and get dressed!","¡Apúrate y vístete!"],["It takes her an hour to get dressed.","Se demora una hora en vestirse."]],"b449":[["The plane took off on time.","El avión despegó a la hora."],["Take off your coat and sit down.","Sácate el abrigo y siéntate."]],"b450":[["We bought a second-hand car.","Compramos un auto usado."]],"b451":[["What outfit are you wearing tonight?","¿Qué tenida te vas a poner esta noche?"],["She changed her outfit three times.","Se cambió de ropa tres veces."]],"b452":[["Have you seen any good films recently?","¿Has visto alguna buena película últimamente?"],["She recently started a new job.","Hace poco empezó un trabajo nuevo."]],"b453":[["Have you talked to Ana lately?","¿Has hablado con Ana últimamente?"],["It’s been very cold lately.","Ha hecho mucho frío últimamente."]],"b454":[["Nowadays people work from home more.","Hoy en día la gente trabaja más desde casa."],["Nowadays I rarely watch TV.","Hoy en día casi no veo tele."]],"b455":[["I was cooking. Meanwhile, the kids set the table.","Yo cocinaba. Mientras tanto, los niños pusieron la mesa."],["Meanwhile, back at the office…","Mientras tanto, en la oficina…"]],"b456":[["Eventually, he agreed with us.","Al final, estuvo de acuerdo con nosotros."],["Eventually, you’ll get used to it.","Con el tiempo te vas a acostumbrar."]],"b457":[["Please be on time for the meeting.","Por favor, llega a la hora a la reunión."],["The bus is never on time.","El bus nunca llega a la hora."]],"b458":[["Pay in advance and save ten percent.","Paga por adelantado y ahorra un diez por ciento."],["Thanks in advance for your help.","Gracias de antemano por tu ayuda."]],"b459":[["From now on, I’m going to exercise every day.","De ahora en adelante, voy a hacer ejercicio todos los días."]],"b460":[["Learning English pays off in the long run.","Aprender inglés vale la pena a largo plazo."]],"b461":[["How do you like London so far?","¿Qué te ha parecido Londres hasta ahora?"],["So far, we’ve sold two hundred tickets.","Hasta ahora hemos vendido doscientas entradas."]],"b462":[["Plastic is bad for the environment.","El plástico es malo para el medio ambiente."],["I work in a friendly environment.","Trabajo en un ambiente agradable."]],"b463":[["Pollution is worse in winter.","La contaminación es peor en invierno."],["Cars are the main cause of pollution here.","Los autos son la principal causa de contaminación aquí."]],"b464":[["Climate change is making summers hotter.","El cambio climático hace los veranos más calurosos."],["What can we do about climate change?","¿Qué podemos hacer contra el cambio climático?"]],"b465":[["Do you recycle at home?","¿Reciclas en casa?"],["This bottle can be recycled.","Esta botella se puede reciclar."]],"b466":[["There’s a storm coming.","Se viene una tormenta."],["The storm knocked down several trees.","La tormenta botó varios árboles."]],"b467":[["The earthquake woke me up at night.","El temblor me despertó en la noche."],["Buildings in Chile are built for earthquakes.","Los edificios en Chile están hechos para los terremotos."]],"b468":[["We saw a lot of wildlife on the trip.","Vimos mucha fauna en el viaje."],["Please don’t feed the wildlife.","Por favor, no alimente a los animales silvestres."]],"b469":[["Farmers are worried about the drought.","Los agricultores están preocupados por la sequía."]],"b470":[["The country wants more renewable energy.","El país quiere más energía renovable."]],"b471":[["Stop wasting time!","¡Deja de perder el tiempo!"],["We waste too much food.","Desperdiciamos demasiada comida."]],"b472":[["Is this product sustainable?","¿Es sostenible este producto?"],["Cycling is a sustainable way to travel.","Andar en bicicleta es una forma sostenible de moverse."]],"b473":[["He changed careers at forty.","Cambió de carrera a los cuarenta."],["This job is good for my career.","Este trabajo es bueno para mi carrera."]],"b474":[["She applied for a visa.","Solicitó una visa."],["I’m applying for a master’s program.","Estoy postulando a un magíster."]],"b475":[["Update your CV before you apply.","Actualiza tu currículum antes de postular."],["Keep your CV to one page.","Deja tu currículum en una sola página."]],"b476":[["Communication skills are very important.","Las habilidades de comunicación son muy importantes."],["I want to improve my writing skills.","Quiero mejorar mi redacción."]],"b477":[["Who’s in charge here?","¿Quién está a cargo aquí?"],["She’s in charge of the budget.","Ella está a cargo del presupuesto."]],"b478":[["He’s hoping for a promotion this year.","Espera un ascenso este año."],["The promotion came with a higher salary.","El ascenso vino con un sueldo más alto."]],"b479":[["If you’re late again, you’ll get fired.","Si llegas tarde otra vez, te van a despedir."],["Three people got fired today.","Hoy despidieron a tres personas."]],"b480":[["Is this a full-time position?","¿Es un puesto de jornada completa?"],["She studies full-time.","Estudia a tiempo completo."]],"b481":[["I work part-time at a café.","Trabajo media jornada en un café."],["Many students have part-time jobs.","Muchos estudiantes tienen trabajos de medio tiempo."]],"b482":[["When do you want to retire?","¿Cuándo te quieres jubilar?"],["She retired after forty years of teaching.","Se jubiló después de cuarenta años enseñando."]],"b483":[["I signed a two-year contract.","Firmé un contrato por dos años."],["My contract ends in March.","Mi contrato termina en marzo."]],"b484":[["You should always negotiate your salary.","Siempre deberías negociar tu sueldo."]],"b485":[["I can’t take on more work; my workload is full.","No puedo asumir más trabajo; tengo la carga llena."]],"b486":[["I delegated the report to a colleague.","Le delegué el informe a un colega."]],"b487":[["Remote work gives me more time with my family.","El trabajo remoto me da más tiempo con mi familia."]],"b488":[["She took a month off to recover from burnout.","Se tomó un mes libre para recuperarse del agotamiento."]],"b489":[["The hotel didn’t meet our expectations.","El hotel no cumplió nuestras expectativas."]],"b490":[["Every decision involves a trade-off.","Toda decisión implica ceder en algo."]],"b491":[["We moved to a nicer neighbourhood.","Nos cambiamos a un barrio más bonito."],["There’s a good bakery in my neighbourhood.","Hay una buena panadería en mi barrio."]],"b492":[["The beach was too crowded.","La playa estaba demasiado llena."],["I don’t like crowded places.","No me gustan los lugares llenos de gente."]],"b493":[["The trains are full during rush hour.","Los trenes van llenos en hora punta."],["I leave home early to avoid rush hour.","Salgo temprano para evitar la hora punta."]],"b494":[["Let’s meet downtown for lunch.","Juntémonos en el centro a almorzar."],["Parking downtown is expensive.","Estacionar en el centro es caro."]],"b495":[["I use public transport every day.","Uso el transporte público todos los días."],["Public transport is free for students.","El transporte público es gratis para estudiantes."]],"b496":[["The car didn’t stop for the pedestrian.","El auto no se detuvo por el peatón."],["Pedestrians have the right of way here.","Aquí los peatones tienen preferencia."]],"b497":[["Houses are cheaper in the suburbs.","Las casas son más baratas en las afueras."]],"b498":[["The city is building cheap housing.","La ciudad está construyendo viviendas económicas."]],"b499":[["The new metro line will improve infrastructure.","La nueva línea de metro mejorará la infraestructura."]],"b500":[["She achieved a lot in a short time.","Logró mucho en poco tiempo."],["What do you want to achieve this year?","¿Qué quieres lograr este año?"]],"b501":[["I try to avoid the city center on Saturdays.","Trato de evitar el centro los sábados."],["We left early to avoid the traffic.","Salimos temprano para evitar el tráfico."]],"b502":[["Don’t compare yourself to others.","No te compares con los demás."],["We compared three different phones.","Comparamos tres celulares distintos."]],"b503":[["The neighbors complained about the noise.","Los vecinos se quejaron por el ruido."],["Stop complaining and help me.","Deja de quejarte y ayúdame."]],"b504":[["The weather improved in the afternoon.","El tiempo mejoró en la tarde."],["I want to improve my pronunciation.","Quiero mejorar mi pronunciación."]],"b505":[["Can you suggest a good restaurant?","¿Me puedes sugerir un buen restaurante?"],["The doctor suggested more rest.","El médico sugirió más descanso."]],"b506":[["We agreed to meet at six.","Quedamos en vernos a las seis."],["I don’t agree with that decision.","No estoy de acuerdo con esa decisión."]],"b507":[["She manages a team of ten people.","Dirige un equipo de diez personas."],["Don’t worry, I’ll manage.","No te preocupes, me las arreglo."]],"b508":[["I didn’t realize it was so late.","No me di cuenta de que era tan tarde."],["Do you realize what you’ve done?","¿Te das cuenta de lo que hiciste?"]],"b509":[["Can you turn down the music?","¿Puedes bajar la música?"],["He turned down a job in New York.","Rechazó un trabajo en Nueva York."]],"b510":[["I gave up sugar for a month.","Dejé el azúcar por un mes."],["She never gives up.","Nunca se rinde."]],"b511":[["Let’s find out what happened.","Averigüemos qué pasó."],["How did you find out about the job?","¿Cómo te enteraste del trabajo?"]],"b512":[["I’m looking forward to the weekend.","Tengo muchas ganas de que llegue el fin de semana."],["We’re looking forward to seeing you.","Tenemos muchas ganas de verte."]],"b513":[["The car ran out of gas.","Al auto se le acabó la bencina."],["I’m running out of time.","Se me está acabando el tiempo."]],"b514":[["She deals with angry customers every day.","Trata con clientes enojados todos los días."]],"b515":[["I finally figured out how it works.","Por fin entendí cómo funciona."]],"b516":[["We need to come up with a plan.","Tenemos que idear un plan."]],"b517":[["She pointed out that the shop was closed.","Hizo notar que la tienda estaba cerrada."]],"b518":[["The tests were carried out in the lab.","Las pruebas se realizaron en el laboratorio."]],"b519":[["The report takes into account the new prices.","El informe toma en cuenta los nuevos precios."]],"b520":[["The city relies heavily on tourism.","La ciudad depende mucho del turismo."]],"b521":[["The company acknowledged the problem.","La empresa reconoció el problema."]],"b522":[["The teacher assesses our progress every month.","El profesor evalúa nuestro avance cada mes."]],"b523":[["She brought up an interesting point.","Planteó un punto interesante."]],"b524":[["The report is available online.","El informe está disponible en internet."],["Are you available on Thursday?","¿Estás disponible el jueves?"]],"b525":[["Don’t look so worried.","No pongas esa cara de preocupación."],["My mom gets worried when I travel.","Mi mamá se preocupa cuando viajo."]],"b526":[["We were disappointed by the ending.","Nos decepcionó el final."],["He looked disappointed.","Se veía decepcionado."]],"b527":[["I was so embarrassed when I fell.","Me dio tanta vergüenza cuando me caí."],["Don’t be embarrassed, everyone makes mistakes.","No te avergüences, todos se equivocan."]],"b528":[["She was surprised by the gift.","La sorprendió el regalo."],["I’m not surprised at all.","No me sorprende para nada."]],"b529":[["Thanks, that’s very useful.","Gracias, eso es muy útil."],["Is it useful to learn Latin?","¿Es útil aprender latín?"]],"b530":[["This map is useless.","Este mapa no sirve para nada."],["I feel useless when I’m sick.","Me siento inútil cuando estoy enfermo."]],"b531":[["You look amazing!","¡Te ves increíble!"],["We had an amazing time in Peru.","Lo pasamos increíble en Perú."]],"b532":[["I feel awful today.","Hoy me siento pésimo."],["The food was awful.","La comida estaba horrible."]],"b533":[["The hotel is in a convenient location.","El hotel está en una ubicación conveniente."],["Online shopping is very convenient.","Comprar por internet es muy práctico."]],"b534":[["That sounds reasonable.","Eso suena razonable."],["Be reasonable, please.","Sé razonable, por favor."]],"b535":[["Is this information accurate?","¿Es exacta esta información?"]],"b536":[["Learning a language is challenging but fun.","Aprender un idioma es desafiante pero entretenido."]],"b537":[["The instructions are pretty straightforward.","Las instrucciones son bastante sencillas."]],"b538":[["Moving to a new country can be overwhelming.","Mudarse a otro país puede ser abrumador."]],"b539":[["I’m reluctant to lend him money.","No me animo a prestarle plata."]],"b540":[["The doctor gave me a thorough check-up.","El médico me hizo un chequeo completo."]],"b541":[["The article is clearly biased.","El artículo está claramente sesgado."]],"b542":[["There’s a significant difference in price.","Hay una diferencia importante de precio."]],"b543":[["The hotel is too far. Moreover, it’s expensive.","El hotel está muy lejos. Además, es caro."]],"b544":[["The road was closed, hence the delay.","El camino estaba cerrado; de ahí el retraso."]],"b545":[["She is arguably the best player in the world.","Podría decirse que es la mejor jugadora del mundo."]],"b546":[["Living abroad made me more self-confident.","Vivir en el extranjero me dio más seguridad en mí mismo."]],"b547":[["My upbringing in the countryside was simple.","Mi crianza en el campo fue sencilla."]],"b548":[["We need to keep all stakeholders informed.","Tenemos que mantener informadas a todas las partes interesadas."]],"b549":[["Nobody can predict the outcome of the election.","Nadie puede predecir el resultado de la elección."]],"b550":[["The real bottleneck is the approval process.","El verdadero cuello de botella es el proceso de aprobación."]],"b551":[["Turning forty is a big milestone.","Cumplir cuarenta es un gran hito."]],"b552":[["Don’t make assumptions about people.","No hagas suposiciones sobre la gente."]],"b553":[["The book gives an insight into life in Berlin.","El libro da una idea de la vida en Berlín."]],"b554":[["We all have unconscious biases.","Todos tenemos sesgos inconscientes."]],"b555":[["Politicians must be held accountable.","Los políticos deben rendir cuentas."]],"b556":[["It’s not feasible to finish by Friday.","No es factible terminar para el viernes."]],"b557":[["Her resignation surprised everyone.","Su renuncia sorprendió a todos."]],"b558":[["Heavy rain caused floods in the south.","Las lluvias fuertes causaron inundaciones en el sur."]],"b559":[["There’s a shortage of doctors in rural areas.","Faltan médicos en las zonas rurales."]],"b560":[["The landscape changes after the mountains.","El paisaje cambia después de la cordillera."]],"b561":[["I read on my commute.","Leo en el trayecto al trabajo."]],"b562":[["The airport is on the outskirts of town.","El aeropuerto está en las afueras de la ciudad."]],"b563":[["She copes well with pressure.","Maneja bien la presión."]],"b564":[["I keep putting off going to the dentist.","Sigo postergando ir al dentista."]],"b565":[["I can’t get rid of this cold.","No me puedo sacar este resfriado."]],"b566":[["Who will take over when you leave?","¿Quién se hará cargo cuando te vayas?"]],"b567":[["I walk fast, but I can’t keep up with you.","Camino rápido, pero no te alcanzo."]],"b568":[["It’s worthwhile visiting the old town.","Vale la pena visitar el casco antiguo."]],"b569":[["The headline is very misleading.","El titular es muy engañoso."]],"b570":[["Try to be consistent with your study.","Trata de ser constante con tu estudio."]],"b571":[["Change is inevitable.","El cambio es inevitable."]],"b572":[["The kids were eager to open their presents.","Los niños estaban ansiosos por abrir sus regalos."]],"b573":[["The museum is currently closed.","El museo está cerrado actualmente."],["What are you currently reading?","¿Qué estás leyendo ahora?"]],"b574":[["My sister is pregnant with twins.","Mi hermana está embarazada de mellizos."],["Pregnant women shouldn’t drink alcohol.","Las mujeres embarazadas no deberían tomar alcohol."]],"b575":[["The nurse assisted the doctor.","La enfermera asistió al médico."],["How may I assist you?","¿En qué le puedo ayudar?"]],"b576":[["Over a hundred people attended the meeting.","Más de cien personas asistieron a la reunión."],["My kids attend a bilingual school.","Mis hijos van a un colegio bilingüe."]],"b577":[["I bought this novel in a second-hand bookshop.","Compré esta novela en una librería de libros usados."],["The bookshop also sells coffee.","La librería también vende café."]],"b578":[["She didn’t realise how late it was.","No se dio cuenta de lo tarde que era."],["I realised I’d left my wallet at home.","Me di cuenta de que había dejado la billetera en casa."]],"b579":[["Wear sensible shoes for the hike.","Usa zapatos cómodos para la caminata."],["She’s a very sensible person.","Es una persona muy sensata."]],"b580":[["He’s very sensitive about his age.","Es muy sensible con el tema de su edad."],["This is sensitive information.","Esta es información confidencial."]],"b581":[["Which team do you support?","¿De qué equipo eres hincha?"],["Thanks for your support.","Gracias por tu apoyo."]],"b582":[["I can’t stand waiting in line.","No soporto hacer fila."],["Please stand here.","Párese aquí, por favor."]],"b583":[["It’s twenty degrees outside.","Afuera hace veinte grados."],["She has a degree in law.","Tiene un título en derecho."]],"b584":[["Remove the pan from the heat.","Saca la sartén del fuego."],["How do I remove this app?","¿Cómo borro esta app?"]],"b585":[["Cotton is a natural fabric.","El algodón es una tela natural."],["I need some fabric for the curtains.","Necesito tela para las cortinas."]],"b586":[["The factory closed last year.","La fábrica cerró el año pasado."],["We visited a chocolate factory.","Visitamos una fábrica de chocolate."]],"b587":[["He introduced me to his parents.","Me presentó a sus padres."],["They introduced a new rule.","Introdujeron una nueva regla."]],"b588":[["Take the second exit.","Toma la segunda salida."],["The emergency exit is at the back.","La salida de emergencia está atrás."]],"b589":[["Hard work is the key to success.","El trabajo duro es la clave del éxito."],["The party was a huge success.","La fiesta fue un gran éxito."]],"b590":[["Eat more fiber if you’re constipated.","Come más fibra si estás estreñido."]],"b591":[["She has a cold and stayed home.","Está resfriada y se quedó en casa."]],"b592":[["The topic is open for discussion.","El tema está abierto a discusión."]],"b593":[["That’s a good argument.","Ese es un buen argumento."]],"b594":[["The game was called off because of the rain.","El partido se suspendió por la lluvia."]],"b595":[["They carried on working after dinner.","Siguieron trabajando después de la cena."]],"b596":[["I came across this article yesterday.","Ayer me encontré con este artículo."]],"b597":[["Our holiday plans fell through.","Nuestros planes de vacaciones se cayeron."]],"b598":[["Did you follow up with the client?","¿Hiciste el seguimiento con el cliente?"]],"b599":[["He couldn’t get his point across.","No logró hacerse entender."]],"b600":[["Can we go over the plan once more?","¿Podemos repasar el plan una vez más?"]],"b601":[["Hold off on buying a car until prices drop.","Espera para comprar auto hasta que bajen los precios."]],"b602":[["Many factories laid off workers during the crisis.","Muchas fábricas despidieron trabajadores durante la crisis."]],"b603":[["The police are looking into the case.","La policía está investigando el caso."]],"b604":[["Nothing can make up for lost time.","Nada compensa el tiempo perdido."]],"b605":[["Let’s narrow down the list to five.","Reduzcamos la lista a cinco."]],"b606":[["Kids pick up on everything.","Los niños se dan cuenta de todo."]],"b607":[["The doctor ruled out anything serious.","El médico descartó algo grave."]],"b608":[["The contract sets out the terms clearly.","El contrato establece las condiciones claramente."]],"b609":[["We need to sort out this mess.","Tenemos que solucionar este desorden."]],"b610":[["Bright colors stand out.","Los colores vivos destacan."]],"b611":[["She stepped down as team leader.","Dejó el cargo de jefa de equipo."]],"b612":[["I can’t take on any more work.","No puedo asumir más trabajo."]],"b613":[["The party started to wind down after midnight.","La fiesta empezó a decaer después de medianoche."]],"b614":[["Always back up your files.","Siempre haz respaldo de tus archivos."]],"b615":[["I’m brushing up on my English before the trip.","Estoy repasando mi inglés antes del viaje."]],"b616":[["We ironed out the last details.","Resolvimos los últimos detalles."]],"b617":[["Don’t gloss over the problems.","No pases por alto los problemas."]],"b618":[["He tried to fob me off with a cheap phone.","Trató de encajarme un celular barato."]],"b619":[["You can bank on her to be on time.","Puedes contar con que llegue a la hora."]],"b620":[["The trial dragged on for months.","El juicio se alargó durante meses."]],"b621":[["If everyone chips in, we can buy a cake.","Si todos ponemos, podemos comprar una torta."]],"b622":[["The factory churns out thousands of cars a day.","La fábrica produce miles de autos al día."]],"b623":[["Plastic bags are being phased out.","Las bolsas plásticas se están eliminando gradualmente."]],"b624":[["The government played down the risks.","El gobierno minimizó los riesgos."]],"b625":[["Most of my stress stems from work.","La mayor parte de mi estrés viene del trabajo."]],"b626":[["A game is a good way to break the ice.","Un juego es una buena forma de romper el hielo."]],"b627":[["Before we start, are we all on the same page?","Antes de empezar, ¿estamos todos de acuerdo?"]],"b628":[["The builders cut corners and the roof leaks.","Los constructores hicieron todo a la rápida y el techo gotea."]],"b629":[["Driving on the left is hard until you get the hang of it.","Manejar por la izquierda cuesta hasta que le agarras la mano."]],"b630":[["“The problem is the data.” “You’ve hit the nail on the head.”","«El problema son los datos.» «Diste en el clavo.»"]],"b631":[["I’ll keep you posted on the trip.","Te mantengo al tanto del viaje."]],"b632":[["We sent the proposal, so the ball is in their court.","Mandamos la propuesta, así que ahora depende de ellos."]],"b633":[["The date of the wedding is still up in the air.","La fecha de la boda todavía está en el aire."]],"b634":[["I’m tired, I’m calling it a day.","Estoy cansado, por hoy lo dejo."]],"b635":[["Don’t worry, the interview will be a piece of cake.","No te preocupes, la entrevista va a ser pan comido."]],"b636":[["The hotel staff went the extra mile for us.","El personal del hotel se esforzó más de la cuenta por nosotros."]],"b637":[["Politicians often beat around the bush.","Los políticos a menudo se andan con rodeos."]],"b638":[["We see each other once in a blue moon.","Nos vemos muy de vez en cuando."]],"b639":[["You’ll be in hot water if Mom finds out.","Te vas a meter en un lío si la mamá se entera."]],"b640":[["Don’t bite off more than you can chew this semester.","No te eches más de lo que puedes este semestre."]],"b641":[["Nobody mentioned the elephant in the room: the layoffs.","Nadie mencionó el tema que todos evitaban: los despidos."]],"b642":[["Every time I finish, the boss moves the goalposts.","Cada vez que termino, el jefe cambia las reglas del juego."]],"b643":[["The rain was a blessing in disguise; we found a great café.","La lluvia fue una bendición disfrazada; encontramos un café genial."]],"b644":[["She can’t help you now; she has a lot on her plate.","No te puede ayudar ahora; tiene muchas cosas encima."]],"b645":[["Stop sitting on the fence and pick one.","Deja de estar entre dos aguas y elige uno."]],"b646":[["If you read between the lines, he wants to quit.","Si lees entre líneas, quiere renunciar."]],"b647":[["We don’t have much time, so let me cut to the chase.","No tenemos mucho tiempo, así que voy al grano."]],"b648":[["The hotel was a far cry from the photos.","El hotel no se parecía en nada a las fotos."]],"b649":[["He passed the exam by the skin of his teeth.","Aprobó el examen por un pelo."]],"b650":[["It’s hard to make a decision when you’re tired.","Es difícil tomar una decisión cuando estás cansado."]],"b651":[["I made a mistake in the email.","Cometí un error en el correo."]],"b652":[["Do some research before you buy a car.","Investiga un poco antes de comprar un auto."]],"b653":[["You look tired, take a break.","Te ves cansado, toma un descanso."]],"b654":[["Nobody paid attention to the warning.","Nadie prestó atención a la advertencia."]],"b655":[["The article raises questions about safety.","El artículo plantea preguntas sobre la seguridad."]],"b656":[["What conclusion did you draw from the data?","¿Qué conclusión sacaste de los datos?"]],"b657":[["I always meet my deadlines.","Siempre cumplo mis plazos."]],"b658":[["The two countries reached an agreement on trade.","Los dos países llegaron a un acuerdo comercial."]],"b659":[["Bear in mind that shops close early on Sundays.","Ten en cuenta que las tiendas cierran temprano los domingos."]],"b660":[["If you don’t save your work, you run the risk of losing it.","Si no guardas tu trabajo, corres el riesgo de perderlo."]],"b661":[["Set a goal of ten new words a day.","Ponte la meta de diez palabras nuevas al día."]],"b662":[["Expect heavy traffic on the highway this weekend.","Se espera mucho tráfico en la carretera este fin de semana."]],"b663":[["There’s a strong argument for working from home.","Hay un argumento sólido a favor del teletrabajo."]],"b664":[["It’s highly unlikely that he’ll come.","Es muy poco probable que venga."]],"b665":[["The fans were bitterly disappointed.","Los hinchas quedaron muy decepcionados."]],"b666":[["Rising sea levels pose a threat to coastal cities.","El aumento del nivel del mar es una amenaza para las ciudades costeras."]],"b667":[["Can you shed some light on what happened?","¿Puedes aclarar un poco lo que pasó?"]],"b668":[["The new manager made sweeping changes.","El nuevo gerente hizo cambios radicales."]],"b669":[["Thank you for your time. I look forward to hearing from you.","Gracias por su tiempo. Quedo atento a su respuesta."]],"b670":[["Please find attached my CV and cover letter.","Adjunto mi currículum y carta de presentación."]],"b671":[["I reached out to an old friend on LinkedIn.","Contacté a un viejo amigo por LinkedIn."]],"b672":[["Please send me the agenda before the meeting.","Mándame la agenda antes de la reunión, por favor."]],"b673":[["I’ll send the minutes after the meeting.","Mando el acta después de la reunión."]],"b674":[["Each action item needs an owner.","Cada tarea pendiente necesita un responsable."]],"b675":[["The team’s headcount doubled this year.","La dotación del equipo se duplicó este año."]],"b676":[["We should leverage our contacts in Spain.","Deberíamos aprovechar nuestros contactos en España."]],"b677":[["Let’s agree on the scope before we start.","Acordemos el alcance antes de empezar."]],"b678":[["The conflict escalated quickly.","El conflicto escaló rápidamente."]],"b679":[["The product roadmap is on the shared drive.","La hoja de ruta del producto está en la carpeta compartida."]],"b680":[["Without buy-in from the team, the change will fail.","Sin el apoyo del equipo, el cambio va a fracasar."]],"b681":[["The deliverables are due at the end of March.","Los entregables vencen a fines de marzo."]],"b682":[["I’ll touch base with you after my holiday.","Te contacto después de mis vacaciones."]],"b683":[["The new policy met strong pushback from staff.","La nueva política encontró fuerte resistencia del personal."]],"b684":[["The app streamlines the booking process.","La app simplifica el proceso de reserva."]],"b685":[["Notwithstanding the rain, the event was a success.","A pesar de la lluvia, el evento fue un éxito."]],"b686":[["The hotel was nice, albeit a bit small.","El hotel era bonito, aunque un poco pequeño."]],"b687":[["She trained hard, thereby improving her time.","Entrenó duro, mejorando así su tiempo."]],"b688":[["We have an agreement whereby we share the costs.","Tenemos un acuerdo por el cual compartimos los costos."]],"b689":[["I’ll help, insofar as I can.","Ayudaré en la medida en que pueda."]],"b690":[["To some extent, it was our fault.","En cierta medida, fue culpa nuestra."]],"b691":[["By and large, people here are friendly.","En general, la gente aquí es amable."]],"b692":[["On the whole, I enjoyed the course.","En general, disfruté el curso."]],"b693":[["Admittedly, I should have called earlier.","Lo reconozco, debí haber llamado antes."]],"b694":[["Presumably, the train is delayed.","Supongo que el tren viene atrasado."]],"b695":[["He keeps meticulous records of his expenses.","Lleva un registro minucioso de sus gastos."]],"b696":[["His answer was deliberately ambiguous.","Su respuesta fue ambigua a propósito."]],"b697":[["Her excuse sounded plausible.","Su excusa sonaba creíble."]],"b698":[["The journey was long and tedious.","El viaje fue largo y tedioso."]],"b699":[["The city faced an unprecedented heat wave.","La ciudad enfrentó una ola de calor sin precedentes."]],"b700":[["The film tells a compelling story.","La película cuenta una historia muy atrapante."]],"b701":[["The amount of paperwork was daunting.","La cantidad de trámites era intimidante."]],"b702":[["The local economy proved resilient.","La economía local resultó resistente."]],"b703":[["We made tentative plans for Saturday.","Hicimos planes provisorios para el sábado."]],"b704":[["It was a blatant attempt to avoid tax.","Fue un intento descarado de evadir impuestos."]],"b705":[["Coffee shops are ubiquitous in this city.","Las cafeterías están en todas partes en esta ciudad."]],"b706":[["The old suitcase was heavy and cumbersome.","La maleta vieja era pesada y engorrosa."]],"b707":[["The smell of smoke was pervasive.","El olor a humo lo impregnaba todo."]],"b708":[["Sleep was elusive the night before the exam.","El sueño no llegaba la noche antes del examen."]],"b709":[["Let me be candid with you: I’m not convinced.","Seré franco contigo: no estoy convencido."]],"b710":[["She is scrupulously honest.","Es de una honestidad escrupulosa."]],"b711":[["A trade-off analysis helped us choose the vendor.","Un análisis de costo-beneficio nos ayudó a elegir al proveedor."]],"b712":[["This phone sets a new benchmark for battery life.","Este celular marca un nuevo estándar en duración de batería."]],"b713":[["The company has an annual turnover of ten million.","La empresa factura diez millones al año."]],"b714":[["The hospital faces a shortfall of nurses.","Al hospital le faltan enfermeras."]],"b715":[["Working from home cuts overhead.","Trabajar desde casa reduce los gastos generales."]],"b716":[["The pilot briefed the crew before the flight.","El piloto informó a la tripulación antes del vuelo."]],"b717":[["Many companies outsource their IT.","Muchas empresas externalizan su informática."]],"b718":[["Tickets for the final are very sought-after.","Las entradas para la final son muy codiciadas."]],"b719":[["Trust underpins every good relationship.","La confianza sostiene toda buena relación."]],"b720":[["Students spearheaded the campaign.","Los estudiantes encabezaron la campaña."]],"b721":[["I don’t understand the rationale for the new rule.","No entiendo el fundamento de la nueva regla."]],"b722":[["Always have a contingency plan when you travel.","Siempre ten un plan de contingencia cuando viajes."]],"b723":[["I can empathise with how you feel.","Entiendo cómo te sientes."]],"b724":[["Journalists must act with integrity.","Los periodistas deben actuar con integridad."]],"b725":[["Constant criticism undermines motivation.","Las críticas constantes socavan la motivación."]],"b726":[["We cherish every moment with our kids.","Atesoramos cada momento con nuestros hijos."]],"b727":[["He resents having to work on weekends.","Le molesta tener que trabajar los fines de semana."]],"b728":[["Life is too short to hold grudges.","La vida es demasiado corta para guardar rencor."]],"b729":[["Teenagers care a lot about what their peers think.","A los adolescentes les importa mucho lo que piensan sus pares."]],"b730":[["Mothers bond with their babies quickly.","Las madres crean un vínculo rápido con sus bebés."]],"b731":[["After winning, the team got complacent.","Después de ganar, el equipo se confió."]],"b732":[["Gregarious people love big parties.","A las personas sociables les encantan las fiestas grandes."]],"b733":[["He kept an aloof silence during dinner.","Mantuvo un silencio distante durante la cena."]],"b734":[["Flights produce a lot of carbon emissions.","Los vuelos generan muchas emisiones de carbono."]],"b735":[["Fishing has depleted the ocean’s stocks.","La pesca ha agotado las reservas del océano."]],"b736":[["Forests are essential for biodiversity.","Los bosques son esenciales para la biodiversidad."]],"b737":[["Trees mitigate the effects of heat in cities.","Los árboles mitigan los efectos del calor en las ciudades."]],"b738":[["The decision is irreversible.","La decisión es irreversible."]],"b739":[["Some people thrive under pressure.","Algunas personas rinden mejor bajo presión."]],"b740":[["The scarcity of housing pushes prices up.","La escasez de viviendas sube los precios."]],"b741":[["Arguing will only exacerbate the problem.","Discutir solo va a empeorar el problema."]],"b742":[["Gentrification is changing the old neighbourhood.","La gentrificación está cambiando el barrio antiguo."]],"b743":[["Nasal congestion kept me awake.","La congestión nasal no me dejó dormir."]],"b744":[["Urban sprawl means longer commutes.","La expansión urbana significa trayectos más largos."]],"b745":[["Kindly acknowledge receipt of the documents.","Le ruego acusar recibo de los documentos."]],"b746":[["The group advocates for cleaner air.","El grupo aboga por un aire más limpio."]],"b747":[["All products comply with EU standards.","Todos los productos cumplen las normas de la UE."]],"b748":[["The photo conveys a sense of calm.","La foto transmite una sensación de calma."]],"b749":[["In the fog I could barely discern the road.","Con la neblina apenas distinguía el camino."]],"b750":[["The singer endorses a sports brand.","El cantante es la imagen de una marca deportiva."]],"b751":[["Teachers should foster curiosity.","Los profesores deberían fomentar la curiosidad."]],"b752":[["The snow hindered the rescue.","La nieve dificultó el rescate."]],"b753":[["The guide outlined the main rules.","La guía resumió las reglas principales."]],"b754":[["I need to refine my CV.","Tengo que pulir mi currículum."]],"b755":[["The city is tackling air pollution.","La ciudad está enfrentando la contaminación del aire."]],"b756":[["The situation doesn’t warrant panic.","La situación no justifica el pánico."]],"b757":[["The journalist couldn’t substantiate the story.","El periodista no pudo respaldar la historia."]],"b758":[["Some apps circumvent the privacy settings.","Algunas apps eluden la configuración de privacidad."]],"b759":[["A walk can alleviate stress.","Una caminata puede aliviar el estrés."]],"b760":[["Two witnesses corroborated her story.","Dos testigos corroboraron su relato."]],"b761":[["The crisis galvanised the community into action.","La crisis movilizó a la comunidad."]],"b762":[["She relinquished her seat on the board.","Renunció a su puesto en el directorio."]],"b763":[["Read the contract and scrutinise every clause.","Lee el contrato y examina cada cláusula."]],"b764":[["The two friends finally reconciled.","Los dos amigos por fin se reconciliaron."]],"b765":[["The film offers a nuanced view of immigration.","La película ofrece una mirada matizada de la inmigración."]],"b766":[["The rules seem completely arbitrary.","Las reglas parecen totalmente arbitrarias."]],"b767":[["The guidebook is very comprehensive.","La guía es muy completa."]],"b768":[["The sign was placed in a conspicuous spot.","El letrero estaba en un lugar muy visible."]],"b769":[["Too much screen time is detrimental to sleep.","Demasiado tiempo de pantalla perjudica el sueño."]],"b770":[["His behavior has been erratic lately.","Su comportamiento ha sido errático últimamente."]],"b771":[["Students learn to be frugal.","Los estudiantes aprenden a ser austeros."]],"b772":[["Risk is inherent in any investment.","El riesgo es inherente a toda inversión."]],"b773":[["The carpet has an intricate design.","La alfombra tiene un diseño intrincado."]],"b774":[["Even mundane chores can be relaxing.","Hasta las tareas más rutinarias pueden ser relajantes."]],"b775":[["Picasso was a prolific artist.","Picasso fue un artista prolífico."]],"b776":[["Ignore spurious claims on social media.","Ignora las afirmaciones falsas en redes sociales."]],"b777":[["Her speech was succinct and powerful.","Su discurso fue breve y potente."]],"b778":[["His grasp of the facts was tenuous.","Su conocimiento de los hechos era endeble."]],"b779":[["Wine is made from grapes.","El vino se hace con uvas."],["Wash the grapes before you eat them.","Lava las uvas antes de comerlas."]],"b780":[["I drink hot water with lemon.","Tomo agua caliente con limón."],["This lemon is very sour.","Este limón está muy ácido."]],"b781":[["I don’t like garlic.","No me gusta el ajo."],["Fry the garlic for one minute.","Fríe el ajo un minuto."]],"b782":[["Add salt and pepper.","Agrega sal y pimienta."],["Red peppers are sweet.","Los pimentones rojos son dulces."]],"b783":[["We had a snack before the movie.","Comimos algo antes de la película."],["Nuts are a healthy snack.","Los frutos secos son un snack sano."]],"b784":[["I’m full, no dessert for me.","Estoy lleno, para mí nada de postre."],["Ice cream is my favorite dessert.","El helado es mi postre favorito."]],"b785":[["I’d like fried eggs, please.","Quisiera huevos fritos, por favor."],["Fried chicken is not very healthy.","El pollo frito no es muy sano."]],"b786":[["Onions make me cry.","La cebolla me hace llorar."],["No onions on my burger, please.","Sin cebolla en mi hamburguesa, por favor."]],"b787":[["Carrots are good for your eyes.","Las zanahorias son buenas para la vista."],["Cut the carrots into small pieces.","Corta las zanahorias en trozos pequeños."]],"b788":[["The butter is too hard.","La mantequilla está muy dura."],["Use butter, not oil.","Usa mantequilla, no aceite."]],"b789":[["My plate is empty.","Mi plato está vacío."],["She broke a plate.","Quebró un plato."]],"b790":[["I eat pasta with a fork.","Como la pasta con tenedor."],["The fork goes on the left.","El tenedor va a la izquierda."]],"b791":[["I need a knife to cut the bread.","Necesito un cuchillo para cortar el pan."],["Pass me the knife, please.","Pásame el cuchillo, por favor."]],"b792":[["We drank a bottle of wine.","Nos tomamos una botella de vino."],["Recycle the plastic bottles.","Recicla las botellas plásticas."]],"b793":[["There’s a spider on the ceiling.","Hay una araña en el techo."],["We painted the ceiling white.","Pintamos el techo de blanco."]],"b794":[["The roof needs repairs.","El techo necesita reparaciones."],["There’s snow on the roof.","Hay nieve en el techo."]],"b795":[["Don’t throw rubbish in the street.","No botes basura en la calle."],["The rubbish is collected on Tuesday.","La basura se retira el martes."]],"b796":[["This pillow is too soft.","Esta almohada es demasiado blanda."],["Can I have an extra pillow?","¿Me da una almohada extra?"]],"b797":[["The baby is under a blanket.","La guagua está tapada con una manta."],["I sleep with two blankets in winter.","En invierno duermo con dos frazadas."]],"b798":[["The mirror is in the hall.","El espejo está en el pasillo."],["He looked at himself in the mirror.","Se miró en el espejo."]],"b799":[["Put the cups on the shelf.","Pon las tazas en la repisa."],["The shelf is full of books.","La repisa está llena de libros."]],"b800":[["Our apartment has a small balcony.","Nuestro departamento tiene un balcón pequeño."],["I grow herbs on the balcony.","Cultivo hierbas en el balcón."]],"b801":[["This magnet is a souvenir from Rome.","Este imán es un recuerdo de Roma."],["The souvenir shop is next to the museum.","La tienda de recuerdos está al lado del museo."]],"b802":[["The hotel has a hundred guests.","El hotel tiene cien huéspedes."],["Be my guest!","¡Adelante, por favor!"]],"b803":[["We met at a friend’s wedding.","Nos conocimos en la boda de un amigo."],["What should I wear to the wedding?","¿Qué me pongo para la boda?"]],"b804":[["I’ll be ready in a couple of minutes.","Estoy listo en un par de minutos."],["A young couple lives next door.","Al lado vive una pareja joven."]],"b805":[["Teenagers sleep a lot.","Los adolescentes duermen mucho."],["As a teenager, I played the guitar.","De adolescente, tocaba guitarra."]],"b806":[["My grandparents live in the countryside.","Mis abuelos viven en el campo."],["My grandparents met at a dance.","Mis abuelos se conocieron en un baile."]],"b807":[["My throat hurts when I swallow.","Me duele la garganta al tragar."],["Clear your throat before you speak.","Aclárate la garganta antes de hablar."]],"b808":[["My knees hurt when I run.","Me duelen las rodillas cuando corro."],["The child sat on my knee.","El niño se sentó en mi rodilla."]],"b809":[["She put her hand on my shoulder.","Me puso la mano en el hombro."],["I carry my bag on my shoulder.","Llevo el bolso al hombro."]],"b810":[["Fasten your seat belt.","Abróchate el cinturón."],["I need a new leather belt.","Necesito un cinturón de cuero nuevo."]],"b811":[["Take off your boots at the door.","Sácate las botas en la puerta."],["These boots are waterproof.","Estas botas son impermeables."]],"b812":[["I lost one of my gloves.","Perdí uno de mis guantes."],["Wear gloves when you clean.","Usa guantes cuando limpies."]],"b813":[["My grandmother knitted me a scarf.","Mi abuela me tejió una bufanda."],["Don’t forget your scarf.","No olvides tu bufanda."]],"b814":[["I get up at six on weekdays.","Los días de semana me levanto a las seis."],["The museum is quieter on weekdays.","El museo está más tranquilo entre semana."]],"b815":[["We’re going to Spain for a fortnight.","Vamos a España por dos semanas."],["I get paid every fortnight.","Me pagan cada quince días."]],"b816":[["The shop is open until midnight.","La tienda abre hasta la medianoche."],["We arrived at midnight.","Llegamos a medianoche."]],"b817":[["Check-out is at noon.","La salida del hotel es a mediodía."],["It’s hot at noon.","A mediodía hace calor."]],"b818":[["We took a boat to the island.","Tomamos un bote a la isla."],["Easter Island is part of Chile.","Isla de Pascua es parte de Chile."]],"b819":[["It almost never rains in the desert.","En el desierto casi nunca llueve."],["The desert is cold at night.","El desierto es frío en la noche."]],"b820":[["Our house is on a hill.","Nuestra casa está en un cerro."],["Valparaíso is a city of hills.","Valparaíso es una ciudad de cerros."]],"b821":[["The children run across the field.","Los niños corren por el campo."],["What field do you work in?","¿En qué área trabajas?"]],"b822":[["Do you have any animals at home?","¿Tienes animales en casa?"],["Please don’t feed the animals.","Por favor, no alimente a los animales."]],"b823":[["The horse is eating grass.","El caballo está comiendo pasto."],["I fell off a horse as a child.","De niño me caí de un caballo."]],"b824":[["We got married at the town hall.","Nos casamos en la municipalidad."],["The town hall is closed on weekends.","La municipalidad cierra los fines de semana."]],"b825":[["Let’s meet in the main square.","Juntémonos en la plaza principal."],["The square is full of pigeons.","La plaza está llena de palomas."]],"b826":[["I buy bread at the bakery every morning.","Compro pan en la panadería todas las mañanas."],["The bakery smells wonderful.","La panadería huele increíble."]],"b827":[["The gym is open 24 hours.","El gimnasio abre las 24 horas."],["I joined a gym near my office.","Me inscribí en un gimnasio cerca de la oficina."]],"b828":[["I reported the theft at the police station.","Denuncié el robo en la comisaría."],["The police station is on Main Street.","La comisaría está en la calle principal."]],"b829":[["I lent her my car.","Le presté mi auto."],["Can you lend me your pen?","¿Me prestas tu lápiz?"]],"b830":[["The plumber fixed the leak.","El gasfíter arregló la filtración."],["My phone screen needs fixing.","Hay que arreglar la pantalla de mi celular."]],"b831":[["Don’t laugh at me!","¡No te rías de mí!"],["The film made me laugh.","La película me hizo reír."]],"b832":[["The baby cried all night.","La guagua lloró toda la noche."],["I cried at the end of the movie.","Lloré al final de la película."]],"b833":[["She smiled at me.","Me sonrió."],["He never smiles in photos.","Nunca sonríe en las fotos."]],"b834":[["There’s no need to hurry.","No hay apuro."],["I was in a hurry this morning.","Esta mañana andaba apurado."]],"b835":[["Make yourself comfortable.","Ponte cómodo."],["The hotel bed was very comfortable.","La cama del hotel era muy cómoda."]],"b836":[["Old people often feel lonely.","Las personas mayores a menudo se sienten solas."],["It’s a lonely road at night.","Es un camino solitario de noche."]],"b837":[["That’s not funny.","Eso no es gracioso."],["She told a funny story.","Contó una historia graciosa."]],"b838":[["Be careful with that glass.","Cuidado con ese vaso."],["She’s a careful driver.","Es una conductora cuidadosa."]],"b839":[["I’m full, thank you.","Estoy lleno, gracias."],["The glass is full.","El vaso está lleno."]],"b840":[["The streets are empty at night.","Las calles están vacías de noche."],["Empty your pockets, please.","Vacíe sus bolsillos, por favor."]],"b841":[["I need clean clothes.","Necesito ropa limpia."],["Keep your room clean.","Mantén tu pieza limpia."]],"b842":[["Don’t put dirty dishes in the sink.","No dejes los platos sucios en el lavaplatos."],["Your hands are dirty.","Tienes las manos sucias."]],"b843":[["He’s very strong.","Es muy fuerte."],["There’s a strong wind today.","Hoy hay viento fuerte."]],"b844":[["He took voluntary redundancy.","Se acogió al retiro voluntario."]],"b845":[["We’re on a tight budget this month.","Este mes tenemos un presupuesto ajustado."]],"b846":[["The bank refused our loan.","El banco rechazó nuestro préstamo."]],"b847":[["We pay the mortgage every month.","Pagamos el crédito hipotecario cada mes."]],"b848":[["Many students are in debt.","Muchos estudiantes están endeudados."]],"b849":[["The shop gave me a full refund.","La tienda me devolvió todo el dinero."]],"b850":[["The warranty doesn’t cover water damage.","La garantía no cubre daños por agua."]],"b851":[["I want to make a complaint.","Quiero poner un reclamo."]],"b852":[["Education can reduce inequality.","La educación puede reducir la desigualdad."]],"b853":[["The welfare of the children comes first.","El bienestar de los niños es lo primero."]],"b854":[["Who do you think will win the election?","¿Quién crees que va a ganar la elección?"]],"b855":[["The government raised taxes.","El gobierno subió los impuestos."]],"b856":[["Wearing a seat belt is the law.","Usar cinturón de seguridad es obligatorio por ley."]],"b857":[["Many people lost their jobs in the recession.","Mucha gente perdió su trabajo en la recesión."]],"b858":[["High inflation makes everything more expensive.","La inflación alta encarece todo."]],"b859":[["I feel self-conscious when I speak in public.","Me siento cohibido cuando hablo en público."]],"b860":[["My flatmate never washes the dishes.","Mi compañero de departamento nunca lava los platos."]],"b861":[["The plan is very ambitious.","El plan es muy ambicioso."]],"b862":[["Be cautious when you drive in the snow.","Sé prudente al manejar con nieve."]],"b863":[["My grandparents are very generous.","Mis abuelos son muy generosos."]],"b864":[["The waiter was really rude to us.","El mesero fue muy grosero con nosotros."]],"b865":[["Her English has improved noticeably.","Su inglés ha mejorado notablemente."]],"b866":[["I found a temporary job for the summer.","Encontré un trabajo temporal para el verano."]],"b867":[["The schedule gives us a bit of leeway.","El calendario nos da algo de margen."]],"b868":[["Due to an oversight, your order was not sent.","Por un descuido, su pedido no se envió."]],"b869":[["The first meeting laid the groundwork for the deal.","La primera reunión sentó las bases del acuerdo."]],"b870":[["The fallout from the scandal lasted months.","Las consecuencias del escándalo duraron meses."]],"b871":[["I have a backlog of emails after my holiday.","Tengo correos acumulados después de mis vacaciones."]],"b872":[["Avoid the pitfalls of buying a used car.","Evita los errores típicos al comprar un auto usado."]],"b873":[["Despite the setback, we finished on time.","A pesar del contratiempo, terminamos a tiempo."]],"b874":[["The only downside is the price.","La única desventaja es el precio."]],"b875":[["The airline has a poor safety track record.","La aerolínea tiene un mal historial de seguridad."]],"b876":[["He had the foresight to save money.","Tuvo la previsión de ahorrar dinero."]],"b877":[["The reforms were far-reaching.","Las reformas fueron de gran alcance."]],"b878":[["The police investigation was inconclusive.","La investigación policial no fue concluyente."]],"b879":[["The app offers a seamless experience.","La app ofrece una experiencia fluida."]],"b880":[["Solar energy is a viable option here.","La energía solar es una opción viable aquí."]],"b881":[["The storm caused widespread damage.","La tormenta causó daños generalizados."]],"b882":[["She’s adept at learning languages.","Tiene facilidad para aprender idiomas."]],"b883":[["A quiet room is conducive to sleep.","Una pieza tranquila favorece el sueño."]],"b884":[["I’m prone to colds in winter.","Soy propenso a resfriarme en invierno."]],"b885":[["This bike is light but robust.","Esta bicicleta es liviana pero resistente."]],"b886":[["This attitude is prevalent among young people.","Esta actitud es frecuente entre los jóvenes."]],"b887":[["The task was hard. Nonetheless, we finished it.","La tarea era difícil. Aun así, la terminamos."]],"b888":[["A good teacher builds rapport with students.","Un buen profesor crea una buena relación con sus alumnos."]],"b889":[["Hindsight is twenty-twenty.","Después de que pasan las cosas, todo es obvio."]],"b890":[["My father is very pragmatic.","Mi padre es muy pragmático."]],"b891":[["She wrote a cogent essay on migration.","Escribió un ensayo convincente sobre la migración."]],"b892":[["The salient feature of the design is its simplicity.","El rasgo más destacado del diseño es su simpleza."]],"b893":[["There was a tangible sense of excitement.","Había una emoción palpable."]],"b894":[["He has a volatile temper.","Tiene un carácter explosivo."]],"b895":[["The new tax is highly contentious.","El nuevo impuesto es muy polémico."]],"b896":[["She has a discerning taste in wine.","Tiene un gusto refinado para el vino."]],"b897":[["His ostensible aim was to help.","Su objetivo aparente era ayudar."]],"b898":[["Youth is ephemeral.","La juventud es efímera."]],"b899":[["The pills look innocuous but are strong.","Las pastillas parecen inofensivas, pero son fuertes."]],"b900":[["The conflict remains intractable.","El conflicto sigue sin solución."]],"b901":[["My grandfather was a laconic man.","Mi abuelo era un hombre de pocas palabras."]],"b902":[["Typewriters are obsolete.","Las máquinas de escribir están obsoletas."]],"b903":[["The guard gave my bag a perfunctory glance.","El guardia le echó una mirada superficial a mi bolso."]],"b904":[["Please keep your comments pertinent.","Por favor, que sus comentarios sean pertinentes."]],"b905":[["Fish and chips is the quintessential British meal.","El fish and chips es la comida británica por excelencia."]],"b906":[["His position as manager became untenable.","Su cargo de gerente se volvió insostenible."]],"b907":[["The old sofa was too unwieldy to carry upstairs.","El sofá viejo era demasiado difícil de subir."]],"b908":[["His emails are long and verbose.","Sus correos son largos y verbosos."]],"b909":[["The singer revealed hitherto unknown details.","El cantante reveló detalles hasta ahora desconocidos."]],"b910":[["Henceforth, the office will close at six.","De aquí en adelante, la oficina cerrará a las seis."]],"b911":[["The plan failed, inasmuch as nobody followed it.","El plan fracasó, en la medida en que nadie lo siguió."]],"b912":[["Where to live is a real conundrum for us.","Dónde vivir es un verdadero dilema para nosotros."]],"b913":[["The dichotomy between city and country is fading.","La dicotomía entre ciudad y campo se está desdibujando."]],"b914":[["Exercise is good, but it’s not a panacea.","El ejercicio es bueno, pero no es una solución mágica."]],"b915":[["The offer comes with a caveat: you must sign today.","La oferta tiene una condición: hay que firmar hoy."]],"b916":[["The smartphone caused a paradigm shift in communication.","El smartphone provocó un cambio de paradigma en la comunicación."]],"b917":[["The cyclists rode into a strong headwind.","Los ciclistas pedalearon contra un fuerte viento en contra."]],"b918":[["The lawyers carried out due diligence on the company.","Los abogados hicieron la debida diligencia de la empresa."]],"b919":[["A good night’s sleep bolsters your immune system.","Dormir bien fortalece el sistema inmune."]],"b920":[["The storm curtailed our holiday.","La tormenta acortó nuestras vacaciones."]],"b921":[["The number of visitors dwindled in winter.","El número de visitantes disminuyó en invierno."]],"b922":[["Moving abroad entails a lot of paperwork.","Mudarse al extranjero implica mucho papeleo."]],"b923":[["The injury hampered his performance.","La lesión perjudicó su rendimiento."]],"b924":[["His age doesn’t preclude him from applying.","Su edad no le impide postular."]],"b925":[["The moon is waning.","La luna está menguando."]],"b926":[["He wavered between the two job offers.","Dudó entre las dos ofertas de trabajo."]],"jdata0":[["We cleaned the dataset before the analysis.","Limpiamos el conjunto de datos antes del análisis."]],"jdata1":[["The model predicts which customers will leave.","El modelo predice qué clientes se van a ir."]],"jdata2":[["We trained the model on last year’s data.","Entrenamos el modelo con los datos del año pasado."]],"jdata3":[["Accuracy isn’t the only metric that matters.","La exactitud no es la única métrica que importa."]],"jdata4":[["We added three new features to the model.","Agregamos tres variables nuevas al modelo."]],"jdata5":[["How should we handle the missing values?","¿Cómo deberíamos tratar los valores faltantes?"]],"jdata6":[["One outlier can change the whole average.","Un valor atípico puede cambiar todo el promedio."]],"jdata7":[["A bar chart is easier to read.","Un gráfico de barras es más fácil de leer."]],"jdata8":[["The sales forecast was too optimistic.","El pronóstico de ventas fue demasiado optimista."]],"jdata9":[["On average, customers buy twice a month.","En promedio, los clientes compran dos veces al mes."]],"jdata10":[["The sample isn’t representative.","La muestra no es representativa."]],"jdata11":[["We need to check the model for bias.","Tenemos que revisar si el modelo tiene sesgo."]],"jdata12":[["I don’t have access to the production database.","No tengo acceso a la base de datos de producción."]],"jdata13":[["Can you run this query for me?","¿Puedes correr esta consulta por mí?"]],"jdata14":[["The dashboard updates every hour.","El dashboard se actualiza cada hora."]],"jdata15":[["Can you share the key insights in one slide?","¿Puedes compartir los hallazgos clave en una diapositiva?"]],"jdata16":[["Some stakeholders want weekly updates.","Algunas partes interesadas quieren reportes semanales."]],"jdata17":[["The pipeline failed last night.","El pipeline falló anoche."]],"jdata18":[["I spent the whole day cleaning data.","Pasé todo el día limpiando datos."]],"jdata19":[["The trend is clear after six months.","La tendencia es clara después de seis meses."]],"joffice0":[["The project is behind schedule.","El proyecto está atrasado."]],"joffice1":[["I’ll schedule a call for tomorrow morning.","Voy a agendar una llamada para mañana en la mañana."]],"joffice2":[["Let’s stick to the agenda.","Ciñámonos a la agenda."]],"joffice3":[["The report is due on Friday.","El informe es para el viernes."]],"joffice4":[["The budget for next year is smaller.","El presupuesto del próximo año es más chico."]],"joffice5":[["The invoice hasn’t been paid yet.","La factura todavía no se ha pagado."]],"joffice6":[["I’m following up on my email from last week.","Hago seguimiento a mi correo de la semana pasada."]],"joffice7":[["The attachment is too big to send.","El archivo adjunto es demasiado grande para enviarlo."]],"joffice8":[["Sorry for the late reply.","Perdón por la demora en responder."]],"joffice9":[["I need to talk to my manager about a raise.","Tengo que hablar con mi jefe sobre un aumento."]],"joffice10":[["They hired a new designer.","Contrataron a un diseñador nuevo."]],"joffice11":[["I’m thinking of quitting my job.","Estoy pensando en renunciar a mi trabajo."]],"joffice12":[["I need a day off to rest.","Necesito un día libre para descansar."]],"joffice13":[["What are your goals for this quarter?","¿Cuáles son tus metas para este trimestre?"]],"joffice14":[["I’d love some feedback on my presentation.","Me encantaría recibir comentarios sobre mi presentación."]],"u0":[["Don’t worry, the test is a piece of cake.","No te preocupes, la prueba es pan comido."]],"u1":[["A good question can break the ice.","Una buena pregunta puede romper el hielo."]],"u2":[["She’s feeling under the weather, so she stayed home.","Se siente medio enferma, así que se quedó en casa."]],"u3":[["We can’t go out, it’s raining cats and dogs.","No podemos salir, está lloviendo a cántaros."]],"u4":[["Fixing the car cost an arm and a leg.","Arreglar el auto costó un ojo de la cara."]],"u5":[["Exams start Monday, so I’m hitting the books.","Los exámenes empiezan el lunes, así que me pongo a estudiar."]],"u6":[["Break a leg tonight at the concert!","¡Mucha suerte esta noche en el concierto!"]],"u7":[["We’ve done enough, let’s call it a day.","Ya hicimos suficiente, dejémoslo por hoy."]],"u8":[["My brother calls me once in a blue moon.","Mi hermano me llama muy de vez en cuando."]],"u9":[["After the meeting, we were all on the same page.","Después de la reunión, todos estábamos de acuerdo."]],"u10":[["He always beats around the bush when he’s nervous.","Siempre se va por las ramas cuando está nervioso."]],"u11":[["I got cold feet and didn’t apply.","Me eché para atrás y no postulé."]],"u12":[["Living near the city and the beach gives us the best of both worlds.","Vivir cerca de la ciudad y la playa nos da lo mejor de ambos mundos."]],"u13":[["Keep an eye on the soup while I’m out.","Vigila la sopa mientras salgo."]],"u14":[["Who spilled the beans about the party?","¿Quién reveló lo de la fiesta?"]]};
function exAll(p){var o=[];p.forEach(function(w){o.push(w);(EXS[w.id]||[]).forEach(function(s,i){var x=Object.create(w);x.ex=s[0];x.exEn=s[1];x.sx=i+1;o.push(x)})});return o}
function exMore(w){var a=EXS[w.id];if(!a||!a.length)return '';var n=Math.floor(Date.now()/864e5),s=a[n%a.length],k=n%a.length+1;return '<p class="trl" style="margin-top:12px">'+tl('Another example')+'</p><div class="exrow"><p class="ex">'+esc(s[0])+'</p><button class="icon" data-a="say" data-id="'+w.id+'" data-sx="'+k+'" data-ex="1" aria-label="'+tl('Pronounce sentence')+'">'+ICON+'</button></div><p class="exen">'+esc(s[1])+'</p>'}
function trPool(){
  var p=exAll(pool().filter(function(w){return w.ex&&w.exEn})), lv=curLevel();
  if(!ui.lvf&&lv){var mx=LV.indexOf(lv),f=p.filter(function(w){var l=wLevel(w);return !l||LV.indexOf(l)<=mx});if(f.length>=5)p=f}
  if(trm()!=='type'){var b=p.filter(function(w){return toks(w.ex).length<=12});if(b.length)p=b}
  return p;
}
function startTrans(){
  var p=trPool();
  if(!p.length){ui.trMsg=tl('This category has no sentences yet. Pick another one.');ui.tr=null;return}
  ui.trMsg='';
  ui.tr={qs:freshFirst(p,trKey).slice(0,10),i:0,score:0,res:null,ans:'',hint:false};
}
// Word tiles for the build mode: the sentence's words shuffled, punctuation hidden so it gives nothing away
function tiles(q){
  if(q.tiles) return q.tiles;
  var raw=q.qs[q.i].ex.split(/\s+/).filter(Boolean), t=raw.map(function(r,k){return {k:k,raw:r,show:r.replace(/^[„“"'(¿¡]+|[.,!?;:…"“”')]+$/g,'')||r}}), m;
  for(var n=0;n<6;n++){m=shuffle(t);if(m.some(function(x,k){return x.k!==k}))break}
  q.pick=[]; return (q.tiles=m);
}
function trDone(q,v){
  q.ans=v; q.res=checkTrans(v,q.qs[q.i].ex); seenMark(trKey(q.qs[q.i]));
  if(q.again){sfx(q.res.perfect);return}
  q.score+=q.res.perfect?1:q.res.pct>=0.75?0.5:0;
  mist('tr:'+q.qs[q.i].id,q.res.perfect);
  tick();
}
// Say it: the browser's German speech recognition. It keeps listening through pauses until you tap "Done, check it",
// so you can speak slowly. Where it doesn't exist or the microphone is blocked, you check yourself.
var REC=null;
// Join two pieces of a transcript. Android Chrome repeats the whole phrase in every new result ("wir", "wir essen", ...),
// so a piece that already contains the text so far replaces it, and words that overlap at the seam are not added twice.
function srMerge(a,b){
  a=(a||'').trim(); b=(b||'').trim(); if(!a) return b; if(!b) return a;
  var A=a.split(/\s+/), B=b.split(/\s+/), na=A.map(norm), nb=B.map(norm), ja=na.join(' '), jb=nb.join(' ');
  if(jb.indexOf(ja)===0) return b;
  if(ja.indexOf(jb)>-1) return a;
  for(var k=Math.min(A.length,B.length);k>0;k--) if(na.slice(-k).join(' ')===nb.slice(0,k).join(' ')) return A.concat(B.slice(k)).join(' ');
  return a+' '+b;
}
// Last safety net: drop a word or phrase repeated right after itself ("wir wir essen wir essen" → "wir essen")
function srClean(t){
  var w=t.split(/\s+/).filter(Boolean), changed=true;
  while(changed){changed=false;
    for(var n=Math.floor(w.length/2);n>=1&&!changed;n--) for(var i=0;i+2*n<=w.length;i++){
      if(w.slice(i,i+n).map(norm).join(' ')===w.slice(i+n,i+2*n).map(norm).join(' ')){w.splice(i+n,n);changed=true;break}
    }
  }
  return w.join(' ');
}
function srText(q){return srMerge(q.heard||'',q.sess||'')}
function srAbort(){var r=REC;REC=null;if(r){try{r.onend=r.onresult=r.onerror=null;r.abort()}catch(e){}}}
function srStart(q){
  var r; try{r=new SR()}catch(e){ui.srOff=true;q.listening=false;render();return}
  r.lang='en-US'; r.interimResults=true; r.maxAlternatives=1; r.continuous=true; REC=r;
  r.onresult=function(e){
    if(ui.tr!==q||q.res) return;
    // Rebuild this listening session from all its results each time, so nothing is counted twice
    var t='';
    for(var k=0;k<e.results.length;k++) t=srMerge(t,e.results[k][0].transcript);
    q.sess=t;
    var el=document.getElementById('sr-live'); if(el){el.textContent=srText(q)||tl('…');el.classList.toggle('empty',!srText(q))}
  };
  r.onerror=function(e){
    if(ui.tr!==q) return;
    if(e.error==='not-allowed'||e.error==='service-not-allowed'||e.error==='audio-capture'){q.listening=false;REC=null;ui.srOff=true;q.srMsg=tl('The microphone isn’t available here, so you check yourself.');render()}
    else if(e.error==='network'){q.listening=false;REC=null;q.srMsg=tl('Speech recognition needs an internet connection. Try again.');render()}
  };
  // Browsers end a session after a long silence: start a new one and keep what was heard, until you tap Done
  r.onend=function(){
    if(ui.tr!==q||REC!==r) return;
    q.heard=srText(q); q.sess='';
    if(q.listening&&!q.stopping){srStart(q);return}
    REC=null; srFinish(q);
  };
  try{r.start()}catch(e){q.listening=false;REC=null;ui.srOff=true;render()}
}
function listen(){
  var q=ui.tr; if(!q||q.res||q.listening) return;
  q.listening=true; q.stopping=false; q.heard=''; q.sess=''; q.srMsg=''; render(); srStart(q);
}
function srStop(){var q=ui.tr; if(!q||!q.listening) return; q.stopping=true; render(); if(REC){try{REC.stop()}catch(e){srAbort();srFinish(q)}} else srFinish(q)}
function srFinish(q){
  if(!q.listening) return;
  var t=srText(q); q.listening=false; q.stopping=false; q.sess='';
  if(ui.tr!==q||q.res) return;
  if(!t){q.srMsg=tl('I didn’t hear anything. Tap the microphone and try again.');render();return}
  // Check both what was heard and a version without repeated words, and keep the better match
  var c=srClean(t), ex=q.qs[q.i].ex, sc=function(x){var r=checkTrans(x,ex);return r.perfect?2:r.pct-toks(x).length*0.001};
  trDone(q,sc(c)>=sc(t)?c:t); render();
}
function vTrans(){
  var g=jobGate(); if(g) return chips()+g;
  var h=fhead(), q=ui.tr, md=trm();
  if(!q){
    var lv=curLevel();
    h+='<div class="panel"><h2>'+tl('Translate sentences')+'</h2>'+'<p class="sub">'+tl('Practice whole sentences: you get one in English and answer in German.')+'</p>';
    h+='<div class="seg trseg" role="group" aria-label="'+tl('How to answer')+'">'+[['type',tl('Type it')],['build',tl('Build it')],['say',tl('Say it')]].map(function(o){return '<button data-a="trm" data-v="'+o[0]+'" aria-pressed="'+(md===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>';
    h+='<p class="sub" style="margin:12px 0 0">'+(md==='build'?tl('Tap the German words in the right order. Good for learning word order, like the verb in second place.'):md==='say'?(srOk()?tl('Say the sentence out loud in German and the app checks what it hears. Speaking fixes words in memory better than reading them.'):tl('Your browser can’t listen, so you say the sentence out loud, then compare it with the answer and mark it yourself. This practice doesn’t change your progress.')):tl('Type the sentence. Small typos count as almost right, and umlauts can be typed as ae, oe, ue and ß as ss.'))+'</p>';
    if(lv&&!ui.lvf) h+='<p class="ghint" style="margin-top:8px">'+tl('Sentences up to your level, LV.').replace('LV',lv)+'</p>';
    return h+'<button class="btn wide" data-a="trstart">'+tl('Start')+'</button>'+(ui.trMsg?'<p class="note">'+esc(ui.trMsg)+'</p>':'')+'</div>';
  }
  if(q.i>=q.qs.length){
    var sc=Math.round(q.score*10)/10;
    if(q.review) return h+doneReview(sc,q.qs.length);
    return h+planHit(['sent'])+tl('<div class="done"><h2>All done</h2><div class="score">')+sc+'/'+q.qs.length+'</div><p class="sub">'+(sc>=q.qs.length*0.8?tl('Great translating.'):sc>=q.qs.length*0.5?tl('Good work. Keep going.'):tl('Try these words in Learn first, then come back.'))+tl('</p><button class="btn wide" data-a="trstart">10 more sentences</button>')+'<button class="btn ghost wide" data-a="trexit">'+tl('Change settings')+'</button>'+'</div>';
  }
  var w=q.qs[q.i], r=q.res, self=md==='say'&&!srOk();
  h+=tl('<div class="qtop"><button class="link exit" data-a="trexit">✕ Exit</button></div>')+'<div class="prog"><i style="width:'+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Sentence ')+(q.i+1)+tl(' of ')+q.qs.length+'</p><p class="qlabel">'+(md==='build'?tl('Build this in German'):md==='say'?tl('Say this in German'):tl('Write this in German'))+'</p>';
  h+='<p class="gaps">'+esc(w.exEn)+'</p>';
  if(q.hint||r||q.rev) h+=tl('<p class="ghint">Key word: ')+(w.art?'<span class="art '+ac(w.art)+'">'+w.art+'</span> ':'')+'<b>'+esc(w.de)+'</b> = '+esc(w.en)+'</p>';
  var hintBtn='<button class="btn ghost" data-a="trhint"'+(q.hint?' disabled':'')+'>'+(q.hint?tl('Hint shown'):tl('Hint'))+'</button>';
  if(!r&&md==='build'){
    var t=tiles(q), used={};q.pick.forEach(function(k){used[k]=1});
    h+='<div class="tline" aria-label="'+tl('Your sentence')+'">'+(q.pick.length?q.pick.map(function(k,n){var x=t.filter(function(y){return y.k===k})[0];return '<button class="tile" data-a="tdel" data-v="'+n+'">'+esc(x.show)+'</button>'}).join(''):'<span class="ghint">'+tl('Tap the words below')+'</span>')+'</div>';
    h+='<div class="tiles">'+t.map(function(x){return '<button class="tile'+(used[x.k]?' used':'')+'" data-a="tadd" data-v="'+x.k+'"'+(used[x.k]?' disabled aria-hidden="true"':'')+'>'+esc(x.show)+'</button>'}).join('')+'</div>';
    h+='<div class="row">'+hintBtn+'<button class="btn" data-a="trcheck"'+(q.pick.length<t.length?' disabled':'')+'>'+tl('Check')+'</button></div>';
    h+=tl('<button class="link" data-a="trskip" style="margin-top:12px">Show the answer</button>');
  } else if(!r&&md==='say'&&!self){
    if(q.listening){
      var lt=srText(q);
      h+='<div class="micw"><span class="mic on" aria-hidden="true">'+MIC+'</span><p class="ghint">'+(q.stopping?tl('Checking…'):tl('Listening. Take your time, pauses are fine. Tap Done when you finish.'))+'</p></div>';
      h+='<p class="srlive'+(lt?'':' empty')+'" id="sr-live" aria-live="polite">'+esc(lt||'…')+'</p>';
      h+='<button class="btn wide" data-a="trstop"'+(q.stopping?' disabled':'')+'>'+tl('Done, check it')+'</button><button class="link" data-a="trredo" style="margin-top:10px">'+tl('Start over')+'</button>';
    } else {
      h+='<div class="micw"><button class="mic" data-a="trlisten" aria-label="'+tl('Speak')+'">'+MIC+'</button><p class="ghint">'+tl('Tap the microphone, say the sentence at your own pace, then tap Done.')+'</p></div>';
      if(q.srMsg) h+='<p class="ghint">'+esc(q.srMsg)+'</p>';
      h+='<div class="row">'+hintBtn+'<button class="btn ghost" data-a="trskip">'+tl('Show the answer')+'</button>'+'</div>';
    }
  } else if(!r&&self){
    if(q.srMsg) h+='<p class="ghint">'+esc(q.srMsg)+'</p>';
    if(!q.rev){
      h+='<p class="sub">'+tl('Say it out loud in German, then check.')+'</p><div class="row">'+hintBtn+'<button class="btn" data-a="trreveal">'+tl('Check')+'</button>'+'</div>';
    } else {
      h+='<div class="gres a-none"><p class="trl">'+tl('Correct')+'</p><div class="exrow"><p class="trs">'+esc(w.ex)+'</p><button class="icon" data-a="say" data-id="'+w.id+(w.sx?'" data-sx="'+w.sx:'')+tl('" data-ex="1" aria-label="Pronounce sentence">')+ICON+'</button></div></div>';
      h+='<p class="qlabel">'+tl('Did you say it right?')+'</p><div class="row"><button class="btn ghost" data-a="trself" data-v="0">'+tl('Not quite')+'</button><button class="btn" data-a="trself" data-v="1">'+tl('Yes')+'</button></div>';
    }
  } else if(!r){
    h+=tl('<textarea id="tr-in" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Your German sentence" aria-label="Your German translation">')+esc(q.ans)+'</textarea>';
    h+='<div class="row">'+hintBtn+'<button class="btn" data-a="trcheck">'+tl('Check')+'</button></div>';
    h+=tl('<button class="link" data-a="trskip" style="margin-top:12px">Show the answer</button>');
  } else {
    var label=r.perfect?tl('Perfect!'):r.pct>=0.75?tl('Almost right'):r.u.length?tl('Not quite'):tl('Here is the answer');
    var capNote=md==='type'&&r.u.length&&r.t.some(function(t,k){var u=r.u[r.tp[k]];return k>0&&u&&/^[A-ZÄÖÜ]/.test(t.raw)&&!/^[A-ZÄÖÜ]/.test(u.raw)});
    if(0) label+=tl(' Remember that German nouns start with a capital letter.');
    h+='<div class="gres '+(r.perfect?'a-das':r.pct>=0.75?'a-der':'a-bad')+'"><p><b>'+label+'</b></p>';
    if(r.u.length) h+='<p class="trl">'+(md==='say'?tl('I heard'):tl('Your answer'))+'</p><p class="trs">'+r.u.map(function(t,k){return '<span class="tw '+r.um[k]+'">'+esc(t.raw)+'</span>'}).join(' ')+'</p>';
    h+=tl('<p class="trl">Correct</p><div class="exrow"><p class="trs">')+r.t.map(function(t,k){return '<span class="tw '+(r.u.length?r.tm[k]:'')+'">'+esc(t.raw)+'</span>'}).join(' ')+'</p><button class="icon" data-a="say" data-id="'+w.id+(w.sx?'" data-sx="'+w.sx:'')+tl('" data-ex="1" aria-label="Pronounce sentence">')+ICON+'</button></div>';
    if(r.u.length&&!r.perfect) h+=tl('<p class="trkey"><span class="tw miss">red</span> missing or wrong · <span class="tw near">yellow</span> small typo · <span class="tw extra">crossed out</span> not needed</p>');
    if(md==='say'&&r.u.length&&!r.perfect) h+='<p class="ghint">'+tl('Listen to it, then say it again to practice. Your first try is the one that counts.')+'</p>';
    h+='</div>';
    if(md==='say'&&!r.perfect&&srOk()) h+='<button class="btn ghost wide" data-a="tragain">'+tl('Say it again')+'</button>';
    h+='<button class="btn wide" data-a="trnext">'+(q.i+1>=q.qs.length?tl('See score'):tl('Next sentence'))+'</button>';
  }
  return h;
}
// Conversation scenarios: partner line (p), English (pe), task, key words (kw), sentence starter (st), model answer (m)
// Conversation scenarios: partner line (p), Spanish (pe), task, key words (kw), sentence starter (st), model answer (m)
var CONVS=[
 {id:'a1-meet',lv:'A1',t:'Conocer a alguien',set:'En un café de idiomas, alguien empieza a hablarte.',turns:[
  {p:'Hi! I’m Emma. What’s your name?',pe:'¡Hola! Soy Emma. ¿Cómo te llamas?',task:'Saluda y di tu nombre.',kw:['Hi','name'],st:'Hi, my name is …',m:'Hi Emma, my name is Luis.'},
  {p:'Nice to meet you! Where are you from?',pe:'¡Mucho gusto! ¿De dónde eres?',task:'Di que eres de Chile.',kw:['from','Chile'],st:'I’m from …',m:'I’m from Chile.'},
  {p:'Cool! What do you do?',pe:'¡Genial! ¿A qué te dedicas?',task:'Di que eres científico de datos.',kw:['data scientist'],st:'I’m a …',m:'I’m a data scientist.'},
  {p:'Interesting! Why are you learning English?',pe:'¡Interesante! ¿Por qué estás aprendiendo inglés?',task:'Di que lo necesitas para tu trabajo.',kw:['need','work'],st:'I need it for …',m:'I need it for my work.'}]},
 {id:'a1-cafe',lv:'A1',t:'En el café',set:'Estás pidiendo en la barra de un café.',turns:[
  {p:'Hi there! What can I get you?',pe:'¡Hola! ¿Qué te sirvo?',task:'Pide un café con leche.',kw:['coffee','milk'],st:'Can I have …',m:'Can I have a coffee with milk, please?'},
  {p:'Sure. Small, medium or large?',pe:'Claro. ¿Chico, mediano o grande?',task:'Pide uno mediano.',kw:['medium'],st:'A …, please.',m:'A medium one, please.'},
  {p:'Anything to eat?',pe:'¿Algo para comer?',task:'Pide un croissant.',kw:['croissant'],st:'Yes, …',m:'Yes, a croissant, please.'},
  {p:'That’s six fifty.',pe:'Son seis cincuenta.',task:'Pregunta si puedes pagar con tarjeta.',kw:['pay','card'],st:'Can I …',m:'Can I pay by card?'}]},
 {id:'a1-shop',lv:'A1',t:'De compras',set:'Estás en una tienda de ropa.',turns:[
  {p:'Hello, can I help you?',pe:'Hola, ¿te puedo ayudar?',task:'Di que buscas una chaqueta.',kw:['looking for','jacket'],st:'Yes, I’m looking for …',m:'Yes, I’m looking for a jacket.'},
  {p:'What size are you?',pe:'¿Qué talla eres?',task:'Di que eres talla M (medium).',kw:['medium'],st:'I’m …',m:'I’m a medium.'},
  {p:'Here you are. Do you like this one?',pe:'Aquí tienes. ¿Te gusta esta?',task:'Di que sí y pregunta cuánto cuesta.',kw:['how much'],st:'Yes! How much …',m:'Yes! How much is it?'},
  {p:'It’s forty dollars.',pe:'Cuesta cuarenta dólares.',task:'Di que te la llevas.',kw:['take'],st:'OK, I’ll …',m:'OK, I’ll take it.'}]},
 {id:'a1-way',lv:'A1',t:'Pedir direcciones',set:'Estás perdido en el centro de la ciudad.',turns:[
  {p:'Are you OK? Can I help?',pe:'¿Estás bien? ¿Te ayudo?',task:'Pregunta dónde está la estación.',kw:['where','station'],st:'Excuse me, where …',m:'Excuse me, where is the station?'},
  {p:'Go straight ahead and turn left at the bank.',pe:'Sigue derecho y dobla a la izquierda en el banco.',task:'Pregunta si está lejos.',kw:['far'],st:'Is it …',m:'Is it far?'},
  {p:'No, it’s about five minutes on foot.',pe:'No, son unos cinco minutos a pie.',task:'Da las gracias.',kw:['thank'],st:'Great, …',m:'Great, thank you very much!'},
  {p:'You’re welcome. Have a nice day!',pe:'De nada. ¡Que tengas un buen día!',task:'Deséale lo mismo.',kw:['you too'],st:'… too!',m:'You too!'}]},
 {id:'a1-family',lv:'A1',t:'Hablar de tu familia',set:'Un colega te pregunta por tu familia.',turns:[
  {p:'Do you have any brothers or sisters?',pe:'¿Tienes hermanos o hermanas?',task:'Di que tienes un hermano y una hermana.',kw:['brother','sister'],st:'Yes, I have …',m:'Yes, I have one brother and one sister.'},
  {p:'Where do they live?',pe:'¿Dónde viven?',task:'Di que viven en Santiago.',kw:['live','Santiago'],st:'They …',m:'They live in Santiago.'},
  {p:'And your parents?',pe:'¿Y tus padres?',task:'Di que tus padres viven en el sur de Chile.',kw:['parents','south'],st:'My parents …',m:'My parents live in the south of Chile.'},
  {p:'Do you see them often?',pe:'¿Los ves seguido?',task:'Di que los visitas dos veces al año.',kw:['visit','twice','year'],st:'I visit them …',m:'I visit them twice a year.'}]},
 {id:'a1-hotel',lv:'A1',t:'Llegar al hotel',set:'Llegas a la recepción de un hotel.',turns:[
  {p:'Good evening! Welcome to the Park Hotel.',pe:'¡Buenas noches! Bienvenido al Park Hotel.',task:'Di que tienes una reserva.',kw:['reservation'],st:'Hi, I have …',m:'Hi, I have a reservation.'},
  {p:'What’s your name, please?',pe:'¿Su nombre, por favor?',task:'Di tu nombre: Luis Rojas.',kw:['Luis'],st:'My name is …',m:'My name is Luis Rojas.'},
  {p:'Thank you. Here is your key. Room 214.',pe:'Gracias. Aquí está su llave. Habitación 214.',task:'Pregunta a qué hora es el desayuno.',kw:['what time','breakfast'],st:'What time …',m:'What time is breakfast?'},
  {p:'From seven to ten, in the restaurant.',pe:'De siete a diez, en el restaurante.',task:'Pregunta si hay wifi.',kw:['wifi'],st:'Is there …',m:'Is there wifi in the room?'}]},
 {id:'a2-weekend',lv:'A2',t:'Tu fin de semana',set:'El lunes en la oficina, una colega te pregunta por el fin de semana.',turns:[
  {p:'Hi! How was your weekend?',pe:'¡Hola! ¿Cómo estuvo tu fin de semana?',task:'Di que estuvo genial.',kw:['was','great'],st:'It was …',m:'It was great, thanks!'},
  {p:'Nice! What did you do?',pe:'¡Qué bien! ¿Qué hiciste?',task:'Di que fuiste a la playa con amigos.',kw:['went','beach','friends'],st:'I went …',m:'I went to the beach with some friends.'},
  {p:'Lucky you! Was the weather good?',pe:'¡Qué suerte! ¿Estuvo bueno el tiempo?',task:'Di que hizo sol, pero el agua estaba muy fría.',kw:['sunny','water','cold'],st:'Yes, it was sunny, but …',m:'Yes, it was sunny, but the water was very cold.'},
  {p:'Ha! And what are you doing next weekend?',pe:'¡Ja! ¿Y qué vas a hacer el próximo fin de semana?',task:'Di que vas a visitar a tus padres.',kw:['going to','visit','parents'],st:'I’m going to …',m:'I’m going to visit my parents.'}]},
 {id:'a2-doctor',lv:'A2',t:'En el médico',set:'Estás en la consulta de una doctora.',turns:[
  {p:'Good morning. What’s the problem?',pe:'Buenos días. ¿Cuál es el problema?',task:'Di que te duele la garganta y tienes fiebre.',kw:['sore throat','fever'],st:'I have …',m:'I have a sore throat and a fever.'},
  {p:'I see. How long have you felt like this?',pe:'Ya veo. ¿Desde cuándo te sientes así?',task:'Di que desde hace tres días.',kw:['three days'],st:'For …',m:'For three days.'},
  {p:'Are you taking any medicine?',pe:'¿Estás tomando algún remedio?',task:'Di que no, solo té con miel.',kw:['no','tea','honey'],st:'No, only …',m:'No, only tea with honey.'},
  {p:'OK. You should rest and drink a lot of water.',pe:'Bien. Deberías descansar y tomar mucha agua.',task:'Pregunta si necesitas un certificado para el trabajo.',kw:['need','note','work'],st:'Do I need …',m:'Do I need a sick note for work?'}]},
 {id:'a2-restaurant',lv:'A2',t:'En el restaurante',set:'Estás cenando con un amigo en un restaurante.',turns:[
  {p:'Good evening. Are you ready to order?',pe:'Buenas noches. ¿Están listos para pedir?',task:'Pide la sopa de entrada y el pollo de fondo.',kw:['soup','chicken'],st:'Yes, I’d like …',m:'Yes, I’d like the soup to start and then the chicken.'},
  {p:'Would you like something to drink?',pe:'¿Desean algo para beber?',task:'Pide una botella de agua con gas.',kw:['bottle','sparkling water'],st:'Can we have …',m:'Can we have a bottle of sparkling water, please?'},
  {p:'How is everything?',pe:'¿Qué tal todo?',task:'Di que está delicioso, pero el pollo está un poco frío.',kw:['delicious','cold'],st:'It’s delicious, but …',m:'It’s delicious, but the chicken is a bit cold.'},
  {p:'Oh, I’m so sorry! I’ll bring you a new one.',pe:'¡Oh, lo siento mucho! Le traigo uno nuevo.',task:'Agradece y pide la cuenta al final.',kw:['thank','bill'],st:'Thank you. And …',m:'Thank you. And can we have the bill later, please?'}]},
 {id:'a2-flat',lv:'A2',t:'Arrendar un departamento',set:'Llamas por un aviso de departamento en arriendo.',turns:[
  {p:'Hello, Green Homes. How can I help you?',pe:'Hola, Green Homes. ¿En qué le puedo ayudar?',task:'Di que llamas por el departamento de Oak Street.',kw:['calling','flat','Oak Street'],st:'Hi, I’m calling about …',m:'Hi, I’m calling about the flat on Oak Street.'},
  {p:'Yes, it’s still available. It has two bedrooms.',pe:'Sí, sigue disponible. Tiene dos dormitorios.',task:'Pregunta cuánto es el arriendo.',kw:['how much','rent'],st:'How much …',m:'How much is the rent?'},
  {p:'It’s 1,200 a month, bills included.',pe:'Son 1.200 al mes, con gastos incluidos.',task:'Pregunta si puedes verlo esta semana.',kw:['see','this week'],st:'Can I …',m:'Can I see it this week?'},
  {p:'Sure. Is Thursday at six OK?',pe:'Claro. ¿Le acomoda el jueves a las seis?',task:'Acepta y pide la dirección exacta.',kw:['perfect','address'],st:'Perfect. …',m:'Perfect. Can you send me the exact address?'}]},
 {id:'a2-interview',lv:'A2',t:'Entrevista de trabajo',set:'Tienes una entrevista para un puesto de analista.',turns:[
  {p:'Thanks for coming. Can you tell me about yourself?',pe:'Gracias por venir. ¿Puede contarme sobre usted?',task:'Di que eres científico de datos y que trabajas hace cinco años.',kw:['data scientist','five years'],st:'I’m a data scientist and I have …',m:'I’m a data scientist and I have worked for five years.'},
  {p:'What tools do you use?',pe:'¿Qué herramientas usa?',task:'Di que usas Python y SQL todos los días.',kw:['use','Python','SQL'],st:'I use …',m:'I use Python and SQL every day.'},
  {p:'Why do you want this job?',pe:'¿Por qué quiere este trabajo?',task:'Di que quieres trabajar en un equipo internacional.',kw:['want','international','team'],st:'I want to …',m:'I want to work in an international team.'},
  {p:'Great. Do you have any questions for us?',pe:'Genial. ¿Tiene alguna pregunta para nosotros?',task:'Pregunta si puedes trabajar desde casa.',kw:['work from home'],st:'Yes. Can I …',m:'Yes. Can I work from home sometimes?'}]},
 {id:'a2-plans',lv:'A2',t:'Hacer planes',set:'Un amigo te escribe para salir.',turns:[
  {p:'Hey! Are you free on Saturday?',pe:'¡Hola! ¿Estás libre el sábado?',task:'Di que en la mañana no, pero en la tarde sí.',kw:['morning','afternoon'],st:'Not in the morning, but …',m:'Not in the morning, but I’m free in the afternoon.'},
  {p:'Do you want to go to the cinema?',pe:'¿Quieres ir al cine?',task:'Di que sí y pregunta qué película.',kw:['which','film'],st:'Sure! Which …',m:'Sure! Which film?'},
  {p:'The new Spider-Man. It starts at 5:30.',pe:'La nueva de Spider-Man. Empieza a las 5:30.',task:'Propón juntarse a las cinco afuera del cine.',kw:['meet','five','outside'],st:'Let’s meet …',m:'Let’s meet at five outside the cinema.'},
  {p:'Perfect. I’ll buy the tickets online.',pe:'Perfecto. Yo compro las entradas online.',task:'Agradece y di que tú invitas las palomitas.',kw:['thanks','popcorn'],st:'Thanks! I’ll …',m:'Thanks! I’ll buy the popcorn.'}]},
 {id:'b1-meeting',lv:'B1',t:'Reunión de equipo',set:'En una reunión explicas el estado de tu proyecto.',turns:[
  {p:'So, how is the forecasting project going?',pe:'Entonces, ¿cómo va el proyecto de pronóstico?',task:'Di que va bien, pero que vas un poco atrasado.',kw:['going well','behind'],st:'It’s going well, but …',m:'It’s going well, but we are a bit behind schedule.'},
  {p:'Why is that?',pe:'¿Por qué?',task:'Explica que los datos tenían muchos valores faltantes.',kw:['data','missing values'],st:'Because the data …',m:'Because the data had a lot of missing values.'},
  {p:'When do you think you can finish?',pe:'¿Cuándo crees que puedes terminar?',task:'Di que crees que terminarás a fin de mes.',kw:['think','finish','end of the month'],st:'I think we’ll …',m:'I think we’ll finish by the end of the month.'},
  {p:'OK. Do you need anything from me?',pe:'Bien. ¿Necesitas algo de mi parte?',task:'Pide acceso a la base de datos de ventas.',kw:['access','sales database'],st:'Could you give me …',m:'Could you give me access to the sales database?'}]},
 {id:'b1-complaint',lv:'B1',t:'Reclamo por teléfono',set:'Llamas a tu proveedor de internet porque no funciona.',turns:[
  {p:'Thank you for calling. How can I help?',pe:'Gracias por llamar. ¿En qué le puedo ayudar?',task:'Di que tu internet no funciona desde ayer.',kw:['internet','hasn’t worked','since yesterday'],st:'My internet …',m:'My internet hasn’t worked since yesterday.'},
  {p:'Have you tried restarting the router?',pe:'¿Ha intentado reiniciar el router?',task:'Di que sí, dos veces, pero no sirvió.',kw:['twice','didn’t help'],st:'Yes, I have …',m:'Yes, I have restarted it twice, but it didn’t help.'},
  {p:'I see. A technician can come on Friday.',pe:'Entiendo. Un técnico puede ir el viernes.',task:'Di que es demasiado tarde porque trabajas desde casa.',kw:['too late','work from home'],st:'That’s too late because …',m:'That’s too late because I work from home.'},
  {p:'Let me check… We can send someone tomorrow morning.',pe:'Déjeme revisar… Podemos enviar a alguien mañana en la mañana.',task:'Acepta y pregunta a qué hora exactamente.',kw:['great','what time'],st:'Great. What time …',m:'Great. What time exactly?'}]},
 {id:'b1-travel',lv:'B1',t:'Problema en el aeropuerto',set:'Tu vuelo fue cancelado y hablas con alguien de la aerolínea.',turns:[
  {p:'Good morning. How can I help you?',pe:'Buenos días. ¿En qué le puedo ayudar?',task:'Di que tu vuelo a Londres fue cancelado.',kw:['flight','cancelled'],st:'My flight to London …',m:'My flight to London was cancelled.'},
  {p:'I’m sorry about that. The next flight leaves tomorrow at nine.',pe:'Lo siento. El próximo vuelo sale mañana a las nueve.',task:'Pregunta si la aerolínea paga el hotel.',kw:['pay','hotel'],st:'Will you …',m:'Will you pay for the hotel?'},
  {p:'Yes, we’ll give you a voucher for a hotel near the airport.',pe:'Sí, le daremos un vale para un hotel cerca del aeropuerto.',task:'Pregunta si también incluye la cena.',kw:['include','dinner'],st:'Does it …',m:'Does it include dinner too?'},
  {p:'It does. Is there anything else?',pe:'Sí. ¿Algo más?',task:'Di que necesitas un certificado para tu empresa.',kw:['need','certificate','company'],st:'I need …',m:'I need a certificate for my company, please.'}]},
 {id:'b1-advice',lv:'B1',t:'Dar un consejo',set:'Una amiga está muy estresada con su trabajo.',turns:[
  {p:'I’m so stressed. I’ve been working twelve hours a day.',pe:'Estoy muy estresada. He estado trabajando doce horas al día.',task:'Di que deberías hablar con tu jefe.',kw:['should','talk','boss'],st:'You should …',m:'You should talk to your boss.'},
  {p:'I know, but I’m afraid he’ll get angry.',pe:'Lo sé, pero me da miedo que se enoje.',task:'Di que si fueras ella, se lo dirías hoy.',kw:['if I were you','tell'],st:'If I were you, …',m:'If I were you, I would tell him today.'},
  {p:'Maybe you’re right. What else can I do?',pe:'Quizás tienes razón. ¿Qué más puedo hacer?',task:'Sugiere que haga ejercicio después del trabajo.',kw:['exercise','after work'],st:'Why don’t you …',m:'Why don’t you do some exercise after work?'},
  {p:'That’s a good idea. Thanks for listening.',pe:'Buena idea. Gracias por escucharme.',task:'Di que puede llamarte cuando quiera.',kw:['call','any time'],st:'You can …',m:'You can call me any time.'}]},
 {id:'b1-present',lv:'B1',t:'Presentar resultados',set:'Presentas un gráfico a tu equipo.',turns:[
  {p:'OK, what does this chart show?',pe:'Bien, ¿qué muestra este gráfico?',task:'Di que muestra las ventas de los últimos seis meses.',kw:['shows','sales','six months'],st:'This chart shows …',m:'This chart shows the sales of the last six months.'},
  {p:'Why did sales go down in March?',pe:'¿Por qué bajaron las ventas en marzo?',task:'Explica que fue porque subieron los precios.',kw:['because','prices','went up'],st:'Because …',m:'Because the prices went up.'},
  {p:'And what do you expect for next month?',pe:'¿Y qué esperas para el próximo mes?',task:'Di que esperas que aumenten un diez por ciento.',kw:['expect','increase','ten percent'],st:'We expect …',m:'We expect them to increase by ten percent.'},
  {p:'Great. Can you send me the slides?',pe:'Genial. ¿Me puedes enviar las diapositivas?',task:'Di que las enviarás después de la reunión.',kw:['send','after the meeting'],st:'Sure, I’ll …',m:'Sure, I’ll send them after the meeting.'}]},
 {id:'b1-past',lv:'B1',t:'Cuando eras niño',set:'Un colega te pregunta por tu infancia.',turns:[
  {p:'Where did you grow up?',pe:'¿Dónde creciste?',task:'Di que creciste en un pueblo pequeño del sur.',kw:['grew up','small town','south'],st:'I grew up …',m:'I grew up in a small town in the south.'},
  {p:'What did you use to do in your free time?',pe:'¿Qué solías hacer en tu tiempo libre?',task:'Di que solías jugar fútbol con tus amigos.',kw:['used to','play football'],st:'I used to …',m:'I used to play football with my friends.'},
  {p:'Do you still play?',pe:'¿Todavía juegas?',task:'Di que no, que dejaste de jugar hace diez años.',kw:['stopped playing','ago'],st:'No, I …',m:'No, I stopped playing ten years ago.'},
  {p:'Do you miss it?',pe:'¿Lo extrañas?',task:'Di que sí y que te gustaría empezar de nuevo.',kw:['would like','start again'],st:'Yes, I’d …',m:'Yes, I’d like to start again.'}]},
 {id:'b2-salary',lv:'B2',t:'Negociar condiciones',set:'Te ofrecen un trabajo y negocias las condiciones.',turns:[
  {p:'We’d like to offer you the position. What do you think?',pe:'Nos gustaría ofrecerte el puesto. ¿Qué opinas?',task:'Agradece y di que estás muy interesado.',kw:['thank','interested'],st:'Thank you, I’m …',m:'Thank you, I’m very interested.'},
  {p:'The salary would be sixty thousand a year.',pe:'El sueldo sería sesenta mil al año.',task:'Di que esperabas algo más cercano a setenta mil.',kw:['expecting','closer to','seventy'],st:'To be honest, I was …',m:'To be honest, I was expecting something closer to seventy thousand.'},
  {p:'That might be difficult, but we could offer more flexibility.',pe:'Eso podría ser difícil, pero podríamos ofrecer más flexibilidad.',task:'Pregunta si podrías trabajar desde casa dos días a la semana.',kw:['could','work from home','two days'],st:'Would it be possible …',m:'Would it be possible to work from home two days a week?'},
  {p:'Yes, that wouldn’t be a problem.',pe:'Sí, eso no sería problema.',task:'Di que en ese caso aceptas la oferta.',kw:['in that case','accept'],st:'In that case, …',m:'In that case, I’m happy to accept the offer.'}]},
 {id:'b2-feedback',lv:'B2',t:'Dar feedback difícil',set:'Tienes que hablar con un colega cuyo trabajo llega tarde.',turns:[
  {p:'Hi! You wanted to talk to me?',pe:'¡Hola! ¿Querías hablar conmigo?',task:'Di que sí, sobre los últimos informes.',kw:['yes','reports'],st:'Yes, it’s about …',m:'Yes, it’s about the last few reports.'},
  {p:'Is something wrong with them?',pe:'¿Tienen algo malo?',task:'Di que la calidad es buena, pero que han llegado tarde varias veces.',kw:['quality','late','several times'],st:'The quality is good, but …',m:'The quality is good, but they have been late several times.'},
  {p:'I know. I’ve had too much work lately.',pe:'Lo sé. He tenido demasiado trabajo últimamente.',task:'Di que deberías haberlo dicho antes.',kw:['should have','told','earlier'],st:'You should have …',m:'You should have told me earlier.'},
  {p:'You’re right. What do you suggest?',pe:'Tienes razón. ¿Qué sugieres?',task:'Propón revisar juntos las prioridades cada lunes.',kw:['suggest','priorities','Monday'],st:'I suggest that we …',m:'I suggest that we review the priorities together every Monday.'}]},
 {id:'b2-debate',lv:'B2',t:'Dar tu opinión',set:'En una cena discuten si el trabajo remoto es bueno.',turns:[
  {p:'I think working from home is terrible for teams.',pe:'Creo que trabajar desde casa es terrible para los equipos.',task:'Di que no estás de acuerdo del todo.',kw:['agree','completely'],st:'I don’t …',m:'I don’t completely agree with you.'},
  {p:'Really? Why not?',pe:'¿En serio? ¿Por qué no?',task:'Di que, aunque es difícil comunicarse, la gente se concentra mejor.',kw:['although','communicate','concentrate'],st:'Although it’s harder to communicate, …',m:'Although it’s harder to communicate, people concentrate better.'},
  {p:'But don’t you miss your colleagues?',pe:'¿Pero no extrañas a tus colegas?',task:'Di que sí, por eso vas a la oficina dos veces por semana.',kw:['why','office','twice a week'],st:'Yes, that’s why …',m:'Yes, that’s why I go to the office twice a week.'},
  {p:'So a mix is the best option?',pe:'¿Entonces una mezcla es la mejor opción?',task:'Di que en tu opinión depende del trabajo.',kw:['in my opinion','depends'],st:'In my opinion, …',m:'In my opinion, it depends on the job.'}]},
 {id:'b2-incident',lv:'B2',t:'Explicar un error en producción',set:'Algo falló en el sistema y tu jefa pregunta qué pasó.',turns:[
  {p:'What happened with the dashboard last night?',pe:'¿Qué pasó con el dashboard anoche?',task:'Di que dejó de actualizarse porque falló un proceso.',kw:['stopped updating','failed'],st:'It stopped …',m:'It stopped updating because a process failed.'},
  {p:'Do you know why it failed?',pe:'¿Sabes por qué falló?',task:'Di que el formato de los datos había cambiado sin aviso.',kw:['data format','had changed'],st:'The data format …',m:'The data format had changed without warning.'},
  {p:'Could we have prevented it?',pe:'¿Podríamos haberlo evitado?',task:'Di que si hubieran tenido alertas, lo habrían visto antes.',kw:['if we had','alerts','would have'],st:'If we had had alerts, …',m:'If we had had alerts, we would have seen it earlier.'},
  {p:'OK. What are the next steps?',pe:'Bien. ¿Cuáles son los próximos pasos?',task:'Di que vas a agregar validaciones y alertas esta semana.',kw:['add','checks','alerts','this week'],st:'I’m going to …',m:'I’m going to add checks and alerts this week.'}]},
 {id:'b2-network',lv:'B2',t:'Conversación en un evento',set:'En una conferencia conoces a alguien de otra empresa.',turns:[
  {p:'That was a great talk, wasn’t it?',pe:'Fue una gran charla, ¿no?',task:'Di que sí, y que te pareció muy útil.',kw:['found','useful'],st:'Yes, I found it …',m:'Yes, I found it really useful.'},
  {p:'What brings you here?',pe:'¿Qué te trae por aquí?',task:'Di que buscas ideas para mejorar los modelos de tu equipo.',kw:['looking for','improve','models'],st:'I’m looking for …',m:'I’m looking for ideas to improve our team’s models.'},
  {p:'Interesting. We’ve been working on something similar.',pe:'Interesante. Hemos estado trabajando en algo parecido.',task:'Di que te encantaría saber más.',kw:['love','know more'],st:'I’d love to …',m:'I’d love to know more about it.'},
  {p:'Let’s keep in touch. Here’s my card.',pe:'Mantengámonos en contacto. Aquí está mi tarjeta.',task:'Agradece y di que le escribirás la próxima semana.',kw:['thanks','write','next week'],st:'Thanks, I’ll …',m:'Thanks, I’ll write to you next week.'}]},
 {id:'c1-interview',lv:'C1',t:'Entrevista de trabajo en inglés',set:'Entrevista para un puesto senior de ciencia de datos en una empresa internacional.',turns:[
  {p:'Thanks for coming in. Could you tell us a bit about yourself?',pe:'Gracias por venir. ¿Podría contarnos un poco sobre usted?',task:'Resume tu perfil: científico de datos con seis años de experiencia en modelos predictivos.',kw:['data scientist','six years','predictive'],st:'I’m a data scientist with …',m:'I’m a data scientist with six years of experience building predictive models.'},
  {p:'What would you say is your greatest achievement so far?',pe:'¿Cuál diría que es su mayor logro hasta ahora?',task:'Di que lideraste un proyecto que redujo la pérdida de clientes en un quince por ciento.',kw:['led','reduced','fifteen percent'],st:'I led a project that …',m:'I led a project that reduced customer churn by fifteen percent.'},
  {p:'Tell me about a time you disagreed with a manager.',pe:'Cuénteme de una vez que no estuvo de acuerdo con un jefe.',task:'Explica que tu jefe quería lanzar sin probar, y que propusiste una prueba piloto que evitó un error.',kw:['launch','pilot','avoided'],st:'My manager wanted to …',m:'My manager wanted to launch without testing, so I proposed a pilot, which avoided a costly mistake.'},
  {p:'Do you have any questions for us?',pe:'¿Tiene alguna pregunta para nosotros?',task:'Pregunta cómo se mide el éxito en este cargo durante el primer año.',kw:['how','success','measured','first year'],st:'Yes. How would …',m:'Yes. How would success in this role be measured during the first year?'}]},
 {id:'c1-meeting',lv:'C1',t:'Dirigir una reunión',set:'Tú diriges la reunión semanal del equipo.',turns:[
  {p:'Hi everyone, sorry I’m a bit late.',pe:'Hola a todos, perdón por llegar un poco tarde.',task:'Dale la bienvenida y di que el primer punto del temario es el presupuesto.',kw:['first item','agenda','budget'],st:'No problem. The first item on …',m:'No problem. The first item on the agenda is the budget.'},
  {p:'I think we should spend more on marketing.',pe:'Creo que deberíamos gastar más en marketing.',task:'Pide que respalde su propuesta con datos.',kw:['back up','data'],st:'Could you back that up …',m:'Could you back that up with some data?'},
  {p:'Sure, but it might take a few days.',pe:'Claro, pero podría tomar unos días.',task:'Propón dejar la decisión para la próxima semana y pasar al siguiente punto.',kw:['hold off','next week','move on'],st:'Let’s hold off …',m:'Let’s hold off on the decision until next week and move on to the next item.'},
  {p:'Anything else before we finish?',pe:'¿Algo más antes de terminar?',task:'Resume las tareas pendientes y di que enviarás el acta hoy.',kw:['action items','minutes','today'],st:'To sum up, …',m:'To sum up, I’ll circulate the action items and the minutes today.'}]},
 {id:'c1-present',lv:'C1',t:'Preguntas después de una presentación',set:'Acabas de presentar resultados y el público hace preguntas.',turns:[
  {p:'Thanks. How confident are you in these forecasts?',pe:'Gracias. ¿Qué tan seguro está de estos pronósticos?',task:'Di que son bastante confiables, pero que la incertidumbre crece después de seis meses.',kw:['fairly','reliable','uncertainty','six months'],st:'They’re fairly reliable, …',m:'They’re fairly reliable, although the uncertainty grows after six months.'},
  {p:'Why didn’t you include last year’s data?',pe:'¿Por qué no incluyó los datos del año pasado?',task:'Explica que la pandemia los distorsionó y que habrían sesgado el modelo.',kw:['distorted','biased'],st:'Because …',m:'Because the pandemic distorted them, and they would have biased the model.'},
  {p:'Could this approach work for other regions?',pe:'¿Podría funcionar este enfoque en otras regiones?',task:'Di que en principio sí, pero que habría que validarlo con datos locales.',kw:['in principle','validate','local data'],st:'In principle, yes, but …',m:'In principle, yes, but we would need to validate it with local data.'},
  {p:'That’s a great presentation. Thank you.',pe:'Excelente presentación. Gracias.',task:'Agradece y ofrece mandar las diapositivas a quien las quiera.',kw:['thank','send','slides'],st:'Thank you. I’m happy to …',m:'Thank you. I’m happy to send the slides to anyone who is interested.'}]},
 {id:'c1-complaint',lv:'C1',t:'Reclamo formal',set:'Un proveedor entregó un servicio deficiente y hablas con su gerente.',turns:[
  {p:'I understand you’re not happy with our service.',pe:'Entiendo que no está conforme con nuestro servicio.',task:'Di que, francamente, la calidad ha estado muy por debajo de lo acordado.',kw:['frankly','quality','below','agreed'],st:'Frankly, …',m:'Frankly, the quality has been well below what we agreed.'},
  {p:'Could you give me some specific examples?',pe:'¿Podría darme ejemplos concretos?',task:'Di que tres entregas llegaron tarde y una tenía datos incompletos.',kw:['three','late','incomplete'],st:'Three deliveries …',m:'Three deliveries arrived late, and one had incomplete data.'},
  {p:'I apologise. What would you like us to do?',pe:'Le pido disculpas. ¿Qué le gustaría que hiciéramos?',task:'Pide un descuento en la próxima factura y un plan para evitar que se repita.',kw:['discount','invoice','plan'],st:'We would expect …',m:'We would expect a discount on the next invoice and a plan to prevent this from happening again.'},
  {p:'That seems reasonable. I’ll send you a proposal by Friday.',pe:'Me parece razonable. Le enviaré una propuesta el viernes.',task:'Acepta y advierte que, si no mejora, tendrán que buscar otro proveedor.',kw:['otherwise','another supplier'],st:'Fine. Otherwise, …',m:'Fine. Otherwise, we will have to look for another supplier.'}]},
 {id:'c2-pitch',lv:'C2',t:'Convencer al directorio',set:'Presentas una inversión importante ante el directorio.',turns:[
  {p:'You’re asking for a lot of money. Why should we invest now?',pe:'Está pidiendo mucho dinero. ¿Por qué deberíamos invertir ahora?',task:'Di que, si no actúan ahora, la competencia les tomará la delantera.',kw:['unless','act now','competitors'],st:'Unless we act now, …',m:'Unless we act now, our competitors will get ahead of us.'},
  {p:'But the return seems uncertain.',pe:'Pero el retorno parece incierto.',task:'Reconoce el riesgo, pero di que el piloto ya demostró un retorno del treinta por ciento.',kw:['admittedly','pilot','thirty percent'],st:'Admittedly, …',m:'Admittedly, there is a risk, but the pilot has already shown a thirty percent return.'},
  {p:'What happens if it fails?',pe:'¿Qué pasa si fracasa?',task:'Explica que lo harían por etapas, de modo que podrían detenerlo sin grandes pérdidas.',kw:['in stages','stop','losses'],st:'We would roll it out …',m:'We would roll it out in stages, so we could stop it without major losses.'},
  {p:'We’ll need some time to think about it.',pe:'Necesitaremos tiempo para pensarlo.',task:'Di que lo entiendes y que necesitas su respuesta antes de fin de mes.',kw:['understand','by the end of the month'],st:'I understand. Ideally, …',m:'I understand. Ideally, we would need an answer by the end of the month.'}]},
 {id:'c2-crisis',lv:'C2',t:'Comunicar una mala noticia',set:'Debes informar a un cliente que un error afectó sus datos.',turns:[
  {p:'You said it was urgent. What’s going on?',pe:'Dijo que era urgente. ¿Qué pasa?',task:'Di que lamentas informar que un error afectó los informes del mes pasado.',kw:['regret','inform','error','last month'],st:'I regret to inform you that …',m:'I regret to inform you that an error affected last month’s reports.'},
  {p:'How serious is it?',pe:'¿Qué tan grave es?',task:'Di que, hasta donde saben, ningún dato personal quedó expuesto.',kw:['as far as we know','personal data','exposed'],st:'As far as we know, …',m:'As far as we know, no personal data was exposed.'},
  {p:'Why weren’t we told sooner?',pe:'¿Por qué no nos avisaron antes?',task:'Asume la responsabilidad y di que deberían haberle avisado de inmediato.',kw:['take full responsibility','should have'],st:'We take full responsibility. We …',m:'We take full responsibility. We should have told you immediately.'},
  {p:'What are you doing about it?',pe:'¿Qué están haciendo al respecto?',task:'Di que ya corrigieron los informes y que le mandarás un resumen detallado mañana.',kw:['corrected','detailed summary','tomorrow'],st:'We have already …',m:'We have already corrected the reports, and I will send you a detailed summary tomorrow.'}]},
 {id:'c2-mediate',lv:'C2',t:'Mediar en un conflicto',set:'Dos colegas no se ponen de acuerdo y tú intentas mediar.',turns:[
  {p:'He keeps changing the requirements. It’s impossible to work like this.',pe:'Él sigue cambiando los requisitos. Es imposible trabajar así.',task:'Reconoce su frustración y di que entiendes que sienta que le cambian las reglas.',kw:['understand','frustrating','goalposts'],st:'I understand it’s frustrating …',m:'I understand it’s frustrating when the goalposts keep moving.'},
  {p:'Exactly. And nobody listens to me.',pe:'Exacto. Y nadie me escucha.',task:'Propón que los tres acuerden los requisitos por escrito antes de empezar.',kw:['suggest','agree','in writing'],st:'What I’d suggest is …',m:'What I’d suggest is that the three of us agree on the requirements in writing before we start.'},
  {p:'And if he changes them again?',pe:'¿Y si los vuelve a cambiar?',task:'Di que cualquier cambio tendría que pasar por ti y que se ajustaría el plazo.',kw:['any change','through me','deadline'],st:'Any change would …',m:'Any change would have to go through me, and the deadline would be adjusted.'},
  {p:'OK, I can live with that.',pe:'Bien, puedo vivir con eso.',task:'Agradece y di que hablarás con él hoy para que estén en sintonía.',kw:['thanks','talk','same page'],st:'Thanks. I’ll talk to him …',m:'Thanks. I’ll talk to him today so we’re all on the same page.'}]},
 {id:'a1-time',lv:'A1',t:'Quedar para juntarse',set:'Una amiga te escribe para juntarse el fin de semana.',turns:[
  {p:'Hi! Are you free on Saturday?',pe:'¡Hola! ¿Estás libre el sábado?',task:'Di que sí, en la tarde.',kw:['yes','afternoon'],st:'Yes, I’m free in …',m:'Yes, I’m free in the afternoon.'},
  {p:'Great! Do you want to go to the cinema?',pe:'¡Genial! ¿Quieres ir al cine?',task:'Di que es buena idea y pregunta a qué hora.',kw:['good idea','what time'],st:'Good idea! What …',m:'Good idea! What time?'},
  {p:'The film starts at half past seven.',pe:'La película empieza a las siete y media.',task:'Propón juntarse a las siete frente al cine.',kw:['seven','in front of'],st:'Let’s meet at …',m:'Let’s meet at seven in front of the cinema.'},
  {p:'Perfect. See you on Saturday!',pe:'Perfecto. ¡Nos vemos el sábado!',task:'Despídete.',kw:['see you','Saturday'],st:'See you …',m:'See you on Saturday. Bye!'}]},
 {id:'a1-taxi',lv:'A1',t:'Tomar un taxi',set:'Llegas al aeropuerto de Londres y tomas un taxi.',turns:[
  {p:'Hello! Where to?',pe:'¡Hola! ¿Adónde?',task:'Di que vas al Hotel Park, en Oxford Street.',kw:['Park Hotel','Oxford Street'],st:'To the …, please.',m:'To the Park Hotel on Oxford Street, please.'},
  {p:'OK. Is this your first time in London?',pe:'Bien. ¿Es su primera vez en Londres?',task:'Di que sí y que estás de vacaciones.',kw:['yes','holiday'],st:'Yes, I’m on …',m:'Yes, it is. I’m on holiday.'},
  {p:'Here we are. That’s forty pounds.',pe:'Llegamos. Son cuarenta libras.',task:'Pregunta si puedes pagar con tarjeta.',kw:['pay','card'],st:'Can I pay …',m:'Can I pay by card?'},
  {p:'Of course. Here’s your receipt.',pe:'Claro. Aquí tiene su boleta.',task:'Da las gracias y despídete.',kw:['thank','bye'],st:'Thank you …',m:'Thank you very much. Bye!'}]},
 {id:'a2-clothes',lv:'A2',t:'Comprar ropa',set:'Buscas una chaqueta en una tienda.',turns:[
  {p:'Hi, can I help you?',pe:'Hola, ¿lo puedo ayudar?',task:'Di que buscas una chaqueta abrigadora.',kw:['looking for','warm','jacket'],st:'Yes, I’m looking for …',m:'Yes, I’m looking for a warm jacket.'},
  {p:'What size are you?',pe:'¿Qué talla usa?',task:'Di que talla M.',kw:['medium'],st:'I’m a …',m:'I’m a medium.'},
  {p:'This blue one is on sale.',pe:'Esta azul está en oferta.',task:'Pregunta si te la puedes probar.',kw:['try','on'],st:'Can I …',m:'Can I try it on?'},
  {p:'Sure, the changing rooms are over there. … How is it?',pe:'Claro, los probadores están allá. … ¿Cómo le queda?',task:'Di que te queda bien y que te la llevas.',kw:['fits','take'],st:'It fits …',m:'It fits perfectly. I’ll take it.'}]},
 {id:'a2-train',lv:'A2',t:'Comprar un pasaje de tren',set:'Estás en la boletería de una estación en Inglaterra.',turns:[
  {p:'Good morning. Where would you like to go?',pe:'Buenos días. ¿Adónde quiere ir?',task:'Di que quieres ir a Oxford mañana en la mañana.',kw:['Oxford','tomorrow','morning'],st:'I’d like to go to …',m:'I’d like to go to Oxford tomorrow morning.'},
  {p:'Single or return?',pe:'¿Solo ida o ida y vuelta?',task:'Di que ida y vuelta.',kw:['return'],st:'A …, please.',m:'A return, please.'},
  {p:'There’s a train at 8:15, but you have to change in Reading.',pe:'Hay un tren a las 8:15, pero tiene que cambiar en Reading.',task:'Pregunta si hay un tren directo.',kw:['direct','train'],st:'Is there a …',m:'Is there a direct train?'},
  {p:'Yes, at 9:00, but it’s ten pounds more.',pe:'Sí, a las 9:00, pero cuesta diez libras más.',task:'Di que está bien y que tomas el directo.',kw:['fine','direct'],st:'That’s fine, I’ll …',m:'That’s fine, I’ll take the direct one.'}]},
 {id:'b1-bank',lv:'B1',t:'Abrir una cuenta en el banco',set:'Te cambiaste a Londres y necesitas una cuenta para tu sueldo.',turns:[
  {p:'How can I help you today?',pe:'¿En qué lo puedo ayudar hoy?',task:'Di que quieres abrir una cuenta corriente.',kw:['open','account'],st:'I’d like to …',m:'I’d like to open a current account.'},
  {p:'Sure. Do you have proof of address?',pe:'Claro. ¿Tiene un comprobante de domicilio?',task:'Di que tienes tu contrato de arriendo y tu pasaporte.',kw:['tenancy agreement','passport'],st:'I have my …',m:'I have my tenancy agreement and my passport.'},
  {p:'Great. Would you like a credit card as well?',pe:'Perfecto. ¿Quiere también una tarjeta de crédito?',task:'Pregunta si tiene un costo mensual.',kw:['monthly','fee'],st:'Is there a …',m:'Is there a monthly fee?'},
  {p:'The account is free, but the card costs three pounds a month.',pe:'La cuenta es gratis, pero la tarjeta cuesta tres libras al mes.',task:'Di que por ahora solo quieres la cuenta.',kw:['just','account','for now'],st:'Then I’ll just …',m:'Then I’ll just open the account for now, thanks.'}]},
 {id:'b1-neighbour',lv:'B1',t:'Un problema con el vecino',set:'Tu vecino pone música fuerte todas las noches. Le golpeas la puerta.',turns:[
  {p:'Hi! Can I help you?',pe:'¡Hola! ¿Te puedo ayudar?',task:'Preséntate como el vecino del departamento de abajo.',kw:['neighbour','downstairs'],st:'Hi, I’m your …',m:'Hi, I’m your neighbour from downstairs.'},
  {p:'Oh, hi! Is everything OK?',pe:'¡Ah, hola! ¿Está todo bien?',task:'Di que la música está muy fuerte en la noche y no puedes dormir.',kw:['music','loud','sleep'],st:'The music is …',m:'The music is quite loud at night and I can’t sleep.'},
  {p:'Oh no, I had no idea. I’m really sorry.',pe:'Ay, no tenía idea. Lo siento mucho.',task:'Pregunta si podría bajarle después de las diez.',kw:['turn it down','ten'],st:'Could you …',m:'Could you turn it down after ten?'},
  {p:'Of course. Just knock if it happens again.',pe:'Claro. Golpéame la puerta si vuelve a pasar.',task:'Da las gracias y deséale buenas noches.',kw:['thanks','night'],st:'Thanks, that’s …',m:'Thanks, that’s really kind. Have a good night!'}]},
 {id:'b2-landlord',lv:'B2',t:'Reclamar al arrendador',set:'La calefacción lleva una semana sin funcionar y llamas a tu arrendador.',turns:[
  {p:'Hello, Mark speaking.',pe:'Hola, habla Mark.',task:'Preséntate y explica que la calefacción no funciona hace una semana.',kw:['heating','a week'],st:'Hi Mark, it’s … The heating …',m:'Hi Mark, it’s Luis from flat 3. The heating hasn’t been working for a week.'},
  {p:'Oh, I thought someone had already fixed it.',pe:'Ah, pensé que alguien ya lo había arreglado.',task:'Di que nadie ha venido y que hace mucho frío, sobre todo de noche.',kw:['nobody','freezing','night'],st:'I’m afraid nobody …',m:'I’m afraid nobody has come, and it’s freezing, especially at night.'},
  {p:'I’ll try to send someone next week.',pe:'Voy a tratar de mandar a alguien la próxima semana.',task:'Di que es demasiado tarde y pide que venga alguien antes del viernes.',kw:['too long','before Friday'],st:'That’s too long. Could …',m:'That’s too long to wait. Could you send someone before Friday?'},
  {p:'OK, I’ll call the plumber today.',pe:'Bien, hoy llamo al gásfiter.',task:'Agradece y pide que te avise la hora por mensaje.',kw:['thanks','text','time'],st:'Thank you. Could you text …',m:'Thank you. Could you text me the time once you know it?'}]},
 {id:'b2-doctor',lv:'B2',t:'Hablar del estrés con el médico',set:'Vas al médico porque llevas semanas durmiendo mal.',turns:[
  {p:'What seems to be the problem?',pe:'¿Cuál parece ser el problema?',task:'Di que llevas semanas durmiendo mal y te sientes agotado.',kw:['sleeping badly','weeks','exhausted'],st:'I’ve been sleeping …',m:'I’ve been sleeping badly for weeks and I feel exhausted.'},
  {p:'Are you under a lot of pressure at work?',pe:'¿Está con mucha presión en el trabajo?',task:'Di que sí: tienes un proyecto grande y trabajas hasta tarde.',kw:['big project','late'],st:'Yes, I’ve got …',m:'Yes, I’ve got a big project and I often work late.'},
  {p:'Do you take breaks or exercise regularly?',pe:'¿Hace pausas o ejercicio con regularidad?',task:'Reconoce que casi no haces pausas y que dejaste el deporte.',kw:['hardly','breaks','stopped'],st:'To be honest, I hardly …',m:'To be honest, I hardly take breaks and I’ve stopped exercising.'},
  {p:'I’d recommend changing that. I’ll also sign you off for a week.',pe:'Le recomendaría cambiar eso. También le daré una semana de licencia.',task:'Agradece y di que vas a intentar poner límites más claros.',kw:['thank','boundaries'],st:'Thank you. I’ll try to …',m:'Thank you. I’ll try to set clearer boundaries.'}]},
 {id:'b2-deadline',lv:'B2',t:'Negociar un plazo',set:'Un cliente quiere el informe una semana antes de lo acordado.',turns:[
  {p:'We’d need the report by next Friday, I’m afraid.',pe:'Me temo que necesitaríamos el informe para el próximo viernes.',task:'Di que es muy justo porque los datos llegaron recién ayer.',kw:['tight','data','yesterday'],st:'That’s very tight, because …',m:'That’s very tight, because we only got the data yesterday.'},
  {p:'I understand, but our board meets on Monday.',pe:'Entiendo, pero nuestro directorio se reúne el lunes.',task:'Ofrece un resumen con los resultados principales para el viernes.',kw:['summary','key findings','Friday'],st:'We could send you …',m:'We could send you a short summary of the key findings by Friday.'},
  {p:'And the full report?',pe:'¿Y el informe completo?',task:'Di que llegaría la semana siguiente, como estaba planeado.',kw:['full report','following week','planned'],st:'The full report would …',m:'The full report would follow the week after, as planned.'},
  {p:'That sounds like a reasonable compromise.',pe:'Me parece un acuerdo razonable.',task:'Acepta y di que lo confirmarás por correo.',kw:['confirm','email'],st:'Great, I’ll …',m:'Great, I’ll confirm that by email right away.'}]},
 {id:'c1-pitch',lv:'C1',t:'Presentar un proyecto',set:'Presentas un proyecto de datos a los jefes de área.',turns:[
  {p:'You’ve got five minutes. What’s the idea?',pe:'Tiene cinco minutos. ¿Cuál es la idea?',task:'Explica que quieren predecir qué clientes probablemente se darán de baja.',kw:['predict','customers','cancel'],st:'We want to predict …',m:'We want to predict which customers are likely to cancel.'},
  {p:'And what’s the concrete benefit for us?',pe:'¿Y cuál es el beneficio concreto para nosotros?',task:'Di que podrían contactarlos antes y reducir las bajas en un 10 %.',kw:['reach out','early','ten per cent'],st:'The team could …',m:'The team could reach out to them early and cut cancellations by about ten per cent.'},
  {p:'What would it cost?',pe:'¿Cuánto costaría?',task:'Di que necesitan dos personas por tres meses y que se pagaría en menos de un año.',kw:['two people','three months','pay for itself'],st:'We’d need …',m:'We’d need two people for three months, and it would pay for itself within a year.'},
  {p:'Interesting, but what if the model gets it wrong?',pe:'Interesante, pero ¿y si el modelo se equivoca?',task:'Di que empezarían con un piloto y lo compararían con un grupo de control.',kw:['pilot','control group'],st:'That’s why we’d start with …',m:'That’s why we’d start with a pilot and compare it against a control group.'}]},
 {id:'c1-negotiate',lv:'C1',t:'Negociar con un proveedor',set:'Un proveedor quiere subir el precio de su software un 20 %.',turns:[
  {p:'As you know, our prices are going up by twenty per cent next year.',pe:'Como sabe, nuestros precios suben un veinte por ciento el próximo año.',task:'Di que es mucho más de lo que esperaban y pregunta qué lo justifica.',kw:['far more','justifies'],st:'That’s far more than …',m:'That’s far more than we expected. What justifies such an increase?'},
  {p:'We’ve added a lot of new features.',pe:'Agregamos muchas funciones nuevas.',task:'Di que apenas usan esas funciones y que pagan por algo que no necesitan.',kw:['hardly use','paying for'],st:'To be frank, we hardly …',m:'To be frank, we hardly use those features, so we’d be paying for something we don’t need.'},
  {p:'What would you suggest, then?',pe:'¿Qué sugiere entonces?',task:'Propón un contrato de tres años con un aumento máximo del 5 %.',kw:['three-year','five per cent'],st:'We’d be open to …',m:'We’d be open to a three-year contract with a maximum increase of five per cent.'},
  {p:'I’d have to run that past my manager.',pe:'Tendría que consultarlo con mi jefe.',task:'Acepta y pide una respuesta para fin de mes, porque están evaluando alternativas.',kw:['end of the month','alternatives'],st:'Of course. Could you …',m:'Of course. Could you get back to us by the end of the month? We’re also looking at alternatives.'}]},
 {id:'c1-radio',lv:'C1',t:'Entrevista de radio sobre ciudades',set:'Un periodista te entrevista como experto en datos urbanos.',turns:[
  {p:'Are car-free city centres really a good idea?',pe:'¿Los centros sin autos son realmente una buena idea?',task:'Di que los datos de varias ciudades son en general positivos, aunque depende del transporte público.',kw:['largely positive','public transport'],st:'The data from several cities …',m:'The data from several cities is largely positive, although a lot depends on public transport.'},
  {p:'Many shop owners fear they’ll lose customers.',pe:'Muchos comerciantes temen perder clientes.',task:'Di que los estudios muestran lo contrario a largo plazo, porque llegan más peatones.',kw:['in the long run','pedestrians'],st:'Studies actually show …',m:'Studies actually show the opposite in the long run, because more pedestrians come.'},
  {p:'What would you advise a city that wants to try it?',pe:'¿Qué le recomendaría a una ciudad que quiere probarlo?',task:'Recomienda una prueba temporal e involucrar temprano a los vecinos.',kw:['trial','residents'],st:'I’d recommend …',m:'I’d recommend starting with a temporary trial and involving residents early on.'},
  {p:'And how do you measure success?',pe:'¿Y cómo se mide el éxito?',task:'Menciona la calidad del aire, las ventas y la satisfacción de los vecinos.',kw:['air quality','sales','satisfaction'],st:'You’d look at …',m:'You’d look at air quality, sales figures and residents’ satisfaction.'}]},
 {id:'c2-board',lv:'C2',t:'Defender una decisión impopular',set:'Ante el directorio, defiendes haber retrasado un lanzamiento.',turns:[
  {p:'Delaying the launch has cost us a quarter’s revenue. Why should we accept that?',pe:'Retrasar el lanzamiento nos costó los ingresos de un trimestre. ¿Por qué deberíamos aceptarlo?',task:'Reconoce el costo, pero di que lanzar con el error habría dañado la confianza de forma duradera.',kw:['acknowledge','lasting damage','trust'],st:'I fully acknowledge …',m:'I fully acknowledge the cost, but launching with that bug would have done lasting damage to customer trust.'},
  {p:'That’s speculative. Can you substantiate it?',pe:'Eso es especulativo. ¿Puede fundamentarlo?',task:'Cita que en la prueba piloto el 30 % de los usuarios perdió datos.',kw:['pilot','thirty per cent','lost data'],st:'In the pilot, …',m:'In the pilot, thirty per cent of users lost data, which is hardly a minor issue.'},
  {p:'Even so, couldn’t we have launched and patched it later?',pe:'Aun así, ¿no podríamos haber lanzado y corregido después?',task:'Explica que la corrección requería cambiar la arquitectura, no un simple parche.',kw:['architecture','not a patch'],st:'Unfortunately, the fix …',m:'Unfortunately, the fix required changes to the architecture; it wasn’t something a quick patch could solve.'},
  {p:'Very well. What guarantees can you give us now?',pe:'Muy bien. ¿Qué garantías nos puede dar ahora?',task:'Compromete una fecha y revisiones semanales con el directorio.',kw:['commit','date','weekly'],st:'I can commit to …',m:'I can commit to a launch on 15 March, with weekly progress reviews with the board.'}]},
 {id:'c2-ethics',lv:'C2',t:'Debatir sobre ética en IA',set:'En un panel, alguien dice que la IA debería decidir quién recibe un crédito.',turns:[
  {p:'Algorithms are simply more objective than people. Isn’t that obvious?',pe:'Los algoritmos son simplemente más objetivos que las personas. ¿No es obvio?',task:'Matiza: dices que eso es engañoso, porque los modelos aprenden de datos históricos sesgados.',kw:['misleading','historical data','biased'],st:'I’d say that’s somewhat misleading …',m:'I’d say that’s somewhat misleading, since models learn from historical data that is often biased.'},
  {p:'But humans are biased too.',pe:'Pero las personas también tienen sesgos.',task:'Concede el punto, pero di que los sesgos de un modelo se replican a gran escala y son más difíciles de detectar.',kw:['granted','at scale','harder to detect'],st:'Granted, but …',m:'Granted, but a model replicates its biases at scale, and they’re much harder to detect.'},
  {p:'So you’d ban these systems?',pe:'¿Entonces usted los prohibiría?',task:'Di que no, que propones auditorías independientes y el derecho a una revisión humana.',kw:['not at all','audits','human review'],st:'Not at all. What I’d propose …',m:'Not at all. What I’d propose is independent audits and a right to human review.'},
  {p:'Wouldn’t that slow everything down?',pe:'¿Eso no haría todo más lento?',task:'Responde que un poco, pero que es un precio razonable por la confianza pública.',kw:['marginally','reasonable price','public trust'],st:'Marginally, perhaps, but …',m:'Marginally, perhaps, but that seems a reasonable price for public trust.'}]},
 {id:'c2-layoffs',lv:'C2',t:'Anunciar una reestructuración',set:'Debes explicar a tu equipo que habrá una reestructuración.',turns:[
  {p:'There are rumours about layoffs. Is it true?',pe:'Hay rumores de despidos. ¿Es cierto?',task:'Di con franqueza que habrá una reestructuración y que no quieres endulzarlo.',kw:['restructuring','sugar-coat'],st:'I won’t sugar-coat it: …',m:'I won’t sugar-coat it: there will be a restructuring.'},
  {p:'Will our team be affected?',pe:'¿Nuestro equipo se verá afectado?',task:'Di que dos puestos se fusionarán, pero que nadie de aquí será despedido.',kw:['merged','nobody','let go'],st:'Two roles will be …',m:'Two roles will be merged, but nobody on this team will be let go.'},
  {p:'Why weren’t we told earlier?',pe:'¿Por qué no se nos dijo antes?',task:'Explica que la decisión era confidencial hasta ayer y que entiendes la frustración.',kw:['confidential','until yesterday','frustration'],st:'The decision was …',m:'The decision was confidential until yesterday, and I completely understand your frustration.'},
  {p:'What happens next?',pe:'¿Qué pasa ahora?',task:'Di que tendrás reuniones individuales esta semana para responder dudas.',kw:['one-to-one','this week','questions'],st:'I’ll be holding …',m:'I’ll be holding one-to-one meetings this week to answer any questions you have.'}]},
 {id:'c2-media',lv:'C2',t:'Entrevista sobre un error de datos',set:'Un periodista pregunta por un error en estadísticas que publicó tu organización.',turns:[
  {p:'Your figures overstated unemployment by two points. How did that happen?',pe:'Sus cifras sobrestimaron el desempleo en dos puntos. ¿Cómo pasó?',task:'Asume la responsabilidad y explica que hubo un error al combinar dos fuentes.',kw:['responsibility','merging','sources'],st:'We take full responsibility. …',m:'We take full responsibility. The error arose when two data sources were merged.'},
  {p:'Shouldn’t that have been caught?',pe:'¿No debería haberse detectado?',task:'Reconoce que sí y que la revisión no fue lo bastante rigurosa.',kw:['should have','rigorous'],st:'It certainly should have …',m:'It certainly should have, and our review process clearly wasn’t rigorous enough.'},
  {p:'What are you doing to prevent it from happening again?',pe:'¿Qué están haciendo para que no se repita?',task:'Menciona controles automáticos y una revisión externa antes de publicar.',kw:['automated checks','external review'],st:'We’ve introduced …',m:'We’ve introduced automated checks and an external review before anything is published.'},
  {p:'Can the public still trust your numbers?',pe:'¿Puede el público seguir confiando en sus cifras?',task:'Di que la confianza se gana con transparencia y que publicarán toda la metodología.',kw:['trust','transparency','methodology'],st:'Trust has to be earned …',m:'Trust has to be earned through transparency, which is why we’re publishing our full methodology.'}]}
];
var C1CONVS=[
 {id:'c1-salary',lv:'C1',t:'Negociar el sueldo',set:'Negocias el sueldo de un nuevo trabajo de ciencia de datos.',turns:[
  {p:'We’re delighted to offer you the position. We were thinking of 70,000 a year.',pe:'Estamos encantados de ofrecerle el puesto. Pensábamos en 70.000 al año.',task:'Agradece y di que, por tu experiencia, esperabas 80.000.',kw:['thank','experience','expecting','80,000'],st:'Thank you for the offer. Given my experience, …',m:'Thank you for the offer. Given my experience, I was expecting around 80,000.'},
  {p:'I’m afraid that’s above our budget for this role.',pe:'Me temo que eso está por sobre nuestro presupuesto para este cargo.',task:'Di que lo entiendes y pregunta si sería posible un bono o más días de vacaciones.',kw:['understand','would it be possible','bonus','days off'],st:'I understand. Would it be possible to …',m:'I understand. Would it be possible to add a bonus or a few extra days off instead?'},
  {p:'We could consider a performance bonus.',pe:'Podríamos considerar un bono por desempeño.',task:'Pregunta cómo se mediría exactamente el desempeño.',kw:['how','performance','measured'],st:'Could you explain how …',m:'Could you explain how exactly performance would be measured?'},
  {p:'Through clear goals that we agree on together. Would that work for you?',pe:'Con metas claras que acordemos juntos. ¿Le parece?',task:'Acepta, con la condición de revisar el sueldo después de un año.',kw:['agree','provided','review','year'],st:'Yes, I’d agree to that, provided …',m:'Yes, I’d agree to that, provided that we review the salary after one year.'}]}
];
// Word of the day: [article, word, meaning, why it is fun, example, example in Spanish]
var WOTD=[
 ['','serendipity','casualidad afortunada','Encontrar algo bueno sin buscarlo. Viene de un cuento persa.','Meeting you was pure serendipity.','Conocerte fue pura casualidad afortunada.'],
 ['','awkward','incómodo, torpe','Muy usada para silencios y situaciones raras.','There was an awkward silence.','Hubo un silencio incómodo.'],
 ['','cozy','acogedor','Una casa calentita con mantas y té.','This café is so cozy.','Este café es muy acogedor.'],
 ['','procrastinate','dejar todo para después','Del latín pro (para) + cras (mañana).','Stop procrastinating and start!','¡Deja de postergar y empieza!'],
 ['','gorgeous','precioso, guapísimo','Más fuerte que beautiful.','What a gorgeous view!','¡Qué vista más preciosa!'],
 ['','binge-watch','ver una serie de un tirón','binge = darse un atracón.','We binge-watched the whole series.','Vimos la serie completa de un tirón.'],
 ['','hangry','enojado por hambre','hungry + angry. Muy real.','Don’t talk to me, I’m hangry.','No me hables, tengo hambre y estoy enojado.'],
 ['','brunch','desayuno-almuerzo','breakfast + lunch.','Let’s have brunch on Sunday.','Hagamos brunch el domingo.'],
 ['','jet lag','desfase horario','El cansancio después de un vuelo largo.','I still have jet lag.','Todavía tengo jet lag.'],
 ['','nerd','ñoño, nerd','Hoy casi es un cumplido.','He’s a total data nerd.','Es un nerd total de los datos.'],
 ['','deadline','plazo','dead + line: la línea que no se puede cruzar.','The deadline is tomorrow!','¡El plazo es mañana!'],
 ['','cringe','dar vergüenza ajena','Muy usada en redes sociales.','His joke made me cringe.','Su chiste me dio vergüenza ajena.'],
 ['','wanderlust','ganas de viajar','Palabra tomada del alemán.','Spring gives me wanderlust.','La primavera me da ganas de viajar.'],
 ['','to google','buscar en internet','Una marca que se volvió verbo.','Just google it!','¡Solo búscalo en Google!'],
 ['','fortnight','dos semanas','fourteen nights. Muy británico.','I’m on holiday for a fortnight.','Estoy de vacaciones dos semanas.'],
 ['','snack','picoteo, colación','Algo chico entre comidas.','I need a snack.','Necesito algo para picotear.'],
 ['','tricky','complicado, engañoso','Algo que parece fácil pero no lo es.','This question is tricky.','Esta pregunta es engañosa.'],
 ['','mood','ánimo, humor','I’m in a good mood = estoy de buen humor.','I’m not in the mood to cook.','No tengo ánimo para cocinar.'],
 ['','to chill','relajarse','chill = frío, pero chill out = relajarse.','Let’s just chill at home tonight.','Relajémonos en casa esta noche.'],
 ['','weird','raro','Se pronuncia “uírd”.','That’s weird.','Eso es raro.'],
 ['','sibling','hermano o hermana','Una palabra para los dos.','Do you have any siblings?','¿Tienes hermanos?'],
 ['','to sneeze','estornudar','Bless you! = ¡Salud!','I can’t stop sneezing.','No puedo dejar de estornudar.'],
 ['','butterflies','mariposas en la guata','Nervios antes de algo importante.','I have butterflies before my interview.','Tengo mariposas antes de mi entrevista.'],
 ['','bookworm','ratón de biblioteca','Literalmente un “gusano de libros”.','My sister is a real bookworm.','Mi hermana es un ratón de biblioteca.'],
 ['','couch potato','flojo de sillón','Una “papa de sofá”.','On Sundays I’m a couch potato.','Los domingos soy flojo de sillón.'],
 ['','sunburn','quemadura de sol','sun + burn.','Use sunscreen or you’ll get a sunburn.','Usa bloqueador o te vas a quemar.'],
 ['','hiccups','hipo','Suena como el hipo mismo.','I have the hiccups.','Tengo hipo.'],
 ['','to nap','dormir siesta','take a nap = tomar una siesta.','I always nap after lunch.','Siempre duermo siesta después de almorzar.'],
 ['','mouthwatering','que hace agua la boca','mouth + water.','The smell is mouthwatering.','El olor hace agua la boca.'],
 ['','heartwarming','conmovedor, enternecedor','Que calienta el corazón.','What a heartwarming story.','Qué historia más conmovedora.']
];
var IDIOMS=[
 ['It’s a piece of cake.','Es pan comido.','The exam was a piece of cake.','El examen fue pan comido.'],
 ['to break the ice','romper el hielo','He told a joke to break the ice.','Contó un chiste para romper el hielo.'],
 ['to be under the weather','estar medio enfermo','I’m a bit under the weather today.','Hoy estoy medio enfermo.'],
 ['It’s raining cats and dogs.','Está lloviendo a cántaros.','Take an umbrella, it’s raining cats and dogs.','Lleva paraguas, llueve a cántaros.'],
 ['to cost an arm and a leg','costar un ojo de la cara','This phone cost an arm and a leg.','Este teléfono costó un ojo de la cara.'],
 ['to hit the books','ponerse a estudiar','I have an exam, I need to hit the books.','Tengo examen, tengo que ponerme a estudiar.'],
 ['Break a leg!','¡Mucha suerte! (antes de actuar)','Your presentation is today? Break a leg!','¿Tu presentación es hoy? ¡Mucha suerte!'],
 ['to call it a day','dar por terminado el día','It’s late, let’s call it a day.','Es tarde, terminemos por hoy.'],
 ['once in a blue moon','muy de vez en cuando','I eat fast food once in a blue moon.','Como comida rápida muy de vez en cuando.'],
 ['to be on the same page','estar en sintonía','Let’s make sure we’re on the same page.','Asegurémonos de estar en sintonía.'],
 ['to beat around the bush','andarse con rodeos','Don’t beat around the bush, just tell me.','No te andes con rodeos, solo dímelo.'],
 ['to get cold feet','echarse para atrás (por nervios)','He got cold feet before the wedding.','Se echó para atrás antes del matrimonio.'],
 ['the best of both worlds','lo mejor de dos mundos','Hybrid work is the best of both worlds.','El trabajo híbrido es lo mejor de dos mundos.'],
 ['to keep an eye on','echar un ojo a, vigilar','Can you keep an eye on my bag?','¿Me echas un ojo al bolso?'],
 ['to spill the beans','soltar la sopa','Come on, spill the beans!','¡Vamos, suelta la sopa!']
].map(function(r,i){return {id:'u'+i,cat:'Idioms',art:'',de:r[0],en:r[1],ex:r[2],exEn:r[3]}});
// ---- Reading and listening: de = English text, en = Spanish translation ----
var STORIES=[
{id:'s-a1-day',lv:'A1',t:'My day',de:'My name is Luis. I live in Santiago. Every morning I get up at seven o’clock. I drink a coffee and eat some toast. Then I take the bus to work. I work as a data scientist. In the evening I cook dinner and read a book.',
 en:'Me llamo Luis. Vivo en Santiago. Cada mañana me levanto a las siete. Tomo un café y como unas tostadas. Luego tomo el bus al trabajo. Trabajo como científico de datos. En la tarde preparo la cena y leo un libro.',
 qs:[['¿A qué hora se levanta Luis?',['A las siete','A las ocho','A las seis']],['¿Cómo va al trabajo?',['En bus','En bicicleta','A pie']],['¿Qué hace en la tarde?',['Cocina y lee','Ve tele','Sale a correr']],["¿En qué trabaja Luis?",["Es científico de datos","Es profesor","Es conductor de bus"]]]},
{id:'s-a1-shop',lv:'A1',t:'At the supermarket',de:'Anna goes to the supermarket. She needs milk, eggs and apples. The apples are cheap today. One kilo is only two dollars. Anna pays by card at the checkout. Then she walks home.',
 en:'Anna va al supermercado. Necesita leche, huevos y manzanas. Las manzanas están baratas hoy. Un kilo cuesta solo dos dólares. Anna paga con tarjeta en la caja. Luego camina a casa.',
 qs:[['¿Qué necesita Anna?',['Leche, huevos y manzanas','Pan y queso','Agua y café']],['¿Cuánto cuesta un kilo de manzanas?',['Dos dólares','Cinco dólares','Un dólar']],['¿Cómo paga Anna?',['Con tarjeta','En efectivo','Con el teléfono']],["¿Cómo vuelve Anna a casa?",["Camina","En bus","En auto"]]]},
{id:'s-a1-friend',lv:'A1',t:'My best friend',de:'This is Tom. He is my best friend. He is thirty-two and he lives in London. Tom is tall and he has short black hair. He is a nurse at a big hospital. He likes football and music. We talk on the phone every Sunday.',
 en:'Este es Tom. Es mi mejor amigo. Tiene treinta y dos años y vive en Londres. Tom es alto y tiene el pelo negro y corto. Es enfermero en un hospital grande. Le gusta el fútbol y la música. Hablamos por teléfono cada domingo.',
 qs:[['¿Dónde vive Tom?',['En Londres','En Santiago','En Nueva York']],['¿En qué trabaja?',['Es enfermero','Es profesor','Es médico']],['¿Cuándo hablan?',['Cada domingo','Cada día','Una vez al mes']],["¿Qué le gusta a Tom?",["El fútbol y la música","El cine y la cocina","Leer y nadar"]]]},
{id:'s-a2-trip',lv:'A2',t:'A weekend in the mountains',de:'Last weekend I went to the mountains with my sister. We took the train on Friday evening and arrived very late. On Saturday we walked for six hours. The weather was beautiful, but it was very cold at night. On Sunday we visited a small village and ate a delicious soup. We were tired, but we had a great time.',
 en:'El fin de semana pasado fui a la montaña con mi hermana. Tomamos el tren el viernes en la tarde y llegamos muy tarde. El sábado caminamos seis horas. El tiempo estaba precioso, pero en la noche hacía mucho frío. El domingo visitamos un pueblo pequeño y comimos una sopa deliciosa. Estábamos cansados, pero lo pasamos genial.',
 qs:[['¿Con quién fue?',['Con su hermana','Con su jefe','Solo']],['¿Cuántas horas caminaron el sábado?',['Seis','Dos','Diez']],['¿Qué comieron el domingo?',['Una sopa','Pizza','Pescado']],["¿Cómo estaba el clima de noche?",["Hacía mucho frío","Llovía","Hacía calor"]]]},
{id:'s-a2-doc',lv:'A2',t:'At the doctor’s',de:'I have had a sore throat and a fever for three days. This morning I called the doctor and got an appointment. The doctor examined me and said I have a cold. I should drink a lot of tea and stay at home for two days. She also gave me a sick note for work.',
 en:'Tengo dolor de garganta y fiebre desde hace tres días. Esta mañana llamé al médico y conseguí una hora. La doctora me examinó y dijo que tengo un resfriado. Debo tomar mucho té y quedarme en casa dos días. También me dio un certificado para el trabajo.',
 qs:[['¿Hace cuánto está enferma la persona?',['Tres días','Una semana','Un día']],['¿Qué dice la doctora?',['Que es un resfriado','Que es una gripe','Que no tiene nada']],['¿Qué más le dio?',['Un certificado para el trabajo','Una inyección','Antibióticos']],["¿Cuántos días debe quedarse en casa?",["Dos","Tres","Una semana"]]]},
{id:'s-a2-job',lv:'A2',t:'A new job',de:'Maria started a new job in Toronto two months ago. At first it was difficult because everybody spoke very fast. Now she understands much more. Her colleagues are friendly and they often have lunch together. Next month she is going to give her first presentation in English. She is nervous, but she has practiced a lot.',
 en:'María empezó un trabajo nuevo en Toronto hace dos meses. Al principio fue difícil porque todos hablaban muy rápido. Ahora entiende mucho más. Sus colegas son amables y a menudo almuerzan juntos. El próximo mes va a dar su primera presentación en inglés. Está nerviosa, pero ha practicado mucho.',
 qs:[['¿Por qué fue difícil al principio?',['Todos hablaban muy rápido','El trabajo era aburrido','No tenía colegas']],['¿Qué hace con sus colegas?',['Almuerzan juntos a menudo','Juegan fútbol','Nada']],['¿Qué va a hacer el próximo mes?',['Su primera presentación en inglés','Volver a casa','Cambiar de trabajo']],["¿Cómo se siente María antes de la presentación?",["Nerviosa pero preparada","Aburrida","Muy tranquila, no practicó"]]]},
{id:'s-b1-proj',lv:'B1',t:'The new project',de:'Our team got a new project: we have to predict how many customers will cancel next month. First we had to clean the data, because many values were missing. Then we compared different models. The best model reaches an accuracy of 87 percent. My boss is happy, but she wants us to explain the results more simply so that management understands them too.',
 en:'Nuestro equipo recibió un proyecto nuevo: tenemos que predecir cuántos clientes cancelarán el próximo mes. Primero tuvimos que limpiar los datos, porque faltaban muchos valores. Luego comparamos distintos modelos. El mejor modelo alcanza una precisión del 87 por ciento. Mi jefa está contenta, pero quiere que expliquemos los resultados de forma más simple para que la gerencia también los entienda.',
 qs:[['¿Qué debe predecir el equipo?',['Cuántos clientes cancelarán','Las ventas del próximo mes','Los precios']],['¿Por qué limpiaron los datos?',['Faltaban muchos valores','Había demasiados datos','El formato era malo']],['¿Qué quiere la jefa?',['Una explicación más simple','Un modelo mejor','Trabajo más rápido']],["¿Qué precisión alcanza el mejor modelo?",["87 por ciento","78 por ciento","97 por ciento"]]]}
,{id:'s-b1-move',lv:'B1',t:'Moving abroad',de:'Two years ago my friend Carla moved to Dublin for work. At first she was really lonely, because she didn’t know anyone and it was raining almost every day. She used to call her mother every night. Then she joined a running club, where she met people from all over the world. Now she has been living there for two years and she says she wouldn’t go back. The only thing she still hasn’t got used to is the weather.',
 en:'Hace dos años mi amiga Carla se mudó a Dublín por trabajo. Al principio se sentía muy sola, porque no conocía a nadie y llovía casi todos los días. Solía llamar a su mamá todas las noches. Después se unió a un club de running, donde conoció a gente de todo el mundo. Ahora lleva dos años viviendo allá y dice que no volvería. Lo único a lo que todavía no se acostumbra es al clima.',
 qs:[['¿Por qué se sentía sola Carla al principio?',['No conocía a nadie','Su trabajo era aburrido','Vivía lejos de la ciudad']],['¿Dónde conoció gente?',['En un club de running','En el trabajo','En clases de inglés']],['¿A qué no se ha acostumbrado?',['Al clima','A la comida','Al idioma']],["¿Qué hacía Carla cada noche al principio?",["Llamaba a su madre","Salía a correr","Estudiaba inglés"]]]},
{id:'s-b1-mistake',lv:'B1',t:'A small mistake',de:'Last Friday I was preparing a report for the board when I noticed something strange: the sales figures were twice as high as usual. I checked the code and realized that some rows had been counted two times. If I hadn’t seen it, the managers would have made decisions with wrong numbers. I fixed the error, sent the report two hours late and explained what had happened. My boss wasn’t angry; she thanked me for being careful.',
 en:'El viernes pasado estaba preparando un informe para el directorio cuando noté algo raro: las cifras de ventas eran el doble de lo normal. Revisé el código y me di cuenta de que algunas filas se habían contado dos veces. Si no lo hubiera visto, los gerentes habrían tomado decisiones con números equivocados. Corregí el error, envié el informe dos horas tarde y expliqué lo que había pasado. Mi jefa no se enojó; me agradeció por ser cuidadoso.',
 qs:[['¿Qué notó el narrador?',['Las ventas eran el doble de lo normal','Faltaban datos','El informe estaba vacío']],['¿Cuál era el problema?',['Algunas filas se contaron dos veces','El código no corría','Los datos eran antiguos']],['¿Cómo reaccionó la jefa?',['Le dio las gracias','Se enojó','No dijo nada']],["¿Con cuánto retraso envió el informe?",["Dos horas","Un día","Media hora"]]]},
{id:'s-b2-remote',lv:'B2',t:'The four-day week',de:'Last year a small software company decided to test a four-day working week. Although many employees were sceptical at first, the results were surprising. Productivity didn’t fall; in fact, it rose slightly, and fewer people took sick days. However, not everything went smoothly. Some clients complained that they couldn’t reach anyone on Fridays, so the company had to organise a rota. Despite these problems, the managers have decided to keep the new schedule, provided that the targets are still met.',
 en:'El año pasado una pequeña empresa de software decidió probar la semana laboral de cuatro días. Aunque al principio muchos empleados eran escépticos, los resultados fueron sorprendentes. La productividad no bajó; de hecho, subió un poco, y menos gente pidió días por enfermedad. Sin embargo, no todo salió bien. Algunos clientes se quejaron de que no podían contactar a nadie los viernes, así que la empresa tuvo que organizar turnos. A pesar de estos problemas, los gerentes decidieron mantener el nuevo horario, siempre que se sigan cumpliendo las metas.',
 qs:[['¿Qué pasó con la productividad?',['Subió un poco','Bajó mucho','Se mantuvo igual']],['¿De qué se quejaron algunos clientes?',['No podían contactar a nadie los viernes','Los precios subieron','El software fallaba']],['¿Con qué condición se mantiene el horario?',['Que se cumplan las metas','Que los clientes estén de acuerdo','Que nadie se enferme']],["¿Qué pasó con las licencias por enfermedad?",["Hubo menos","Hubo más","No cambiaron"]]]},
{id:'s-b2-ai',lv:'B2',t:'Can we trust the model?',de:'When our hospital started using a model to predict which patients might need intensive care, the doctors were reluctant to rely on it. They wanted to know why the model made each prediction. So we built a simple tool that shows the three factors that influenced each result the most. It turned out that the model had been giving too much weight to the patient’s age, which was partly due to a bias in the historical data. After we had retrained it with more balanced data, the doctors began to use it every day, although they still make the final decision.',
 en:'Cuando nuestro hospital empezó a usar un modelo para predecir qué pacientes podrían necesitar cuidados intensivos, los médicos eran reacios a confiar en él. Querían saber por qué el modelo hacía cada predicción. Así que construimos una herramienta simple que muestra los tres factores que más influyeron en cada resultado. Resultó que el modelo le había estado dando demasiado peso a la edad del paciente, lo que se debía en parte a un sesgo en los datos históricos. Después de reentrenarlo con datos más equilibrados, los médicos empezaron a usarlo todos los días, aunque ellos siguen tomando la decisión final.',
 qs:[['¿Qué querían saber los médicos?',['Por qué el modelo hacía cada predicción','Cuánto costaba el modelo','Quién había hecho el modelo']],['¿Qué problema tenía el modelo?',['Le daba demasiado peso a la edad','Era muy lento','No tenía datos']],['¿Quién toma la decisión final?',['Los médicos','El modelo','Los pacientes']],["¿Qué hicieron para corregir el modelo?",["Lo reentrenaron con datos más equilibrados","Eliminaron la edad de los pacientes","Dejaron de usarlo"]]]},
{id:'s-b2-interview',lv:'B2',t:'The interview I almost missed',de:'I had been preparing for the interview for weeks, so I was furious when my train was cancelled that morning. I must have checked the app ten times, hoping it was a mistake. In the end I took a taxi, which cost a fortune, and arrived with only two minutes to spare. The interviewers asked me how I dealt with unexpected problems, and I couldn’t help laughing: I told them what had just happened. They must have liked the answer, because they offered me the job the following week. Looking back, I wish I had left home earlier, but maybe the story helped.',
 en:'Llevaba semanas preparándome para la entrevista, así que me puse furioso cuando cancelaron mi tren esa mañana. Debo haber revisado la app diez veces, esperando que fuera un error. Al final tomé un taxi, que costó una fortuna, y llegué con solo dos minutos de sobra. Los entrevistadores me preguntaron cómo enfrentaba los problemas inesperados, y no pude evitar reírme: les conté lo que acababa de pasar. Debe haberles gustado la respuesta, porque me ofrecieron el trabajo a la semana siguiente. Mirando atrás, ojalá hubiera salido de casa más temprano, pero quizás la historia ayudó.',
 qs:[['¿Por qué llegó casi tarde?',['Cancelaron su tren','Se quedó dormido','Se equivocó de dirección']],['¿Qué le preguntaron en la entrevista?',['Cómo enfrentaba problemas inesperados','Cuánto quería ganar','Dónde vivía']],['¿Qué desearía haber hecho?',['Salir de casa más temprano','Tomar el bus','No ir a la entrevista']],["¿Cómo llegó finalmente a la entrevista?",["En taxi","En otro tren","En bicicleta"]]]}
,{id:'s-c1-burnout',lv:'C1',t:'Learning to say no',de:'For years I prided myself on never turning down a request. Whenever a colleague needed help, I would drop everything, convinced that this made me indispensable. What I failed to notice was that my own projects were constantly falling behind, and that I was exhausted. It was only when my doctor warned me about burnout that I realised something had to change. These days I take on fewer tasks, but I do them properly. Admittedly, saying no still makes me uncomfortable, yet my colleagues seem to respect me more, not less.',
 en:'Durante años me enorgullecí de nunca rechazar un pedido. Cada vez que un colega necesitaba ayuda, lo dejaba todo, convencido de que eso me hacía indispensable. Lo que no supe ver fue que mis propios proyectos se atrasaban constantemente y que estaba agotado. Solo cuando mi médico me advirtió sobre el burnout me di cuenta de que algo tenía que cambiar. Hoy asumo menos tareas, pero las hago bien. Hay que reconocer que decir que no todavía me incomoda, pero mis colegas parecen respetarme más, no menos.',
 qs:[['¿Qué creía el narrador al ayudar siempre?',['Que eso lo hacía indispensable','Que lo ascenderían','Que su jefe lo exigía']],['¿Qué lo hizo cambiar?',['La advertencia de su médico','Una pelea con un colega','Un despido']],['¿Cómo reaccionaron sus colegas?',['Lo respetan más','Se enojaron','No notaron nada']],["¿Qué hace distinto ahora?",["Acepta menos tareas pero las hace bien","Trabaja más horas","Ya no ayuda a nadie"]]]},
{id:'s-c1-ai',lv:'C1',t:'The spurious correlation',de:'Last spring our marketing team was thrilled: the data showed that customers who opened our app at night spent almost twice as much. Plans were drawn up to send more notifications in the evening. Before the campaign was launched, however, an analyst pointed out that night-time users were mostly in a different country, where prices were higher. Once we took location into account, the effect all but disappeared. Had we not looked into it, we would have spent a fortune on a strategy based on a spurious correlation.',
 en:'La primavera pasada nuestro equipo de marketing estaba entusiasmado: los datos mostraban que los clientes que abrían la app de noche gastaban casi el doble. Se elaboraron planes para enviar más notificaciones en la tarde. Sin embargo, antes de lanzar la campaña, una analista señaló que los usuarios nocturnos estaban sobre todo en otro país, donde los precios eran más altos. Cuando tuvimos en cuenta la ubicación, el efecto casi desapareció. Si no lo hubiéramos investigado, habríamos gastado una fortuna en una estrategia basada en una correlación espuria.',
 qs:[['¿Qué parecían mostrar los datos?',['Que los usuarios nocturnos gastaban casi el doble','Que la app fallaba de noche','Que los precios eran bajos']],['¿Qué descubrió la analista?',['Que los usuarios nocturnos estaban en otro país','Que los datos eran falsos','Que la campaña ya existía']],['¿Qué habría pasado sin la revisión?',['Habrían gastado una fortuna en vano','Habrían ganado más','Nada habría cambiado']],["¿Qué planeaba hacer el equipo de marketing?",["Enviar más notificaciones de noche","Bajar los precios","Cerrar la app de noche"]]]},
{id:'s-c1-move',lv:'C1',t:'A second language, a second self',de:'People often say that you become a slightly different person in another language. When I moved to Toronto, I found this to be true. In Spanish I was quick-witted and spontaneous; in English I came across as quiet and somewhat formal, simply because I was choosing every word with care. It took me almost two years to get the hang of small talk and to stop translating jokes in my head. Now, oddly enough, there are things I find easier to express in English, as if the distance of a foreign language made difficult topics more manageable.',
 en:'Se suele decir que uno se vuelve una persona un poco distinta en otro idioma. Cuando me mudé a Toronto, comprobé que era cierto. En español era ingenioso y espontáneo; en inglés parecía callado y algo formal, simplemente porque elegía cada palabra con cuidado. Me tomó casi dos años agarrarle la mano a la conversación casual y dejar de traducir chistes en mi cabeza. Ahora, curiosamente, hay cosas que me resulta más fácil expresar en inglés, como si la distancia de un idioma extranjero hiciera más manejables los temas difíciles.',
 qs:[['¿Cómo parecía el narrador al principio en inglés?',['Callado y algo formal','Divertido y espontáneo','Agresivo']],['¿Cuánto le tomó dominar la conversación casual?',['Casi dos años','Seis meses','Diez años']],['¿Qué le pasa ahora?',['Algunas cosas le resultan más fáciles en inglés','Ya no habla español','Evita hablar inglés']],["¿Por qué parecía formal en inglés?",["Porque elegía cada palabra con cuidado","Porque era tímido por naturaleza","Porque su jefe se lo pidió"]]]},
{id:'s-c2-model',lv:'C2',t:'The model nobody questioned',de:'Rarely does a single spreadsheet bring a company to its knees, yet that is very nearly what happened to us. For years, our pricing had been underpinned by a model built by a consultant who had long since left. Nobody fully understood it, but since it seemed to work, nobody dared to question it either. When the market shifted, its recommendations became increasingly erratic, and it was only after a quarter of falling margins that someone thought to scrutinise the assumptions. The lesson was not that models are dangerous, but that unexamined ones are; a tool that cannot be explained is, in effect, a liability waiting to surface.',
 en:'Rara vez una sola planilla pone de rodillas a una empresa, y sin embargo eso casi nos pasó. Durante años, nuestros precios se basaron en un modelo hecho por un consultor que se había ido hacía mucho. Nadie lo entendía del todo, pero como parecía funcionar, nadie se atrevía a cuestionarlo. Cuando el mercado cambió, sus recomendaciones se volvieron cada vez más erráticas, y solo después de un trimestre de márgenes en caída alguien pensó en examinar a fondo los supuestos. La lección no fue que los modelos son peligrosos, sino que lo son los que nadie examina; una herramienta que no se puede explicar es, en la práctica, un pasivo esperando a salir a la luz.',
 qs:[['¿Quién había hecho el modelo?',['Un consultor que ya se había ido','El equipo actual','El director']],['¿Cuándo revisaron los supuestos?',['Después de un trimestre de márgenes en caída','Al instalarlo','Nunca']],['¿Cuál fue la lección?',['Los modelos que nadie examina son peligrosos','Los modelos siempre son peligrosos','Las planillas son mejores']],["¿Por qué nadie cuestionaba el modelo?",["Porque parecía funcionar","Porque era muy sencillo","Porque el consultor seguía ahí"]]]},
{id:'s-c2-city',lv:'C2',t:'The price of a nice neighbourhood',de:'When the old warehouses along the river were converted into lofts and coffee shops, the change was hailed as a success. Crime fell, tourists arrived and property values soared. Little did the planners anticipate, however, that many of the families who had lived there for generations would be priced out within a decade. Critics argue that the regeneration merely displaced poverty rather than alleviating it, whereas supporters contend that the city as a whole has benefited. The truth, as is so often the case, arguably lies somewhere in between, and it remains to be seen whether new housing policies can reconcile growth with fairness.',
 en:'Cuando las antiguas bodegas junto al río se convirtieron en lofts y cafés, el cambio fue celebrado como un éxito. El crimen bajó, llegaron turistas y el valor de las propiedades se disparó. Sin embargo, poco imaginaron los urbanistas que muchas de las familias que habían vivido allí por generaciones serían expulsadas por los precios en una década. Los críticos sostienen que la renovación solo desplazó la pobreza en vez de aliviarla, mientras que sus defensores afirman que la ciudad en su conjunto se ha beneficiado. La verdad, como suele ocurrir, probablemente está en un punto intermedio, y queda por ver si las nuevas políticas de vivienda pueden conciliar crecimiento y equidad.',
 qs:[['¿Qué pasó con el valor de las propiedades?',['Se disparó','Bajó','No cambió']],['¿Qué no previeron los urbanistas?',['Que las familias antiguas tendrían que irse','Que llegarían turistas','Que bajaría el crimen']],['¿Qué sostienen los críticos?',['Que se desplazó la pobreza en vez de aliviarla','Que todos se beneficiaron','Que el proyecto fue barato']],["¿Qué dicen los partidarios?",["Que la ciudad en su conjunto se benefició","Que la pobreza desapareció","Que hay que demoler los lofts"]]]},
{id:"s-a1-flat",lv:"A1",t:"My new flat",de:"I have a new flat. It is small but very nice. It has one bedroom, a kitchen and a bathroom. The kitchen is white and the bedroom is blue. My flat is near a park. There is a bakery next to my building. I buy bread there every morning. My neighbours are quiet and friendly.",
 en:"Tengo un departamento nuevo. Es pequeño pero muy bonito. Tiene un dormitorio, una cocina y un baño. La cocina es blanca y el dormitorio es azul. Mi departamento está cerca de un parque. Hay una panadería al lado de mi edificio. Compro pan ahí cada mañana. Mis vecinos son tranquilos y amables.",
 qs:[["¿Cuántos dormitorios tiene?",["Uno","Dos","Tres"]],["¿De qué color es el dormitorio?",["Azul","Blanco","Verde"]],["¿Qué hay al lado del edificio?",["Una panadería","Un supermercado","Un banco"]],["¿Cómo son los vecinos?",["Tranquilos y amables","Ruidosos","Antipáticos"]]]},
{id:"s-a1-weekend",lv:"A1",t:"Saturday",de:"On Saturday I don’t work. I get up late, at about ten o’clock. I have breakfast with my family: eggs, bread and orange juice. In the afternoon we go to the beach. My children swim and play in the sand. In the evening we eat pizza at home and watch a film. Saturday is my favourite day.",
 en:"El sábado no trabajo. Me levanto tarde, a eso de las diez. Desayuno con mi familia: huevos, pan y jugo de naranja. En la tarde vamos a la playa. Mis hijos nadan y juegan en la arena. En la noche comemos pizza en casa y vemos una película. El sábado es mi día favorito.",
 qs:[["¿A qué hora se levanta el sábado?",["A eso de las diez","A las siete","A mediodía"]],["¿Qué toman al desayuno?",["Jugo de naranja","Café con leche","Té"]],["¿Adónde van en la tarde?",["A la playa","Al cine","Al parque"]],["¿Qué comen en la noche?",["Pizza","Pescado","Sopa"]]]},
{id:"s-a2-lost",lv:"A2",t:"The lost phone",de:"Yesterday I lost my phone on the way to work. I was very worried because all my photos and contacts were on it. I went back to the bus stop, but it wasn’t there. Then I called my number from a colleague’s phone. A woman answered! She had found it on the bus. We met at a café in the afternoon and she gave it back to me. I bought her a coffee to say thank you.",
 en:"Ayer perdí mi teléfono camino al trabajo. Estaba muy preocupado porque tenía todas mis fotos y contactos. Volví a la parada del bus, pero no estaba. Entonces llamé a mi número desde el teléfono de un colega. ¡Contestó una mujer! Lo había encontrado en el bus. Nos juntamos en un café en la tarde y me lo devolvió. Le invité un café para darle las gracias.",
 qs:[["¿Dónde perdió el teléfono?",["En el bus","En la oficina","En el café"]],["¿Desde qué teléfono llamó?",["El de un colega","Un teléfono público","El de su madre"]],["¿Dónde se juntaron?",["En un café","En la parada","En la estación"]],["¿Cómo le dio las gracias?",["Le invitó un café","Le dio dinero","Le regaló flores"]]]},
{id:"s-a2-cook",lv:"A2",t:"Cooking for friends",de:"Last Friday I cooked dinner for four friends. I wanted to make a Chilean dish, so I made pastel de choclo. I went shopping in the morning and spent three hours in the kitchen. Unfortunately, I forgot the dish in the oven for too long and the top got a bit black. My friends laughed, but they said it was delicious anyway. Next time I’m going to set an alarm!",
 en:"El viernes pasado cociné la cena para cuatro amigos. Quería hacer un plato chileno, así que hice pastel de choclo. Fui de compras en la mañana y pasé tres horas en la cocina. Por desgracia, dejé el plato demasiado tiempo en el horno y la parte de arriba se quemó un poco. Mis amigos se rieron, pero dijeron que igual estaba delicioso. ¡La próxima vez voy a poner una alarma!",
 qs:[["¿Para cuántos amigos cocinó?",["Cuatro","Tres","Seis"]],["¿Cuánto tiempo estuvo en la cocina?",["Tres horas","Una hora","Todo el día"]],["¿Qué salió mal?",["Lo dejó mucho tiempo en el horno","Olvidó la sal","Se le cayó el plato"]],["¿Qué hará la próxima vez?",["Poner una alarma","Comprar comida hecha","Cocinar con un amigo"]]]},
{id:"s-b1-course",lv:"B1",t:"The online course",de:"Last year I decided to take an online course in data visualisation. I thought it would be easy because I already used charts at work, but I was wrong. Every week there was a project, and the teacher gave very detailed feedback. Sometimes I stayed up until midnight to finish. Halfway through, I almost gave up, but a classmate encouraged me to continue. In the end I passed with a good mark, and now my reports at work are much clearer. I’m thinking of taking another course next year.",
 en:"El año pasado decidí hacer un curso en línea de visualización de datos. Pensé que sería fácil porque ya usaba gráficos en el trabajo, pero me equivoqué. Cada semana había un proyecto y el profesor daba comentarios muy detallados. A veces me quedaba despierto hasta medianoche para terminar. A mitad del curso casi lo dejé, pero un compañero me animó a seguir. Al final aprobé con buena nota y ahora mis informes en el trabajo son mucho más claros. Estoy pensando en hacer otro curso el próximo año.",
 qs:[["¿Por qué pensó que sería fácil?",["Ya usaba gráficos en el trabajo","El curso era corto","Un amigo era el profesor"]],["¿Qué había cada semana?",["Un proyecto","Un examen oral","Una reunión presencial"]],["¿Quién lo animó a seguir?",["Un compañero","Su jefe","Su pareja"]],["¿Qué cambió en su trabajo?",["Sus informes son más claros","Le subieron el sueldo","Cambió de equipo"]]]},
{id:"s-b1-neighbour",lv:"B1",t:"The noisy neighbour",de:"When I moved into my new flat, everything seemed perfect until the first weekend. My neighbour upstairs played loud music until three in the morning. At first I didn’t say anything, because I didn’t want to start an argument. After a month, though, I was so tired that I decided to write him a polite note. The next day he knocked on my door and apologised. He hadn’t realised the walls were so thin. Now he wears headphones at night, and we sometimes have a coffee together.",
 en:"Cuando me mudé a mi nuevo departamento, todo parecía perfecto hasta el primer fin de semana. Mi vecino de arriba ponía música fuerte hasta las tres de la mañana. Al principio no dije nada porque no quería empezar una discusión. Pero después de un mes estaba tan cansado que decidí escribirle una nota amable. Al día siguiente tocó mi puerta y se disculpó. No se había dado cuenta de que las paredes eran tan delgadas. Ahora usa audífonos de noche y a veces tomamos un café juntos.",
 qs:[["¿Hasta qué hora ponía música el vecino?",["Hasta las tres de la mañana","Hasta medianoche","Hasta las cinco"]],["¿Por qué no dijo nada al principio?",["No quería discutir","Le gustaba la música","No sabía quién era"]],["¿Qué hizo después de un mes?",["Le escribió una nota amable","Llamó a la policía","Se mudó"]],["¿Qué hace ahora el vecino?",["Usa audífonos de noche","Se fue del edificio","Pone música más temprano"]]]},
{id:"s-b2-startup",lv:"B2",t:"Joining a start-up",de:"After eight years at a large bank, I was offered a job at a start-up with only twelve employees. My friends thought I was mad to give up a secure position, and to be honest, I had my doubts too. The first months were chaotic: there were no clear processes, and I was expected to do everything from cleaning data to presenting to investors. On the other hand, I learnt more in six months than I had in the previous three years. If I had stayed at the bank, I would probably earn more now, but I don’t regret my decision in the slightest.",
 en:"Después de ocho años en un gran banco, me ofrecieron un trabajo en una startup de solo doce empleados. Mis amigos pensaban que estaba loco por dejar un puesto seguro y, para ser honesto, yo también tenía dudas. Los primeros meses fueron caóticos: no había procesos claros y se esperaba que hiciera de todo, desde limpiar datos hasta presentar a inversionistas. Por otro lado, aprendí más en seis meses que en los tres años anteriores. Si me hubiera quedado en el banco, probablemente ganaría más ahora, pero no me arrepiento en absoluto.",
 qs:[["¿Cuántos años trabajó en el banco?",["Ocho","Doce","Tres"]],["¿Cómo fueron los primeros meses?",["Caóticos","Aburridos","Muy organizados"]],["¿Qué ganó con el cambio?",["Aprendió mucho más","Gana más dinero","Trabaja menos horas"]],["¿Se arrepiente?",["No, en absoluto","Sí, mucho","Un poco"]]]},
{id:"s-b2-volunteer",lv:"B2",t:"Teaching on Saturdays",de:"Two years ago a friend persuaded me to volunteer at a community centre that offers free maths classes to teenagers. I agreed reluctantly, assuming I would quit after a few weeks. However, I soon discovered that explaining something simple is far harder than it looks. One girl, who had been told she was “bad at numbers”, kept failing her tests until we started using examples from football. By the end of the year she had passed her exam, and she now wants to study engineering. I go every Saturday, even though it means giving up my lie-in.",
 en:"Hace dos años un amigo me convenció de ser voluntario en un centro comunitario que ofrece clases gratuitas de matemáticas a adolescentes. Acepté a regañadientes, suponiendo que lo dejaría en unas semanas. Sin embargo, pronto descubrí que explicar algo simple es mucho más difícil de lo que parece. Una chica, a quien le habían dicho que era “mala para los números”, reprobaba sus pruebas hasta que empezamos a usar ejemplos de fútbol. A fin de año aprobó su examen y ahora quiere estudiar ingeniería. Voy todos los sábados, aunque eso signifique renunciar a dormir hasta tarde.",
 qs:[["¿Qué ofrece el centro?",["Clases gratis de matemáticas","Entrenamiento de fútbol","Cursos de inglés"]],["¿Qué pensaba al principio?",["Que lo dejaría pronto","Que sería muy fácil","Que le pagarían"]],["¿Qué ayudó a la chica?",["Ejemplos de fútbol","Un profesor particular","Una aplicación"]],["¿Qué quiere estudiar ella ahora?",["Ingeniería","Medicina","Deporte"]]]},
{id:"s-c1-feedback",lv:"C1",t:"The feedback I didn’t want",de:"My first performance review as a team lead was, to put it mildly, sobering. I had assumed my team appreciated my hands-on approach, but the anonymous feedback painted a different picture: people felt micromanaged and reluctant to take initiative. My initial reaction was defensive; I drafted a long email justifying every decision, which, thankfully, I never sent. Instead, I asked two colleagues to tell me candidly what I could do differently. Their advice boiled down to one thing: trust people with the outcome, not just the task. Six months on, the team is noticeably more autonomous, and I have far more time to think strategically.",
 en:"Mi primera evaluación de desempeño como líder de equipo fue, por decirlo suavemente, un balde de agua fría. Había supuesto que mi equipo valoraba mi estilo práctico, pero los comentarios anónimos pintaban otro cuadro: la gente se sentía microgestionada y poco dispuesta a tomar iniciativa. Mi primera reacción fue defensiva; redacté un largo correo justificando cada decisión que, por suerte, nunca envié. En cambio, pedí a dos colegas que me dijeran con franqueza qué podía hacer distinto. Su consejo se resumía en una cosa: confiar a las personas el resultado, no solo la tarea. Seis meses después, el equipo es notablemente más autónomo y tengo mucho más tiempo para pensar estratégicamente.",
 qs:[["¿Cómo se sentía el equipo?",["Microgestionado","Abandonado","Sobrecargado de reuniones"]],["¿Qué hizo con el correo largo?",["Nunca lo envió","Lo mandó a todo el equipo","Se lo mandó a su jefe"]],["¿Cuál fue el consejo clave?",["Confiar el resultado, no solo la tarea","Hacer más reuniones","Cambiar de equipo"]],["¿Qué cambió en seis meses?",["El equipo es más autónomo","Renunciaron dos personas","Le bajaron de cargo"]]]},
{id:"s-c1-data",lv:"C1",t:"When the dashboard lied",de:"For months, our dashboard showed customer satisfaction climbing steadily, and management was understandably delighted. It was a new intern who first noticed that the survey was only sent to customers who had completed a purchase. In other words, those who had abandoned their carts in frustration were never asked. Once we started surveying everyone, the picture changed considerably: satisfaction was flat at best. Rather than shooting the messenger, our director invited the intern to present the findings to the board. The episode taught us that a metric is only as reliable as the way it is collected.",
 en:"Durante meses, nuestro panel mostró una satisfacción de clientes en alza constante, y la gerencia estaba comprensiblemente encantada. Fue un practicante nuevo quien notó primero que la encuesta solo se enviaba a clientes que habían completado una compra. Es decir, a quienes habían abandonado el carrito por frustración nunca se les preguntaba. Cuando empezamos a encuestar a todos, el panorama cambió bastante: la satisfacción estaba, en el mejor de los casos, estancada. En vez de culpar al mensajero, nuestra directora invitó al practicante a presentar los hallazgos al directorio. El episodio nos enseñó que una métrica es tan confiable como la forma en que se recoge.",
 qs:[["¿Quién descubrió el problema?",["Un practicante nuevo","La directora","Un cliente"]],["¿A quién se le enviaba la encuesta?",["Solo a quienes completaban una compra","A todos los clientes","Solo a clientes nuevos"]],["¿Qué mostró la encuesta a todos?",["Satisfacción estancada","Satisfacción aún mayor","Que nadie respondía"]],["¿Cómo reaccionó la directora?",["Invitó al practicante a presentar","Lo despidió","Ocultó los resultados"]]]},
{id:"s-c2-remote",lv:"C2",t:"The myth of the empty office",de:"When the pandemic emptied our offices, many executives predicted that productivity would collapse. Not only did it fail to collapse, but in several departments it actually improved, which prompted a hasty conviction that the office had become obsolete. Yet the subsequent years have complicated that narrative. Junior staff, deprived of the informal mentoring that happens over a desk, have tended to progress more slowly, and cross-team collaboration has quietly withered. Hardly anyone disputes that flexibility is here to stay; what remains contentious is whether its benefits are distributed fairly, or whether they accrue mainly to those who are already well established.",
 en:"Cuando la pandemia vació nuestras oficinas, muchos ejecutivos predijeron que la productividad se desplomaría. No solo no se desplomó, sino que en varios departamentos incluso mejoró, lo que provocó la convicción apresurada de que la oficina había quedado obsoleta. Sin embargo, los años siguientes han complicado ese relato. El personal junior, privado de la mentoría informal que ocurre junto a un escritorio, ha tendido a progresar más lento, y la colaboración entre equipos se ha marchitado silenciosamente. Casi nadie discute que la flexibilidad llegó para quedarse; lo que sigue siendo polémico es si sus beneficios se reparten de forma justa o si se concentran sobre todo en quienes ya están bien establecidos.",
 qs:[["¿Qué predijeron muchos ejecutivos?",["Que la productividad se desplomaría","Que todos renunciarían","Que las oficinas crecerían"]],["¿Quiénes han progresado más lento?",["El personal junior","Los directivos","Los equipos de ventas"]],["¿Qué se ha marchitado?",["La colaboración entre equipos","La productividad individual","Los sueldos"]],["¿Qué sigue siendo polémico?",["Si los beneficios se reparten de forma justa","Si la flexibilidad seguirá","Si la pandemia terminó"]]]},
{id:"s-c2-language",lv:"C2",t:"Accent and authority",de:"There is a persistent, if rarely acknowledged, bias in international workplaces: ideas expressed in a non-native accent are often judged less credible than identical ideas voiced by native speakers. Studies have found that listeners attribute the effort of processing an unfamiliar accent to the speaker’s competence rather than to their own unfamiliarity. The implications are far from trivial. Talented professionals may be passed over for leadership roles, not for want of insight, but because their delivery jars with an unexamined ideal. Organisations that genuinely value diversity would do well to scrutinise not only whom they hire, but whose voices they instinctively trust.",
 en:"Existe un sesgo persistente, aunque rara vez reconocido, en los lugares de trabajo internacionales: las ideas expresadas con acento no nativo suelen juzgarse menos creíbles que ideas idénticas dichas por hablantes nativos. Los estudios han encontrado que los oyentes atribuyen el esfuerzo de procesar un acento poco familiar a la competencia del hablante, en vez de a su propia falta de familiaridad. Las implicaciones están lejos de ser triviales. Profesionales talentosos pueden ser pasados por alto para puestos de liderazgo, no por falta de ideas, sino porque su forma de hablar choca con un ideal no examinado. Las organizaciones que de verdad valoran la diversidad harían bien en examinar no solo a quién contratan, sino a qué voces les creen instintivamente.",
 qs:[["¿Qué sesgo describe el texto?",["Ideas con acento no nativo parecen menos creíbles","Los nativos hablan demasiado rápido","Las empresas prefieren el inglés británico"]],["¿A qué atribuyen los oyentes su esfuerzo?",["A la competencia del hablante","A su propio cansancio","Al ruido de la sala"]],["¿Qué consecuencia menciona?",["Pasar por alto a profesionales para cargos de liderazgo","Despidos masivos","Menos contrataciones en el extranjero"]],["¿Qué recomienda a las organizaciones?",["Examinar a qué voces les creen","Exigir acento nativo","Contratar solo hablantes nativos"]]]}
];
// ---- Placement test: 5 questions per level (A1–C2); pass a level with 4 of 5 ----
var PLACE=[
['A1','I ___ from Chile.',['am','is','are','be']],
['A1','¿Qué significa “bread”?',['pan','mantequilla','queso','agua']],
['A1','___ is your name?',['What','How','Where','Who']],
['A1','She ___ in a bank.',['works','work','working','is work']],
['A1','I have ___ apple.',['an','a','the','some']],
['A2','Yesterday I ___ to the cinema.',['went','go','have gone','was go']],
['A2','I ___ TV right now.',['am watching','watch','watches','watching']],
['A2','London is ___ than my city.',['bigger','more big','biggest','big']],
['A2','¿Qué significa “the bill” en un restaurante?',['la cuenta','el menú','la propina','la mesa']],
['A2','You ___ smoke here. It’s forbidden.',['mustn’t','don’t have to','shouldn’t to','can']],
['B1','I have lived here ___ 2020.',['since','for','from','ago']],
['B1','If it rains, we ___ at home.',['will stay','stay','would stay','stayed']],
['B1','The book ___ by a famous author.',['was written','wrote','is writing','has write']],
['B1','I’m used to ___ early.',['getting up','get up','got up','gets up']],
['B1','¿Qué significa “to apply for a job”?',['postular a un trabajo','dejar un trabajo','ascender','quejarse']],
['B2','If I ___ more time, I would travel more.',['had','have','would have','will have']],
['B2','She said she ___ tired.',['was','is','will be','be']],
['B2','By the time we arrived, the film ___.',['had started','started','has started','starts']],
['B2','¿Qué significa “a requirement”?',['un requisito','un pronóstico','un resumen','una decisión']],
['B2','The more you practice, ___ you get.',['the better','better','the best','more better']],
['C1','Never ___ such a beautiful view.',['have I seen','I have seen','I saw','seen I have']],
['C1','I suggest that he ___ a break.',['take','takes','took','to take']],
['C1','If I had taken that job, I ___ in London now.',['would be living','would have lived','will live','lived']],
['C1','¿Qué significa “to rule out”?',['descartar','gobernar','dibujar','seguir']],
['C1','We need to ___ a decision soon.',['make','do','take','give']],
['C2','Little ___ what was about to happen.',['did they know','they knew','knew they','they did know']],
['C2','He denied ___ the documents.',['having seen','to have seen','to see','see']],
['C2','¿Qué significa “spurious”?',['espurio, falso','espacioso','espontáneo','escaso']],
['C2','___ the report, she left the office.',['Having finished','Finished','Finishing having','To have finished']],
['C2','She’s tired. — So ___ I.',['am','do','is','have']]
];
// A short tip above the first question: the first time for each kind of exercise, then about one session in three
var TIPS={
 write:[['Escribe solo la palabra. Para los verbos puedes poner “to” o no: “eat” y “to eat” valen.'],['Las mayúsculas y los apóstrofos no importan: “dont” vale como “don’t”.']],
 verb:[['Con he / she / it el presente lleva -s: she works, he goes, it has.','vlgo','0'],['El pasado es igual para todas las personas: I went, she went, they went.','vlgo','2'],['Present perfect = have / has + participio: I have seen, she has seen.','vlgo','4']],
 sent:[['En inglés el sujeto siempre aparece: “Is cold” está mal, se dice “It is cold”.'],['Puedes escribir las formas cortas o largas: “I’m” e “I am” valen igual.']],
 'dr-art':[['Lo que manda es el sonido: an hour, a university.']],
 'dr-pres':[['Con does / doesn’t el verbo vuelve a la forma base: Does she work?']],
 'dr-time':[['half past three = 3:30. past = después de, to = antes de.']],
 'dr-past':[['Con did / didn’t el verbo vuelve a la forma base: I didn’t go.']],
 'dr-pperf':[['Si dices cuándo (yesterday, in 2020), usa past simple, no present perfect.']],
 'dr-modal':[['don’t have to = no hace falta. mustn’t = prohibido.']],
 'dr-cond1':[['Después de if, when o unless no va will: If it rains…']],
 'dr-cond2':[['If I were you…: con be se usa were.']],
 'dr-ger':[['Después de una preposición siempre -ing.']],
 'dr-reported':[['tell lleva a quién (told me); say no.']],
 'dr-deduc':[['Lo contrario de must (seguro que sí) es can’t (seguro que no).']]
};
var SAMPLE=null;
try{ if(window.claude&&claude.use) claude.use('sample').then(function(s){SAMPLE=s||null;if(ui.tab==='conv'&&!ui.cv)render()},function(){}); }catch(e){}
function tkey(x){return toks(x).map(function(t){return t.n}).join(' ')}
function convById(id){return CONVS.find(function(c){return c.id===id})}
function subnav(a,cur,opts){return '<div class="subnav" role="group" style="grid-template-columns:repeat('+opts.length+',1fr)">'+opts.map(function(o){return '<button data-a="'+a+'" data-v="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'}
function writeNav(){return subnav('wsub',ui.tab,[['translate',tl('Translate')],['conv',tl('Conversation')]])}
function moreNav(){return subnav('msub',ui.tab,[['words',tl('Words')],['rules',tl('Rules')],['prog',tl('Progress')],['mist',tl('Opportunities')]])}
// ---- Challenges: 3 daily challenges, time attack, word of the day, Sunday boss, combo, XP, medals, unlocks, mystery chest ----
// Every challenge uses checked exercises (mist()), so answers count toward Recognized and Mastered like Practice does.
function CH(){
  var c=S.ch||(S.ch={});
  c.xp=c.xp||0; c.medals=c.medals||{}; c.best60=c.best60||0; c.freeze=c.freeze||0; c.chests=c.chests||0; c.wotdN=c.wotdN||0;
  if(!c.daily||c.daily.day!==today()) c.daily={day:today(),done:{}};
  return c;
}
function hashS(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var x=hashS(seed)||1;return function(){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
function sshuffle(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function chLevel(xp){return Math.floor((xp===undefined?CH().xp:xp)/150)+1}
var CHT={
  mean:{t:tl('Meaning marathon'),d:tl('12 words: pick the meaning.'),n:12,need:10,mode:'meaning'},
  write:{t:tl('Write it'),d:tl('Type 5 German words with their article.'),n:5,need:4,mode:'write'},
  gap:{t:tl('Fill the gaps'),d:tl('6 sentences with a missing word.'),n:6,need:5,mode:'gap'},
  pres:{t:tl('Present tense'),d:tl('8 verb forms in the present.'),n:8,need:6,vt:'pres'},
  past:{t:tl('Simple past'),d:tl('6 verb forms in the Präteritum.'),n:6,need:4,vt:'past'},
  perf:{t:tl('Perfect tense'),d:tl('6 verb forms in the Perfekt.'),n:6,need:5,vt:'perf'}
};
function dailyKeys(){var r=rng('d'+today()),w=sshuffle(['mean','write','gap'],r),v=sshuffle(['pres','past','perf'],r);return [w[0],w[1],v[0]]}
function modeOk(w,mode){return mode==='article'?!!w.art:mode==='gap'?!!gapFor(w):mode==='case'?caseNoun(w):mode==='write'?w.de.length<=30:true}
// Words you are learning come first, then new ones, then mastered ones
function chWords(mode,n,src){
  var p=shuffle((src||allWords()).filter(function(w){return modeOk(w,mode)}));
  var a=p.filter(function(w){return isRecognized(w.id)&&!isMastered(w.id)}), b=p.filter(function(w){return !isRecognized(w.id)}), c=p.filter(function(w){return isMastered(w.id)});
  var half=Math.ceil(n/2);
  return shuffle(a.slice(0,half).concat(b.slice(0,n)).slice(0,n).concat(a.slice(half),c)).slice(0,n);
}
function chStart(k,type){
  var T=CHT[k]; ui.combo=0; ui.runXp=0; ui.ta=null;
  var ch={k:k,type:type||'daily',need:T.need,t:T.t};
  if(T.vt){
    var vs=VERBS.slice().sort(function(a,b){return vbox(a)-vbox(b)||Math.random()-.5}).slice(0,Math.max(T.n*2,12));
    ui.vq={qs:shuffle(vs).slice(0,T.n).map(function(v){return {v:v,t:T.vt,p:Math.floor(Math.random()*6)}}),i:0,score:0,res:null,ch:ch}; ui.quiz=null;
  } else {
    ui.quiz={qs:chWords(T.mode,T.n).map(function(w){return makeQ(w,T.mode)}),i:0,score:0,picked:null,ch:ch}; ui.vq=null;
  }
}
function weekKey(){return fmt(weekStart(new Date()))}
function isSunday(){return new Date().getDay()===0}
function bossStart(){
  ui.combo=0; ui.runXp=0; ui.ta=null; ui.vq=null;
  var qs=[], used={}, MODES=['meaning','write','gap'];
  function add(w,mode){if(qs.length>=15||used[w.id]||!modeOk(w,mode)) return; used[w.id]=1; qs.push(makeQ(w,mode))}
  // 1) words from your mistakes list, 2) words you studied, 3) anything else
  shuffle(mistKeys()).forEach(function(k){var kind=k.split(':')[0],w=byId(k.slice(kind.length+1).split('|')[0]);if(!w)return;var m={mean:'meaning',art:'article',gap:'gap',prod:'write',case:'case'}[kind];if(m)add(w,m)});
  var studied=shuffle(allWords().filter(function(w){return S.progress[w.id]||isRecognized(w.id)}));
  var rest=shuffle(allWords());
  studied.concat(rest).forEach(function(w){var ms=shuffle(MODES);for(var i=0;i<ms.length;i++){if(modeOk(w,ms[i])){add(w,ms[i]);break}}});
  ui.quiz={qs:shuffle(qs),i:0,score:0,picked:null,ch:{k:'boss',type:'boss',need:qs.length-3,t:tl('Sunday boss')}};
}
// Combo: every 3 right answers in a row raise the multiplier (max ×4). Each right answer gives XP × multiplier.
function chMult(){return Math.min(4,1+Math.floor((ui.combo||0)/3))}
function chCombo(ok){
  if(ok){ui.combo=(ui.combo||0)+1;var m=chMult();addXp(m);ui.runXp=(ui.runXp||0)+m;if(ui.combo>=10)medal('combo10')}
  else ui.combo=0;
}
function addXp(n){
  var c=CH(), was=c.xp; c.xp+=n;
  if(chLevel(c.xp)>chLevel(was)) setTimeout(function(){toast(tl('🚀 Level ')+chLevel(c.xp)+'!')},700);
  UNLOCKS.forEach(function(u){if(was<u[0]&&c.xp>=u[0])setTimeout(function(){toast(tl('🔓 Unlocked: ')+u[3])},1400)});
  if(chLevel(c.xp)>=5) medal('lvl5');
}
var MEDALS=[
  ['first','🥉',tl('First win'),tl('Finish a daily challenge')],
  ['allthree','🏅',tl('Hat trick'),tl('Finish all 3 daily challenges in one day')],
  ['combo10','🔥',tl('On fire'),tl('Reach a combo of 10')],
  ['ta200','⏱️',tl('Speed reader'),tl('Score 200 in Time attack')],
  ['boss','👑',tl('Boss beaten'),tl('Beat a Sunday boss')],
  ['wotd7','📖',tl('Word collector'),tl('Recall 7 words of the day')],
  ['chest5','🎁',tl('Treasure hunter'),tl('Open 5 mystery chests')],
  ['master25','⭐',tl('Wordsmith'),tl('Master 25 words')],
  ['lvl5','🚀',tl('High flyer'),tl('Reach level 5')]
];
function medal(k){var c=CH();if(c.medals[k])return;c.medals[k]=today();var m=MEDALS.find(function(x){return x[0]===k});setTimeout(function(){toast(m[1]+tl(' Medal: ')+m[2])},1000)}
var UNLOCKS=[[150,'ocean','theme',tl('Ocean theme')],[400,'idioms','pack',tl('Idioms pack')],[700,'forest','theme',tl('Forest theme')],[1500,'sunset','theme',tl('Sunset theme')]];
var UDESC={ocean:tl('Blue buttons and accents.'),idioms:tl('15 German sayings, in Learn, Practice and Words.'),forest:tl('Green buttons and accents.'),c1:tl('Harder dialogues in Practice → Conversation.'),sunset:tl('Warm orange buttons and accents.')};
function unlocked(k){var u=UNLOCKS.find(function(x){return x[1]===k});return !!u&&((S.ch&&S.ch.xp)||0)>=u[0]}
function applySkin(){var t=S.ch&&S.ch.theme;if(t&&unlocked(t))document.documentElement.setAttribute('data-skin',t);else document.documentElement.removeAttribute('data-skin')}


CONVS=CONVS.concat(C1CONVS);
function convLevels(){return LV}

function wotd(){var r=WOTD[hashS('w'+today())%WOTD.length].slice();return {art:r[0],de:r[1],en:r[2],why:r[3],ex:r[4],exEn:r[5]}}
function wotdState(){var c=CH();if(!c.wotd||c.wotd.day!==today())c.wotd={day:today(),seen:0,res:null};return c.wotd}
function wotdUnlockAt(seen){var six=new Date();six.setHours(18,0,0,0);return Math.max(seen+36e5,Math.min(seen+3*36e5,six.getTime()))}
function hhmm(t){var d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')}
function wotdCustom(w){return S.custom.find(function(x){return x.de===w.de&&x.art===w.art})}
// Mystery chest: opens after all 3 daily challenges; the reward is fixed per day
function chestReward(){var x=rng('c'+today())();return x<.40?{xp:30}:x<.65?{xp:60}:x<.75?{xp:120}:{freeze:1}}
function chestOpen(){
  var c=CH(); if(c.chest&&c.chest.day===today()) return;
  var r=chestReward(); if(r.freeze&&c.freeze>=3) r={xp:60};
  if(r.freeze) c.freeze++; else addXp(r.xp);
  c.chest={day:today(),r:r}; c.chests++; if(c.chests>=5) medal('chest5'); save();
}
function chBar(){
  var m=chMult();
  return '<div class="chbar"><span class="combo'+(m>1?' hot':'')+'">'+(ui.combo?tl('🔥 Combo ')+ui.combo:tl('Combo 0'))+'<b>×'+m+'</b></span><span>+'+(ui.runXp||0)+tl(' XP</span></div>');
}
function chDone(q){
  var c=CH(), ch=q.ch, n=q.qs.length, ok=q.score>=ch.need, h='';
  if(!ch.fin){
    ch.fin=1; ch.ok=ok;
    if(ok){
      ch.bonus=ch.type==='boss'?100:30; addXp(ch.bonus);
      if(ch.type==='daily'){c.daily.done[ch.k]=1;medal('first');if(dailyKeys().every(function(k){return c.daily.done[k]}))medal('allthree')}
      if(ch.type==='boss'){c.boss=weekKey();medal('boss')}
    }
    save();
  }
  var all=dailyKeys().every(function(k){return c.daily.done[k]}), chestNow=all&&!(c.chest&&c.chest.day===today());
  h+='<div class="done"><h2>'+esc(ch.t)+(ok?tl(': done!'):'')+'</h2><div class="score">'+q.score+'/'+n+'</div>';
  h+='<p class="sub">'+(ok?tl('You earned ')+((ui.runXp||0)+ch.bonus)+tl(' XP (')+(ui.runXp||0)+tl(' from your combos + ')+ch.bonus+tl(' bonus).'):tl('You need ')+ch.need+tl(' right to win. You still keep the ')+(ui.runXp||0)+tl(' XP from your answers.'))+'</p>';
  if(chestNow) h+=tl('<button class="btn wide" data-a="chchest">🎁 Open the mystery chest</button>');
  if(!ok) h+='<button class="btn wide" data-a="'+(ch.type==='boss'?'chboss':'chgo')+'" data-v="'+ch.k+tl('">Try again</button>');
  return h+'<button class="btn '+(ok&&!chestNow?'':'ghost ')+tl('wide" data-a="chhome">Back to challenges</button></div>');
}
// Time attack: 60 seconds of meanings. Points = 10 × combo multiplier.
var _taTimer=null;
function taStop(){if(_taTimer){clearInterval(_taTimer);_taTimer=null}}
// Each run walks through a shuffled list, so a word only comes back once every other word has been asked
function taNextQ(){var t=ui.ta;if(!t.queue||!t.queue.length){var last=t.q&&t.q.w;t.queue=chWords('meaning',9999).filter(function(w){return w!==last})}t.q=makeQ(t.queue.shift(),'meaning');t.picked=null}
function taStart(){
  ui.quiz=null; ui.vq=null; ui.combo=0; ui.runXp=0;
  ui.ta={end:Date.now()+60000,pts:0,n:0,ok:0,picked:null,done:false}; taNextQ();
  taStop(); _taTimer=setInterval(taTickFn,250);
}
function taTickFn(){
  var t=ui.ta; if(!t||t.done){taStop();return}
  var left=Math.max(0,Math.ceil((t.end-Date.now())/1000)), el=document.getElementById('ta-time');
  if(el){el.textContent=left+'s';el.classList.toggle('low',left<=10)}
  if(left<=0) taFinish();
}
function taFinish(){
  var t=ui.ta, c=CH(); if(!t||t.done) return; taStop(); t.done=true;
  t.best=t.pts>c.best60; if(t.best){c.best60=t.pts; if(t.pts>0) addXp(10)}
  if(t.pts>=200) medal('ta200');
  save(); if(ui.tab==='chal') render();
}
function vTA(){
  var t=ui.ta, c=CH();
  if(t.done) return tl('<div class="done"><h2>Time’s up!</h2><div class="score">')+t.pts+'</div><p class="sub">'+t.ok+tl(' right of ')+t.n+' · '+(t.best&&t.pts>0?tl('New personal best! +10 XP bonus.'):tl('Your best: ')+c.best60+tl(' points.'))+tl('</p><p class="sub">You earned ')+((ui.runXp||0)+(t.best&&t.pts>0?10:0))+tl(' XP.</p><button class="btn wide" data-a="tastart">Play again</button><button class="btn ghost wide" data-a="chhome">Back to challenges</button></div>');
  var q=t.q, left=Math.max(0,Math.ceil((t.end-Date.now())/1000)), h='';
  h+=tl('<div class="qtop"><button class="link exit" data-a="taexit">✕ Exit</button></div>');
  h+='<div class="tahead"><span id="ta-time" class="tatime'+(left<=10?' low':'')+'">'+left+'s</span><span class="tapts"><b>'+t.pts+tl('</b> points</span></div>')+chBar();
  h+=tl('<p class="qlabel">What does it mean?</p><div class="vhead"><div class="qprompt">')+esc(q.prompt)+'</div></div><div class="opts">';
  q.opts.forEach(function(o){var cls='opt';if(t.picked!==null){if(o===q.ans)cls+=' ok';else if(o===t.picked)cls+=' bad'}h+='<button class="'+cls+'" data-a="tapick" data-v="'+esc(o)+'"'+(t.picked!==null?' disabled':'')+'>'+esc(o)+'</button>'});
  return h+'</div>';
}
function vWotd(){
  var w=wotd(), st=wotdState(), c=CH(), h=tl('<div class="panel chcard"><p class="qlabel">Word of the day</p>');
  if(!st.seen){st.seen=Date.now();save()}
  var at=wotdUnlockAt(st.seen), open=Date.now()>=at;
  var card='<div class="vhead"><div class="qprompt">'+esc(w.de)+'</div><button class="icon" data-a="vsay" data-t="'+esc(w.de)+tl('" aria-label="Pronounce ')+esc(w.de)+'">'+ICON+'</button></div><p class="ghint" style="margin-top:0">'+esc(w.en)+'</p><p class="sub">'+esc(w.why)+'</p><div class="exrow"><p class="ex">'+esc(w.ex)+'</p><button class="icon" data-a="vsay" data-t="'+esc(w.ex)+tl('" aria-label="Pronounce sentence">')+ICON+'</button></div><p class="exen">'+esc(w.exEn)+'</p>';
  if(st.res){
    h+=card+'<div class="gres '+(st.res.ok?'a-das':'a-bad')+'"><p><b>'+(st.res.ok?tl('You remembered it! +15 XP'):tl('Not quite. You wrote “')+esc(st.res.given)+'”.')+'</b></p></div>';
  } else if(open){
    h+=tl('<h2>Do you still remember it?</h2><p class="sub">Type today’s German word for “')+esc(w.en)+tl('”, with its article.</p><div class="bar"><input id="wd-in" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="palabra en inglés" aria-label="Word of the day"><button class="btn small" data-a="wdcheck">Check</button></div><p class="sub" style="margin-top:8px">Starts with ')+esc(w.art+' '+w.de.charAt(0))+'…</p>';
    return h+'</div>';
  } else {
    h+=card+tl('<p class="note">Come back after ')+hhmm(at)+tl(' to recall it from memory for +15 XP.</p>');
  }
  h+=wotdCustom(w)?tl('<p class="sub" style="margin-top:8px">✓ In your words</p>'):tl('<button class="btn ghost wide" data-a="wdadd">Add to my words</button>');
  return h+'</div>';
}
function vChal(){
  var c=CH(), lvl=chLevel(), into=c.xp%150, keys=dailyKeys(), nd=keys.filter(function(k){return c.daily.done[k]}).length;
  var m=allWords().filter(function(w){return isMastered(w.id)}).length; if(m>=25) medal('master25');
  var next=UNLOCKS.find(function(u){return c.xp<u[0]});
  var h='<div class="panel chlvl"><div class="chlvlrow"><div class="lvlb">'+lvl+tl('</div><div><h2 style="margin:0">Level ')+lvl+'</h2><p class="sub" style="margin:0">'+c.xp+tl(' XP')+(c.freeze?' · ❄️ '+c.freeze+PL(c.freeze,' streak freeze',' streak freezes',' protector de racha',' protectores de racha'):'')+'</p></div></div><div class="prog" style="margin:12px 0 6px"><i style="width:'+Math.round(into/150*100)+'%"></i></div><p class="sub" style="margin:0">'+(150-into)+tl(' XP to level ')+(lvl+1)+(next?tl(' · next unlock at ')+next[0]+tl(' XP: ')+next[3]:'')+'</p></div>';
  h+=tl('<h3 class="rt chh">Today’s challenges <span>')+nd+'/3</span></h3><div class="opts">';
  keys.forEach(function(k){var T=CHT[k],d=c.daily.done[k];h+='<button class="opt chopt" data-a="chgo" data-v="'+k+'">'+(d?tl('<span class="tick" aria-label="done">✓</span>'):tl('<span class="xp">+30 XP</span>'))+'<b>'+esc(T.t)+'</b><span class="exen">'+esc(T.d)+tl(' Get ')+T.need+tl(' right.</span></button>')});
  h+='</div>';
  var opened=c.chest&&c.chest.day===today();
  h+=tl('<div class="panel chcard chest"><div class="chestrow"><span class="chico" aria-hidden="true">🎁</span><div><b>Mystery chest</b><p class="sub" style="margin:0">')+(opened?(c.chest.r.freeze?tl('You found a streak freeze ❄️. It saves your streak if you miss a day.'):tl('You found ')+c.chest.r.xp+tl(' XP.'))+tl(' New chest tomorrow.'):nd<3?tl('Finish all 3 challenges to open it. It can hold XP or a streak freeze.'):tl('Ready to open!'))+'</p></div></div>'+(nd>=3&&!opened?tl('<button class="btn wide" data-a="chchest">Open the chest</button>'):'')+'</div>';
  h+=vWotd();
  h+=tl('<div class="panel chcard"><p class="qlabel">Time attack</p><h2>60 seconds</h2><p class="sub">Pick as many meanings as you can. Combos multiply your points. Your best: <b>')+c.best60+tl('</b></p><button class="btn wide" data-a="tastart">Start</button></div>');
  var beat=c.boss===weekKey(), dsun=(7-new Date().getDay())%7;
  h+=tl('<div class="panel chcard"><p class="qlabel">Weekly boss</p><h2>Sunday boss')+(beat?' ✓':'')+tl('</h2><p class="sub">15 mixed questions from your opportunities and the words you studied. You can miss 3. Beat it for +100 XP.</p>')+(isSunday()&&!beat?tl('<button class="btn wide" data-a="chboss">Fight the boss</button>'):'<p class="note">'+(beat?tl('Beaten this week. The next boss comes on Sunday.'):tl('The boss comes on Sunday, in ')+dsun+PL(dsun,' day',' days',' día',' días')+'.')+'</p>')+'</div>';
  h+=tl('<h3 class="rt chh">Medals <span>')+Object.keys(c.medals).length+'/'+MEDALS.length+'</span></h3><div class="medals">';
  MEDALS.forEach(function(x){var got=c.medals[x[0]];h+='<div class="medal'+(got?' got':'')+'"><span aria-hidden="true">'+(got?x[1]:'🔒')+'</span><b>'+esc(x[2])+'</b><small>'+esc(x[3])+'</small></div>'});
  h+=tl('</div><h3 class="rt chh">Unlocks</h3><div class="unl">');
  h+=tl('<div class="w"><div class="wl"><b class="wde">Classic theme</b><span class="wen">The original look.</span></div><button class="chip" data-a="skin" data-v="" aria-pressed="')+!c.theme+'">'+(c.theme?tl('Use'):tl('In use'))+'</button></div>';
  UNLOCKS.forEach(function(u){
    var ok=c.xp>=u[0], btn='';
    if(u[2]==='theme') btn=ok?'<button class="chip" data-a="skin" data-v="'+u[1]+'" aria-pressed="'+(c.theme===u[1])+'">'+(c.theme===u[1]?tl('In use'):tl('Use'))+'</button>':'';
    else if(ok) btn='<span class="tick">✓</span>';
    h+='<div class="w'+(ok?'':' locked')+'"><div class="wl"><b class="wde">'+(ok?'':'🔒 ')+esc(u[3])+'</b><span class="wen">'+(ok?esc(UDESC[u[1]]):tl('At ')+u[0]+tl(' XP · ')+esc(UDESC[u[1]]))+'</span></div>'+btn+'</div>';
  });
  h+=tl('</div><p class="sub" style="margin-top:14px">Every challenge answer is checked by the app, so it counts toward recognized and mastered words, like Practice.</p>');
  return h;
}
function vChTab(){
  if(ui.quiz&&ui.quiz.ch) return (ui.quiz.i<ui.quiz.qs.length?chBar():'')+vQuiz();
  if(ui.vq&&ui.vq.ch) return (ui.vq.i<ui.vq.qs.length?chBar():'')+vVerbs();
  if(ui.ta) return vTA();
  return vChal();
}

function startConv(id){
  var c=convById(id); if(!c) return;
  ui.cv={items:c.turns.map(function(t,i){return {c:c,i:i}}),i:0,score:0,ans:'',hint:{},en:false,res:null,log:[]};
}
function hasKw(user,kw){
  var u=toks(user).map(function(t){return t.n});
  return kw.filter(function(k){var kn=toks(k).map(function(t){return t.n});return kn.every(function(x){return u.some(function(y){return same(x,y)})})});
}
function localConvCheck(user,t){
  var r=checkTrans(user,t.m), got=hasKw(user,t.kw);
  r.kwMiss=t.kw.filter(function(k){return got.indexOf(k)<0});
  r.ok=r.perfect||r.pct>=0.75||(!r.kwMiss.length&&toks(user).length>=Math.min(3,toks(t.m).length));
  return r;
}
function convPrompt(it,user){
  var c=it.c, t=c.turns[it.i], prev=c.turns.slice(0,it.i).map(function(x,k){var l=ui.cv.log[k];return 'Partner: '+x.p+(l?'\nLearner: '+l.u:'')}).join('\n');
  return 'You are a friendly English teacher checking one reply from a learner in a written role-play conversation.\n'+
  'Level: '+c.lv+'. Situation: '+c.set+'\n'+(prev&&!ui.cv.review?'Conversation so far:\n'+prev+'\n':'')+
  'The partner just said (English): '+t.p+'\nThe learner\'s task: '+t.task+'\nA possible model answer: '+t.m+'\n'+
  'The learner wrote: """'+user+'"""\n\n'+
  'Judge whether the reply does the task and is correct English for level '+c.lv+'. Different wording from the model answer is fine. Ignore missing final punctuation. If the learner wrote in Spanish, it is not ok.\n'+
  'Answer with JSON only, no other text: {"ok": true|false, "corrected": "the learner\'s reply with every mistake fixed, keeping their own words and ideas as much as possible (same text if already correct)", "feedback": "one or two short, simple '+'Spanish sentences: what was wrong and the rule, or praise if correct"}';
}
function vConv(){
  var h='', q=ui.cv;
  if(!q){
    var done=S.conv||{};
    h+=tl('<div class="panel"><h2>Conversation</h2><p class="sub">Chat in German. Read what the other person says, then write your reply. Use the hints if you get stuck. ')+(SAMPLE?tl('Claude checks each reply and corrects it.'):tl('Your reply is compared with a model answer and its key words.'))+' '+tl('It counts as done when 75% of your replies are right.')+'</p>';
    h+=tl('<div class="lvls" role="group" aria-label="Level" style="grid-template-columns:repeat(')+convLevels().length+',1fr)">'+convLevels().map(function(l){return '<button data-a="cvl" data-v="'+l+'" aria-pressed="'+(ui.cvl===l)+'">'+l+'</button>'}).join('')+'</div>';
    h+='<p class="sub" style="margin-bottom:10px">'+{A1:tl('Beginner: short, simple sentences.'),A2:tl('Elementary: everyday situations, past tense.'),B1:tl('Intermediate: work and opinions, linking words.'),B2:tl('Upper intermediate: arguing, explaining results, polite complaints.'),C1:'Avanzado: entrevistas, reuniones, presentaciones y reclamos formales.',C2:'Maestría: convencer, dar malas noticias y mediar.'}[ui.cvl]+'</p>';
    h+='<div class="opts">'+CONVS.filter(function(c){return c.lv===ui.cvl}).map(function(c){return '<button class="opt" data-a="cvstart" data-v="'+c.id+'">'+(done[c.id]?tl('<span class="tick" aria-label="done">✓</span>'):'')+'<b>'+esc(c.t)+'</b><span class="exen">'+esc(c.set)+'</span></button>'}).join('')+'</div></div>';
    return h;
  }
  if(q.i>=q.items.length){
    var sc=Math.round(q.score*10)/10;
    if(q.review) return h+doneReview(sc,q.items.length);
    var cpass=sc>=passN(q.items.length);
    return h+'<div class="done"><h2>'+(cpass?tl('Conversation done'):tl('Not passed yet'))+'</h2><div class="score">'+sc+'/'+q.items.length+'</div><p class="sub">'+(cpass?tl('Great chat. Try the next one or a higher level.'):esc(needTxt('You need {n} of {m} to pass. Use fewer hints and try again.',q.items.length)))+'</p><button class="btn wide" data-a="cvstart" data-v="'+q.items[0].c.id+'">'+(cpass?tl('Do it again'):tl('Try again'))+'</button><button class="btn ghost wide" data-a="cvexit">'+tl('Choose another')+'</button></div>';
  }
  var it=q.items[q.i], c=it.c, t=c.turns[it.i], r=q.res;
  h+=tl('<div class="qtop"><button class="link exit" data-a="cvexit">✕ Exit</button></div><div class="prog"><i style="width:')+Math.round(q.i/q.items.length*100)+'%"></i></div>';
  h+='<p class="qn">'+c.lv+' · '+esc(c.t)+' · '+(q.i+1)+tl(' of ')+q.items.length+'</p><p class="cset">'+esc(c.set)+'</p><div class="chat">';
  var tr=S.cvTr!==false;
  if(!q.review) q.log.forEach(function(l,k){var tt=c.turns[k];h+='<div class="bub them">'+esc(tt.p)+(tr&&tt.pe?'<span class="en">'+esc(tt.pe)+'</span>':'')+'</div><div class="bub me">'+esc(l.c)+'</div>'});
  h+='<div class="bub them now"><div>'+esc(t.p)+(tr&&t.pe?'<span class="en">'+esc(t.pe)+'</span>':'')+'</div><button class="icon" data-a="vsay" data-t="'+esc(t.p)+tl('" aria-label="Listen">')+ICON+'</button></div></div>';
  h+='<button class="link" data-a="cven" style="font-size:14px">'+(tr?tl('Hide translation'):tl('Show translation'))+'</button>';
  h+=tl('<p class="task">Your turn: ')+esc(t.task)+'</p>';
  if(!r){
    h+='<div class="hints" role="group" aria-label="Hints"><button data-a="cvhint" data-v="kw"'+(q.hint.kw?' disabled':'')+tl('>Key words</button><button data-a="cvhint" data-v="st"')+(q.hint.st?' disabled':'')+tl('>How to start</button><button data-a="cvhint" data-v="m"')+(q.hint.m?' disabled':'')+tl('>Model answer</button></div>');
    if(q.hint.kw) h+=tl('<p class="hbox">Key words: <b>')+t.kw.map(esc).join(', ')+'</b></p>';
    if(q.hint.st) h+=tl('<p class="hbox">Start with: <b>')+esc(t.st)+'</b></p>';
    if(q.hint.m) h+=tl('<p class="hbox">Model: <b>')+esc(t.m)+'</b></p>';
    h+=tl('<textarea id="cv-in" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Write your answer in German" aria-label="Your reply in German">')+esc(q.ans)+'</textarea>';
    h+=tl('<button class="btn wide" data-a="cvcheck">Check</button><button class="link" data-a="cvskip" style="margin-top:12px">I don’t know, show me</button>');
    return h;
  }
  if(r.loading) return h+tl('<div class="gres"><p class="trl">Your answer</p><p class="trs">')+esc(q.ans)+tl('</p><p class="fb">Claude is reading your answer…</p></div>');
  var good=r.ok;
  h+='<div class="gres '+(good?'a-das':r.skip?'a-bad':'a-der')+'"><p><b>'+(r.skip?tl('Here is a possible answer'):good?(r.ai?(tkey(r.corrected||q.ans)===tkey(q.ans)?tl('Perfect!'):tl('Good, with small fixes')):r.perfect?tl('Perfect!'):tl('Good answer')):tl('Not quite'))+'</b></p>';
  if(r.ai){
    h+=tl('<p class="trl">Your answer</p><p class="trs">')+esc(q.ans)+'</p>';
    if(r.corrected&&tkey(r.corrected)!==tkey(q.ans)) h+=tl('<p class="trl">Corrected</p><div class="exrow"><p class="trs"><b>')+esc(r.corrected)+'</b></p><button class="icon" data-a="vsay" data-t="'+esc(r.corrected)+tl('" aria-label="Listen">')+ICON+'</button></div>';
    if(r.feedback) h+='<p class="fb">'+esc(r.feedback)+'</p>';
  } else if(!r.skip){
    h+=tl('<p class="trl">Your answer</p><p class="trs">')+r.u.map(function(x,k){return '<span class="tw '+r.um[k]+'">'+esc(x.raw)+'</span>'}).join(' ')+'</p>';
    if(r.kwMiss.length) h+=tl('<p class="fb">Try to use: <b>')+r.kwMiss.map(esc).join(', ')+'</b></p>';
    h+=tl('<p class="fb">Your words can differ from the model. Compare and check word order and endings.</p>');
  }
  h+=tl('<p class="trl">Model answer</p><div class="exrow"><p class="trs">')+esc(t.m)+'</p><button class="icon" data-a="vsay" data-t="'+esc(t.m)+tl('" aria-label="Listen to the model answer">')+ICON+'</button></div>';
  if(r.err) h+='<p class="trkey">'+esc(r.err)+'</p>';
  h+='</div><button class="btn wide" data-a="cvnext">'+(q.i+1>=q.items.length?tl('See score'):tl('Continue'))+'</button>';
  return h;
}
// Verbs: [group, infinitive, Spanish, present I|you|he|we|you|they, past (one form, or 6 with |), present perfect (he form)]
var VERBS=[["irr","be","ser / estar","am|are|is|are|are|are","was|were|was|were|were|were","has been"],["irr","have","tener","have|have|has|have|have|have","had","has had"],["irr","do","hacer","do|do|does|do|do|do","did","has done"],["irr","go","ir","go|go|goes|go|go|go","went","has gone"],["irr","come","venir","come|come|comes|come|come|come","came","has come"],["irr","get","conseguir / llegar / recibir","get|get|gets|get|get|get","got","has got"],["irr","make","hacer (fabricar)","make|make|makes|make|make|make","made","has made"],["irr","eat","comer","eat|eat|eats|eat|eat|eat","ate","has eaten"],["irr","drink","beber","drink|drink|drinks|drink|drink|drink","drank","has drunk"],["irr","see","ver","see|see|sees|see|see|see","saw","has seen"],["irr","say","decir","say|say|says|say|say|say","said","has said"],["irr","speak","hablar","speak|speak|speaks|speak|speak|speak","spoke","has spoken"],["irr","read","leer","read|read|reads|read|read|read","read","has read"],["irr","write","escribir","write|write|writes|write|write|write","wrote","has written"],["irr","buy","comprar","buy|buy|buys|buy|buy|buy","bought","has bought"],["irr","sleep","dormir","sleep|sleep|sleeps|sleep|sleep|sleep","slept","has slept"],["irr","know","saber / conocer","know|know|knows|know|know|know","knew","has known"],["irr","take","tomar / llevar","take|take|takes|take|take|take","took","has taken"],["irr","give","dar","give|give|gives|give|give|give","gave","has given"],["irr","find","encontrar","find|find|finds|find|find|find","found","has found"],["irr","think","pensar / creer","think|think|thinks|think|think|think","thought","has thought"],["irr","tell","contar / decir (a alguien)","tell|tell|tells|tell|tell|tell","told","has told"],["irr","get up","levantarse","get up|get up|gets up|get up|get up|get up","got up","has got up"],["irr","have breakfast","tomar desayuno","have breakfast|have breakfast|has breakfast|have breakfast|have breakfast|have breakfast","had breakfast","has had breakfast"],["irr","run","correr","run|run|runs|run|run|run","ran","has run"],["irr","swim","nadar","swim|swim|swims|swim|swim|swim","swam","has swum"],["irr","sit","sentarse / estar sentado","sit|sit|sits|sit|sit|sit","sat","has sat"],["irr","meet","conocer / juntarse con","meet|meet|meets|meet|meet|meet","met","has met"],["irr","leave","salir / irse / dejar","leave|leave|leaves|leave|leave|leave","left","has left"],["irr","pay","pagar","pay|pay|pays|pay|pay|pay","paid","has paid"],["irr","send","enviar","send|send|sends|send|send|send","sent","has sent"],["irr","spend","gastar / pasar (tiempo)","spend|spend|spends|spend|spend|spend","spent","has spent"],["irr","feel","sentir(se)","feel|feel|feels|feel|feel|feel","felt","has felt"],["irr","bring","traer","bring|bring|brings|bring|bring|bring","brought","has brought"],["irr","teach","enseñar","teach|teach|teaches|teach|teach|teach","taught","has taught"],["irr","catch","atrapar / alcanzar (un bus)","catch|catch|catches|catch|catch|catch","caught","has caught"],["irr","lose","perder","lose|lose|loses|lose|lose|lose","lost","has lost"],["irr","win","ganar","win|win|wins|win|win|win","won","has won"],["irr","begin","empezar","begin|begin|begins|begin|begin|begin","began","has begun"],["irr","break","romper","break|break|breaks|break|break|break","broke","has broken"],["irr","choose","elegir","choose|choose|chooses|choose|choose|choose","chose","has chosen"],["irr","drive","manejar","drive|drive|drives|drive|drive|drive","drove","has driven"],["irr","fly","volar","fly|fly|flies|fly|fly|fly","flew","has flown"],["irr","forget","olvidar","forget|forget|forgets|forget|forget|forget","forgot","has forgotten"],["irr","understand","entender","understand|understand|understands|understand|understand|understand","understood","has understood"],["irr","sell","vender","sell|sell|sells|sell|sell|sell","sold","has sold"],["irr","wear","llevar puesto","wear|wear|wears|wear|wear|wear","wore","has worn"],["irr","sing","cantar","sing|sing|sings|sing|sing|sing","sang","has sung"],["irr","hear","oír","hear|hear|hears|hear|hear|hear","heard","has heard"],["irr","put","poner","put|put|puts|put|put|put","put","has put"],["irr","cost","costar","cost|cost|costs|cost|cost|cost","cost","has cost"],["irr","cut","cortar","cut|cut|cuts|cut|cut|cut","cut","has cut"],["irr","let","dejar / permitir","let|let|lets|let|let|let","let","has let"],["irr","become","llegar a ser / volverse","become|become|becomes|become|become|become","became","has become"],["irr","keep","mantener / guardar","keep|keep|keeps|keep|keep|keep","kept","has kept"],["irr","hold","sostener","hold|hold|holds|hold|hold|hold","held","has held"],["irr","build","construir","build|build|builds|build|build|build","built","has built"],["irr","grow","crecer / cultivar","grow|grow|grows|grow|grow|grow","grew","has grown"],["irr","fall","caer","fall|fall|falls|fall|fall|fall","fell","has fallen"],["irr","steal","robar","steal|steal|steals|steal|steal|steal","stole","has stolen"],["reg","work","trabajar","work|work|works|work|work|work","worked","has worked"],["reg","live","vivir","live|live|lives|live|live|live","lived","has lived"],["reg","play","jugar / tocar","play|play|plays|play|play|play","played","has played"],["reg","like","gustar","like|like|likes|like|like|like","liked","has liked"],["reg","want","querer","want|want|wants|want|want|want","wanted","has wanted"],["reg","need","necesitar","need|need|needs|need|need|need","needed","has needed"],["reg","watch","mirar","watch|watch|watches|watch|watch|watch","watched","has watched"],["reg","listen","escuchar","listen|listen|listens|listen|listen|listen","listened","has listened"],["reg","cook","cocinar","cook|cook|cooks|cook|cook|cook","cooked","has cooked"],["reg","study","estudiar","study|study|studies|study|study|study","studied","has studied"],["reg","open","abrir","open|open|opens|open|open|open","opened","has opened"],["reg","close","cerrar","close|close|closes|close|close|close","closed","has closed"],["reg","help","ayudar","help|help|helps|help|help|help","helped","has helped"],["reg","start","empezar","start|start|starts|start|start|start","started","has started"],["reg","finish","terminar","finish|finish|finishes|finish|finish|finish","finished","has finished"],["reg","wait","esperar","wait|wait|waits|wait|wait|wait","waited","has waited"],["reg","ask","preguntar","ask|ask|asks|ask|ask|ask","asked","has asked"],["reg","walk","caminar","walk|walk|walks|walk|walk|walk","walked","has walked"],["reg","talk","conversar / hablar","talk|talk|talks|talk|talk|talk","talked","has talked"],["reg","love","amar / encantar","love|love|loves|love|love|love","loved","has loved"],["reg","stay","quedarse","stay|stay|stays|stay|stay|stay","stayed","has stayed"],["reg","call","llamar","call|call|calls|call|call|call","called","has called"],["reg","travel","viajar","travel|travel|travels|travel|travel|travel","traveled","has traveled"],["reg","visit","visitar","visit|visit|visits|visit|visit|visit","visited","has visited"],["reg","try","intentar / probar","try|try|tries|try|try|try","tried","has tried"],["reg","arrive","llegar","arrive|arrive|arrives|arrive|arrive|arrive","arrived","has arrived"],["reg","move","mudarse / mover","move|move|moves|move|move|move","moved","has moved"],["reg","decide","decidir","decide|decide|decides|decide|decide|decide","decided","has decided"],["reg","plan","planear","plan|plan|plans|plan|plan|plan","planned","has planned"],["reg","stop","parar / dejar de","stop|stop|stops|stop|stop|stop","stopped","has stopped"],["reg","enjoy","disfrutar","enjoy|enjoy|enjoys|enjoy|enjoy|enjoy","enjoyed","has enjoyed"],["reg","hope","esperar (desear)","hope|hope|hopes|hope|hope|hope","hoped","has hoped"],["reg","change","cambiar","change|change|changes|change|change|change","changed","has changed"],["reg","clean","limpiar","clean|clean|cleans|clean|clean|clean","cleaned","has cleaned"],["reg","use","usar","use|use|uses|use|use|use","used","has used"],["reg","carry","llevar / cargar","carry|carry|carries|carry|carry|carry","carried","has carried"],["reg","answer","responder","answer|answer|answers|answer|answer|answer","answered","has answered"],["reg","happen","pasar / ocurrir","happen|happen|happens|happen|happen|happen","happened","has happened"],["work","analyze","analizar","analyze|analyze|analyzes|analyze|analyze|analyze","analyzed","has analyzed"],["work","predict","predecir","predict|predict|predicts|predict|predict|predict","predicted","has predicted"],["work","measure","medir","measure|measure|measures|measure|measure|measure","measured","has measured"],["work","share","compartir","share|share|shares|share|share|share","shared","has shared"],["work","deploy","desplegar / poner en producción","deploy|deploy|deploys|deploy|deploy|deploy","deployed","has deployed"],["work","set up","configurar / armar","set up|set up|sets up|set up|set up|set up","set up","has set up"],["work","lead","liderar","lead|lead|leads|lead|lead|lead","led","has led"],["irr","forgive","perdonar","forgive|forgive|forgives|forgive|forgive|forgive","forgave","has forgiven"],["irr","hide","esconder","hide|hide|hides|hide|hide|hide","hid","has hidden"],["irr","hit","golpear / chocar","hit|hit|hits|hit|hit|hit","hit","has hit"],["irr","hurt","doler / lastimar","hurt|hurt|hurts|hurt|hurt|hurt","hurt","has hurt"],["irr","lend","prestar","lend|lend|lends|lend|lend|lend","lent","has lent"],["irr","ride","andar (en bici, a caballo)","ride|ride|rides|ride|ride|ride","rode","has ridden"],["irr","throw","lanzar / tirar","throw|throw|throws|throw|throw|throw","threw","has thrown"],["irr","wake up","despertarse","wake up|wake up|wakes up|wake up|wake up|wake up","woke up","has woken up"],["irr","shut","cerrar","shut|shut|shuts|shut|shut|shut","shut","has shut"],["irr","feed","alimentar","feed|feed|feeds|feed|feed|feed","fed","has fed"],["irr","fight","pelear / luchar","fight|fight|fights|fight|fight|fight","fought","has fought"],["irr","hang","colgar","hang|hang|hangs|hang|hang|hang","hung","has hung"],["irr","shake","sacudir / estrechar","shake|shake|shakes|shake|shake|shake","shook","has shaken"],["irr","bite","morder","bite|bite|bites|bite|bite|bite","bit","has bitten"],["irr","seek","buscar (formal)","seek|seek|seeks|seek|seek|seek","sought","has sought"],["irr","overcome","superar","overcome|overcome|overcomes|overcome|overcome|overcome","overcame","has overcome"],["irr","withdraw","retirar","withdraw|withdraw|withdraws|withdraw|withdraw|withdraw","withdrew","has withdrawn"],["irr","arise","surgir","arise|arise|arises|arise|arise|arise","arose","has arisen"],["irr","bear","soportar / aguantar","bear|bear|bears|bear|bear|bear","bore","has borne"],["irr","forbid","prohibir","forbid|forbid|forbids|forbid|forbid|forbid","forbade","has forbidden"],["irr","strike","golpear / declararse en huelga","strike|strike|strikes|strike|strike|strike","struck","has struck"],["irr","spread","extender / difundir","spread|spread|spreads|spread|spread|spread","spread","has spread"],["irr","undertake","emprender / asumir","undertake|undertake|undertakes|undertake|undertake|undertake","undertook","has undertaken"],["irr","swear","jurar / decir groserías","swear|swear|swears|swear|swear|swear","swore","has sworn"],["reg","improve","mejorar","improve|improve|improves|improve|improve|improve","improved","has improved"],["reg","suggest","sugerir","suggest|suggest|suggests|suggest|suggest|suggest","suggested","has suggested"],["reg","prefer","preferir","prefer|prefer|prefers|prefer|prefer|prefer","preferred","has preferred"],["reg","allow","permitir","allow|allow|allows|allow|allow|allow","allowed","has allowed"],["reg","avoid","evitar","avoid|avoid|avoids|avoid|avoid|avoid","avoided","has avoided"],["reg","manage","lograr / gestionar","manage|manage|manages|manage|manage|manage","managed","has managed"],["reg","explain","explicar","explain|explain|explains|explain|explain|explain","explained","has explained"],["reg","compare","comparar","compare|compare|compares|compare|compare|compare","compared","has compared"],["reg","describe","describir","describe|describe|describes|describe|describe|describe","described","has described"],["reg","expect","esperar (algo probable)","expect|expect|expects|expect|expect|expect","expected","has expected"],["reg","offer","ofrecer","offer|offer|offers|offer|offer|offer","offered","has offered"],["reg","prepare","preparar","prepare|prepare|prepares|prepare|prepare|prepare","prepared","has prepared"],["reg","agree","estar de acuerdo","agree|agree|agrees|agree|agree|agree","agreed","has agreed"],["reg","complain","quejarse","complain|complain|complains|complain|complain|complain","complained","has complained"],["reg","remember","recordar","remember|remember|remembers|remember|remember|remember","remembered","has remembered"],["reg","realize","darse cuenta","realize|realize|realizes|realize|realize|realize","realized","has realized"],["reg","achieve","lograr / alcanzar","achieve|achieve|achieves|achieve|achieve|achieve","achieved","has achieved"],["reg","assume","suponer","assume|assume|assumes|assume|assume|assume","assumed","has assumed"],["reg","claim","afirmar / reclamar","claim|claim|claims|claim|claim|claim","claimed","has claimed"],["reg","encourage","animar / fomentar","encourage|encourage|encourages|encourage|encourage|encourage","encouraged","has encouraged"],["reg","ensure","asegurar / garantizar","ensure|ensure|ensures|ensure|ensure|ensure","ensured","has ensured"],["reg","require","requerir","require|require|requires|require|require|require","required","has required"],["reg","acknowledge","reconocer / admitir","acknowledge|acknowledge|acknowledges|acknowledge|acknowledge|acknowledge","acknowledged","has acknowledged"],["reg","postpone","posponer","postpone|postpone|postpones|postpone|postpone|postpone","postponed","has postponed"],["reg","rely","depender / confiar en","rely|rely|relies|rely|rely|rely","relied","has relied"],["reg","deny","negar","deny|deny|denies|deny|deny|deny","denied","has denied"],["work","schedule","programar / agendar","schedule|schedule|schedules|schedule|schedule|schedule","scheduled","has scheduled"],["work","review","revisar","review|review|reviews|review|review|review","reviewed","has reviewed"],["work","test","probar","test|test|tests|test|test|test","tested","has tested"],["work","estimate","estimar","estimate|estimate|estimates|estimate|estimate|estimate","estimated","has estimated"],["work","forecast","pronosticar","forecast|forecast|forecasts|forecast|forecast|forecast","forecast","has forecast"],["work","assess","evaluar","assess|assess|assesses|assess|assess|assess","assessed","has assessed"],["work","negotiate","negociar","negotiate|negotiate|negotiates|negotiate|negotiate|negotiate","negotiated","has negotiated"],["work","delegate","delegar","delegate|delegate|delegates|delegate|delegate|delegate","delegated","has delegated"],["work","prioritize","priorizar","prioritize|prioritize|prioritizes|prioritize|prioritize|prioritize","prioritized","has prioritized"],["work","implement","implementar","implement|implement|implements|implement|implement|implement","implemented","has implemented"],["work","validate","validar","validate|validate|validates|validate|validate|validate","validated","has validated"],["irr","foresee","prever","foresee|foresee|foresees|foresee|foresee|foresee","foresaw","has foreseen"],["irr","withstand","resistir, soportar","withstand|withstand|withstands|withstand|withstand|withstand","withstood","has withstood"],["irr","override","anular, invalidar","override|override|overrides|override|override|override","overrode","has overridden"],["irr","uphold","mantener, defender","uphold|uphold|upholds|uphold|uphold|uphold","upheld","has upheld"],["irr","mislead","engañar, inducir a error","mislead|mislead|misleads|mislead|mislead|mislead","misled","has misled"],["irr","undergo","someterse a, experimentar","undergo|undergo|undergoes|undergo|undergo|undergo","underwent","has undergone"],["irr","oversee","supervisar","oversee|oversee|oversees|oversee|oversee|oversee","oversaw","has overseen"],["irr","outgrow","superar, quedar chico","outgrow|outgrow|outgrows|outgrow|outgrow|outgrow","outgrew","has outgrown"],["irr","forgo","renunciar a, prescindir de","forgo|forgo|forgoes|forgo|forgo|forgo","forwent","has forgone"],["irr","cling","aferrarse","cling|cling|clings|cling|cling|cling","clung","has clung"],["irr","tread","pisar","tread|tread|treads|tread|tread|tread","trod","has trodden"],["irr","weave","tejer, entrelazar","weave|weave|weaves|weave|weave|weave","wove","has woven"],["irr","wring","retorcer, escurrir","wring|wring|wrings|wring|wring|wring","wrung","has wrung"],["irr","stride","dar zancadas","stride|stride|strides|stride|stride|stride","strode","has stridden"],["irr","abide","acatar, soportar","abide|abide|abides|abide|abide|abide","abided","has abided"],["irr","bid","ofertar, pujar","bid|bid|bids|bid|bid|bid","bid","has bid"],["reg","mitigate","mitigar","mitigate|mitigate|mitigates|mitigate|mitigate|mitigate","mitigated","has mitigated"],["reg","leverage","aprovechar","leverage|leverage|leverages|leverage|leverage|leverage","leveraged","has leveraged"],["reg","streamline","simplificar, optimizar","streamline|streamline|streamlines|streamline|streamline|streamline","streamlined","has streamlined"],["reg","undermine","socavar","undermine|undermine|undermines|undermine|undermine|undermine","undermined","has undermined"],["reg","advocate","abogar por","advocate|advocate|advocates|advocate|advocate|advocate","advocated","has advocated"],["reg","allocate","asignar","allocate|allocate|allocates|allocate|allocate|allocate","allocated","has allocated"],["reg","anticipate","prever","anticipate|anticipate|anticipates|anticipate|anticipate|anticipate","anticipated","has anticipated"],["reg","clarify","aclarar","clarify|clarify|clarifies|clarify|clarify|clarify","clarified","has clarified"],["reg","consolidate","consolidar","consolidate|consolidate|consolidates|consolidate|consolidate|consolidate","consolidated","has consolidated"],["reg","convey","transmitir","convey|convey|conveys|convey|convey|convey","conveyed","has conveyed"],["reg","endorse","respaldar","endorse|endorse|endorses|endorse|endorse|endorse","endorsed","has endorsed"],["reg","facilitate","facilitar, moderar","facilitate|facilitate|facilitates|facilitate|facilitate|facilitate","facilitated","has facilitated"],["reg","hinder","obstaculizar","hinder|hinder|hinders|hinder|hinder|hinder","hindered","has hindered"],["reg","reconcile","conciliar","reconcile|reconcile|reconciles|reconcile|reconcile|reconcile","reconciled","has reconciled"],["reg","scrutinize","examinar a fondo","scrutinize|scrutinize|scrutinizes|scrutinize|scrutinize|scrutinize","scrutinized","has scrutinized"],["reg","tackle","abordar","tackle|tackle|tackles|tackle|tackle|tackle","tackled","has tackled"],["reg","yield","dar, producir (resultados)","yield|yield|yields|yield|yield|yield","yielded","has yielded"],["irr","outdo","superar","outdo|outdo|outdoes|outdo|outdo|outdo","outdid","has outdone"],["irr","overtake","adelantar, superar","overtake|overtake|overtakes|overtake|overtake|overtake","overtook","has overtaken"],["irr","withhold","retener, ocultar","withhold|withhold|withholds|withhold|withhold|withhold","withheld","has withheld"],["irr","overhear","escuchar por casualidad","overhear|overhear|overhears|overhear|overhear|overhear","overheard","has overheard"],["irr","mislay","extraviar","mislay|mislay|mislays|mislay|mislay|mislay","mislaid","has mislaid"],["irr","overdo","exagerar, pasarse","overdo|overdo|overdoes|overdo|overdo|overdo","overdid","has overdone"],["irr","undo","deshacer","undo|undo|undoes|undo|undo|undo","undid","has undone"],["irr","forsake","abandonar","forsake|forsake|forsakes|forsake|forsake|forsake","forsook","has forsaken"],["work","benchmark","comparar con un referente","benchmark|benchmark|benchmarks|benchmark|benchmark|benchmark","benchmarked","has benchmarked"],["work","deprecate","dejar obsoleto","deprecate|deprecate|deprecates|deprecate|deprecate|deprecate","deprecated","has deprecated"],["work","onboard","incorporar (a alguien nuevo)","onboard|onboard|onboards|onboard|onboard|onboard","onboarded","has onboarded"],["irr","beset","acosar, plagar","beset|beset|besets|beset|beset|beset","beset","has beset"],["irr","forswear","renunciar a","forswear|forswear|forswears|forswear|forswear|forswear","forswore","has forsworn"],["irr","smite","golpear, flechar","smite|smite|smites|smite|smite|smite","smote","has smitten"],["irr","slay","matar","slay|slay|slays|slay|slay|slay","slew","has slain"],["irr","strive","esforzarse","strive|strive|strives|strive|strive|strive","strove","has striven"],["irr","befall","sucederle (algo malo)","befall|befall|befalls|befall|befall|befall","befell","has befallen"],["irr","underlie","subyacer","underlie|underlie|underlies|underlie|underlie|underlie","underlay","has underlain"],["irr","foretell","predecir","foretell|foretell|foretells|foretell|foretell|foretell","foretold","has foretold"],["irr","forbear","abstenerse","forbear|forbear|forbears|forbear|forbear|forbear","forbore","has forborne"],["irr","rend","desgarrar","rend|rend|rends|rend|rend|rend","rent","has rent"],["irr","shear","esquilar","shear|shear|shears|shear|shear|shear","sheared","has shorn"],["reg","thrive","prosperar","thrive|thrive|thrives|thrive|thrive|thrive","thrived","has thrived"],["reg","exacerbate","agravar","exacerbate|exacerbate|exacerbates|exacerbate|exacerbate|exacerbate","exacerbated","has exacerbated"],["reg","substantiate","fundamentar","substantiate|substantiate|substantiates|substantiate|substantiate|substantiate","substantiated","has substantiated"],["reg","circumvent","eludir","circumvent|circumvent|circumvents|circumvent|circumvent|circumvent","circumvented","has circumvented"],["reg","corroborate","corroborar","corroborate|corroborate|corroborates|corroborate|corroborate|corroborate","corroborated","has corroborated"],["reg","alleviate","aliviar","alleviate|alleviate|alleviates|alleviate|alleviate|alleviate","alleviated","has alleviated"],["reg","reiterate","reiterar","reiterate|reiterate|reiterates|reiterate|reiterate|reiterate","reiterated","has reiterated"],["reg","epitomize","personificar, ser el ejemplo de","epitomize|epitomize|epitomizes|epitomize|epitomize|epitomize","epitomized","has epitomized"],["reg","obfuscate","ofuscar, enredar","obfuscate|obfuscate|obfuscates|obfuscate|obfuscate|obfuscate","obfuscated","has obfuscated"],["reg","placate","apaciguar","placate|placate|placates|placate|placate|placate","placated","has placated"],["reg","relinquish","ceder, renunciar a","relinquish|relinquish|relinquishes|relinquish|relinquish|relinquish","relinquished","has relinquished"],["reg","galvanize","movilizar, impulsar","galvanize|galvanize|galvanizes|galvanize|galvanize|galvanize","galvanized","has galvanized"],["reg","extrapolate","extrapolar","extrapolate|extrapolate|extrapolates|extrapolate|extrapolate|extrapolate","extrapolated","has extrapolated"],["reg","juxtapose","yuxtaponer","juxtapose|juxtapose|juxtaposes|juxtapose|juxtapose|juxtapose","juxtaposed","has juxtaposed"],["work","operationalize","llevar a la práctica","operationalize|operationalize|operationalizes|operationalize|operationalize|operationalize","operationalized","has operationalized"],["reg","persuade","convencer, persuadir","persuade|persuade|persuades|persuade|persuade|persuade","persuaded","has persuaded"],["reg","appreciate","agradecer, valorar","appreciate|appreciate|appreciates|appreciate|appreciate|appreciate","appreciated","has appreciated"],["reg","obtain","obtener","obtain|obtain|obtains|obtain|obtain|obtain","obtained","has obtained"],["reg","emphasize","enfatizar","emphasize|emphasize|emphasizes|emphasize|emphasize|emphasize","emphasized","has emphasized"],["reg","justify","justificar","justify|justify|justifies|justify|justify|justify","justified","has justified"],["reg","outweigh","pesar más que","outweigh|outweigh|outweighs|outweigh|outweigh|outweigh","outweighed","has outweighed"],["irr","bend","doblar","bend|bend|bends|bend|bend|bend","bent","has bent"],["irr","sew","coser","sew|sew|sews|sew|sew|sew","sewed","has sewn"],["irr","swing","balancearse, abrirse de golpe","swing|swing|swings|swing|swing|swing","swung","has swung"],["irr","sting","picar","sting|sting|stings|sting|sting|sting","stung","has stung"]].map(function(r){return {g:r[0],inf:r[1],en:r[2],pres:r[3].split('|'),past:r[4],perf:r[5]}});
var VEX={"be":["I am tired today.","Hoy estoy cansado."],"have":["We have a new car.","Tenemos un auto nuevo."],"do":["I do my homework at night.","Hago mis tareas en la noche."],"go":["I go to the gym on Mondays.","Voy al gimnasio los lunes."],"come":["Where do you come from?","¿De dónde vienes?"],"get":["I get home at six.","Llego a casa a las seis."],"make":["She makes great pizza.","Ella hace una pizza buenísima."],"eat":["We eat dinner at eight.","Cenamos a las ocho."],"drink":["I drink coffee every morning.","Tomo café cada mañana."],"see":["I see my friends on Fridays.","Veo a mis amigos los viernes."],"say":["What did you say?","¿Qué dijiste?"],"speak":["She speaks three languages.","Ella habla tres idiomas."],"read":["I read the news every day.","Leo las noticias todos los días."],"write":["He writes a lot of emails.","Él escribe muchos correos."],"buy":["I buy bread at the bakery.","Compro pan en la panadería."],"sleep":["The baby sleeps a lot.","El bebé duerme mucho."],"know":["I know the answer.","Sé la respuesta."],"take":["I take the bus to work.","Tomo el bus al trabajo."],"give":["Give me the keys, please.","Dame las llaves, por favor."],"find":["I can’t find my phone.","No encuentro mi teléfono."],"think":["I think you’re right.","Creo que tienes razón."],"tell":["Tell me a story.","Cuéntame una historia."],"get up":["I get up at seven.","Me levanto a las siete."],"have breakfast":["We have breakfast together.","Tomamos desayuno juntos."],"run":["I run in the park.","Corro en el parque."],"swim":["They swim in the sea.","Ellos nadan en el mar."],"sit":["Sit down, please.","Siéntate, por favor."],"meet":["I meet my friends on Saturday.","Me junto con mis amigos el sábado."],"leave":["The train leaves at nine.","El tren sale a las nueve."],"pay":["I pay the rent every month.","Pago el arriendo cada mes."],"send":["I send messages all day.","Envío mensajes todo el día."],"spend":["We spend a lot on food.","Gastamos mucho en comida."],"feel":["I feel much better today.","Hoy me siento mucho mejor."],"bring":["Bring your passport.","Trae tu pasaporte."],"teach":["She teaches maths.","Ella enseña matemáticas."],"catch":["I catch the bus at 8:10.","Alcanzo el bus a las 8:10."],"lose":["I always lose my keys.","Siempre pierdo mis llaves."],"win":["Our team wins every year.","Nuestro equipo gana cada año."],"begin":["The class begins at six.","La clase empieza a las seis."],"break":["Don’t break the glass!","¡No rompas el vaso!"],"choose":["You choose the restaurant.","Tú eliges el restaurante."],"drive":["I drive to work.","Manejo al trabajo."],"fly":["We fly to London tomorrow.","Volamos a Londres mañana."],"forget":["I often forget names.","A menudo olvido nombres."],"understand":["I understand everything.","Entiendo todo."],"sell":["They sell old books.","Venden libros antiguos."],"wear":["He wears glasses.","Él usa lentes."],"sing":["She sings in a band.","Ella canta en una banda."],"hear":["I can’t hear you.","No te escucho."],"put":["Put your bag here.","Pon tu bolso aquí."],"cost":["How much does it cost?","¿Cuánto cuesta?"],"cut":["Cut the bread, please.","Corta el pan, por favor."],"let":["Let me help you.","Déjame ayudarte."],"become":["She became a doctor.","Ella llegó a ser doctora."],"keep":["Keep the change.","Quédese con el vuelto."],"hold":["Hold my hand.","Toma mi mano."],"build":["They build houses.","Ellos construyen casas."],"grow":["The city grows every year.","La ciudad crece cada año."],"fall":["Be careful, don’t fall.","Cuidado, no te caigas."],"steal":["Someone stole my bike.","Alguien me robó la bicicleta."],"work":["I work from home on Fridays.","Trabajo desde casa los viernes."],"live":["We live near the beach.","Vivimos cerca de la playa."],"play":["The kids play outside.","Los niños juegan afuera."],"like":["I like cats.","Me gustan los gatos."],"want":["I want a glass of water.","Quiero un vaso de agua."],"need":["We need more time.","Necesitamos más tiempo."],"watch":["I watch TV in the evening.","Veo tele en la tarde."],"listen":["I listen to podcasts.","Escucho podcasts."],"cook":["My husband cooks very well.","Mi esposo cocina muy bien."],"study":["I study English every day.","Estudio inglés todos los días."],"open":["The bank opens at nine.","El banco abre a las nueve."],"close":["Close the window, please.","Cierra la ventana, por favor."],"help":["My friends help me.","Mis amigos me ayudan."],"start":["Work starts at nine.","El trabajo empieza a las nueve."],"finish":["I finish at five.","Termino a las cinco."],"wait":["I wait for the bus.","Espero el bus."],"ask":["Ask the teacher.","Pregúntale al profesor."],"walk":["I walk to work.","Camino al trabajo."],"talk":["We talk every day.","Conversamos todos los días."],"love":["I love this song.","Me encanta esta canción."],"stay":["I stay at home on Sundays.","Me quedo en casa los domingos."],"call":["I call my mom every Sunday.","Llamo a mi mamá cada domingo."],"travel":["They travel a lot.","Ellos viajan mucho."],"visit":["We visit museums on vacation.","Visitamos museos en vacaciones."],"try":["I try to run every day.","Intento correr todos los días."],"arrive":["The plane arrives at noon.","El avión llega al mediodía."],"move":["We move to a new flat in May.","Nos mudamos a un depa nuevo en mayo."],"decide":["You decide.","Tú decides."],"plan":["We plan our trips together.","Planeamos los viajes juntos."],"stop":["The bus stops here.","El bus para aquí."],"enjoy":["I enjoy cooking.","Disfruto cocinar."],"hope":["I hope you’re well.","Espero que estés bien."],"change":["The city changes fast.","La ciudad cambia rápido."],"clean":["I clean the house on Saturday.","Limpio la casa el sábado."],"use":["I use my laptop for work.","Uso mi notebook para trabajar."],"carry":["I carry my laptop in a bag.","Llevo mi notebook en un bolso."],"answer":["Answer the question.","Responde la pregunta."],"happen":["What happened?","¿Qué pasó?"],"analyze":["We analyze the sales data.","Analizamos los datos de ventas."],"predict":["The model predicts demand.","El modelo predice la demanda."],"measure":["We measure the error.","Medimos el error."],"share":["Can you share your screen?","¿Puedes compartir tu pantalla?"],"deploy":["We deploy the model on Monday.","Ponemos el modelo en producción el lunes."],"set up":["I set up the database.","Configuro la base de datos."],"lead":["She leads the data team.","Ella lidera el equipo de datos."],"forgive":["I forgave him for the mistake.","Lo perdoné por el error."],"hide":["She hid the keys under the mat.","Ella escondió las llaves bajo el felpudo."],"hit":["The car hit a tree.","El auto chocó con un árbol."],"hurt":["My back hurts.","Me duele la espalda."],"lend":["Can you lend me ten dollars?","¿Me puedes prestar diez dólares?"],"ride":["I ride my bike to work.","Voy en bicicleta al trabajo."],"throw":["Don’t throw your clothes on the floor.","No tires tu ropa al suelo."],"wake up":["I woke up at six today.","Hoy me desperté a las seis."],"shut":["Please shut the door.","Por favor cierra la puerta."],"feed":["Who feeds the cat?","¿Quién le da de comer al gato?"],"fight":["They fought for their rights.","Lucharon por sus derechos."],"hang":["I hung the picture on the wall.","Colgué el cuadro en la pared."],"shake":["We shook hands.","Nos dimos la mano."],"bite":["The dog bit my neighbour.","El perro mordió a mi vecino."],"seek":["The company is seeking new talent.","La empresa busca nuevo talento."],"overcome":["She overcame many problems.","Ella superó muchos problemas."],"withdraw":["I withdrew money from the bank.","Saqué dinero del banco."],"arise":["A problem arose during the test.","Surgió un problema durante la prueba."],"bear":["I can’t bear this noise.","No soporto este ruido."],"forbid":["Smoking is forbidden here.","Aquí está prohibido fumar."],"strike":["The idea struck me in the shower.","La idea se me ocurrió en la ducha."],"spread":["The news spread quickly.","La noticia se difundió rápido."],"undertake":["We undertook a big project.","Emprendimos un gran proyecto."],"swear":["I swear I didn’t know.","Te juro que no sabía."],"improve":["My English is improving.","Mi inglés está mejorando."],"suggest":["I suggest a short break.","Sugiero una pausa corta."],"prefer":["I prefer tea to coffee.","Prefiero el té al café."],"allow":["Dogs are not allowed here.","Aquí no se permiten perros."],"avoid":["I avoid sugar.","Evito el azúcar."],"manage":["We managed to finish on time.","Logramos terminar a tiempo."],"explain":["Can you explain this chart?","¿Puedes explicar este gráfico?"],"compare":["We compared three models.","Comparamos tres modelos."],"describe":["Describe your last holiday.","Describe tus últimas vacaciones."],"expect":["I expect an answer today.","Espero una respuesta hoy."],"offer":["They offered me the job.","Me ofrecieron el trabajo."],"prepare":["I prepared the slides.","Preparé las diapositivas."],"agree":["I agree with you.","Estoy de acuerdo contigo."],"complain":["He always complains about the weather.","Siempre se queja del clima."],"remember":["I don’t remember his name.","No recuerdo su nombre."],"realize":["I realized I was wrong.","Me di cuenta de que estaba equivocado."],"achieve":["We achieved our goals.","Alcanzamos nuestras metas."],"assume":["I assumed you knew.","Supuse que lo sabías."],"claim":["He claims the data is correct.","Él afirma que los datos son correctos."],"encourage":["My boss encouraged me to apply.","Mi jefa me animó a postular."],"ensure":["Please ensure the file is saved.","Por favor asegúrate de que el archivo esté guardado."],"require":["This job requires experience.","Este trabajo requiere experiencia."],"acknowledge":["She acknowledged her mistake.","Ella reconoció su error."],"postpone":["They postponed the launch.","Pospusieron el lanzamiento."],"rely":["We rely on this data.","Dependemos de estos datos."],"deny":["He denied everything.","Él lo negó todo."],"schedule":["Let’s schedule a call for Monday.","Agendemos una llamada para el lunes."],"review":["Can you review my code?","¿Puedes revisar mi código?"],"test":["We tested the new version.","Probamos la nueva versión."],"estimate":["We estimate two weeks of work.","Estimamos dos semanas de trabajo."],"forecast":["We forecast sales for next year.","Pronosticamos las ventas del próximo año."],"assess":["We need to assess the risks.","Necesitamos evaluar los riesgos."],"negotiate":["She negotiated a better salary.","Ella negoció un mejor sueldo."],"delegate":["A good manager delegates tasks.","Un buen jefe delega tareas."],"prioritize":["We must prioritize the bugs.","Debemos priorizar los errores."],"implement":["We implemented the new process.","Implementamos el nuevo proceso."],"validate":["We validated the model with new data.","Validamos el modelo con datos nuevos."],"foresee":["Nobody foresaw the crisis.","Nadie previó la crisis."],"withstand":["The bridge withstood the earthquake.","El puente resistió el terremoto."],"override":["The manager overrode the decision.","La gerente anuló la decisión."],"uphold":["The court upheld the ruling.","El tribunal mantuvo el fallo."],"mislead":["The chart misled the readers.","El gráfico indujo a error a los lectores."],"undergo":["The company underwent big changes.","La empresa experimentó grandes cambios."],"oversee":["She oversees three teams.","Ella supervisa tres equipos."],"outgrow":["We have outgrown this office.","Esta oficina nos quedó chica."],"forgo":["He forwent his bonus to save jobs.","Renunció a su bono para salvar empleos."],"cling":["They clung to the old methods.","Se aferraron a los métodos antiguos."],"tread":["We must tread carefully here.","Aquí debemos andar con cuidado."],"weave":["She wove the data into a story.","Ella entretejió los datos en una historia."],"wring":["He wrung the water out of his shirt.","Escurrió el agua de su camisa."],"stride":["She strode into the room.","Entró a la sala a grandes pasos."],"abide":["You must abide by the rules.","Debes acatar las reglas."],"bid":["Three companies bid for the contract.","Tres empresas ofertaron por el contrato."],"mitigate":["We need to mitigate the risks.","Tenemos que mitigar los riesgos."],"leverage":["We can leverage our existing data.","Podemos aprovechar los datos que ya tenemos."],"streamline":["They streamlined the approval process.","Simplificaron el proceso de aprobación."],"undermine":["Constant changes undermine trust.","Los cambios constantes socavan la confianza."],"advocate":["She advocates for flexible working hours.","Ella aboga por horarios flexibles."],"allocate":["We allocated more budget to marketing.","Asignamos más presupuesto a marketing."],"anticipate":["We didn’t anticipate such high demand.","No previmos una demanda tan alta."],"clarify":["Could you clarify what you mean?","¿Podrías aclarar a qué te refieres?"],"consolidate":["We consolidated the three reports into one.","Consolidamos los tres informes en uno."],"convey":["The chart conveys the message clearly.","El gráfico transmite el mensaje con claridad."],"endorse":["The board endorsed the proposal.","El directorio respaldó la propuesta."],"facilitate":["She facilitated the workshop.","Ella moderó el taller."],"hinder":["Poor data quality hindered our progress.","La mala calidad de los datos obstaculizó nuestro avance."],"reconcile":["It’s hard to reconcile work and family life.","Es difícil conciliar el trabajo y la vida familiar."],"scrutinize":["The auditors scrutinized every invoice.","Los auditores examinaron cada factura a fondo."],"tackle":["Let’s tackle the biggest problem first.","Abordemos primero el problema más grande."],"yield":["The new method yielded better results.","El nuevo método dio mejores resultados."],"outdo":["She really outdid herself this time.","Esta vez sí que se superó a sí misma."],"overtake":["Online sales overtook store sales last year.","El año pasado las ventas en línea superaron a las de tienda."],"withhold":["The company withheld important information.","La empresa ocultó información importante."],"overhear":["I overheard their conversation in the lift.","Escuché su conversación por casualidad en el ascensor."],"mislay":["I’ve mislaid my glasses again.","Extravié mis lentes otra vez."],"overdo":["Don’t overdo it at the gym.","No te pases en el gimnasio."],"undo":["You can undo the last change.","Puedes deshacer el último cambio."],"forsake":["He would never forsake his friends.","Él nunca abandonaría a sus amigos."],"benchmark":["We benchmarked our model against the old one.","Comparamos nuestro modelo con el antiguo."],"deprecate":["They deprecated the old API last year.","Dejaron obsoleta la API antigua el año pasado."],"onboard":["We onboarded three new analysts this month.","Este mes incorporamos a tres analistas nuevos."],"beset":["Delays beset the project from the start.","Los retrasos plagaron el proyecto desde el principio."],"forswear":["He forswore alcohol after the accident.","Renunció al alcohol después del accidente."],"smite":["She was smitten with him from the start.","Quedó flechada con él desde el principio."],"slay":["The knight slew the dragon.","El caballero mató al dragón."],"strive":["We strive to deliver the best service.","Nos esforzamos por dar el mejor servicio."],"befall":["A strange fate befell the expedition.","Un destino extraño le sucedió a la expedición."],"underlie":["Several factors underlie the decline.","Varios factores subyacen a la caída."],"foretell":["No one could have foretold the crisis.","Nadie podría haber predicho la crisis."],"forbear":["She forbore from commenting.","Se abstuvo de comentar."],"rend":["The scandal rent the party in two.","El escándalo partió al partido en dos."],"shear":["The farmer shears the sheep every spring.","El granjero esquila las ovejas cada primavera."],"thrive":["Small businesses thrive in this area.","Las pequeñas empresas prosperan en esta zona."],"exacerbate":["The heatwave exacerbated the drought.","La ola de calor agravó la sequía."],"substantiate":["Can you substantiate that claim?","¿Puedes fundamentar esa afirmación?"],"circumvent":["They found a way to circumvent the rules.","Encontraron una forma de eludir las reglas."],"corroborate":["The new data corroborates her theory.","Los nuevos datos corroboran su teoría."],"alleviate":["The medicine alleviated the pain.","El medicamento alivió el dolor."],"reiterate":["Let me reiterate our main point.","Permítanme reiterar nuestro punto principal."],"epitomize":["The building epitomizes modern design.","El edificio es el ejemplo perfecto del diseño moderno."],"obfuscate":["The report obfuscates the real costs.","El informe enreda los costos reales."],"placate":["He tried to placate the angry client.","Intentó apaciguar al cliente enojado."],"relinquish":["She relinquished control of the company.","Cedió el control de la empresa."],"galvanize":["The speech galvanized the whole team.","El discurso movilizó a todo el equipo."],"extrapolate":["Don’t extrapolate from such a small sample.","No extrapoles a partir de una muestra tan pequeña."],"juxtapose":["The exhibition juxtaposes old and new photos.","La exposición yuxtapone fotos antiguas y nuevas."],"operationalize":["We need to operationalize the strategy.","Tenemos que llevar la estrategia a la práctica."],"persuade":["She persuaded me to apply for the job.","Me convenció de postular al trabajo."],"appreciate":["I really appreciate your help.","Te agradezco mucho tu ayuda."],"obtain":["We obtained the data from a survey.","Obtuvimos los datos de una encuesta."],"emphasize":["She emphasized the main risks.","Ella enfatizó los riesgos principales."],"justify":["Can you justify the extra cost?","¿Puedes justificar el costo extra?"],"outweigh":["The benefits outweigh the costs.","Los beneficios pesan más que los costos."],"bend":["Bend your knees when you lift something.","Dobla las rodillas al levantar algo."],"sew":["She sewed the button back on.","Volvió a coser el botón."],"swing":["The door swung open.","La puerta se abrió de golpe."],"sting":["A bee stung me in the garden.","Me picó una abeja en el jardín."]};
var PERS=['I','you','he/she/it','we','you','they'];
var PERS_EN=['yo','tú / usted','él / ella / eso','nosotros','ustedes','ellos / ellas'];
var VGROUPS=[['all','Todos'],['irr','Irregulares'],['reg','Regulares'],['work','Trabajo']];
var VTENSES=[['pres','Presente'],['past','Pasado'],['perf','Present perfect'],['mix','Mezcla']];
var AUX={has:['have','have','has','have','have','have']};
function pastForms(v){var p=v.past.split('|');return p.length===6?p:[0,1,2,3,4,5].map(function(){return v.past})}
function perfForms(v){var sp=v.perf.split(' '),part=sp.slice(1).join(' ');return AUX.has.map(function(a){return a+' '+part})}
function vForm(v,t,p){return t==='pres'?v.pres[p]:t==='past'?pastForms(v)[p]:perfForms(v)[p]}
var TNAME={pres:'Present simple',past:'Past simple',perf:'Present perfect'};
function vnorm(x){
  return norm(x).split(/\s+/).filter(function(t,i){return !(i===0&&/^(i|you|he|she|it|we|they)$/.test(t))}).join(' ');
}
// In A1 only present-tense answers count toward mastering a verb; past tenses count from A2
function vCounts(t){return t==='pres'||LV.indexOf(ruleLevel())>=1}
function vbox(v){return (S.verbs&&S.verbs[v.inf])||0}
function vPool(){var p=VERBS.filter(function(v){return (ui.vg==='all'||v.g===ui.vg)&&(!ui.vp||ui.vp==='all'||pType(v)===ui.vp)});if(ui.lvf){var f=p.filter(function(v){return vLevel(v)===ui.lvf});if(f.length)p=f}return p}
// Verbs grouped by the pattern of their three forms (base, past, participle)
function vBase(v){return v.inf.split(' ')[0]}
function vPart(v){return v.perf.split(' ').slice(1).join(' ')}
function regEd(b){return /e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':b+'ed'}
function isRegPast(v){var b=vBase(v),p=v.past.split(' ')[0];return v.past.indexOf('|')<0&&(p===regEd(b)||p===b+b.slice(-1)+'ed')}
var PTYPES=[['all','Todos'],['reg','Regulares -ed'],['aaa','put, put, put'],['abb','buy, bought, bought'],['aba','come, came, come'],['abc','write, wrote, written']];
var PDESC={reg:'Pasado y participio terminan en -ed: work, worked, worked.',aaa:'Las tres formas son iguales: put, put, put. cut, cut, cut.',abb:'Pasado y participio son iguales, pero irregulares: buy, bought, bought.',aba:'El participio es igual al infinitivo: come, came, come.',abc:'Las tres formas son distintas: write, wrote, written.'};
function pType(v){
  if(isRegPast(v)) return 'reg';
  var b=v.inf, p=v.past.split('|')[0], pp=vPart(v);
  if(v.past.indexOf('|')>-1) return 'abc';
  if(p===b&&pp===b) return 'aaa';
  if(p===pp) return 'abb';
  if(pp===b) return 'aba';
  return 'abc';
}
function vpChips(){
  var base=VERBS.filter(function(v){return ui.vg==='all'||v.g===ui.vg}), cur=ui.vp||'all';
  var h='<p class="qlabel" style="margin:4px 0 6px">Patrón de formas</p><div class="chips" role="group" aria-label="Patrón de formas">'+PTYPES.map(function(p){var n=p[0]==='all'?base.length:base.filter(function(v){return pType(v)===p[0]}).length;return '<button class="chip" data-a="vptype" data-v="'+p[0]+'" aria-pressed="'+(cur===p[0])+'"'+(n||p[0]==='all'?'':' disabled')+'>'+esc(p[1])+' <span class="cnt">'+n+'</span></button>'}).join('')+'</div>';
  if(cur!=='all') h+='<p class="sub vpdesc">'+esc(PDESC[cur])+'</p>';
  return h;
}
// Unseen first: every verb + tense + distinct answer is one exercise (key vf:…); not yet seen ones come first, then the oldest (S.seen)
function vfKey(q){return q.s?'vs:'+q.s:'vf:'+q.v.inf+'|'+q.t+'|'+vForm(q.v,q.t,q.p)}
function vfAll(vs,ts,ps){var out=[],has={};vs.forEach(function(v){ts.forEach(function(t){shuffle(ps).forEach(function(p){var q={v:v,t:t,p:p},k=vfKey(q);if(!has[k]){has[k]=1;out.push(q)}})})});return out}
function vfPick(c,n){var a=freshFirst(c,vfKey),out=[],used={};a.forEach(function(q){if(out.length<n&&!used[q.v.inf]){used[q.v.inf]=1;out.push(q)}});a.forEach(function(q){if(out.length<n&&out.indexOf(q)<0)out.push(q)});return shuffle(out)}
// Widen the verb levels (A1–A2 first) until there are at least 10 unseen forms
function vfTier(mk){var m=S.seen||{},c;for(var i=2;i<=LV.length;i++){c=mk(LV.slice(0,i));if(c.filter(function(q){return !m[vfKey(q)]}).length>=10)break}return c}
// Sentences for the lessons whose verbs have few forms (be / have / do, full tables): [sentence, verb, tense, person]
var VLS={"1": [["I ___ from Chile.", "be", "pres", 0], ["She ___ a nurse.", "be", "pres", 2], ["We ___ very happy here.", "be", "pres", 3], ["They ___ at the beach today.", "be", "pres", 5], ["___ you hungry?", "be", "pres", 1], ["My brother ___ 25 years old.", "be", "pres", 2], ["It ___ cold outside.", "be", "pres", 2], ["I ___ not ready yet.", "be", "pres", 0], ["___ they your parents?", "be", "pres", 5], ["The coffee ___ too hot.", "be", "pres", 2], ["You two ___ always late!", "be", "pres", 4], ["Your keys ___ in your bag.", "be", "pres", 5], ["___ she your teacher?", "be", "pres", 2], ["We ___ in the same class.", "be", "pres", 3], ["I ___ tired after work.", "be", "pres", 0], ["Mr Smith ___ in his office.", "be", "pres", 2], ["My friends ___ very kind.", "be", "pres", 5], ["___ I late?", "be", "pres", 0], ["The children ___ asleep.", "be", "pres", 5], ["This book ___ very good.", "be", "pres", 2], ["I ___ at home last night.", "be", "past", 0], ["She ___ sick yesterday.", "be", "past", 2], ["We ___ in Rome last summer.", "be", "past", 3], ["They ___ very busy last week.", "be", "past", 5], ["Where ___ you yesterday?", "be", "past", 1], ["It ___ a great party.", "be", "past", 2], ["___ he at work on Monday?", "be", "past", 2], ["You and Ana ___ right.", "be", "past", 4], ["I ___ born in 1993.", "be", "past", 0], ["The shops ___ closed on Sunday.", "be", "past", 5], ["___ they at the meeting?", "be", "past", 5], ["The weather ___ terrible.", "be", "past", 2], ["We ___ not hungry.", "be", "past", 3], ["My grandparents ___ farmers.", "be", "past", 5], ["___ it expensive?", "be", "past", 2], ["He ___ my best friend at school.", "be", "past", 2], ["I ___ a cat and a dog.", "have", "pres", 0], ["She ___ long hair.", "have", "pres", 2], ["We ___ a big kitchen.", "have", "pres", 3], ["They ___ two cars.", "have", "pres", 5], ["My dad ___ a bad cold.", "have", "pres", 2], ["You ___ a nice smile.", "have", "pres", 1], ["This hotel ___ a pool.", "have", "pres", 2], ["We ___ lunch at one.", "have", "pres", 3], ["He ___ breakfast at seven.", "have", "pres", 2], ["You both ___ a lot of work.", "have", "pres", 4], ["My city ___ a lot of parks.", "have", "pres", 2], ["I ___ a question.", "have", "pres", 0], ["My parents ___ a small shop.", "have", "pres", 5], ["Our teacher ___ three kids.", "have", "pres", 2], ["I ___ a great weekend.", "have", "past", 0], ["She ___ a headache yesterday.", "have", "past", 2], ["We ___ pizza for dinner.", "have", "past", 3], ["They ___ a lot of fun.", "have", "past", 5], ["He ___ an accident last year.", "have", "past", 2], ["You ___ a good idea.", "have", "past", 1], ["My grandma ___ seven children.", "have", "past", 2], ["We ___ no time.", "have", "past", 3], ["The house ___ a red door.", "have", "past", 2], ["The kids ___ a party.", "have", "past", 5], ["I ___ my homework after dinner.", "do", "pres", 0], ["She ___ yoga every morning.", "do", "pres", 2], ["We ___ the cleaning on Saturday.", "do", "pres", 3], ["He ___ a lot of sport.", "do", "pres", 2], ["They ___ their best.", "do", "pres", 5], ["My sister ___ the shopping.", "do", "pres", 2], ["___ you like coffee?", "do", "pres", 1], ["___ she speak French?", "do", "pres", 2], ["___ they live here?", "do", "pres", 5], ["I ___ not understand.", "do", "pres", 0], ["He ___ not eat meat.", "do", "pres", 2], ["Where ___ your brother work?", "do", "pres", 2], ["What ___ you do at weekends?", "do", "pres", 1], ["We ___ not have a car.", "do", "pres", 3], ["My cat ___ not like dogs.", "do", "pres", 2], ["___ it rain a lot here?", "do", "pres", 2], ["How ___ you two know each other?", "do", "pres", 4], ["What time ___ the film start?", "do", "pres", 2], ["I ___ my homework yesterday.", "do", "past", 0], ["She ___ a great job.", "do", "past", 2], ["We ___ the washing-up.", "do", "past", 3], ["They ___ a course in May.", "do", "past", 5], ["___ you see the match?", "do", "past", 1], ["___ she call you?", "do", "past", 2], ["___ they win?", "do", "past", 5], ["I ___ not sleep well.", "do", "past", 0], ["He ___ not come to class.", "do", "past", 2], ["Where ___ you go on holiday?", "do", "past", 1], ["What ___ he say?", "do", "past", 2], ["We ___ not know the answer.", "do", "past", 3], ["When ___ they arrive?", "do", "past", 5], ["How ___ you two meet?", "do", "past", 4], ["It ___ not work.", "do", "past", 2], ["___ I say something wrong?", "do", "past", 0], ["My son ___ all the dishes.", "do", "past", 2], ["I ___ tired, so I went to bed. (pasado)", "be", "past", 0], ["She ___ a meeting at nine every Monday.", "have", "pres", 2], ["We ___ a lot of homework yesterday.", "have", "past", 3], ["Why ___ he always late?", "be", "pres", 2], ["Who ___ the dishes last night?", "do", "past", 2]], "6": [["I ___ to the gym on Mondays.", "go", "pres", 0], ["She ___ to work by bus.", "go", "pres", 2], ["We ___ to bed late.", "go", "pres", 3], ["They ___ to church on Sundays.", "go", "pres", 5], ["My dad ___ fishing every summer.", "go", "pres", 2], ["You ___ out a lot!", "go", "pres", 1], ["The train ___ to Valparaíso.", "go", "pres", 2], ["You two ___ to the same school.", "go", "pres", 4], ["I ___ to Spain last year.", "go", "past", 0], ["She ___ home early.", "go", "past", 2], ["We ___ to a concert.", "go", "past", 3], ["They ___ shopping yesterday.", "go", "past", 5], ["You ___ to bed very late.", "go", "past", 1], ["The lights ___ out.", "go", "past", 2], ["I ___ to Paris three times.", "be", "perf", 0], ["She ___ to Japan twice.", "be", "perf", 2], ["We ___ friends for years.", "be", "perf", 3], ["It ___ a long day.", "be", "perf", 2], ["They ___ married since 2010.", "be", "perf", 5], ["You ___ very helpful.", "be", "perf", 1], ["I ___ this car for ten years.", "have", "perf", 0], ["She ___ a cold all week.", "have", "perf", 2], ["We ___ a lot of rain this month.", "have", "perf", 3], ["They ___ three kids so far.", "have", "perf", 5], ["He ___ the same job since 2015.", "have", "perf", 2], ["I ___ my homework.", "do", "perf", 0], ["She ___ a great job.", "do", "perf", 2], ["We ___ everything we can.", "do", "perf", 3], ["They ___ the shopping already.", "do", "perf", 5], ["You ___ so much for me.", "do", "perf", 1], ["He ___ to the bank. He’ll be back soon.", "go", "perf", 2], ["They ___ home already.", "go", "perf", 5], ["We ___ to bed. Call tomorrow!", "go", "perf", 3], ["The milk ___ off.", "go", "perf", 2], ["Prices ___ up again.", "go", "perf", 5], ["I ___ home at six every day.", "get", "pres", 0], ["She ___ up at seven.", "get", "pres", 2], ["We ___ a lot of emails.", "get", "pres", 3], ["It ___ dark early in winter.", "get", "pres", 2], ["They ___ the bus to school.", "get", "pres", 5], ["He ___ angry very easily.", "get", "pres", 2], ["You ___ better every day.", "get", "pres", 1], ["You two ___ along well.", "get", "pres", 4], ["I ___ a letter yesterday.", "get", "past", 0], ["She ___ married in May.", "get", "past", 2], ["We ___ lost in the city.", "get", "past", 3], ["They ___ home very late.", "get", "past", 5], ["He ___ a new job last month.", "get", "past", 2], ["You ___ wet in the rain.", "get", "past", 1], ["I ___ a new phone.", "get", "perf", 0], ["She ___ a promotion.", "get", "perf", 2], ["It ___ cold in here.", "get", "perf", 2], ["We ___ some bad news.", "get", "perf", 3], ["They ___ tired of waiting.", "get", "perf", 5], ["I ___ a teacher.", "be", "pres", 0], ["You ___ my friend.", "be", "pres", 1], ["He ___ in the garden.", "be", "pres", 2], ["We ___ ready.", "be", "pres", 3], ["You and Luis ___ welcome here.", "be", "pres", 4], ["They ___ on holiday.", "be", "pres", 5], ["I ___ very nervous yesterday.", "be", "past", 0], ["You ___ at the party.", "be", "past", 1], ["He ___ in hospital last week.", "be", "past", 2], ["We ___ in a hurry.", "be", "past", 3], ["You both ___ great yesterday.", "be", "past", 4], ["They ___ in the kitchen.", "be", "past", 5], ["I ___ two sisters.", "have", "pres", 0], ["You ___ beautiful eyes.", "have", "pres", 1], ["She ___ a new bike.", "have", "pres", 2], ["We ___ a dog called Max.", "have", "pres", 3], ["They ___ a house by the sea.", "have", "pres", 5], ["I ___ a bad dream last night.", "have", "past", 0], ["He ___ a big lunch.", "have", "past", 2], ["They ___ a great holiday.", "have", "past", 5], ["I ___ the cooking at home.", "do", "pres", 0], ["He ___ the ironing.", "do", "pres", 2], ["We ___ exercise every day.", "do", "pres", 3], ["They ___ their homework together.", "do", "pres", 5], ["I ___ a lot of work yesterday.", "do", "past", 0], ["She ___ her best.", "do", "past", 2], ["We ___ a short course.", "do", "past", 3], ["They ___ nothing all day.", "do", "past", 5], ["I ___ never been to London.", "have", "pres", 0], ["She ___ just finished.", "have", "pres", 2], ["Where ___ you been?", "be", "perf", 1], ["___ she ever been abroad?", "have", "pres", 2], ["He ___ to the cinema last night.", "go", "past", 2], ["Where ___ she go?", "do", "pres", 2], ["___ you get my message?", "do", "past", 1], ["How ___ you get to work?", "do", "pres", 1], ["My son ___ to university now.", "go", "pres", 2], ["My parents ___ to Peru in 1990.", "go", "past", 5], ["It ___ late. Let’s go home.", "be", "pres", 2], ["The kids ___ bored.", "be", "pres", 5], ["My phone ___ broken. I need a new one.", "be", "pres", 2], ["I ___ my ticket! Let’s go.", "get", "perf", 0], ["Where ___ everybody gone?", "have", "pres", 2], ["The film ___ very long. (pasado)", "be", "past", 2], ["You ___ a good job. (do, pasado)", "do", "past", 1], ["We ___ there by taxi. (get, pasado)", "get", "past", 3], ["She ___ out every Friday.", "go", "pres", 2]]};
function vlsQs(k){return (VLS[k]||[]).map(function(x){return {s:x[0],v:VERBS.find(function(v){return v.inf===x[1]}),t:x[2],p:x[3]}}).filter(function(q){return q.v})}
// Fill the blank of a lesson sentence; capital letter when the blank starts it
function vFill(s,a){return s.replace('___',a).replace(/^./,function(c){return c.toUpperCase()})}
function startVerbs(){
  var ts=ui.vt==='mix'?['pres','past','perf']:[ui.vt];
  ui.vq={qs:vfPick(vfAll(vPool(),ts,[0,1,2,3,4,5]),10),i:0,score:0,res:null};
}
function vIrr(v){
  var b=vBase(v), reg3=b.replace(/(s|sh|ch|x|o|z)$/,'$1e').replace(/([^aeiou])y$/,'$1ie')+'s';
  var pres=v.pres.map(function(f,k){return k===2?f.split(' ')[0]!==reg3:f.split(' ')[0]!==b});
  if(b==='be') pres=[true,true,true,true,true,true];
  var past=!isRegPast(v), part=vPart(v);
  return {pres:pres,past:past,strong:part.split(' ')[0]!==regEd(b)&&part.split(' ')[0]!==b+b.slice(-1)+'ed',part:part};
}
function vNote(v){
  var x=vIrr(v), b=vBase(v), out=[];
  if(b==='be') out.push('Presente irregular: I am, you are, he / she / it is, we / they are.');
  else if(x.pres[2]&&!/(es|ies)$/.test(v.pres[2].split(' ')[0])) out.push('Presente irregular con he / she / it: '+v.pres[2]+'.');
  else if(/ies$/.test(v.pres[2].split(' ')[0])) out.push('Presente: con he / she / it la -y cambia a -ies: '+v.pres[2]+'.');
  else if(/es$/.test(v.pres[2].split(' ')[0])&&!/e$/.test(b)) out.push('Presente: con he / she / it agrega -es: '+v.pres[2]+'.');
  else out.push('Presente regular: con he / she / it agrega -s: '+v.pres[2]+'.');
  if(b==='be') out.push('Pasado: was (I, he, she, it) y were (you, we, they).');
  else out.push(x.past?'Pasado irregular: '+v.past+'. Igual para todas las personas.':'Pasado regular: + -ed → '+v.past+'. Igual para todas las personas.');
  out.push('Present perfect: have / has + '+x.part+(x.strong?' (participio irregular).':'.'));
  return out;
}
function learnTable(v){
  var P=pastForms(v),F=perfForms(v),x=vIrr(v);
  var h='<div class="vtw"><table class="vt"><thead><tr><th></th><th>Presente</th><th>Pasado</th><th>Perfect</th></tr></thead><tbody>';
  PERS.forEach(function(pp,k){
    var pr=pp.split('/')[0];
    function cell(f,irr){return '<td class="'+(irr?'vi':'')+'"><button class="vcell" data-a="vsay" data-t="'+esc(pr+' '+f)+'" aria-label="Escuchar '+esc(pr+' '+f)+'">'+esc(f)+'</button></td>'}
    h+='<tr><th>'+pp+'</th>'+cell(v.pres[k],x.pres[k])+cell(P[k],x.past)+cell(F[k],x.strong)+'</tr>';
  });
  return h+'</tbody></table><p class="vcap">Toca una forma para escucharla. Las formas <span class="vi">marcadas</span> son irregulares. Formas: <b>'+esc(v.inf+', '+v.past.split('|')[0]+(v.past.indexOf('|')>-1?' / were':'')+', '+x.part)+'</b></p></div>';
}
function vTable(v,q){
  var P=pastForms(v),F=perfForms(v);
  var h='<div class="vtw"><table class="vt"><thead><tr><th></th><th'+(q.t==='pres'?' class="on"':'')+'>Presente</th><th'+(q.t==='past'?' class="on"':'')+'>Pasado</th><th'+(q.t==='perf'?' class="on"':'')+'>Perfect</th></tr></thead><tbody>';
  PERS.forEach(function(pp,k){
    var pr=pp.split('/')[0];
    function cell(f){return '<td><button class="vcell" data-a="vsay" data-t="'+esc(pr+' '+f)+'" aria-label="Escuchar '+esc(pr+' '+f)+'">'+esc(f)+'</button></td>'}
    h+='<tr'+(k===q.p?' class="on"':'')+'><th>'+pp+'</th>'+cell(v.pres[k])+cell(P[k])+cell(F[k])+'</tr>';
  });
  return h+'</tbody></table><p class="vcap">Toca una forma para escucharla. Formas: <b>'+esc(v.inf+', '+v.past.split('|')[0]+', '+vPart(v))+'</b></p></div>';
}
function vlPool(){return vPool().filter(function(v){return !(S.vlearn&&S.vlearn[v.inf])})}
function vLesson(){
  var t=function(rows){return '<div class="vtw"><table class="vt"><tbody>'+rows.map(function(r){return '<tr><th>'+r[0]+'</th><td>'+r[1]+'</td><td>'+(r[2]||'')+'</td></tr>'}).join('')+'</tbody></table></div>'};
  var ex=function(s){return '<div class="exrow"><p class="ex">'+esc(s)+'</p><button class="icon" data-a="vsay" data-t="'+esc(s)+'" aria-label="Escuchar">'+ICON+'</button></div>'};
  var sub=function(x){return '<p class="sub" style="margin:6px 0 0">'+x+'</p>'}, rt=function(x){return '<p class="rt">'+x+'</p>'}, warn=function(x){return '<p class="warn">'+x+'</p>'};
  var SECS=[], SECLV=['A1','A1','A2','A2','A2','B1','A1'];
  var sec=function(title,body,open){SECS.push({k:SECS.length,lv:SECLV[SECS.length],t:title,b:body,o:open});return ''};
  var h='<div class="qtop"><button class="link exit" data-a="vlesson">✕ Cerrar</button></div><h2 class="st">Cómo funcionan los verbos en inglés</h2><p class="sub">Lecciones cortas, ordenadas por nivel. Abre una, lee los ejemplos y toca 🔊 para escucharlos.</p>';
  sec('Presente: la -s de he / she / it',sub('Buena noticia: en presente el verbo casi no cambia. Solo con <b>he, she, it</b> se agrega <b>-s</b>.')+
    t([['I / you / we / they','work','play, live'],['he / she / it','work<b>s</b>','plays, lives']])+
    rt('Ortografía')+t([['-s, -sh, -ch, -x, -o','+ es','watch → watches, go → goes'],['consonante + y','→ ies','study → studies'],['vocal + y','+ s','play → plays']])+
    warn('Negativo y pregunta con do / does, y el verbo vuelve a la forma base: She doesn’t work. Does he live here?')+ex('She works in a bank and he studies at home.'),true);
  sec('be, have y do: los tres verbos clave',sub('Son los más usados y los más irregulares. Además sirven de auxiliares para otros tiempos.')+
    t([['be','am / are / is','was / were'],['have','have / has','had'],['do','do / does','did']])+
    warn('Tener años y tener hambre van con be: I am 30. I am hungry.')+ex('I am tired, I have a cold and I don’t do sport.'));
  sec('Pasado regular: -ed',sub('Para acciones terminadas. Se agrega <b>-ed</b> y es igual para todas las personas.')+
    t([['casi todos','+ ed','work → worked'],['-e final','+ d','live → lived'],['consonante + y','→ ied','study → studied'],['vocal + consonante (corto)','se dobla','stop → stopped, plan → planned']])+
    warn('La -ed suena distinto: /t/ en worked, /d/ en played, /id/ en wanted.')+ex('I worked late yesterday and then I watched a film.'));
  sec('Pasado irregular',sub('Unos 100 verbos muy comunes no usan -ed. Hay que aprenderlos, pero no cambian según la persona.')+
    t([['go','went','I went, she went'],['eat','ate','we ate'],['buy','bought','they bought'],['see','saw','he saw'],['have','had','I had']])+
    warn('En negativo y pregunta se usa did y el verbo vuelve a la base: I didn’t go. Did you see it?')+ex('Last night we went out and ate pizza.'));
  sec('Present perfect: have + participio',sub('<b>have / has + participio</b>. Para experiencias (sin decir cuándo) y cosas recientes que importan ahora.')+
    t([['I / you / we / they','have seen','I’ve seen'],['he / she / it','has seen','she’s seen']])+
    sub('El participio de los regulares es igual al pasado (worked). Los irregulares tienen su propia forma (seen, gone, written).')+
    warn('Si dices cuándo (yesterday, in 2020, ago), usa past simple.')+ex('I have never been to London, but my sister has been there twice.'));
  sec('Irregulares: los patrones de las 3 formas',sub('Aprende las tres formas juntas, como una canción: write, wrote, written.')+
    t([['A A A','put, put, put','cut, cost, let, hit'],['A B B','buy, bought, bought','bring, think, teach, catch, find, keep'],['A B A','come, came, come','become, run'],['A B C','write, wrote, written','eat, see, take, give, speak, drive, fly']])+
    warn('En la lista de verbos cada tarjeta marca en color sus formas irregulares.')+ex('I write, I wrote, I have written.'));
  sec('Tablas completas: be, have, do',
    t([['I','am · was','have · had'],['you','are · were','have · had'],['he / she / it','is · was','has · had'],['we','are · were','have · had'],['they','are · were','have · had']])+
    t([['do','do / does','did · done'],['go','go / goes','went · gone'],['get','get / gets','got · got']])+
    warn('be es el único verbo con dos pasados: was y were.')+ex('Where were you? I was at home.'));
  var cur=ruleLevel(), ci=LV.indexOf(cur), n=0;
  LV.forEach(function(lv,i){
    var ss=SECS.filter(function(x){return x.lv===lv}), dk=VDRILL[lv];
    if(!ss.length&&!dk) return;
    h+=lvHead(lv,i,ci);
    var fx=ss.some(function(x){return x.k===ui.vlFocus});
    if(i>ci&&!fx&&!(ui.rshow&&ui.rshow[lv])){n+=ss.length;h+='<button class="btn ghost wide" data-a="rshow" data-v="'+lv+'">Ver igual las lecciones de '+lv+'</button>';return}
    ss.forEach(function(x){n++;var fo=x.k===ui.vlFocus;h+='<details class="rule a-none"'+(fo?' id="vlf"':'')+((ui.vlFocus==null?x.o&&i===ci:fo)?' open':'')+'><summary><span>'+n+' · '+x.t+'</span></summary><div class="rule-body">'+vlTr(x.b)+'<button class="btn wide" data-a="vlpr" data-v="'+x.k+'" style="margin-top:12px">Practicar esta lección</button></div></details>'});
    if(dk) h+=rcard(dk,true);
  });
  h+='<button class="btn wide" data-a="vlesson">Volver a los verbos</button>';
  return h;
}
function vLearnHome(){
  var p=vPool(), left=vlPool(), next=left.slice(0,5), done=p.length-left.length;
  var h='<div class="chips" role="group" aria-label="Grupo de verbos">'+VGROUPS.map(function(g){return '<button class="chip" data-a="vgroup" data-v="'+g[0]+'" aria-pressed="'+(ui.vg===g[0])+'">'+g[1]+'</button>'}).join('')+'</div>'+vpChips();
  h+='<button class="lessonbtn" data-a="vlesson"><b>Cómo funcionan los verbos en inglés</b><span>La -s del presente, be / have / do, pasado regular e irregular, present perfect y los patrones de los irregulares. Empieza aquí.</span></button>';
  h+='<div class="panel"><h2>Aprender verbos nuevos</h2><p class="sub">Estudia 5 verbos a la vez: significado, todas las formas con audio y un ejemplo. Luego una práctica corta solo con esos 5. '+done+' de '+p.length+' verbos estudiados aquí.</p>';
  if(next.length){
    h+='<p class="qlabel">Siguen</p><p class="vnext">'+next.map(function(v){return '<b>'+esc(v.inf)+'</b> <span>'+esc(v.en)+'</span>'}).join('<br>')+'</p>';
    h+='<button class="btn wide" data-a="vlstart">Estudiar estos 5 verbos</button>';
  } else {
    h+='<p class="sub">Ya estudiaste todos los verbos de este grupo. Mantenlos frescos en Practicar, o estudia 5 otra vez.</p><button class="btn wide" data-a="vlstart" data-r="1">Estudiar 5 otra vez</button>';
  }
  return h+'</div>';
}
function vStudy(){
  var L=ui.vl, v=L.vs[L.i], e=VEX[v.inf], grp=VGROUPS.find(function(g){return g[0]===v.g});
  var h='<div class="qtop"><button class="link exit" data-a="vlexit">✕ Salir</button></div><div class="prog"><i style="width:'+Math.round(L.i/L.vs.length*100)+'%"></i></div>';
  h+='<p class="qn">Verbo '+(L.i+1)+' de '+L.vs.length+' · '+esc(grp?grp[1]:'')+'</p>';
  h+='<div class="vhead"><div class="qprompt">to '+esc(v.inf)+'</div><button class="icon" data-a="vsay" data-t="'+esc('to '+v.inf)+'" aria-label="Escuchar">'+ICON+'</button></div><p class="ghint" style="margin-top:0">'+esc(v.en)+'</p>';
  if(e) h+='<div class="exrow" style="margin-top:0"><p class="ex">'+esc(e[0])+'</p><button class="icon" data-a="vsay" data-t="'+esc(e[0])+'" aria-label="Escuchar la frase">'+ICON+'</button></div><p class="exen">'+esc(e[1])+'</p>';
  h+=learnTable(v);
  h+='<ul class="vnote">'+vNote(v).map(function(n){return '<li>'+esc(n)+'</li>'}).join('')+'</ul>';
  h+='<div class="row">'+(L.i?'<button class="btn ghost" data-a="vlprev">Atrás</button>':'<span></span>')+(L.i+1<L.vs.length?'<button class="btn" data-a="vlnext">Siguiente verbo</button>':'<button class="btn" data-a="vlprac">Practicar estos 5</button>')+'</div>';
  return h;
}
// One practice per verb lesson: 10 typed forms that use exactly what that lesson explains
var VBIG=['be','have','do'];
function lessonQs(k){
  var low=VERBS.filter(function(v){return ['A1','A2'].indexOf(vLevel(v))>-1}), P6=[0,1,2,3,4,5];
  var plain=function(v){return VBIG.indexOf(v.inf)<0}, big=VERBS.filter(function(v){return VBIG.indexOf(v.inf)>-1});
  var c=k===0?vfAll(low.filter(plain),['pres'],P6)
    :k===1?vfAll(big,['pres','past'],P6)
    :k===2?vfTier(function(L){return vfAll(VERBS.filter(function(v){return L.indexOf(vLevel(v))>-1&&isRegPast(v)}),['past'],P6)})
    :k===3?vfTier(function(L){return vfAll(VERBS.filter(function(v){return L.indexOf(vLevel(v))>-1&&plain(v)&&!isRegPast(v)}),['past'],P6)})
    :k===4?vfAll(low,['perf'],[0,2,3,5])
    :k===5?vfAll(VERBS.filter(function(v){return !isRegPast(v)&&plain(v)}),['past','perf'],P6)
    :vfAll(VERBS.filter(function(v){return VBIG.indexOf(v.inf)>-1||['go','get'].indexOf(v.inf)>-1}),['pres','past','perf'],P6);
  return vfPick(c.concat(vlsQs(k)),10);
}
// Small translation after the first mention of each verb in a lesson (not inside the example sentences)
function vlTr(html){return html}
function startVlPractice(vs){
  var qs=[];
  vs.forEach(function(v){
    qs.push({v:v,t:'pres',p:Math.random()<.6?2:Math.floor(Math.random()*6)});
    qs.push(vCounts('past')?{v:v,t:Math.random()<0.6?'past':'perf',p:[0,2,3,5][Math.floor(Math.random()*4)]}:{v:v,t:'pres',p:[0,1,3,5][Math.floor(Math.random()*4)]});
  });
  ui.vq={qs:shuffle(qs),i:0,score:0,res:null,learn:vs};
}
function vVerbs(){
  var q=ui.vq, h='';
  if(ui.vlesson) return vLesson();
  if(!q){
    if(ui.vl) return vStudy();
    h+=subnav('vmode',ui.vmode,[['learn',tl('Learn')],['drill',tl('Practice')]]);
    h+=lvfBar();
    if(ui.vmode==='learn') return h+vLearnHome();
    var p=vPool(), m=p.filter(function(v){return vbox(v)>=3}).length;
    h+=tl('<div class="chips" role="group" aria-label="Verb group">')+VGROUPS.map(function(g){return '<button class="chip" data-a="vgroup" data-v="'+g[0]+'" aria-pressed="'+(ui.vg===g[0])+'">'+g[1]+'</button>'}).join('')+'</div>'+vpChips();
    h+=tl('<div class="panel"><h2>Verb forms</h2><p class="sub">You get a person, a verb and a tense, and you type the right form. ')+p.length+tl(' verbs here, ')+m+tl(' mastered (3 right answers in a row).</p>');
    h+='<div class="seg" role="group" aria-label="Tense">'+VTENSES.map(function(t){return '<button data-a="vtense" data-v="'+t[0]+'" aria-pressed="'+(ui.vt===t[0])+'">'+t[1]+'</button>'}).join('')+'</div>';
    if(!vCounts('past')&&ui.vt!=='pres') h+='<p class="note">'+tl('You are in A1: only the present counts toward mastering verbs. Past tenses count from A2, but you can practice them now.')+'</p>';
    h+=tl('<button class="btn wide" data-a="vstart">Start 10 questions</button></div>');
    h+='<p class="sub" style="margin-top:14px">Escribe solo el verbo (puedes incluir el pronombre). Para el present perfect incluye have o has, por ejemplo “has worked”.</p>';if(0)h+=tl('<p class="sub" style="margin-top:14px">Type just the verb (you can include the pronoun). For the perfect, include haben or sein, for example “hat gemacht”. Umlauts can be typed as ae, oe, ue and ß as ss.</p>');
    return h;
  }
  if(q.i>=q.qs.length){
    if(q.ch) return chDone(q);
    if(q.review) return doneReview(q.score,q.qs.length);
    if(q.learn&&q.score<passN(q.qs.length)) return '<div class="done"><h2>'+tl('Not learned yet')+'</h2><div class="score">'+q.score+'/'+q.qs.length+'</div><p class="sub">'+esc(needTxt('You need {n} of {m} to learn them. Study the 5 verbs again and retry.',q.qs.length))+'</p><button class="btn wide" data-a="vlstudy">'+tl('Study these 5 again')+'</button><button class="btn ghost wide" data-a="vexit">'+tl('Back to verbs')+'</button></div>';
    if(q.learn) return tl('<div class="done"><h2>5 verbs studied</h2><div class="score">')+q.score+'/'+q.qs.length+'</div><p class="sub">'+q.learn.map(function(v){return v.inf}).join(', ')+tl(' are now part of your Practice rounds.</p>')+(vlPool().length?tl('<button class="btn wide" data-a="vlstart">Next 5 verbs</button>'):'')+tl('<button class="btn ghost wide" data-a="vlstudy">Study these 5 again</button><button class="btn ghost wide" data-a="vexit">Back to verbs</button></div>');
    if(q.les!=null) return '<div class="done"><h2>'+tl('Lesson practice done')+'</h2><div class="score">'+q.score+'/'+q.qs.length+'</div><p class="sub">'+(q.score===q.qs.length?tl('Perfect run.'):q.score>=7?tl('Solid. Keep going.'):tl('Read the lesson again, then try once more.'))+'</p><button class="btn wide" data-a="vlpr" data-v="'+q.les+'">'+tl('Practice again')+'</button><button class="btn ghost wide" data-a="vlback" data-v="'+q.les+'">'+tl('Back to the lesson')+'</button></div>';
    return tl('<div class="done"><h2>Verbs done</h2><div class="score">')+q.score+'/'+q.qs.length+'</div><p class="sub">'+(q.score===q.qs.length?tl('Perfect run.'):q.score>=7?tl('Solid. Keep going.'):tl('Irregular verbs take time. Try again.'))+tl('</p><button class="btn wide" data-a="vstart">10 more</button><button class="btn ghost wide" data-a="vreset">Change settings</button></div>');
  }
  var c=q.qs[q.i], v=c.v, r=q.res, ans=vForm(v,c.t,c.p);
  h+=tl('<div class="qtop"><button class="link exit" data-a="vexit">✕ Exit</button></div>')+'<div class="prog"><i style="width:'+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Question ')+(q.i+1)+tl(' of ')+q.qs.length+' · '+TNAME[c.t]+'</p>';
  h+='<div class="vhead"><div class="qprompt"'+(c.s?' style="font-size:1.45rem;line-height:1.3"':'')+'>'+(c.s?esc(c.s):'<span class="vp">'+PERS[c.p]+'</span> '+esc(v.inf))+'</div><button class="icon" data-a="vsay" data-t="'+esc(v.inf)+tl('" aria-label="Pronounce ')+esc(v.inf)+'">'+ICON+'</button></div>';
  h+='<p class="ghint">'+(c.s?'to '+esc(v.inf)+' · '+esc(v.en):esc(v.en)+' · '+PERS_EN[c.p])+'</p>';
  if(!r){
    h+='<div class="bar"><input id="verb-in" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="'+PERS[c.p].split('/')[0]+tl(' …" aria-label="Verb form"><button class="btn small" data-a="vcheck">Check</button></div>');
    h+=tl('<button class="link" data-a="vskip">I don’t know</button>');
  } else {
    h+='<div class="gres '+(r.ok?'a-das':'a-bad')+'"><p><b>'+(r.ok?tl('Correct!'):(r.given?tl('Not quite. You wrote “')+esc(r.given)+'”.':tl('Here is the answer.')))+'</b></p>';
    var full=c.s?vFill(c.s,ans):PERS[c.p].split('/')[0]+' '+ans;
    h+='<div class="exrow"><p class="vans">'+(c.s?esc(vFill(c.s,'\u0001')).replace('\u0001','<b>'+esc(c.s.indexOf('___')?ans:vFill(ans,''))+'</b>'):PERS[c.p].split('/')[0]+' <b>'+esc(ans)+'</b>')+'</p><button class="icon" data-a="vsay" data-t="'+esc(full)+tl('" aria-label="Pronounce ')+esc(full)+'">'+ICON+'</button></div>'+(r.ok?'':'<p class="rhint">✎ '+esc(verbWhy(v,c.t))+'</p>'+ruleLink('vlgo',vLessonFor(v,c.t)))+'</div>'+vTable(v,c);
    h+='<button class="btn wide" data-a="vnext">'+(q.i+1>=q.qs.length?tl('See score'):tl('Next question'))+'</button>';
  }
  return h;
}
function doneReview(sc,n){
  var left=mistKeys().length;
  return planHit(['opp'])+tl('<div class="done"><h2>Review done</h2><div class="score">')+sc+'/'+n+'</div><p class="sub">'+(left?left+PL(left,' opportunity',' opportunities',' oportunidad',' oportunidades')+tl(' left. Each one leaves the list after you get it right ')+MIST_CLEAR+tl(' times in a row.'):tl('Your opportunities list is empty. Great work!'))+tl('</p><button class="btn wide" data-a="mopen">Back to my opportunities</button></div>');
}
function mistItem(k){
  var kind=k.split(':')[0], rest=k.slice(kind.length+1), m=S.mist[k];
  var label, type={mean:tl('Meaning'),art:tl('Article'),gap:tl('Fill the gap'),tr:tl('Translate'),verb:tl('Verb'),conv:tl('Conversation'),prod:tl('Write the word'),case:tl('Cases')}[kind];
  if(kind==='conv'){
    var ca=rest.split('|'), cc=convById(ca[0]), ct=cc&&cc.turns[+ca[1]];
    if(!ct) return null;
    label=ct.p+' → '+ct.m;
  } else if(kind==='verb'){
    var a=rest.split('|'), v=VERBS.find(function(x){return x.inf===a[0]});
    if(!v) return null;
    label=PERS[+a[2]].split('/')[0]+' '+vForm(v,a[1],+a[2])+' ('+v.inf+', '+{pres:'present',past:'past',perf:'perfect'}[a[1]]+')';
  } else if(kind==='case'){
    var cp=rest.split('|'), cw=byId(cp[0]); if(!cw||!CASE_T[+cp[1]]) return null;
    var cq=makeCase(cw,+cp[1]); label=cq.sent.replace('___',cq.ans);
  } else {
    var w=byId(rest); if(!w) return null;
    label=kind==='tr'?w.ex:(w.art?w.art+' ':'')+w.de+' = '+w.en;
  }
  return '<div class="w"><div class="wl"><b class="wde">'+esc(label)+'</b><span class="wen">'+type+tl(' · wrong ')+m.n+'×'+(m.ok?' · '+m.ok+tl(' right since'):'')+'</span></div></div>';
}
function vMist(){
  var h='';
  var nW=mistKeys('mean').length+mistKeys('art').length+mistKeys('gap').length+mistKeys('prod').length+mistKeys('case').length, nT=mistKeys('tr').length, nV=mistKeys('verb').length, nC=mistKeys('conv').length;
  h+=tl('<div class="panel"><h2>My opportunities</h2><p class="sub">Every wrong answer becomes an opportunity. Each right answer on one gives +5 XP, and when you get an item right ')+MIST_CLEAR+tl(' times in a row, you recover it (+10 XP more). Up to 15 items per round.</p>');
  if(!(nW+nT+nV+nC)) return h+tl('<p class="sub">No opportunities saved right now.</p></div>');
  h+='<div class="opts">'+
    '<button class="opt" data-a="mrev" data-v="words"'+(nW?'':' disabled')+tl('><b>Words</b> · ')+nW+tl(' <span class="exen">(meanings, articles, gaps, writing, cases)</span></button>')+
    '<button class="opt" data-a="mrev" data-v="tr"'+(nT?'':' disabled')+tl('><b>Sentences</b> · ')+nT+'</button>'+
    '<button class="opt" data-a="mrev" data-v="verbs"'+(nV?'':' disabled')+tl('><b>Verbs</b> · ')+nV+'</button>'+
    '<button class="opt" data-a="mrev" data-v="conv"'+(nC?'':' disabled')+tl('><b>Conversation replies</b> · ')+nC+'</button></div></div>';
  var keys=mistKeys().sort(function(a,b){return S.mist[b].n-S.mist[a].n});
  h+=tl('<h3 class="rt" style="margin:16px 0 4px">Most missed</h3>')+keys.slice(0,40).map(mistItem).filter(Boolean).join('');
  h+='<button class="btn ghost wide" data-a="mclear">'+(ui.confirmClear?tl('Tap again to clear the list'):tl('Clear the list'))+'</button>';
  return h;
}
function mistBar(){
  var n=mistKeys().length;
  if(!n||ui.tab==='mist') return '';
  var busy=(ui.tab==='quiz'&&ui.quiz&&ui.quiz.i<ui.quiz.qs.length)||(ui.tab==='translate'&&ui.tr&&ui.tr.i<ui.tr.qs.length)||(ui.tab==='verbs'&&ui.vq&&ui.vq.i<ui.vq.qs.length)||(ui.tab==='conv'&&ui.cv&&ui.cv.i<ui.cv.items.length);
  if(busy) return '';
  return tl('<button class="mbar" data-a="mopen"><span>My opportunities</span><b>')+n+tl(' to review</b></button>');
}
function listHtml(){
  var t=nfold(ui.search.trim());
  var ws=allWords().filter(function(w){
    return !t||nfold(w.de+' '+w.en+' '+w.cat+' '+catL(w.cat)).indexOf(t)>-1;
  });
  if(!ws.length) return tl('<p class="empty">No words match your search.</p>');
  return ws.map(function(w){
    var st=isMastered(w.id)?tl('<span class="kst m" title="Mastered">★<span class="kt"> mastered</span></span>'):isRecognized(w.id)?tl('<span class="kst r" title="Recognized">✓<span class="kt"> recognized</span></span>'):'';
    var custom=String(w.id).charAt(0)==='c';
    return '<div class="w '+ac(w.art)+'"><div class="wl"><b class="wde">'+(w.art?'<span class="art">'+w.art+'</span> ':'')+esc(w.de)+'</b><span class="wen">'+esc(w.en)+(plText(w)?' · '+esc(plText(w)):'')+'</span>'+ruleHtml(w)+'</div>'+
      '<div class="wr">'+st+
      (custom?'<button class="del" data-a="del" data-id="'+w.id+'">'+(ui.confirmDel===w.id?tl('Sure?'):tl('Delete'))+'</button>':'')+
      '<button class="icon" data-a="say" data-id="'+w.id+tl('" aria-label="Pronounce ')+esc(w.de)+'">'+ICON+'</button></div></div>';
  }).join('');
}
function vWords(){
  var h=tl('<div class="bar"><input id="q" type="search" placeholder="Search words" value="')+esc(ui.search)+tl('" aria-label="Search words"><button class="btn small" data-a="addt">')+(ui.adding?tl('Close'):tl('Add word'))+'</button></div>';
  if(ui.adding){
    h+='<div class="form"><input type="hidden" id="f-art" value="">'+
    tl('<label>German word<input id="f-de" autocomplete="off" autocapitalize="none"></label>')+
    tl('<label>Significado en español<input id="f-en" autocomplete="off"></label>')+
    tl('<label>Example sentence (optional)<input id="f-ex" autocomplete="off"></label>')+
    tl('<label>Category<select id="f-cat">')+CATS.map(function(c){return '<option value="'+c+'">'+esc(catL(c))+'</option>'}).join('')+'</select></label>'+
    tl('<button class="btn" data-a="addsave">Save word</button>')+(ui.err?'<p class="note">'+esc(ui.err)+'</p>':'')+'</div>';
  }
  return h+'<div id="list">'+listHtml()+'</div>';
}

function exChips(s){return s.split(', ').map(function(x){return '<span class="chip-ex">'+esc(x)+'</span>'}).join('')}
var _cmp=null;
function ruleFor(w){return null}
function ruleHtml(w){return ''}
function ruleLink(a,v,f){return '<button class="link rlink" data-a="'+a+'"'+(v!=null?' data-v="'+v+'"':'')+(f?' data-f="'+f+'"':'')+'>'+tl('See the rule →')+'</button>'}
// Which verb lesson explains a form (index in lesson order: 0 present -s, 1 be/have/do, 2 regular past, 3 irregular past, 4 present perfect)
function vLessonFor(v,t){if(t==='past')return isRegPast(v)?2:3;if(t==='perf')return 4;return VBIG.indexOf(v.inf)>-1?1:0}
function verbWhy(v,t){var n=vNote(v);return t==='pres'?n[0]:t==='past'?n[1]:n[2]}
function vDrill(){
  var q=ui.dr, h='';
  if(q.i>=q.qs.length) return '<div class="done"><h2>¡Listo! '+q.ok+' de '+q.qs.length+' correctas.</h2><p class="sub">'+(q.ok>=RPASS?'Aprobada. Cuenta para tu meta de '+DRILLS[q.k].lv+'.':'Necesitas 8 de 10 para aprobar. Vuelve a intentarlo cuando quieras.')+'</p><button class="btn wide" data-a="drgo" data-v="'+q.k+'">Practicar otra vez</button><button class="btn ghost wide" data-a="drx" style="margin-top:8px">Volver a las reglas</button></div>';
  var c=q.qs[q.i];
  h+='<div class="qtop"><button class="link exit" data-a="drx">✕ Salir</button></div><div class="prog"><i style="width:'+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+='<p class="qn">'+esc(DRILLS[q.k].t)+' · '+(q.i+1)+' de '+q.qs.length+'</p><div class="qprompt" style="margin:6px 0 14px">'+esc(q.picked===null?c.q:c.q.replace('___',c.ans==='–'?'':c.ans).replace(/\s+/g,' '))+'</div><div class="opts">';
  c.opts.forEach(function(o){var cls='opt';if(q.picked!==null){if(o===c.ans)cls+=' ok';else if(o===q.picked)cls+=' bad'}h+='<button class="'+cls+'" data-a="drpick" data-v="'+esc(o)+'"'+(q.picked!==null?' disabled':'')+'>'+esc(o==='–'?'– (nada)':o)+'</button>'});
  h+='</div>';
  if(q.picked!==null) h+=fbk(q.picked===c.ans,c.ans==='–'?'sin artículo':c.ans)+'<p class="sub" style="margin:12px 0">'+esc(c.why)+'</p>'+(q.picked!==c.ans&&ruleOf(q.k)?'<div style="margin-bottom:12px">'+ruleBox(ruleOf(q.k),false)+'</div>':'')+'<button class="btn wide" data-a="drnext">Siguiente</button>';
  return h;
}
// ---- English grammar rules, explained in Spanish, ordered by level. Each one can have a practice (DRILLS key). ----
function rP(x){return '<p class="sub" style="margin:6px 0 0">'+x+'</p>'}
function rT(x){return '<p class="rt">'+x+'</p>'}
function rW(x){return '<p class="warn">'+x+'</p>'}
function rX(s){return '<div class="exs">'+exChips(s)+'</div>'}
function rS(s){return '<div class="exrow"><p class="ex">'+esc(s)+'</p><button class="icon" data-a="vsay" data-t="'+esc(s)+'" aria-label="Escuchar">'+ICON+'</button></div>'}
function rTab(rows,head){return '<div class="vtw"><table class="vt wrap">'+(head?'<thead><tr>'+head.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead>':'')+'<tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c,i){return i?'<td>'+c+'</td>':'<th>'+c+'</th>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
var EN_RULES=[
 {id:'art',lv:'A1',dr:'art',t:'Artículos · a, an, the',b:function(){return rP('<b>a / an</b> = un, una (algo nuevo, uno cualquiera). <b>the</b> = el, la, los, las (algo concreto que ya conocemos). En inglés no hay género: siempre <b>the</b>.')+
  rTab([['a','antes de <b>sonido</b> de consonante','a car, a university, a one-way ticket'],['an','antes de <b>sonido</b> de vocal','an apple, an hour, an email'],['the','algo concreto o único','the sun, the car (el que ya mencionamos)']])+
  rW('Lo que cuenta es el sonido, no la letra: <b>an hour</b> (la h no suena), <b>a university</b> (suena “yu”).')+
  rT('Sin artículo')+rP('Con cosas en general, idiomas, deportes y comidas del día: I like coffee. I speak English. We have lunch at one.')+
  rT('Con profesiones sí va a / an')+rX('I am a teacher., She is an engineer.')+rS('I have a dog and a cat. The dog is very old.')}},
 {id:'be',lv:'A1',dr:'be',t:'El verbo to be · am, is, are',b:function(){return rP('<b>to be</b> significa ser <b>y</b> estar. Es el verbo más importante del inglés.')+
  rTab([['I','am','I’m'],['you','are','you’re'],['he / she / it','is','he’s, she’s, it’s'],['we','are','we’re'],['they','are','they’re']],['','forma','corta'])+
  rT('Negativo: agrega not')+rX('I’m not tired., She isn’t here., They aren’t at home.')+
  rT('Pregunta: cambia el orden')+rX('Are you ready?, Is he your brother?, Where is the station?')+
  rW('La edad y el hambre van con to be: I <b>am</b> 30 (tengo 30 años). I <b>am</b> hungry (tengo hambre). Nunca “I have 30 years”.')+rS('Are you from Chile? Yes, I am.')}},
 {id:'pres',lv:'A1',dr:'pres',t:'Present simple · rutinas y hechos',b:function(){return rP('Para hábitos, rutinas y cosas que siempre son verdad. El verbo no cambia, <b>excepto con he / she / it: agrega -s</b>.')+
  rTab([['I / you / we / they','work','I work in an office.'],['he / she / it','work<b>s</b>','She works in a bank.']])+
  rT('Ortografía de la -s')+rTab([['-s, -sh, -ch, -x, -o','+ es','watches, goes, does, fixes'],['consonante + y','y → ies','study → studies'],['vocal + y','+ s','play → plays'],['have','irregular','he <b>has</b>']])+
  rT('Negativo y pregunta con do / does')+rX('I don’t like coffee., He doesn’t work here., Do you live here?, Does she speak English?')+
  rW('Con does / doesn’t el verbo vuelve a la forma base: She doesn’t <b>work</b> (no “works”). Does he <b>live</b> here?')+
  rT('Adverbios de frecuencia: antes del verbo, pero después de be')+rX('I always get up early., She never eats meat., He is often late.')+rS('My brother lives in London. He doesn’t like the weather.')}},
 {id:'plural',lv:'A1',dr:'plural',t:'Plurales · cars, buses, children',b:function(){return rP('La mayoría de los sustantivos agregan <b>-s</b>.')+
  rTab([['casi todos','+ s','car → cars, book → books'],['-s, -sh, -ch, -x','+ es','bus → buses, watch → watches'],['consonante + y','y → ies','city → cities, baby → babies'],['-f / -fe','→ ves','knife → knives, wife → wives']])+
  rT('Irregulares: hay que aprenderlos')+rX('man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice')+
  rW('Los adjetivos nunca van en plural: two <b>big</b> houses (no “bigs”). Y van antes del sustantivo.')+rS('I have two children and three cats.')}},
 {id:'pron',lv:'A1',dr:'pron',t:'Pronombres y posesivos · I, me, my, mine',b:function(){return rTab([['I','me','my','mine'],['you','you','your','yours'],['he','him','his','his'],['she','her','her','hers'],['it','it','its','–'],['we','us','our','ours'],['they','them','their','theirs']],['sujeto','objeto','+ sustantivo','solo'])+
  rX('I love her., She loves me., This is my car., This car is mine.')+
  rW('<b>his</b> = de él, <b>her</b> = de ella. En español “su” sirve para todo; en inglés depende de quién tiene la cosa: Anna and <b>her</b> brother. Tom and <b>his</b> sister.')+
  rT('El genitivo ’s: de quién es')+rX('Anna’s car, my parents’ house, the children’s toys')+
  rW('<b>it’s</b> = it is. <b>its</b> = su (de una cosa o animal). The dog wants its food.')}},
 {id:'there',lv:'A1',dr:'there',t:'There is / there are · some, any',b:function(){return rP('Para decir que algo <b>hay</b> o existe.')+
  rTab([['singular','There is (There’s)','There is a bank near here.'],['plural','There are','There are two parks.'],['negativo','There isn’t / aren’t','There aren’t any shops.'],['pregunta','Is there / Are there…?','Is there a pharmacy?']])+
  rT('some y any')+rP('<b>some</b> en frases afirmativas. <b>any</b> en negativas y preguntas.')+rX('There is some milk., There isn’t any milk., Are there any eggs?')+
  rW('Al ofrecer o pedir algo se usa some en la pregunta: Would you like <b>some</b> coffee?')}},
 {id:'prept',lv:'A1',dr:'prept',t:'Preposiciones de tiempo · at, on, in',b:function(){return rTab([['at','horas y momentos','at 7 o’clock, at night, at the weekend'],['on','días y fechas','on Monday, on 5 May, on my birthday'],['in','meses, años, estaciones, partes del día','in July, in 2026, in summer, in the morning']])+
  rW('Truco: de lo pequeño a lo grande: <b>at</b> (punto) → <b>on</b> (día) → <b>in</b> (periodo largo).')+
  rT('Sin preposición')+rX('next week, last year, this morning, every day, tomorrow')+rS('The meeting is on Monday at ten in the morning.')}},
 {id:'time',lv:'A1',dr:'time',t:'La hora · What time is it?',b:function(){return rTab([['3:00','three o’clock'],['3:05','five past three'],['3:15','(a) quarter past three'],['3:30','half past three'],['3:45','(a) quarter to four'],['3:50','ten to four']])+
  rP('También se puede decir los números tal cual: 3:15 = three fifteen, 3:45 = three forty-five.')+
  rW('<b>half past three</b> = 3:30 (no 2:30 ni 4:30). <b>past</b> = después de, <b>to</b> = antes de.')+
  rT('a.m. y p.m.')+rP('a.m. = de medianoche a mediodía. p.m. = de mediodía a medianoche. 8 p.m. = 20:00.')+rS('What time is it? It’s half past seven.')}},
 {id:'can',lv:'A1',dr:'can',t:'can / can’t · poder, saber hacer',b:function(){return rP('<b>can</b> + verbo base, igual para todas las personas. Sirve para habilidad, posibilidad y permiso.')+
  rX('I can swim., She can’t drive., Can you help me?, Can I open the window?')+
  rW('Nunca “to” después de can, y nunca -s: She <b>can speak</b> English (no “cans speak” ni “can to speak”).')+rS('Can you speak slowly, please?')}},
 {id:'cont',lv:'A2',dr:'cont',t:'Present continuous · lo que pasa ahora',b:function(){return rP('<b>am / is / are + verbo-ing</b>. Para lo que está pasando ahora o planes cercanos ya decididos.')+
  rX('I’m working now., She is cooking dinner., They aren’t listening., What are you doing?')+
  rT('Simple o continuous')+rTab([['present simple','rutina, siempre','I work from home on Fridays.'],['present continuous','ahora, temporal','I’m working from home today.']])+
  rT('Ortografía de -ing')+rTab([['casi todos','+ ing','work → working'],['-e final','se va la e','make → making'],['1 vocal + 1 consonante','se dobla','run → running, swim → swimming'],['-ie','→ ying','lie → lying']])+
  rW('Verbos de estado casi nunca van en -ing: like, love, want, need, know, understand. I <b>want</b> a coffee (no “I’m wanting”).')+rS('Look! It’s raining.')}},
 {id:'past',lv:'A2',dr:'past',t:'Past simple · ayer, la semana pasada',b:function(){return rP('Acciones terminadas en el pasado. <b>Igual para todas las personas.</b>')+
  rTab([['regulares','+ ed','work → worked, live → lived'],['consonante + y','y → ied','study → studied'],['1 vocal + 1 consonante','se dobla','stop → stopped, plan → planned'],['irregulares','de memoria','go → went, eat → ate, buy → bought']])+
  rT('Negativo y pregunta con did')+rX('I didn’t go., Did you see it?, What did she say?')+
  rW('Con did / didn’t el verbo vuelve a la forma base: I didn’t <b>go</b> (no “didn’t went”). Did you <b>buy</b> it?')+
  rT('to be en pasado: was / were')+rX('I was tired., You were late., It wasn’t easy., Were they at home?')+
  rT('Palabras de pasado')+rX('yesterday, last week, two days ago, in 2020')+rS('Yesterday I went to the cinema and watched a great film.')}},
 {id:'count',lv:'A2',dr:'count',t:'Contables e incontables · much, many, a lot of',b:function(){return rP('<b>Contables</b>: se pueden contar (one apple, two apples). <b>Incontables</b>: no tienen plural (water, money, information, advice, bread).')+
  rTab([['many','contables, en negativas y preguntas','How many eggs? Not many.'],['much','incontables, en negativas y preguntas','How much money? Not much.'],['a lot of','ambos, sobre todo en afirmativas','a lot of friends, a lot of time'],['a few / a little','un poco (contable / incontable)','a few minutes, a little sugar']])+
  rW('Incontables en inglés que en español sí se cuentan: information, advice, news, furniture, luggage. Some information (no “informations”).')+rS('How much is it? How many people are coming?')}},
 {id:'comp',lv:'A2',dr:'comp',t:'Comparativos y superlativos · bigger, the biggest',b:function(){return rTab([['corto (1 sílaba)','+ er / the + est','cheap → cheaper → the cheapest'],['termina en -y','-ier / -iest','easy → easier → the easiest'],['vocal + consonante','se dobla','big → bigger → the biggest'],['largo (2+ sílabas)','more / the most','expensive → more expensive → the most expensive']])+
  rT('Irregulares')+rX('good → better → the best, bad → worse → the worst, far → further → the furthest')+
  rT('Comparar: than. Igualdad: as … as')+rX('London is bigger than Santiago., My English is better than last year., She is as tall as me.')+
  rW('Nunca “more bigger”: o es -er o es more, no los dos.')+rS('This is the best coffee in the city.')}},
 {id:'fut',lv:'A2',dr:'fut',t:'Futuro · going to y will',b:function(){return rTab([['going to','planes ya decididos; algo que se ve venir','I’m going to visit my parents. Look at the clouds, it’s going to rain.'],['will','decisiones en el momento, promesas, predicciones','I’ll help you. I think it will be sunny.'],['present continuous','citas y planes con hora fija','I’m meeting Tom at six.']])+
  rT('Formas')+rX('I’m going to study., I’ll call you., I won’t forget., Will you come?')+
  rW('<b>won’t</b> = will not. Después de will el verbo va en base: She will <b>come</b> (no “will comes”).')}},
 {id:'modal',lv:'A2',dr:'modal',t:'Obligación y consejos · must, have to, should',b:function(){return rTab([['have to','obligación (reglas, trabajo)','I have to work on Saturday. She has to wear a uniform.'],['must','obligación fuerte, sobre todo escrita o personal','You must wear a seatbelt.'],['don’t have to','no es necesario','You don’t have to come.'],['mustn’t','está prohibido','You mustn’t smoke here.'],['should','consejo','You should see a doctor.']])+
  rW('Ojo: <b>don’t have to</b> (no hace falta) y <b>mustn’t</b> (prohibido) son muy distintos.')+
  rW('have to cambia con he/she: she <b>has</b> to. must y should nunca cambian y van sin “to”.')+rS('You should drink more water.')}},
 {id:'prepp',lv:'A2',dr:'prepp',t:'Preposiciones de lugar · in, on, at',b:function(){return rTab([['in','dentro; ciudades y países','in the box, in London, in Chile'],['on','sobre una superficie; calles','on the table, on the wall, on Main Street'],['at','un punto, una dirección o un lugar de actividad','at home, at work, at the station, at 25 Oak Street']])+
  rT('Otras')+rX('under the bed, next to the bank, between the café and the shop, in front of the hotel, behind the door, opposite the park')+
  rW('at home, at work, at school (sin the). Pero in the office, in the kitchen.')}},
 {id:'pperf',lv:'A2',dr:'pperf',t:'Present perfect · have done',b:function(){return rP('<b>have / has + participio</b>. Experiencias de la vida (sin decir cuándo) y cosas del pasado que importan ahora.')+
  rX('I have been to London., She has never eaten sushi., Have you ever seen snow?, I have already finished., Has he called yet?')+
  rT('Present perfect o past simple')+rTab([['present perfect','sin momento exacto','I have visited Paris.'],['past simple','con momento terminado','I visited Paris in 2019.']])+
  rW('Con yesterday, last week, in 2019, ago → siempre past simple. “I have seen him yesterday” está mal.')+
  rT('for y since')+rX('I have lived here for two years., I have lived here since 2024.')}},
 {id:'pastc',lv:'B1',dr:'pastc',t:'Past continuous · was doing',b:function(){return rP('<b>was / were + verbo-ing</b>. Una acción que estaba en curso en un momento del pasado, muchas veces interrumpida por otra (en past simple).')+
  rX('I was working at nine., They were watching TV., What were you doing?')+
  rT('when y while')+rTab([['when + past simple','la acción corta que interrumpe','I was cooking when the phone rang.'],['while + past continuous','la acción larga de fondo','While I was cooking, the phone rang.']])+
  rW('Igual que en el presente, los verbos de estado no van en -ing: I <b>knew</b> the answer (no “was knowing”).')+rS('I was walking home when it started to rain.')}},
 {id:'usedto',lv:'B1',dr:'usedto',t:'used to · lo que hacías antes',b:function(){return rP('<b>used to + verbo base</b> = solía. Hábitos o situaciones del pasado que ya no son así.')+
  rX('I used to smoke., She used to live in Lima., There used to be a cinema here.')+
  rT('Negativo y pregunta: use, sin d')+rX('I didn’t use to like coffee., Did you use to play football?')+
  rT('No confundir')+rTab([['used to do','solía (pasado)','I used to work at night.'],['be used to doing','estar acostumbrado a','I’m used to working at night.'],['get used to doing','acostumbrarse a','I’m getting used to the cold.']])+
  rW('Para el presente no existe “use to”: se dice <b>usually</b>. I usually get up at seven.')+rS('When I was a child, I used to spend the summer at my grandparents’ house.')}},
 {id:'cond1',lv:'B1',dr:'cond1',t:'Condicionales 0 y 1 · if it rains, …',b:function(){return rTab([['cero','if + presente, presente','verdades generales','If you heat water to 100 °C, it boils.'],['primero','if + presente, will + verbo','algo posible en el futuro','If it rains, we will stay at home.']],['tipo','forma','uso','ejemplo'])+
  rW('Después de <b>if</b> no va will: If it <b>rains</b> (no “if it will rain”). Lo mismo con when, as soon as, before, after, unless.')+
  rT('unless = if … not')+rX('We’ll miss the train unless we hurry., I’ll call you when I arrive., As soon as I finish, I’ll send it.')+rS('If you send me the file, I’ll check it today.')}},
 {id:'cond2',lv:'B1',dr:'cond2',t:'Segundo condicional · if I had, I would',b:function(){return rP('<b>if + past simple, would + verbo</b>. Situaciones imaginarias o poco probables en el presente o el futuro.')+
  rX('If I had more time, I would travel more., If I were you, I would take the job., What would you do if you won the lottery?')+
  rW('Con to be se usa <b>were</b> para todas las personas, sobre todo en “If I were you” (si yo fuera tú).')+
  rT('Primero o segundo')+rTab([['primero','real, posible','If I get the job, I’ll move to London.'],['segundo','imaginario, poco probable','If I got the job, I’d move to London.']])+rS('If I lived near the sea, I would swim every day.')}},
 {id:'passive',lv:'B1',dr:'passive',t:'La voz pasiva · is made, was built',b:function(){return rP('<b>be + participio</b>. Cuando importa más la acción o el objeto que quién lo hace. Quien lo hace va con <b>by</b>.')+
  rTab([['presente','am / is / are + participio','English is spoken here.'],['pasado','was / were + participio','The bridge was built in 1890.'],['present perfect','has / have been + participio','The report has been sent.'],['futuro','will be + participio','The results will be published tomorrow.'],['con modal','can / must be + participio','It must be done today.']])+
  rW('El verbo be cambia de tiempo; el participio no cambia nunca.')+rS('The data was collected by our team last year.')}},
 {id:'rel',lv:'B1',dr:'rel',t:'Oraciones de relativo · who, which, where',b:function(){return rTab([['who','personas','The woman who called is my boss.'],['which','cosas, animales','The laptop which I bought is fast.'],['that','personas o cosas (informal)','The film that we saw was great.'],['where','lugares','This is the café where we met.'],['whose','de quien, cuyo','The man whose car was stolen called the police.']])+
  rW('Si el relativo es el objeto, se puede omitir: The book (that) I read. Si es el sujeto, no: The man <b>who</b> lives next door.')+
  rT('Con comas: información extra')+rX('My brother, who lives in Madrid, is a doctor.')+rP('Con comas no se puede usar that.')}},
 {id:'ger',lv:'B1',dr:'ger',t:'Gerundio o infinitivo · doing o to do',b:function(){return rTab([['verbo + -ing','enjoy, finish, avoid, mind, suggest, keep, consider','I enjoy reading.'],['verbo + to','want, decide, hope, plan, agree, need, promise, manage','I decided to stay.'],['preposición + -ing','after, before, without, interested in, good at','She is good at cooking.'],['-ing como sujeto','la acción como cosa','Swimming is good for you.']])+
  rT('Cambian de significado')+rTab([['stop doing','dejar de hacer','I stopped smoking.'],['stop to do','detenerse para hacer','I stopped to buy water.'],['remember doing','recordar algo pasado','I remember meeting her.'],['remember to do','acordarse de hacer','Remember to call her.']])+
  rW('Después de una preposición siempre -ing: I’m looking forward to <b>seeing</b> you (aquí to es preposición).')}},
 {id:'ppc',lv:'B1',dr:'ppc',t:'Present perfect continuous · have been doing',b:function(){return rP('<b>have / has been + verbo-ing</b>. Algo que empezó en el pasado y sigue ahora, poniendo énfasis en la duración.')+
  rX('I have been learning English for two years., She has been working all day., How long have you been waiting?')+
  rT('Perfect simple o continuous')+rTab([['simple','resultado, cuánto','I have written three emails.'],['continuous','duración, actividad','I have been writing emails all morning.']])+
  rW('Español: “llevo dos años aprendiendo” = I <b>have been learning</b> for two years (no “I am learning since two years”).')+rS('It has been raining since this morning.')}},
 {id:'pastp',lv:'B2',dr:'pastp',t:'Past perfect · had done',b:function(){return rP('<b>had + participio</b>. Algo que pasó <b>antes</b> de otro momento del pasado. Es el “pasado del pasado”.')+
  rX('When I arrived, the film had started., She had never seen snow before that trip., I didn’t go because I had already seen it.')+
  rT('Con by the time, before, after, already')+rX('By the time we got there, everyone had left.')+
  rW('Si el orden ya es claro (after, before) muchas veces basta el past simple. Pero cambia el sentido: When I arrived, she <b>left</b> (se fue al llegar yo) / she <b>had left</b> (ya se había ido).')+
  rT('Past perfect continuous')+rX('I had been waiting for an hour when the bus came.')}},
 {id:'reported',lv:'B2',dr:'reported',t:'Estilo indirecto · she said that…',b:function(){return rP('Al contar lo que otra persona dijo, el verbo suele retroceder un tiempo.')+
  rTab([['“I am tired.”','is / am → was','She said she was tired.'],['“I work here.”','presente → pasado','He said he worked there.'],['“I will call.”','will → would','She said she would call.'],['“I have finished.”','have done → had done','He said he had finished.'],['“I saw it.”','pasado → had + participio','She said she had seen it.'],['“I can help.”','can → could','He said he could help.']])+
  rT('say o tell')+rX('She said (that) she was busy., She told me (that) she was busy.')+rW('<b>tell</b> siempre lleva a quién: told <b>me</b>. <b>say</b> no: said to me.')+
  rT('Preguntas: orden normal, sin do')+rX('He asked where I lived., She asked if I was ready.')}},
 {id:'cond3',lv:'B2',dr:'cond3',t:'Tercer condicional · if I had known',b:function(){return rP('<b>if + had + participio, would have + participio</b>. Para imaginar un pasado distinto que ya no se puede cambiar.')+
  rX('If I had known, I would have told you., If we had left earlier, we wouldn’t have missed the flight.')+
  rT('Mixto: pasado distinto, presente distinto')+rX('If I had studied medicine, I would be a doctor now.')+
  rW('No hay would en la parte con if: If I <b>had</b> known (no “if I would have known”). En la conversación suena “I’d have”.')+rS('If you had asked me, I would have helped you.')}},
 {id:'deduc',lv:'B2',dr:'deduc',t:'Deducción · must, might, can’t',b:function(){return rTab([['must','estoy seguro de que sí','He must be tired. He worked all night.'],['might / may / could','es posible','She might be in a meeting.'],['can’t','estoy seguro de que no','That can’t be true!']])+
  rT('En pasado: modal + have + participio')+rX('She must have forgotten., They might have missed the bus., He can’t have seen us.')+
  rW('Lo contrario de must (deducción) es <b>can’t</b>, no mustn’t: It can’t be him; he is in Chile.')+
  rT('should have: crítica o arrepentimiento')+rX('I should have saved the file., You shouldn’t have said that.')}},
 {id:'wish',lv:'B2',dr:'wish',t:'wish / if only · ojalá',b:function(){return rTab([['wish + past simple','deseo sobre el presente','I wish I had more time. I wish I were taller.'],['wish + past perfect','arrepentimiento del pasado','I wish I had studied harder.'],['wish + would','queja, quieres que otro cambie','I wish you would stop talking.']])+
  rW('El verbo va “un tiempo atrás”, igual que en el segundo y tercer condicional. I wish I <b>knew</b> (ahora). I wish I <b>had known</b> (antes).')+
  rT('if only: más intenso')+rX('If only I had listened to you!')}},
 {id:'link',lv:'B2',dr:'link',t:'Conectores · although, despite, however',b:function(){return rTab([['although / even though + frase','aunque','Although it was late, we kept working.'],['despite / in spite of + sustantivo o -ing','a pesar de','Despite the rain, we went out. Despite being tired, she came.'],['however','sin embargo (nueva frase)','The plan is good. However, it is expensive.'],['so / therefore','así que / por lo tanto','It was late, so we left.'],['in order to / so that','para / para que','I left early in order to catch the bus.']])+
  rW('Nunca “despite of”: es <b>despite</b> o <b>in spite of</b>. Y después de despite no va una frase con verbo conjugado: despite <b>the fact that</b> it rained.')}},
 {id:'ff',lv:'B1',dr:'ff',t:'Falsos amigos · actually, embarrassed, assist',b:function(){return rP('Palabras que se parecen al español pero significan otra cosa. Son errores muy típicos de hispanohablantes.')+
  rTab([['actually','en realidad','actualmente = currently'],['embarrassed','avergonzado','embarazada = pregnant'],['assist','ayudar','asistir = attend'],['realise','darse cuenta','realizar = carry out'],['sensible','sensato','sensible = sensitive'],['eventually','al final','eventualmente = possibly'],['library','biblioteca','librería = bookshop'],['support','apoyar','soportar = stand / bear'],['career','carrera profesional','carrera universitaria = degree'],['exit','salida','éxito = success'],['discussion','conversación, debate','discusión (pelea) = argument'],['constipated','estreñido','resfriado = have a cold']],['inglés','significa','lo que tú quieres decir'])+
  rW('“I am embarrassed” = me da vergüenza. Si dices “I’m embarrassed” queriendo decir embarazada… se van a reír.')+rS('Actually, I’m currently looking for a new job.')}},
 {id:'phr',lv:'C1',dr:'phr',t:'Phrasal verbs · separables o no',b:function(){return rP('Verbo + partícula (up, out, off, on…) con un significado nuevo. Son muy comunes al hablar; en textos formales se usa a menudo un verbo latino: look into = investigate, put off = postpone.')+
  rTab([['separables','el objeto puede ir en medio','turn the music down / turn down the music'],['con pronombre','el pronombre va SIEMPRE en medio','turn it down (no “turn down it”)'],['inseparables','el objeto va después','look into the problem, come across a photo'],['de tres palabras','no se separan','look forward to, get on with, put up with']])+
  rW('Con pronombre en un separable: pick <b>it</b> up, call <b>them</b> back, sort <b>it</b> out.')+
  rT('Mismo verbo, distinto sentido')+rX('take off (despegar; quitarse), take on (contratar; asumir), take over (hacerse cargo), take up (empezar un hobby)')}},
 {id:'colloc',lv:'C1',dr:'colloc',t:'Colocaciones · make, do, take, have',b:function(){return rP('Las colocaciones son combinaciones fijas. No se traducen palabra por palabra: en inglés se <b>make</b> a decision, no “do” ni “take”.')+
  rTab([['make','crear, producir, resultado','make a decision, a mistake, progress, an effort, money, a complaint'],['do','tareas, trabajo, actividad','do research, your homework, business, a favour, the dishes'],['take','acciones concretas','take a break, a risk, notes, part, responsibility, into account'],['have','experiencias','have a meeting, a chat, fun, a look, an argument']])+
  rT('Adjetivo + sustantivo')+rX('heavy rain, strong coffee, high risk, deep concern, a narrow escape')+
  rW('No es “strong rain” ni “big risk” en inglés natural: heavy rain, high risk.')}},
 {id:'invers',lv:'C1',dr:'invers',t:'Inversión · Never have I seen…',b:function(){return rP('Al poner una expresión negativa o limitante al principio, el verbo auxiliar va <b>antes</b> del sujeto, como en una pregunta. Es formal y da énfasis.')+
  rTab([['Never','Never have I seen such a mess.'],['Rarely / Seldom','Rarely do we get such good results.'],['Not only … but also','Not only did she finish early, but she also helped others.'],['No sooner … than','No sooner had I arrived than it started to rain.'],['Hardly … when','Hardly had we started when the power went out.'],['Under no circumstances','Under no circumstances should you share your password.'],['Only then / Only after','Only then did I understand the problem.'],['Little','Little did they know what would happen.']])+
  rW('Sin auxiliar en la frase normal, se agrega do / does / did: She rarely complains → Rarely <b>does</b> she complain.')}},
 {id:'mixcond',lv:'C1',dr:'mixcond',t:'Condicionales avanzados · were it not, should you',b:function(){return rTab([['mixto (pasado → presente)','If I had taken the job, I would be living in London now.'],['mixto (presente → pasado)','If I were more organised, I wouldn’t have missed the deadline.'],['Should you…','Should you need help, call me. (= If you need…)'],['Were I…','Were I in your position, I would resign. (= If I were…)'],['Had I known…','Had I known, I would have come. (= If I had known…)'],['But for / Without','But for your help, we would have failed.'],['unless / provided that / as long as','You can go, provided that you finish first.'],['otherwise','Save the file, otherwise you’ll lose it.']])+
  rW('La inversión elimina el if: <b>Had I known</b> (no “If had I known”).')}},
 {id:'subj',lv:'C1',dr:'subj',t:'Subjuntivo e irreales · I suggest he go, it’s time we left',b:function(){return rP('El subjuntivo inglés es la forma base del verbo, sin -s y sin to, después de verbos y expresiones de pedido o importancia. Es formal.')+
  rTab([['suggest / recommend / insist / demand that','+ verbo base','I suggest that he <b>take</b> a break.'],['It is essential / vital / important that','+ verbo base','It is vital that everyone <b>be</b> on time.'],['It’s time + past simple','ya es hora de','It’s time we <b>left</b>.'],['would rather + past simple','preferiría que otro…','I’d rather you <b>didn’t</b> tell her.'],['as if / as though','como si','He talks as if he <b>were</b> the boss.']])+
  rW('“I suggest that he takes” también se oye en inglés británico informal, pero en un examen o texto formal usa la forma base: he <b>take</b>.')}},
 {id:'cpass',lv:'C1',dr:'cpass',t:'Pasiva avanzada · he is said to be, have it done',b:function(){return rTab([['It is said / believed / thought that…','It is believed that the company will grow.'],['Sujeto + is said + to infinitivo','The company is believed to be growing.'],['… + to have + participio (pasado)','He is said to have left the country.'],['have / get something done','I had my car repaired. I need to get my hair cut.'],['pasiva con -ing','I don’t like being interrupted.'],['pasiva con infinitivo','The report needs to be finished today.']])+
  rW('<b>have something done</b> = alguien lo hace por ti: I cut my hair (yo me lo corté) / I had my hair cut (me lo cortaron en la peluquería).')}},
 {id:'cleft',lv:'C1',dr:'cleft',t:'Énfasis · What I need is…, It was… who',b:function(){return rP('Las oraciones hendidas ponen el foco en una parte de la frase.')+
  rTab([['What … is / was','What I need is more time.'],['It is / was … that / who','It was Ana who found the bug.'],['The thing / reason … is','The reason I left is that I was bored.'],['All … is','All I want is a quiet weekend.'],['do / did enfático','I do understand. She did call you, I promise.']])+
  rW('Con <b>do / did</b> enfático el verbo vuelve a la forma base: I <b>did</b> send it (no “did sent”).')}},
 {id:'email',lv:'C1',dr:'email',t:'Correos formales e informales',b:function(){return rTab([['Saludo','Dear Ms Smith, / Dear Hiring Manager,','Hi Tom, / Hello team,'],['Motivo','I am writing to enquire about…','Just a quick note about…'],['Pedir','I would be grateful if you could…','Could you…?'],['Adjuntar','Please find attached…','I’ve attached…'],['Disculpa','I apologise for the delay.','Sorry for the late reply.'],['Cierre','I look forward to hearing from you.','Talk soon!'],['Despedida','Kind regards, / Yours sincerely,','Best, / Cheers,']],['','formal','informal'])+
  rW('En un correo formal evita contracciones (I am, I would) y frases muy directas: “I want” suena brusco; mejor “I would like”.')+
  rT('Suavizar')+rX('I was wondering if…, Would it be possible to…?, I’m afraid that…, Just to clarify,…')}},
 {id:'rverbs',lv:'C2',dr:'rverbs',t:'Verbos para citar · accuse, deny, insist',b:function(){return rP('En vez de repetir said, el inglés avanzado usa verbos que resumen la intención. Cada uno lleva su propio patrón.')+
  rTab([['+ to infinitivo','agree, refuse, promise, threaten, offer','She refused to sign.'],['+ objeto + to','advise, urge, warn, remind, persuade','He urged me to apply.'],['+ -ing','deny, admit, suggest, recommend','He denied taking the money.'],['+ preposición + -ing','accuse of, apologise for, insist on, blame for','They accused him of lying.'],['+ that','claim, explain, point out, concede','She conceded that we were right.']])+
  rW('suggest nunca va con objeto + to: “He suggested me to go” está mal. Se dice He suggested <b>going</b> / He suggested <b>that I go</b>.')}},
 {id:'hedge',lv:'C2',dr:'hedge',t:'Suavizar y matizar · It would appear that',b:function(){return rP('En informes, correos delicados y textos académicos se matiza para no sonar absoluto.')+
  rTab([['verbos','seem, appear, tend to, suggest','The data suggests that…'],['modales','may, might, could','This may indicate a problem.'],['adverbios','arguably, presumably, somewhat, relatively','It is arguably the best option.'],['frases','It would appear that…, To some extent…, There is some evidence that…','It would appear that sales have peaked.'],['distancia','is said to, is reported to','The CEO is reported to be leaving.']])+
  rW('“The model is wrong” suena tajante. Mejor: “The model <b>appears to</b> underestimate demand.”')}},
 {id:'ellip',lv:'C2',dr:'ellip',t:'Elipsis y sustitución · I think so, so do I',b:function(){return rTab([['so / not','I think so. I hope not. I’m afraid so.'],['so / neither + aux + sujeto','I love it. — So do I. I can’t go. — Neither can I.'],['one / ones','I prefer the blue one. The old ones are better.'],['do so','He promised to call, but he didn’t do so.'],['auxiliar solo','She said she’d help, and she did. I would if I could.'],['to (sin repetir el verbo)','I wanted to go, but I didn’t have time to.']])+
  rW('So / Neither invierten: So <b>do I</b> (no “so I do”). Y el auxiliar concuerda con la frase original: She’s tired. — So <b>am</b> I.')}},
 {id:'partc',lv:'C2',dr:'partc',t:'Cláusulas de participio · Having finished, …',b:function(){return rP('Acortan una frase subordinada. El sujeto de las dos partes tiene que ser el mismo.')+
  rTab([['-ing (al mismo tiempo / causa)','Feeling tired, I went to bed early.'],['Having + participio (antes)','Having finished the report, she went home.'],['participio (pasivo)','Written in 1990, the code is hard to read.'],['con conjunción','While waiting, I checked my email. After being promoted, he moved to Madrid.']])+
  rW('Cuidado con el sujeto: “Walking down the street, the rain started” significa que la lluvia caminaba. Mejor: Walking down the street, <b>I</b> felt the rain.')}}
];
// Rule practices: [question with ___, right answer, wrong options, why]
var DRILLS={
 art:{lv:'A1',t:'Artículos: a, an, the',items:[
  ['I have ___ apple.','an',['a','the'],'apple empieza con sonido de vocal: an.'],
  ['She is ___ teacher.','a',['an','–'],'Profesiones llevan a / an: a teacher.'],
  ['We need ___ hour.','an',['a','the'],'La h de hour no suena: an hour.'],
  ['He studies at ___ university.','a',['an','the'],'university suena “yu”, sonido de consonante: a.'],
  ['Look at ___ moon!','the',['a','an'],'Hay una sola luna: the.'],
  ['I speak ___ English.','–',['the','an'],'Idiomas sin artículo.'],
  ['Can you close ___ door, please?','the',['a','an'],'Una puerta concreta, la que ambos ven: the.'],
  ['I bought ___ umbrella.','an',['a','the'],'umbrella empieza con sonido de vocal: an.'],
  ['My brother is ___ engineer.','an',['a','the'],'engineer empieza con vocal: an.'],
  ['I love ___ coffee.','–',['the','a'],'Cosas en general, sin artículo: I love coffee.'],
  ['I have a dog. ___ dog is black.','The',['A','An'],'Ya lo mencionamos, ahora es concreto: the.'],
  ['It’s ___ one-way street.','a',['an','the'],'one suena “wan”, consonante: a.'],
  ["I need ___ new phone.","a",["an","the"],"phone empieza con sonido de consonante: a."],
  ["She’s ___ honest person.","an",["a","the"],"La h de honest no suena: an."],
  ["___ sun is very strong today.","The",["A","An"],"Algo único: the sun."],
  ["We had ___ amazing holiday.","an",["a","the"],"amazing empieza con sonido de vocal: an."],
  ["I play ___ guitar.","the",["a","–"],"Instrumentos musicales: play the guitar."],
  ["___ children love ice cream.","–",["The","A"],"En general (todos los niños): sin artículo."],
  ["He’s ___ European citizen.","a",["an","the"],"European suena “yu”: a."],
  ["Can you pass me ___ salt?","the",["a","an"],"Algo concreto en la mesa: the salt."],
  ["I go to work by ___ bus.","–",["the","a"],"by + transporte, sin artículo: by bus."],
  ["She is ___ best student in the class.","the",["a","–"],"Superlativo: the best."],
  ["What ___ beautiful day!","a",["the","an"],"What + a + sustantivo contable: What a beautiful day!"],
  ["I had ___ egg for breakfast.","an",["a","the"],"egg empieza con vocal: an."]]},
 be:{lv:'A1',t:'El verbo to be',items:[
  ['I ___ from Chile.','am',['is','are'],'I → am.'],
  ['She ___ my sister.','is',['are','am'],'she → is.'],
  ['They ___ at work.','are',['is','am'],'they → are.'],
  ['___ you hungry?','Are',['Is','Am'],'Pregunta: are + you.'],
  ['He ___ not here today.','is',['are','am'],'he → is not (isn’t).'],
  ['We ___ ready.','are',['is','am'],'we → are.'],
  ['It ___ cold today.','is',['are','am'],'it → is.'],
  ['I ___ 30 years old.','am',['have','is'],'La edad va con to be: I am 30.'],
  ['___ he your boss?','Is',['Are','Am'],'Pregunta: is + he.'],
  ['My parents ___ retired.','are',['is','am'],'my parents = they → are.'],
  ['You ___ late again!','are',['is','am'],'you → are.'],
  ['The kids ___ hungry.','are',['have','is'],'Tener hambre = to be hungry.'],
  ["Where ___ you from?","are",["is","am"],"you → are."],
  ["I ___ not hungry, thanks.","am",["is","are"],"I → am."],
  ["The weather ___ nice today.","is",["are","am"],"the weather (singular) → is."],
  ["___ they your friends?","Are",["Is","Am"],"Pregunta con they: Are they …?"],
  ["My brother and I ___ twins.","are",["is","am"],"Sujeto plural (my brother and I) → are."],
  ["Paris ___ in France.","is",["are","be"],"Paris (singular) → is."],
  ["It ___ my birthday tomorrow.","’s",["’re","’m"],"It is → It’s."],
  ["You ___ very kind.","’re",["’s","’m"],"You are → You’re."],
  ["___ the shop open on Sundays?","Is",["Are","Am"],"the shop (singular): Is …?"],
  ["We ___ not at home right now.","are",["is","am"],"we → are."],
  ["The keys ___ on the table.","are",["is","am"],"the keys (plural) → are."],
  ["How old ___ your daughter?","is",["are","am"],"your daughter (singular) → is."]]},
 pres:{lv:'A1',t:'Present simple',items:[
  ['She ___ in a bank. (work)','works',['work','working'],'he / she / it → -s.'],
  ['They ___ near here. (live)','live',['lives','living'],'they → forma base.'],
  ['He ___ TV every night. (watch)','watches',['watchs','watch'],'-ch → -es.'],
  ['My son ___ English. (study)','studies',['studys','study'],'consonante + y → ies.'],
  ['She ___ a new car. (have)','has',['haves','have'],'have → has con he / she / it.'],
  ['___ you like coffee?','Do',['Does','Are'],'Pregunta con you: do.'],
  ['___ he work here?','Does',['Do','Is'],'Pregunta con he: does.'],
  ['She doesn’t ___ meat. (eat)','eat',['eats','eating'],'Después de doesn’t, forma base.'],
  ['I ___ like horror films.','don’t',['doesn’t','not'],'Negativo con I: don’t.'],
  ['He ___ to the gym on Mondays. (go)','goes',['gos','go'],'go → goes.'],
  ['Tom ___ speak Spanish.','doesn’t',['don’t','isn’t'],'Negativo con he: doesn’t.'],
  ['I ___ get up early.','always',['always do','am always'],'Adverbios de frecuencia van antes del verbo: I always get up.'],
  ["My sister ___ in Lima. (live)","lives",["live","living"],"he/she/it + s: lives."],
  ["She ___ to music every day. (listen)","listens",["listen","listenes"],"he/she/it + s: listens."],
  ["He ___ his car every Sunday. (wash)","washes",["washs","wash"],"Después de -sh se agrega -es: washes."],
  ["The baby ___ a lot. (cry)","cries",["crys","cry"],"Consonante + y → ies: cries."],
  ["___ your parents live in Chile?","Do",["Does","Are"],"they → Do."],
  ["My boss ___ like meetings.","doesn’t",["don’t","isn’t"],"he/she → doesn’t."],
  ["Where ___ she work?","does",["do","is"],"she → does."],
  ["We ___ eat meat. We’re vegetarian.","don’t",["doesn’t","aren’t"],"we → don’t."],
  ["He ___ to work by bike. (go)","goes",["gos","go"],"go → goes."],
  ["The film ___ at eight. (start)","starts",["start","starting"],"Horarios fijos: present simple con -s."],
  ["What time ___ the shop close?","does",["do","is"],"the shop → does."],
  ["I ___ play tennis on Fridays.","usually",["am usually","usual"],"Los adverbios de frecuencia van antes del verbo."]]},
 plural:{lv:'A1',t:'Plurales',items:[
  ['one bus, two ___','buses',['buss','bus'],'-s → -es.'],
  ['one city, two ___','cities',['citys','cityes'],'consonante + y → ies.'],
  ['one child, two ___','children',['childs','childrens'],'Irregular: children.'],
  ['one man, two ___','men',['mans','mens'],'Irregular: men.'],
  ['one box, two ___','boxes',['boxs','box'],'-x → -es.'],
  ['one day, two ___','days',['daies','dayes'],'vocal + y → solo -s.'],
  ['one person, two ___','people',['persons','peoples'],'Lo normal es people.'],
  ['one foot, two ___','feet',['foots','feets'],'Irregular: feet.'],
  ['one knife, two ___','knives',['knifes','knifs'],'-fe → -ves.'],
  ['one watch, two ___','watches',['watchs','watch'],'-ch → -es.'],
  ['one woman, two ___','women',['womans','womens'],'Irregular: women.'],
  ['two ___ houses','big',['bigs','bigger'],'Los adjetivos no tienen plural.'],
  ["one baby, two ___","babies",["babys","babyes"],"Consonante + y → ies."],
  ["one bus stop, two bus ___","stops",["stopes","stopps"],"Plural regular: + s."],
  ["one tooth, two ___","teeth",["tooths","teeths"],"Plural irregular: tooth → teeth."],
  ["one mouse, two ___","mice",["mouses","mices"],"Plural irregular: mouse → mice."],
  ["one dish, two ___","dishes",["dishs","dish"],"Después de -sh: + es."],
  ["one leaf, two ___","leaves",["leafs","leafes"],"Muchos -f → -ves: leaves."],
  ["one potato, two ___","potatoes",["potatos","potato"],"potato y tomato llevan -es."],
  ["one key, two ___","keys",["keies","kies"],"Vocal + y → solo s: keys."],
  ["one sheep, two ___","sheep",["sheeps","shept"],"sheep no cambia en plural."],
  ["one life, two ___","lives",["lifes","life"],"life → lives."],
  ["two ___ cars (red)","red",["reds","redes"],"Los adjetivos no tienen plural en inglés."],
  ["one class, two ___","classes",["class","classs"],"Después de -ss: + es."]]},
 pron:{lv:'A1',t:'Pronombres y posesivos',items:[
  ['Anna loves ___ brother.','her',['his','she'],'De ella → her.'],
  ['Tom and ___ sister are here.','his',['her','he'],'De él → his.'],
  ['Can you help ___?','me',['I','my'],'Después del verbo, objeto: me.'],
  ['This bag is ___.','mine',['my','me'],'Solo, sin sustantivo: mine.'],
  ['We love ___ new flat.','our',['us','ours'],'Antes de sustantivo: our.'],
  ['I see ___ every day. (they)','them',['they','their'],'Objeto de they: them.'],
  ['The dog wants ___ food.','its',['it’s','his'],'its = su (de una cosa o animal). it’s = it is.'],
  ['Is this ___ phone? (you)','your',['you','yours'],'Antes de sustantivo: your.'],
  ['___ is my friend Sarah.','She',['Her','Hers'],'Sujeto: she.'],
  ['This is ___ car. (Anna)','Anna’s',['Annas','of Anna'],'De quién es: ’s.'],
  ['Call ___ tomorrow. (he)','him',['he','his'],'Objeto de he: him.'],
  ['The house is ___. (we)','ours',['our','us'],'Solo, sin sustantivo: ours.'],
  ["This is my brother. ___ name is Tom.","His",["Her","Its"],"Posesivo de he: his."],
  ["Give the book to ___. (she)","her",["she","hers"],"Objeto de she: her."],
  ["Is this your coat or ___?","mine",["my","me"],"Pronombre posesivo sin sustantivo: mine."],
  ["___ are my best friends.","They",["Them","Their"],"Sujeto plural: they."],
  ["Can you call ___ later? (we)","us",["we","our"],"Objeto de we: us."],
  ["Their house is bigger than ___.","ours",["our","us"],"Pronombre posesivo: ours."],
  ["The cat is eating ___ dinner.","its",["it’s","his"],"Posesivo de it: its (sin apóstrofo)."],
  ["This is ___ bag. (my parents)","my parents’",["my parents’s","my parent’s"],"Plural terminado en -s: solo apóstrofo."],
  ["___ name is Laura. (I)","My",["Mine","Me"],"Adjetivo posesivo antes del sustantivo: my."],
  ["Are these keys ___? (you)","yours",["your","you"],"Pronombre posesivo: yours."]]},
 there:{lv:'A1',t:'There is / there are',items:[
  ['___ a bank near here.','There is',['There are','It is'],'Singular: there is.'],
  ['___ two cafés on this street.','There are',['There is','They are'],'Plural: there are.'],
  ['___ a pharmacy near here?','Is there',['There is','Are there'],'Pregunta singular: is there.'],
  ['There aren’t ___ eggs.','any',['some','a'],'Negativo: any.'],
  ['There is ___ milk in the fridge.','some',['any','a'],'Afirmativo: some.'],
  ['Are there ___ questions?','any',['some','a'],'Pregunta: any.'],
  ['There ___ any shops here.','aren’t',['isn’t','not'],'Plural negativo: aren’t.'],
  ['Would you like ___ tea?','some',['any','a'],'Ofrecer: some.'],
  ['___ many people at the party?','Were there',['Was there','There were'],'Pasado plural, pregunta: were there.'],
  ['There ___ a problem with my car yesterday.','was',['were','is'],'Pasado singular: there was.'],
  ['How many rooms ___?','are there',['is there','there are'],'Pregunta plural: are there.'],
  ["___ a lot of traffic today.","There is",["There are","It is"],"traffic es incontable: there is."],
  ["___ any milk left?","Is there",["Are there","Has there"],"milk es incontable: Is there …?"],
  ["There ___ three bedrooms in the flat.","are",["is","have"],"Plural: there are."],
  ["There isn’t ___ bread.","any",["some","a"],"Negativo: any."],
  ["There are ___ apples in the bowl.","some",["any","a"],"Afirmativo plural: some."],
  ["___ a good restaurant near your hotel?","Is there",["Are there","There is"],"Pregunta singular: Is there …?"],
  ["There ___ a lot of people at the concert last night.","were",["was","are"],"Pasado plural: there were."],
  ["There ___ be a meeting tomorrow.","will",["is","are"],"Futuro: there will be."],
  ["How much water ___?","is there",["are there","there is"],"Incontable en pregunta: is there."],
  ["There ___ any chairs in the room.","aren’t",["isn’t","haven’t"],"Plural negativo: there aren’t."]]},
 prept:{lv:'A1',t:'at, on, in (tiempo)',items:[
  ['The class is ___ Monday.','on',['in','at'],'Días: on.'],
  ['I get up ___ 7 o’clock.','at',['on','in'],'Horas: at.'],
  ['My birthday is ___ May.','in',['on','at'],'Meses: in.'],
  ['We go skiing ___ winter.','in',['on','at'],'Estaciones: in.'],
  ['I work ___ the morning.','in',['at','on'],'Partes del día: in the morning.'],
  ['I can’t sleep ___ night.','at',['in','on'],'Excepción: at night.'],
  ['She was born ___ 1995.','in',['on','at'],'Años: in.'],
  ['The party is ___ 5 June.','on',['in','at'],'Fechas: on.'],
  ['See you ___ the weekend!','at',['in','to'],'at the weekend (inglés británico; en EE.UU. también on the weekend).'],
  ['We have a meeting ___ Friday afternoon.','on',['in','at'],'Día + parte del día: on.'],
  ['I’ll see you ___ next week.','–',['in','on'],'Con next, last, this, every: sin preposición.'],
  ["I usually have lunch ___ noon.","at",["in","on"],"Horas exactas y noon: at."],
  ["We met ___ 2018.","in",["on","at"],"Años: in."],
  ["The museum is closed ___ Mondays.","on",["in","at"],"Días: on."],
  ["She was born ___ the 3rd of April.","on",["in","at"],"Fechas: on."],
  ["The shop is busy ___ Christmas.","at",["on","in"],"Festividades (período): at Christmas."],
  ["I’ll call you ___ the evening.","in",["on","at"],"Partes del día: in the evening."],
  ["My flight is ___ Sunday morning.","on",["in","at"],"Día + parte del día: on Sunday morning."],
  ["It’s cold ___ July in Chile.","in",["on","at"],"Meses: in."],
  ["I’ll see you ___ tomorrow.","–",["on","at"],"Con tomorrow, next, last: sin preposición."],
  ["The course starts ___ 9:30.","at",["in","on"],"Horas: at."]]},
 time:{lv:'A1',t:'La hora',items:[
  ['3:30 → It’s ___.','half past three',['half past four','half three past'],'half past + la hora que pasó.'],
  ['7:15 → It’s a quarter ___ seven.','past',['to','after of'],':15 = quarter past.'],
  ['8:45 → It’s a quarter ___ nine.','to',['past','at'],':45 = quarter to + la hora siguiente.'],
  ['10:05 → It’s five ___ ten.','past',['to','of'],'Minutos después: past.'],
  ['6:50 → It’s ten ___ seven.','to',['past','before'],'Minutos antes: to.'],
  ['9:00 → It’s nine ___.','o’clock',['hours','clock'],'Hora en punto: o’clock.'],
  ['20:00 → It’s 8 ___.','p.m.',['a.m.','o’clock p.m.'],'Después del mediodía: p.m.'],
  ['The film starts ___ eight.','at',['in','on'],'Una hora: at.'],
  ['___ is it? – It’s two o’clock.','What time',['How much time','Which hour'],'Preguntar la hora: What time is it?'],
  ['4:20 → It’s twenty ___ four.','past',['to','after of'],'Minutos después: past.'],
  ['11:40 → It’s twenty ___ twelve.','to',['past','for'],'Minutos antes: to.'],
  ["2:30 → It’s half ___ two.","past",["to","after"],"Y media = half past."],
  ["5:45 → It’s a quarter to ___.","six",["five","seven"],"Menos cuarto: a quarter to + la hora siguiente."],
  ["12:00 at night → It’s ___.","midnight",["noon","midday"],"12 de la noche = midnight."],
  ["12:00 in the day → It’s ___.","noon",["midnight","evening"],"12 del día = noon / midday."],
  ["9:10 → It’s ten ___ nine.","past",["to","at"],"Y diez = ten past."],
  ["7:55 → It’s five ___ eight.","to",["past","for"],"Menos cinco = five to."],
  ["15:00 → It’s three ___.","p.m.",["a.m.","o’clock a.m."],"Tarde: p.m."],
  ["What time ___ the train leave?","does",["do","is"],"the train → does."],
  ["The meeting is ___ half past ten.","at",["in","on"],"Hora: at."],
  ["1:15 → It’s a quarter past ___.","one",["two","fifteen"],"Y cuarto: a quarter past + la hora."]]},
 can:{lv:'A1',t:'can / can’t',items:[
  ['She ___ swim very well.','can',['cans','can to'],'can no cambia y va sin to.'],
  ['I can ___ the guitar. (play)','play',['to play','playing'],'Después de can, forma base.'],
  ['___ you help me, please?','Can',['Do','Are'],'Pedir ayuda: Can you…?'],
  ['He ___ drive. He has no licence.','can’t',['don’t can','not can'],'Negativo: can’t.'],
  ['___ I open the window?','Can',['Do','Am'],'Pedir permiso: Can I…?'],
  ['They can ___ English and French.','speak',['speaks','speaking'],'Después de can, forma base.'],
  ['Sorry, I ___ come tonight.','can’t',['cannot to','don’t can'],'Negativo: can’t / cannot.'],
  ['My son ___ read. He’s five.','can',['cans','is can'],'can es igual para todas las personas.'],
  ['Can she cook? – Yes, she ___.','can',['does','cans'],'Respuesta corta: Yes, she can.'],
  ['Can you speak more ___?','slowly',['slow','slowlier'],'Para el verbo se usa el adverbio: slowly.'],
  ["___ you speak Japanese?","Can",["Do","Are"],"Habilidad: Can you …?"],
  ["I can’t ___ you. The music is too loud. (hear)","hear",["to hear","hearing"],"can / can’t + verbo sin to."],
  ["She ___ ride a bike when she was four.","could",["can","can’t"],"Habilidad en pasado: could."],
  ["You ___ park here. It’s not allowed.","can’t",["can","could"],"Prohibición: can’t."],
  ["___ I use your phone?","Could",["Do","Am"],"Pedido amable: Could I …?"],
  ["Can he swim? – No, he ___.","can’t",["doesn’t","isn’t"],"Respuesta corta: No, he can’t."],
  ["We ___ see the sea from our window.","can",["cans","to can"],"can no lleva -s."],
  ["I ___ find my keys anywhere!","can’t",["don’t can","not can"],"Negativo: can’t."],
  ["___ you tell me the way to the station?","Could",["Should","Must"],"Pedido amable: Could you …?"],
  ["My grandma can ___ three languages.","speak",["speaks","to speak"],"can + verbo base."]]},
 cont:{lv:'A2',t:'Present continuous',items:[
  ['Shh! The baby ___. (sleep)','is sleeping',['sleeps','sleeping'],'Ahora mismo: is + -ing.'],
  ['I ___ now, can I call you later? (work)','am working',['work','working'],'Ahora mismo: am working.'],
  ['She usually ___ the bus. (take)','takes',['is taking','taking'],'Rutina (usually): present simple.'],
  ['What ___ you doing?','are',['do','is'],'Pregunta: are you doing.'],
  ['They ___ TV right now.','are watching',['watch','is watching'],'right now: are + -ing.'],
  ['run → ___','running',['runing','runnning'],'1 vocal + 1 consonante: se dobla.'],
  ['make → ___','making',['makeing','makking'],'-e final se va: making.'],
  ['I ___ a coffee, please.','want',['am wanting','wanting'],'want es de estado: no va en -ing.'],
  ['Look! It ___.','’s raining',['rains','rain'],'Lo que pasa ahora: is raining.'],
  ['He ___ to the gym every day.','goes',['is going','going'],'Rutina (every day): present simple.'],
  ['I ___ Tom tonight at eight.','’m meeting',['meet','meeting'],'Plan fijo cercano: present continuous.'],
  ['We ___ listening.','aren’t',['don’t','isn’t'],'Negativo con we: aren’t.'],
  ["She ___ a book at the moment. (read)","is reading",["reads","read"],"Ahora mismo: present continuous."],
  ["Why ___ you laughing?","are",["do","is"],"you → are + -ing."],
  ["swim → ___","swimming",["swiming","swimeing"],"Vocal corta + consonante: se dobla: swimming."],
  ["write → ___","writing",["writeing","writting"],"Se quita la e: writing."],
  ["I ___ this song. (love)","love",["am loving","loving"],"Verbos de gusto/estado no van en continuo."],
  ["We ___ dinner right now. (have)","are having",["have","has"],"have (comer) sí va en continuo: are having dinner."],
  ["Listen! Someone ___ at the door. (knock)","is knocking",["knocks","knock"],"Algo que pasa ahora: is knocking."],
  ["He ___ from home this week. (work)","is working",["works","work"],"Situación temporal: present continuous."],
  ["They ___ coming to the party.","aren’t",["don’t","isn’t"],"Negativo plural: aren’t + -ing."],
  ["She ___ coffee every morning. (drink)","drinks",["is drinking","drinking"],"Hábito: present simple."]]},
 past:{lv:'A2',t:'Past simple',items:[
  ['Yesterday I ___ to the cinema. (go)','went',['goed','go'],'go → went.'],
  ['We ___ a great film. (watch)','watched',['watch','watchd'],'Regular: + ed.'],
  ['She ___ English at school. (study)','studied',['studyed','studies'],'consonante + y → ied.'],
  ['I didn’t ___ the email. (see)','see',['saw','seen'],'Después de didn’t, forma base.'],
  ['___ you buy the tickets?','Did',['Do','Were'],'Pregunta en pasado: did.'],
  ['They ___ at home last night. (be)','were',['was','are'],'they → were.'],
  ['I ___ very tired yesterday.','was',['were','am'],'I → was.'],
  ['He ___ the bus. (stop)','stopped',['stoped','stopt'],'1 vocal + 1 consonante: se dobla.'],
  ['We ___ pizza for dinner. (eat)','ate',['eated','eat'],'eat → ate.'],
  ['What did she ___?','say',['said','says'],'Después de did, forma base.'],
  ['I ___ a new phone last week. (buy)','bought',['buyed','buy'],'buy → bought.'],
  ['I saw him two days ___.','ago',['before','past'],'Hace dos días = two days ago.'],
  ["She ___ me a present. (give)","gave",["gived","given"],"give → gave."],
  ["We ___ in Spain for two weeks. (stay)","stayed",["stood","staied"],"Regular: stayed."],
  ["I ___ my keys at home. (leave)","left",["leaved","leaft"],"leave → left."],
  ["___ she call you yesterday?","Did",["Does","Was"],"Pregunta en pasado: Did + verbo base."],
  ["They didn’t ___ the bus. (catch)","catch",["caught","catched"],"Después de didn’t: verbo base."],
  ["He ___ the door. (close)","closed",["closeed","close"],"Terminado en e: + d."],
  ["We ___ very happy with the hotel.","were",["was","are"],"we → were."],
  ["I ___ to bed late last night. (go)","went",["goed","gone"],"go → went."],
  ["She ___ a cake for my birthday. (make)","made",["maked","make"],"make → made."],
  ["How much ___ the tickets cost?","did",["was","were"],"Pregunta en pasado: did + cost."],
  ["The film ___ really good.","was",["were","did"],"the film → was."]]},
 count:{lv:'A2',t:'much, many, a lot of',items:[
  ['How ___ eggs do we need?','many',['much','a lot'],'eggs se cuentan: many.'],
  ['How ___ money do you have?','much',['many','a few'],'money es incontable: much.'],
  ['There isn’t ___ time.','much',['many','a few'],'time incontable, negativo: much.'],
  ['I have ___ friends in London.','a lot of',['much','a little'],'Afirmativo: a lot of.'],
  ['Can I have ___ sugar?','a little',['a few','many'],'Incontable, poco: a little.'],
  ['I need some ___.','information',['informations','an information'],'information es incontable.'],
  ['We waited a ___ minutes.','few',['little','much'],'minutes se cuentan: a few.'],
  ['There aren’t ___ people here.','many',['much','a little'],'people se cuentan: many.'],
  ['Can you give me some ___?','advice',['advices','an advice'],'advice es incontable.'],
  ['How ___ is this jacket?','much',['many','cost'],'Precio: How much is it?'],
  ['I don’t have ___ luggage.','much',['many','a few'],'luggage es incontable.'],
  ["How ___ cups of coffee do you drink a day?","many",["much","lot"],"Contable plural: many."],
  ["There’s too ___ noise here.","much",["many","few"],"noise es incontable: much."],
  ["I have ___ questions. (unas pocas)","a few",["a little","much"],"Contable: a few."],
  ["Could I have ___ more time? (un poco)","a little",["a few","many"],"Incontable: a little."],
  ["We don’t have ___ furniture yet.","much",["many","a few"],"furniture es incontable: much."],
  ["She gave me some good ___.","advice",["advices","an advice"],"advice es incontable: sin -s."],
  ["How ___ people came?","many",["much","little"],"people es contable plural: many."],
  ["There are ___ of tourists in summer.","lots",["much","many of"],"lots of / a lot of con plurales."],
  ["I need ___ new clothes.","some",["a","any"],"Afirmativo: some."],
  ["Is there ___ coffee left?","any",["some","many"],"Pregunta: any."]]},
 comp:{lv:'A2',t:'Comparativos y superlativos',items:[
  ['A car is ___ than a bike. (fast)','faster',['more fast','fastest'],'Corto: + er.'],
  ['This hotel is ___ than that one. (expensive)','more expensive',['expensiver','most expensive'],'Largo: more.'],
  ['It’s the ___ day of the year. (hot)','hottest',['hotest','most hot'],'Vocal + consonante: se dobla.'],
  ['My English is ___ now. (good)','better',['gooder','more good'],'Irregular: better.'],
  ['This is the ___ film I have ever seen. (bad)','worst',['baddest','worse'],'Irregular: the worst.'],
  ['Spanish is ___ than English for me. (easy)','easier',['more easy','easyer'],'-y → ier.'],
  ['She is taller ___ her brother.','than',['that','as'],'Comparar: than.'],
  ['He is as old ___ me.','as',['than','like'],'Igualdad: as … as.'],
  ['It’s the ___ building in the city. (big)','biggest',['bigest','most big'],'Se dobla la g: biggest.'],
  ['Which is the ___ beautiful beach? ','most',['more','much'],'Superlativo largo: the most.'],
  ['London is ___ than Madrid. (big)','bigger',['more big','more bigger'],'Nunca more + -er.'],
  ["My flat is ___ than yours. (small)","smaller",["more small","smallest"],"Adjetivo corto: + er."],
  ["This exam was ___ than the last one. (difficult)","more difficult",["difficulter","most difficult"],"Adjetivo largo: more + adjetivo."],
  ["She’s the ___ person I know. (funny)","funniest",["most funny","funnier"],"-y → iest: funniest."],
  ["Today is ___ than yesterday. (bad)","worse",["badder","worst"],"bad → worse → worst."],
  ["Santiago is ___ than Valparaíso. (big)","bigger",["biger","more big"],"Se dobla la consonante: bigger."],
  ["It’s the most ___ city in the country. (expensive)","expensive",["expensiver","expensivest"],"most + adjetivo largo."],
  ["My brother isn’t as tall ___ me.","as",["than","like"],"as … as."],
  ["This is ___ restaurant in town. (good)","the best",["the goodest","the better"],"good → better → the best."],
  ["The red one is ___ than the blue one. (cheap)","cheaper",["more cheap","cheapest"],"Adjetivo corto: cheaper."],
  ["He drives ___ than his sister. (careful)","more carefully",["carefuller","more careful"],"Comparativo de adverbio: more carefully."]]},
 fut:{lv:'A2',t:'going to y will',items:[
  ['Look at those clouds! It ___ rain.','’s going to',['will','is'],'Se ve venir: going to.'],
  ['The phone is ringing. – I ___ answer it.','’ll',['’m going to','am'],'Decisión en el momento: will.'],
  ['We ___ visit Paris next summer. We bought the tickets.','are going to',['will','go'],'Plan decidido: going to.'],
  ['I promise I ___ forget.','won’t',['don’t','am not going'],'Promesa: won’t.'],
  ['I think it ___ be sunny tomorrow.','will',['is','is being'],'Opinión sobre el futuro: will.'],
  ['She will ___ tomorrow. (come)','come',['comes','to come'],'Después de will, forma base.'],
  ['What ___ you going to do?','are',['will','do'],'Pregunta: are you going to.'],
  ['I’m tired. I think I ___ go to bed.','’ll',['’m going','go'],'Decisión ahora: I’ll.'],
  ['___ you help me with this box?','Will',['Are','Going'],'Pedir un favor: Will you…?'],
  ['He ___ going to buy a car.','is',['will','does'],'he → is going to.'],
  ["I’ve decided: I ___ learn to drive this year.","’m going to",["’ll","am"],"Decisión ya tomada: going to."],
  ["It’s cold. – I ___ close the window.","’ll",["’m going to","am closing"],"Decisión en el momento: will."],
  ["Watch out! You ___ fall!","’re going to",["will","are"],"Evidencia presente: going to."],
  ["I think she ___ like the present.","will",["is going","going to"],"Opinión/predicción: will."],
  ["We ___ meeting the clients at ten tomorrow.","are",["will","going"],"Plan con hora fijada: present continuous."],
  ["___ it be expensive?","Will",["Is","Does"],"Pregunta con will."],
  ["Don’t worry, I ___ tell anyone.","won’t",["don’t","am not"],"Promesa negativa: won’t."],
  ["She ___ going to study medicine.","is",["will","are"],"she → is going to."],
  ["The train ___ at 6:15 tomorrow.","leaves",["will leaving","is leave"],"Horarios oficiales: present simple."],
  ["Perhaps I ___ see you at the party.","’ll",["’m going","am"],"Posibilidad con perhaps: will."]]},
 modal:{lv:'A2',t:'must, have to, should',items:[
  ['You ___ see a doctor. You look ill.','should',['must to','have'],'Consejo: should.'],
  ['She ___ work on Saturdays.','has to',['have to','must to'],'he / she → has to.'],
  ['You ___ smoke here. It’s forbidden.','mustn’t',['don’t have to','shouldn’t to'],'Prohibido: mustn’t.'],
  ['You ___ come if you’re busy. It’s fine.','don’t have to',['mustn’t','haven’t'],'No es necesario: don’t have to.'],
  ['I ___ get up early tomorrow, I have a flight.','have to',['has to','must to'],'Obligación: have to.'],
  ['You should ___ more water. (drink)','drink',['to drink','drinks'],'Después de should, forma base.'],
  ['___ I wear a suit to the interview?','Should',['Must to','Have'],'Pedir consejo: Should I…?'],
  ['Does he ___ to wear a uniform?','have',['has','must'],'Pregunta: does he have to.'],
  ['Drivers ___ wear a seatbelt.','must',['should to','musts'],'Regla fuerte: must.'],
  ['You ___ eat so much sugar. It’s bad for you.','shouldn’t',['mustn’t to','don’t should'],'Consejo negativo: shouldn’t.'],
  ["You ___ wear a helmet. It’s the law.","must",["should","can"],"Obligación fuerte (ley): must."],
  ["You ___ to bring anything. We have everything.","don’t need",["mustn’t","shouldn’t"],"No es necesario: don’t need to / don’t have to."],
  ["We ___ hurry or we’ll miss the train.","have to",["can","may"],"Necesidad: have to."],
  ["You ___ tell anyone. It’s a secret!","mustn’t",["don’t have to","needn’t"],"Prohibición: mustn’t."],
  ["Did you ___ work late yesterday?","have to",["must","should"],"must no tiene pasado: had to / did you have to."],
  ["You ___ try the cake. It’s delicious!","should",["mustn’t","have"],"Consejo o recomendación: should."],
  ["He ___ go to school today. It’s a holiday.","doesn’t have to",["mustn’t","must"],"No hay obligación: doesn’t have to."],
  ["I ___ finish this report by five.","have to",["has to","must to"],"I → have to."],
  ["You ___ eat so much sugar.","shouldn’t",["don’t have","mustn’t to"],"Consejo negativo: shouldn’t."],
  ["Passengers ___ show their tickets.","must",["should to","has to"],"Regla oficial: must."]]},
 prepp:{lv:'A2',t:'in, on, at (lugar)',items:[
  ['The keys are ___ the table.','on',['in','at'],'Sobre una superficie: on.'],
  ['She lives ___ London.','in',['at','on'],'Ciudades: in.'],
  ['I’m ___ home.','at',['in','on'],'Fijo: at home.'],
  ['There’s a picture ___ the wall.','on',['in','at'],'En la pared: on.'],
  ['The milk is ___ the fridge.','in',['on','at'],'Dentro: in.'],
  ['I’ll meet you ___ the station.','at',['in','on'],'Un punto de encuentro: at.'],
  ['The cat is ___ the bed.','under',['below of','down'],'Debajo: under.'],
  ['The bank is next ___ the café.','to',['of','at'],'Al lado: next to.'],
  ['He works ___ a hospital.','in',['on','at the'],'in a hospital (dentro de un edificio).'],
  ['The shop is ___ the bank and the park.','between',['among','in middle'],'Entre dos cosas: between.'],
  ['She is ___ work right now.','at',['in','on'],'Fijo: at work.'],
  ["The bus stop is ___ front of the bank.","in",["on","at"],"in front of = delante de."],
  ["He’s waiting ___ the bus stop.","at",["in","on"],"Punto concreto: at."],
  ["My office is ___ the third floor.","on",["in","at"],"Pisos: on."],
  ["The children are ___ school.","at",["in","on"],"Instituciones (school, work, home): at."],
  ["There’s a nice café ___ the corner.","on",["in","to"],"on the corner (de la calle)."],
  ["She lives ___ Baker Street.","on",["in","at"],"Calles: on (US/UK); en dirección exacta: at 221 Baker Street."],
  ["The keys are ___ my bag.","in",["on","at"],"Dentro: in."],
  ["Put the boxes ___ the stairs.","under",["between","next"],"Debajo: under."],
  ["The cinema is ___ the bank.","opposite",["opposite of","in front"],"Enfrente: opposite."],
  ["We sat ___ the table for dinner.","at",["on","in"],"Sentados a la mesa: at the table."]]},
 pperf:{lv:'A2',t:'Present perfect',items:[
  ['I ___ been to London twice.','have',['has','am'],'I → have + participio.'],
  ['She has never ___ sushi. (eat)','eaten',['ate','eat'],'Participio: eaten.'],
  ['___ you ever seen snow?','Have',['Did','Do'],'Experiencia: Have you ever…?'],
  ['I visited Paris ___.','in 2019',['ever','already'],'Con fecha: past simple.'],
  ['Has he called ___?','yet',['already','ago'],'Pregunta: yet al final.'],
  ['I have ___ finished. (ya)','already',['yet','ago'],'Afirmativo: already.'],
  ['We have lived here ___ two years.','for',['since','ago'],'Un periodo: for.'],
  ['We have lived here ___ 2024.','since',['for','from'],'Un punto de inicio: since.'],
  ['He ___ his keys. He can’t open the door.','has lost',['have lost','lost yesterday'],'Resultado ahora: has lost.'],
  ['I ___ him yesterday.','saw',['have seen','has seen'],'yesterday → past simple.'],
  ['They have ___ the report. (write)','written',['wrote','writed'],'Participio: written.'],
  ["She has ___ to Brazil. She’s there now.","gone",["been","went"],"gone = fue y todavía está allá."],
  ["I’ve ___ to Brazil. It was great.","been",["gone","went"],"been = fue y volvió."],
  ["Have you finished ___?","yet",["already","since"],"Preguntas y negativos: yet."],
  ["I’ve known her ___ we were kids.","since",["for","from"],"Punto de inicio: since."],
  ["They’ve ___ married for ten years.","been",["be","was"],"Present perfect de be: have been."],
  ["We ___ a new car last month.","bought",["have bought","has bought"],"Tiempo terminado (last month): past simple."],
  ["___ she ever been to Peru?","Has",["Have","Did"],"she → Has."],
  ["I’ve ___ eaten breakfast.","just",["yet","since"],"Recién: just."],
  ["It’s the best film I’ve ever ___. (see)","seen",["saw","seed"],"Participio: seen."],
  ["How long ___ you lived here?","have",["did","are"],"Duración hasta ahora: How long have you …?"]]},
 vA1:{lv:'A1',t:'Verbos: presente',items:[
  ['He ___ in Madrid. (live)','lives',['live','livs'],'he → -s.'],
  ['She ___ a lot of tea. (drink)','drinks',['drink','drinkes'],'she → -s.'],
  ['My dad ___ the dishes. (wash)','washes',['washs','wash'],'-sh → -es.'],
  ['It ___ ten dollars. (cost)','costs',['cost','costes'],'it → -s.'],
  ['She ___ hard. (try)','tries',['trys','try'],'consonante + y → ies.'],
  ['He ___ football. (play)','plays',['plaies','play'],'vocal + y → -s.'],
  ['My mom ___ two cats. (have)','has',['haves','have'],'have → has.'],
  ['I ___ at home. (be)','am',['is','are'],'I → am.'],
  ['Does she ___ here? (work)','work',['works','working'],'Con does, forma base.'],
  ['We ___ dinner at eight. (have)','have',['has','haves'],'we → have.'],
  ['He ___ his homework. (do)','does',['dos','do'],'do → does.'],
  ['They ___ to school by bus. (go)','go',['goes','gos'],'they → forma base.'],
  ["She ___ to the radio. (listen)","listens",["listen","listenes"],"he/she + s."],
  ["He ___ early. (finish)","finishes",["finishs","finish"],"Después de -sh: + es."],
  ["My son ___ a lot. (study)","studies",["studys","study"],"Consonante + y → ies."],
  ["The shop ___ at nine. (open)","opens",["open","opening"],"it + s."],
  ["I ___ coffee every day. (drink)","drink",["drinks","drinking"],"I: verbo base."],
  ["She ___ a car. (have)","has",["haves","have"],"have → has."],
  ["He ___ English very well. (speak)","speaks",["speak","speakes"],"he + s."],
  ["They ___ in an office. (work)","work",["works","working"],"they: verbo base."],
  ["My dad ___ dinner on Sundays. (cook)","cooks",["cook","cookes"],"he + s."],
  ["The bus ___ at the corner. (stop)","stops",["stopes","stop"],"it + s."],
  ["My sister ___ in a hospital. (work)","works",["work","workes"],"she → + s."],
  ["I ___ my teeth after breakfast. (brush)","brush",["brushes","brushs"],"I: forma base."],
  ["He ___ the bus every morning. (catch)","catches",["catchs","catch"],"-ch → + es."],
  ["The baby ___ a lot at night. (cry)","cries",["crys","cry"],"Consonante + y → ies."],
  ["My grandma ___ TV in the afternoon. (watch)","watches",["watchs","watch"],"-ch → + es."],
  ["We ___ in a small flat. (live)","live",["lives","living"],"we: forma base."],
  ["She ___ to work on foot. (go)","goes",["gos","go"],"go → goes."],
  ["The film ___ at seven. (start)","starts",["start","startes"],"it → + s."],
  ["You ___ very tired today. (look)","look",["looks","looking"],"you: forma base."],
  ["My boss ___ coffee with milk. (want)","wants",["want","wantes"],"he/she → + s."],
  ["He ___ his car on Saturdays. (wash)","washes",["washs","wash"],"-sh → + es."],
  ["They ___ English at school. (learn)","learn",["learns","learnes"],"they: forma base."],
  ["She ___ late on Fridays. (stay)","stays",["staies","stay"],"Vocal + y → + s."],
  ["The water ___ at 100 degrees. (boil)","boils",["boil","boiles"],"it → + s."],
  ["My brother ___ in the shower. (sing)","sings",["sing","singes"],"he → + s."],
  ["I ___ hungry. (be)","am",["is","are"],"I → am."],
  ["You ___ my best friend. (be)","are",["is","am"],"you → are."],
  ["He ___ a doctor. (be)","is",["are","am"],"he → is."],
  ["We ___ from Chile. (be)","are",["is","am"],"we → are."],
  ["The shops ___ closed on Sunday. (be)","are",["is","be"],"Plural → are."],
  ["My phone ___ on the table. (be)","is",["are","am"],"it → is."],
  ["She ___ two brothers. (have)","has",["have","haves"],"she → has."],
  ["I ___ a meeting at ten. (have)","have",["has","haves"],"I → have."],
  ["Our house ___ a big garden. (have)","has",["have","haves"],"it → has."],
  ["They ___ three children. (have)","have",["has","haves"],"they → have."],
  ["She ___ yoga twice a week. (do)","does",["dos","do"],"do → does."],
  ["We ___ the shopping on Mondays. (do)","do",["does","dos"],"we → do."],
  ["He ___ like fish. (not)","doesn’t",["don’t","isn’t"],"he → doesn’t + base."],
  ["I ___ eat meat. (not)","don’t",["doesn’t","am not"],"I → don’t + base."],
  ["They ___ work on Sundays. (not)","don’t",["doesn’t","aren’t"],"they → don’t."],
  ["My cat ___ like water. (not)","doesn’t",["don’t","not"],"it → doesn’t."],
  ["___ you speak Spanish?","Do",["Does","Are"],"Pregunta con you: Do."],
  ["___ she live near here?","Does",["Do","Is"],"Pregunta con she: Does."],
  ["___ they have a dog?","Do",["Does","Are"],"they → Do."],
  ["___ your dad cook?","Does",["Do","Is"],"your dad = he → Does."],
  ["Does he ___ in an office? (work)","work",["works","working"],"Con does, forma base."],
  ["She doesn’t ___ coffee. (drink)","drink",["drinks","drinking"],"Después de doesn’t, forma base."],
  ["Do you ___ the answer? (know)","know",["knows","knowing"],"Con do, forma base."],
  ["Where ___ he work?","does",["do","is"],"he → does."],
  ["What time ___ you get up?","do",["does","are"],"you → do."],
  ["My son ___ his homework after dinner. (do)","does",["do","dos"],"do → does."],
  ["The train ___ at platform two. (arrive)","arrives",["arrive","arrivs"],"it → + s."],
  ["Tom ___ the guitar. (play)","plays",["plaies","play"],"Vocal + y → + s."],
  ["Ana ___ Japanese. (study)","studies",["studys","study"],"Consonante + y → ies."],
  ["The teacher ___ the door. (close)","closes",["close","closs"],"he/she → + s."],
  ["Our class ___ at nine. (finish)","finishes",["finishs","finish"],"-sh → + es."],
  ["He ___ for the bus every day. (wait)","waits",["wait","waites"],"he → + s."],
  ["My parents ___ in the countryside. (live)","live",["lives","lifes"],"they → forma base."],
  ["She ___ her mother every Sunday. (call)","calls",["call","calles"],"she → + s."],
  ["This bag ___ a lot. (cost)","costs",["cost","costes"],"it → + s."],
  ["He ___ the dishes after lunch. (wash)","washes",["washs","wash"],"-sh → + es."],
  ["The dog ___ in the garden. (sleep)","sleeps",["sleep","sleepes"],"it → + s."],
  ["My friend ___ too much. (worry)","worries",["worrys","worry"],"Consonante + y → ies."],
  ["She ___ the kids to school. (take)","takes",["take","taks"],"she → + s."],
  ["Paul ___ a lot of books. (read)","reads",["read","reades"],"he → + s."],
  ["I ___ to music on the bus. (listen)","listen",["listens","listening"],"I: forma base."],
  ["The shop ___ at eight. (close)","closes",["close","closses"],"it → + s."],
  ["He ___ me every day. (help)","helps",["help","helpes"],"he → + s."],
  ["My mum ___ green tea. (love)","loves",["love","lovs"],"she → + s."],
  ["She ___ a red coat in winter. (wear)","wears",["wear","weares"],"she → + s."],
  ["Lucy ___ breakfast at seven. (have)","has",["have","haves"],"have → has."],
  ["The sun ___ in the east. (rise)","rises",["rise","rices"],"it → + s."],
  ["He always ___ the truth. (say)","says",["saies","say"],"Vocal + y → + s (se pronuncia “sez”)."],
  ["She ___ very fast. (type)","types",["type","typs"],"she → + s."],
  ["My uncle ___ taxis. (drive)","drives",["drive","drivs"],"he → + s."],
  ["It ___ a lot here in winter. (rain)","rains",["rain","raines"],"it → + s."],
  ["The meeting ___ one hour. (last)","lasts",["last","lastes"],"it → + s."],
  ["He ___ the window when it’s hot. (open)","opens",["open","openes"],"he → + s."],
  ["She ___ her keys every day! (lose)","loses",["lose","losses"],"she → + s."],
  ["He ___ at the weekend. (relax)","relaxes",["relaxs","relax"],"-x → + es."],
  ["My dad ___ the car in the garage. (fix)","fixes",["fixs","fix"],"-x → + es."],
  ["She ___ her hair every morning. (brush)","brushes",["brushs","brush"],"-sh → + es."],
  ["The plane ___ to Lima. (fly)","flies",["flys","fly"],"Consonante + y → ies."],
  ["He ___ the shopping bags. (carry)","carries",["carrys","carry"],"Consonante + y → ies."],
  ["She ___ the piano very well. (play)","plays",["plaies","play"],"Vocal + y → + s."],
  ["My cousin ___ in a bank. (work)","works",["work","workes"],"he/she → + s."],
  ["He ___ at home on Mondays. (be)","is",["are","be"],"he → is."],
  ["My friends ___ very funny. (be)","are",["is","am"],"Plural → are."],
  ["I ___ not ready. (be)","am",["is","are"],"I → am."],
  ["Mark ___ a new phone. (have)","has",["have","haves"],"Mark = he → has."],
  ["We ___ English on Tuesdays. (have)","have",["has","haves"],"we → have."],
  ["He ___ not here today. (be)","is",["does","has"],"Con un lugar: be."],
  ["She ___ have a car. (not)","doesn’t",["don’t","hasn’t"],"she → doesn’t have."],
  ["We ___ live in the city. (not)","don’t",["doesn’t","aren’t"],"we → don’t."],
  ["___ it rain a lot in London?","Does",["Do","Is"],"it → Does."],
  ["___ your friends like football?","Do",["Does","Are"],"Plural → Do."],
  ["How ___ you go to work?","do",["does","are"],"you → do."],
  ["How much ___ this shirt cost?","does",["do","is"],"this shirt = it → does."],
  ["___ you tired?","Are",["Do","Does"],"tired es un adjetivo: be."],
  ["___ he your brother?","Is",["Does","Do"],"Con un sustantivo: be."],
  ["Yes, she ___. (Does she work here?)","does",["do","is"],"Respuesta corta: Yes, she does."],
  ["No, I ___. (Do you smoke?)","don’t",["doesn’t","am not"],"Respuesta corta: No, I don’t."],
  ["Yes, they ___. (Are they at home?)","are",["do","is"],"Pregunta con be → respuesta con be."],
  ["My brother never ___ his room. (clean)","cleans",["clean","cleanes"],"he → + s, también con never."],
  ["She usually ___ lunch at one. (eat)","eats",["eat","eates"],"she → + s."],
  ["We often ___ our grandparents. (visit)","visit",["visits","visites"],"we: forma base."],
  ["The kids ___ in the park after school. (play)","play",["plays","plaies"],"Plural: forma base."],
  ["Everybody ___ her. (know)","knows",["know","knowes"],"everybody = singular → + s."],
  ["The bus ___ at the station. (stop)","stops",["stop","stopes"],"it → + s."],
  ["Water ___ at zero degrees. (freeze)","freezes",["freeze","freezs"],"it → + s."]]},
 vA2:{lv:'A2',t:'Verbos: pasado y present perfect',items:[
  ['I ___ a letter yesterday. (write)','wrote',['writed','written'],'write → wrote.'],
  ['She ___ the train. (catch)','caught',['catched','cought'],'catch → caught.'],
  ['We ___ in a nice hotel. (stay)','stayed',['staid','stood'],'vocal + y: + ed.'],
  ['He has ___ to Japan. (fly)','flown',['flew','flied'],'Participio de fly: flown.'],
  ['I have ___ my phone. (lose)','lost',['losed','lose'],'lose → lost → lost.'],
  ['They ___ married in 2020. (get)','got',['getted','gotten'],'get → got.'],
  ['She ___ me the truth. (tell)','told',['telled','tell'],'tell → told.'],
  ['I ___ to the party. (not go)','didn’t go',['didn’t went','don’t went'],'didn’t + forma base.'],
  ['Have you ___ the news? (hear)','heard',['heared','hear'],'hear → heard.'],
  ['We ___ the house last year. (sell)','sold',['selled','sell'],'sell → sold.'],
  ['He has ___ a lot of money. (spend)','spent',['spended','spend'],'spend → spent → spent.'],
  ['I ___ the window. (break)','broke',['breaked','broken'],'Pasado: broke. Participio: broken.'],
  ["I ___ my old car last year. (sell)","sold",["selled","sell"],"sell → sold."],
  ["She has ___ the book. (read)","read",["readed","red"],"read → read → read (se pronuncia “red”)."],
  ["We ___ a taxi to the airport. (take)","took",["taked","taken"],"take → took."],
  ["He has ___ his leg. (break)","broken",["broke","breaked"],"break → broke → broken."],
  ["They ___ the match. (win)","won",["winned","win"],"win → won."],
  ["I have ___ a lot of money this month. (spend)","spent",["spended","spend"],"spend → spent."],
  ["She ___ to me in Spanish. (speak)","spoke",["speaked","spoken"],"speak → spoke."],
  ["Have you ever ___ a horse? (ride)","ridden",["rode","rided"],"ride → rode → ridden."],
  ["We ___ our friends at the airport. (meet)","met",["meeted","meet"],"meet → met."],
  ["I’ve ___ that film three times. (see)","seen",["saw","seed"],"see → saw → seen."],
  ["I ___ my keys at home yesterday. (leave)","left",["leaved","leaft"],"leave → left."],
  ["We ___ a lot at the party. (dance)","danced",["dancd","danceed"],"-e final: + d."],
  ["She ___ a new dress last week. (buy)","bought",["buyed","brought"],"buy → bought."],
  ["He ___ the bus this morning. (miss)","missed",["mist","missd"],"Regular: + ed."],
  ["They ___ to Mexico in 2019. (travel)","travelled",["travelt","traveld"],"Regular: travelled (EE. UU.: traveled)."],
  ["I ___ very tired last night. (feel)","felt",["feeled","fell"],"feel → felt."],
  ["She ___ me a nice present. (give)","gave",["gived","given"],"give → gave."],
  ["We ___ the film last night. (watch)","watched",["watcht","watch"],"Regular: + ed."],
  ["He ___ his finger with a knife. (cut)","cut",["cutted","cuted"],"cut → cut → cut."],
  ["I ___ coffee at the station. (drink)","drank",["drinked","drunk"],"drink → drank → drunk."],
  ["They ___ in the sea all day. (swim)","swam",["swimmed","swum"],"swim → swam → swum."],
  ["She ___ the answer. (know)","knew",["knowed","known"],"know → knew."],
  ["I ___ a strange noise. (hear)","heard",["heared","hear"],"hear → heard."],
  ["We ___ at a small café. (stop)","stopped",["stoped","stopt"],"Vocal + consonante corta: se dobla."],
  ["He ___ the job in March. (start)","started",["start","startted"],"Regular: + ed."],
  ["She ___ English in London. (study)","studied",["studyed","studed"],"Consonante + y → ied."],
  ["My phone ___ last night. (die)","died",["dieed","dyed"],"-e final: + d."],
  ["I ___ my homework before dinner. (do)","did",["done","doed"],"do → did."],
  ["We ___ a great time. (have)","had",["haved","has"],"have → had."],
  ["They ___ at home yesterday. (be)","were",["was","are"],"they → were."],
  ["I ___ late for work. (be)","was",["were","am"],"I → was."],
  ["She ___ happy with the result. (be)","was",["were","is"],"she → was."],
  ["You ___ right. (be, pasado)","were",["was","are"],"you → were."],
  ["He ___ me a long email. (send)","sent",["sended","send"],"send → sent."],
  ["I ___ my wallet on the bus. (find)","found",["finded","find"],"find → found."],
  ["She ___ down and cried. (sit)","sat",["sitted","seat"],"sit → sat."],
  ["We ___ for two hours. (wait)","waited",["waitted","wait"],"Regular: + ed."],
  ["He ___ the door. (shut)","shut",["shutted","shot"],"shut → shut → shut."],
  ["The children ___ in bed early. (go)","went",["goed","gone"],"go → went."],
  ["I ___ to call you. (forget)","forgot",["forgetted","forgotten"],"forget → forgot."],
  ["She ___ a cake for my birthday. (make)","made",["maked","make"],"make → made."],
  ["We ___ the game 3–1. (lose)","lost",["losed","loose"],"lose → lost."],
  ["He ___ very fast. (run)","ran",["runned","run"],"run → ran → run."],
  ["I ___ him at a party. (meet)","met",["meeted","meet"],"meet → met."],
  ["She ___ a song for us. (sing)","sang",["singed","sung"],"sing → sang → sung."],
  ["They ___ a new house. (build)","built",["builded","build"],"build → built."],
  ["I ___ go out last night. (not)","didn’t",["don’t","wasn’t"],"Pasado negativo: didn’t + base."],
  ["She didn’t ___ the email. (read)","read",["readed","reads"],"Después de didn’t: forma base."],
  ["We didn’t ___ anything. (buy)","buy",["bought","buyed"],"Después de didn’t: forma base."],
  ["Did you ___ the news? (see)","see",["saw","seen"],"Did + forma base."],
  ["___ you enjoy the trip?","Did",["Do","Were"],"Pregunta en pasado: Did."],
  ["Where ___ you go on holiday?","did",["do","were"],"Pasado: did."],
  ["___ she at work yesterday?","Was",["Did","Were"],"Con un lugar: was."],
  ["___ they happy?","Were",["Did","Was"],"they → were."],
  ["What did he ___? (say)","say",["said","says"],"did + forma base."],
  ["I have ___ this book. (read)","read",["readed","red"],"read → read → read."],
  ["She has ___ home. (go)","gone",["went","goed"],"go → went → gone."],
  ["We have ___ in this city for ten years. (live)","lived",["live","living"],"Participio regular: lived."],
  ["Have you ever ___ sushi? (eat)","eaten",["ate","eated"],"eat → ate → eaten."],
  ["He has ___ his homework. (do)","done",["did","doed"],"do → did → done."],
  ["I have ___ my passport! (lose)","lost",["losed","lose"],"lose → lost → lost."],
  ["They have ___ a new car. (buy)","bought",["buyed","buy"],"buy → bought → bought."],
  ["She has ___ to Paris twice. (be)","been",["was","gone"],"Experiencias: has been."],
  ["Have you ___ my keys? (see)","seen",["saw","seed"],"see → saw → seen."],
  ["We have ___ dinner. (have)","had",["have","haved"],"have → had → had."],
  ["He has ___ me three times today. (call)","called",["call","calling"],"Participio regular: called."],
  ["I’ve ___ a letter to the bank. (write)","written",["wrote","writed"],"write → wrote → written."],
  ["The film has ___. (begin)","begun",["began","beginned"],"begin → began → begun."],
  ["She has ___ a lot of weight. (lose)","lost",["losed","loosed"],"lose → lost → lost."],
  ["I have never ___ a plane. (fly)","flown",["flew","flied"],"fly → flew → flown."],
  ["Have they ___ the house yet? (sell)","sold",["selled","sell"],"sell → sold → sold."],
  ["He has ___ the window. (break)","broken",["broke","breaked"],"break → broke → broken."],
  ["We’ve ___ the tickets. (get)","got",["getted","get"],"get → got → got (EE. UU.: gotten)."],
  ["She has ___ a new job. (find)","found",["finded","find"],"find → found → found."],
  ["I haven’t ___ him for years. (see)","seen",["saw","see"],"haven’t + participio."],
  ["___ you finished yet?","Have",["Did","Has"],"you → Have + participio."],
  ["___ she ever been to Spain?","Has",["Have","Did"],"she → Has."],
  ["I ___ never seen snow. (have)","have",["has","did"],"I → have."],
  ["He ___ just left. (have)","has",["have","did"],"he → has."],
  ["They haven’t ___ yet. (arrive)","arrived",["arrive","arriving"],"Participio regular: arrived."],
  ["She ___ to the cinema yesterday. (go)","went",["has gone","goes"],"yesterday → past simple."],
  ["I ___ that film last week. (see)","saw",["have seen","seen"],"last week → past simple."],
  ["We ___ here since 2018. (live)","have lived",["lived","live"],"since → present perfect."],
  ["He ___ in Rome in 2015. (live)","lived",["has lived","lives"],"Con un año: past simple."],
  ["I ___ my homework. Look! (finish)","have finished",["finished yesterday","finish"],"Resultado ahora: present perfect."],
  ["She ___ three cups of coffee today. (drink)","has drunk",["drunk","drinked"],"today (aún no termina) → present perfect."],
  ["They ___ married two years ago. (get)","got",["have got","get"],"ago → past simple."],
  ["I ___ him since Monday. (not see)","haven’t seen",["didn’t see","don’t see"],"since → present perfect."],
  ["When ___ you arrive?","did",["have","do"],"When → past simple."],
  ["How long ___ you known her?","have",["did","do"],"How long … hasta ahora: have."],
  ["She ___ the bill. (pay)","paid",["payed","pay"],"pay → paid."],
  ["He ___ in a very nice hotel. (stay)","stayed",["staid","stood"],"Vocal + y: + ed."],
  ["I ___ the shopping bags. (carry)","carried",["carryed","carred"],"Consonante + y → ied."],
  ["We ___ a table for four. (book)","booked",["bookt","book"],"Regular: + ed."],
  ["She ___ her mind. (change)","changed",["changd","changeed"],"-e final: + d."],
  ["The baby ___ all night. (cry)","cried",["cryed","cride"],"Consonante + y → ied."],
  ["He ___ me to dinner. (invite)","invited",["invitted","invite"],"-e final: + d."],
  ["They ___ the trip in May. (plan)","planned",["planed","plan"],"Vocal + consonante corta: se dobla."],
  ["I ___ to her about it. (talk)","talked",["talkt","talk"],"Regular: + ed."],
  ["She ___ the light on. (turn)","turned",["turnd","turn"],"Regular: + ed."],
  ["He ___ his coat on the chair. (put)","put",["putted","puts"],"put → put → put."],
  ["I ___ about you yesterday. (think)","thought",["thinked","thank"],"think → thought."],
  ["She ___ me the way. (show)","showed",["shew","shown"],"show → showed (participio shown)."],
  ["We ___ our bikes to the beach. (ride)","rode",["rided","ridden"],"ride → rode → ridden."],
  ["He ___ the ball over the wall. (throw)","threw",["throwed","thrown"],"throw → threw → thrown."],
  ["My dog ___ the postman. (bite)","bit",["bited","bitten"],"bite → bit → bitten."],
  ["I ___ my friend some money. (lend)","lent",["lended","lend"],"lend → lent."],
  ["She ___ a picture of the city. (draw)","drew",["drawed","drawn"],"draw → drew → drawn."],
  ["The phone ___ twice. (ring)","rang",["ringed","rung"],"ring → rang → rung."],
  ["I ___ up at six today. (wake)","woke",["waked","woken"],"wake → woke → woken."]]},
 vB1:{lv:'B1',t:'Verbos irregulares: las 3 formas',items:[
  ['begin, ___, begun','began',['begined','begun'],'Patrón i → a → u.'],
  ['drink, drank, ___','drunk',['drinked','drank'],'Patrón i → a → u.'],
  ['write, ___, written','wrote',['writed','writ'],'Patrón i → o → i(tten).'],
  ['choose, chose, ___','chosen',['choosed','chose'],'Participio con -en.'],
  ['bring, ___, brought','brought',['brang','bringed'],'-ought: bring, buy, think.'],
  ['teach, taught, ___','taught',['teached','tought'],'-aught: teach, catch.'],
  ['put, ___, put','put',['putted','pat'],'Las tres formas iguales.'],
  ['come, came, ___','come',['came','comed'],'Participio igual al infinitivo.'],
  ['know, ___, known','knew',['knowed','known'],'Patrón ow → ew → own.'],
  ['grow, grew, ___','grown',['grew','growed'],'Patrón ow → ew → own.'],
  ['keep, ___, kept','kept',['keeped','kep'],'-ee → -e + t: keep, sleep, feel (felt).'],
  ['become, became, ___','become',['became','becomed'],'Como come.'],
  ["fly, ___, flown","flew",["flied","flown"],"fly → flew → flown."],
  ["eat, ate, ___","eaten",["ate","eated"],"eat → ate → eaten."],
  ["speak, ___, spoken","spoke",["speaked","spoken"],"speak → spoke → spoken."],
  ["take, took, ___","taken",["took","taked"],"take → took → taken."],
  ["think, ___, thought","thought",["thinked","thank"],"think → thought → thought."],
  ["drive, drove, ___","driven",["drove","drived"],"drive → drove → driven."],
  ["find, ___, found","found",["finded","fand"],"find → found → found."],
  ["swim, swam, ___","swum",["swam","swimmed"],"swim → swam → swum."],
  ["leave, ___, left","left",["leaved","leaft"],"leave → left → left."],
  ["give, gave, ___","given",["gave","gived"],"give → gave → given."],
  ["sing, ___, sung","sang",["singed","sung"],"Patrón i → a → u."],
  ["ring, rang, ___","rung",["rang","ringed"],"Patrón i → a → u."],
  ["swim, ___, swum","swam",["swimmed","swum"],"Patrón i → a → u."],
  ["begin, began, ___","begun",["began","beginned"],"Patrón i → a → u."],
  ["sink, ___, sunk","sank",["sinked","sunk"],"Patrón i → a → u."],
  ["drink, ___, drunk","drank",["drinked","drunk"],"Patrón i → a → u."],
  ["shrink, shrank, ___","shrunk",["shrank","shrinked"],"Patrón i → a → u."],
  ["run, ___, run","ran",["runned","run"],"Como come: el participio es igual al infinitivo."],
  ["buy, ___, bought","bought",["buyed","brought"],"-ought: buy, bring, think, fight."],
  ["bring, brought, ___","brought",["brang","bringed"],"-ought: bring, buy, think."],
  ["think, thought, ___","thought",["thinked","thank"],"-ought: think, bring, buy."],
  ["fight, ___, fought","fought",["fighted","fight"],"-ought: fight, buy, think."],
  ["seek, ___, sought","sought",["seeked","saught"],"-ought: seek, buy, think."],
  ["catch, ___, caught","caught",["catched","cought"],"-aught: catch, teach."],
  ["teach, ___, taught","taught",["teached","tought"],"-aught: teach, catch."],
  ["sleep, ___, slept","slept",["sleeped","slep"],"-ee → -e + t: sleep, keep, feel."],
  ["feel, felt, ___","felt",["feeled","fell"],"-ee → -e + t: feel, keep, sleep."],
  ["meet, ___, met","met",["meeted","meet"],"-ee → -e: meet, feed."],
  ["feed, fed, ___","fed",["feeded","feed"],"-ee → -e: feed, meet."],
  ["lead, ___, led","led",["leaded","lead"],"-ea → -e: lead, read."],
  ["mean, meant, ___","meant",["meaned","ment"],"Agrega -t: mean, meant, meant."],
  ["send, ___, sent","sent",["sended","send"],"-d → -t: send, spend, lend, build."],
  ["spend, spent, ___","spent",["spended","spend"],"-d → -t: spend, send, lend."],
  ["lend, ___, lent","lent",["lended","lend"],"-d → -t: lend, send, spend."],
  ["build, built, ___","built",["builded","build"],"-d → -t: build, send."],
  ["bend, ___, bent","bent",["bended","bend"],"-d → -t: bend, send."],
  ["lose, ___, lost","lost",["losed","loose"],"lose → lost → lost."],
  ["sell, sold, ___","sold",["selled","sell"],"-ell → -old: sell, tell."],
  ["tell, ___, told","told",["telled","tell"],"-ell → -old: tell, sell."],
  ["hold, held, ___","held",["holded","hold"],"hold → held → held."],
  ["stand, ___, stood","stood",["standed","stand"],"stand → stood → stood."],
  ["understand, understood, ___","understood",["understanded","understand"],"Como stand: stood."],
  ["sit, ___, sat","sat",["sitted","seat"],"sit → sat → sat."],
  ["get, ___, got","got",["getted","get"],"get → got → got (EE. UU.: gotten)."],
  ["win, won, ___","won",["winned","win"],"win → won → won."],
  ["make, ___, made","made",["maked","make"],"make → made → made."],
  ["pay, paid, ___","paid",["payed","pay"],"pay → paid; say → said."],
  ["say, ___, said","said",["sayed","say"],"say → said → said."],
  ["hear, heard, ___","heard",["heared","hear"],"hear → heard → heard."],
  ["find, found, ___","found",["finded","find"],"find → found → found."],
  ["have, ___, had","had",["haved","has"],"have → had → had."],
  ["hang, ___, hung","hung",["hanged","hang"],"hang → hung (colgar un objeto)."],
  ["dig, ___, dug","dug",["digged","dig"],"dig → dug → dug."],
  ["stick, stuck, ___","stuck",["sticked","stack"],"stick → stuck → stuck."],
  ["shoot, ___, shot","shot",["shooted","shoot"],"shoot → shot → shot."],
  ["light, ___, lit","lit",["lighted up","light"],"light → lit → lit."],
  ["cut, ___, cut","cut",["cutted","cat"],"Las tres formas iguales."],
  ["let, let, ___","let",["letted","lat"],"Las tres formas iguales."],
  ["hit, ___, hit","hit",["hitted","hat"],"Las tres formas iguales."],
  ["hurt, hurt, ___","hurt",["hurted","hort"],"Las tres formas iguales."],
  ["cost, ___, cost","cost",["costed","cast"],"Las tres formas iguales."],
  ["shut, shut, ___","shut",["shutted","shot"],"Las tres formas iguales."],
  ["set, ___, set","set",["setted","sat"],"Las tres formas iguales."],
  ["quit, quit, ___","quit",["quitted","quat"],"Las tres formas iguales."],
  ["read, ___, read","read",["readed","red"],"Se escriben igual; el pasado suena “red”."],
  ["spread, spread, ___","spread",["spreaded","spred"],"Las tres formas iguales."],
  ["come, ___, come","came",["comed","come"],"come → came → come."],
  ["become, ___, become","became",["becomed","become"],"Como come."],
  ["run, ran, ___","run",["ran","runned"],"El participio es igual al infinitivo."],
  ["see, ___, seen","saw",["seed","seen"],"see → saw → seen."],
  ["see, saw, ___","seen",["saw","seed"],"see → saw → seen."],
  ["go, ___, gone","went",["goed","gone"],"go → went → gone."],
  ["go, went, ___","gone",["went","goed"],"go → went → gone."],
  ["do, did, ___","done",["did","doed"],"do → did → done."],
  ["be, ___, been","was / were",["be / were","is / was"],"be tiene dos pasados: was y were."],
  ["eat, ___, eaten","ate",["eated","eaten"],"eat → ate → eaten."],
  ["fall, ___, fallen","fell",["falled","felt"],"fall → fell → fallen."],
  ["fall, fell, ___","fallen",["fell","falled"],"Participio con -en."],
  ["take, ___, taken","took",["taked","taken"],"take → took → taken."],
  ["shake, shook, ___","shaken",["shook","shaked"],"Como take: shook, shaken."],
  ["give, ___, given","gave",["gived","given"],"give → gave → given."],
  ["forgive, forgave, ___","forgiven",["forgave","forgived"],"Como give: gave, given."],
  ["forget, forgot, ___","forgotten",["forgot","forgetted"],"forget → forgot → forgotten."],
  ["get, got, ___","got",["getted","gotted"],"get → got → got (EE. UU.: gotten)."],
  ["write, wrote, ___","written",["wrote","writed"],"Patrón i → o → i(tten)."],
  ["ride, ___, ridden","rode",["rided","ridden"],"Patrón i → o → i(dden)."],
  ["ride, rode, ___","ridden",["rode","rided"],"Patrón i → o → i(dden)."],
  ["drive, ___, driven","drove",["drived","driven"],"Patrón i → o → i(ven)."],
  ["rise, rose, ___","risen",["rose","rised"],"Patrón i → o → i(sen)."],
  ["bite, ___, bitten","bit",["bited","bitten"],"bite → bit → bitten."],
  ["hide, hid, ___","hidden",["hid","hided"],"hide → hid → hidden."],
  ["speak, spoke, ___","spoken",["spoke","speaked"],"Patrón ea → o → o(ken)."],
  ["break, ___, broken","broke",["breaked","broken"],"break → broke → broken."],
  ["break, broke, ___","broken",["broke","breaked"],"break → broke → broken."],
  ["choose, ___, chosen","chose",["choosed","chosen"],"choose → chose → chosen."],
  ["steal, ___, stolen","stole",["stealed","stolen"],"steal → stole → stolen."],
  ["steal, stole, ___","stolen",["stole","stealed"],"Participio con -en."],
  ["freeze, froze, ___","frozen",["froze","freezed"],"freeze → froze → frozen."],
  ["wake, ___, woken","woke",["waked","woken"],"wake → woke → woken."],
  ["wear, ___, worn","wore",["weared","worn"],"Patrón ear → ore → orn."],
  ["wear, wore, ___","worn",["wore","weared"],"Patrón ear → ore → orn."],
  ["tear, tore, ___","torn",["tore","teared"],"Patrón ear → ore → orn."],
  ["swear, ___, sworn","swore",["sweared","sworn"],"Patrón ear → ore → orn."],
  ["throw, ___, thrown","threw",["throwed","thrown"],"Patrón ow → ew → own."],
  ["blow, blew, ___","blown",["blew","blowed"],"Patrón ow → ew → own."],
  ["draw, ___, drawn","drew",["drawed","drawn"],"draw → drew → drawn."],
  ["fly, flew, ___","flown",["flew","flied"],"fly → flew → flown."],
  ["show, showed, ___","shown",["showed","shew"],"Pasado regular, participio shown."],
  ["___, sat, sat","sit",["sat","seat"],"Infinitivo: sit."],
  ["___, caught, caught","catch",["caught","cought"],"Infinitivo: catch."],
  ["___, thought, thought","think",["thank","thought"],"Infinitivo: think."]]},
 pastc:{lv:'B1',t:'Past continuous',items:[
  ['I ___ TV when you called. (watch)','was watching',['watched','were watching'],'Acción larga de fondo: was + -ing.'],
  ['They ___ dinner at eight. (have)','were having',['was having','had having'],'they → were + -ing.'],
  ['While she was driving, her phone ___. (ring)','rang',['was ringing','rung'],'La acción corta que interrumpe va en past simple.'],
  ['What ___ you doing at ten last night?','were',['was','did'],'you → were.'],
  ['It ___ raining when we left.','was',['were','did'],'it → was.'],
  ['I ___ the answer. (know)','knew',['was knowing','were knowing'],'know es verbo de estado: no va en -ing.'],
  ['He fell ___ he was running.','while',['when','during'],'while + acción larga.'],
  ['We ___ sleeping when the alarm went off.','were',['was','are'],'we → were.'],
  ['I was cooking ___ the lights went out.','when',['while','during'],'when + la acción corta.'],
  ['She ___ not listening to the teacher.','was',['were','did'],'she → was not.'],
  ["I ___ when the phone rang. (cook)","was cooking",["cooked","am cooking"],"Acción larga interrumpida: past continuous."],
  ["While we ___ dinner, the lights went out. (have)","were having",["had","are having"],"while + acción en curso: past continuous."],
  ["She ___ her ankle while she was running. (break)","broke",["was breaking","breaked"],"Acción corta que interrumpe: past simple."],
  ["At 8 p.m. yesterday I ___ TV.","was watching",["watched","watch"],"Acción en curso en un momento del pasado."],
  ["They ___ talking when the teacher came in.","were",["was","did"],"they → were + -ing."],
  ["What were you ___ when I called? (do)","doing",["do","did"],"were + -ing."],
  ["It ___ snowing all night.","was",["were","did"],"it → was + -ing."],
  ["He ___ the answer, so he didn’t say anything. (not know)","didn’t know",["wasn’t knowing","not knew"],"know no va en continuo."],
  ["___ she sleeping when you arrived?","Was",["Were","Did"],"Pregunta: Was she …?"],
  ["We saw an accident while we ___ home. (drive)","were driving",["drove","are driving"],"while + past continuous."]]},
 usedto:{lv:'B1',t:'used to',items:[
  ['I ___ smoke, but I stopped.','used to',['use to','was used to'],'Hábito pasado: used to.'],
  ['Did you ___ play football?','use to',['used to','using to'],'Con did se quita la d: use to.'],
  ['She didn’t ___ like coffee.','use to',['used to','uses to'],'Con didn’t: use to.'],
  ['I’m used to ___ early.','getting up',['get up','got up'],'be used to + -ing.'],
  ['There ___ be a cinema here.','used to',['use to','is used to'],'Situación pasada que ya no existe.'],
  ['I ___ get up at seven every day. (ahora)','usually',['use to','used to'],'En presente no existe “use to”: usually.'],
  ['He is getting used to ___ in English.','working',['work','worked'],'get used to + -ing.'],
  ['We used to ___ in a small flat.','live',['living','lived'],'used to + verbo base.'],
  ['My grandfather used to ___ me stories.','tell',['telling','told'],'used to + verbo base.'],
  ['You’ll soon get used to the ___.','cold',['be cold','being colder'],'get used to + sustantivo.'],
  ["I ___ have long hair when I was a kid.","used to",["use to","am used to"],"Hábito/estado pasado: used to."],
  ["We didn’t use to ___ much money. (have)","have",["had","having"],"didn’t use to + verbo base."],
  ["She isn’t used to ___ so much. (work)","working",["work","worked"],"be used to + -ing."],
  ["Where did you ___ live?","use to",["used to","using to"],"En preguntas: did … use to."],
  ["I can’t get used to ___ on the left. (drive)","driving",["drive","drove"],"get used to + -ing."],
  ["There ___ to be a park here.","used",["use","was used"],"There used to be …"],
  ["My dad used to ___ me to school. (take)","take",["taking","took"],"used to + verbo base."],
  ["I’m used to the ___ now.","noise",["make noise","noisy"],"be used to + sustantivo."],
  ["He ___ to smoke, but he stopped.","used",["use","uses"],"Afirmativo: used to."],
  ["Did they use to ___ together? (work)","work",["working","worked"],"did … use to + verbo base."]]},
 cond1:{lv:'B1',t:'Condicionales 0 y 1',items:[
  ['If it ___ tomorrow, we will stay home.','rains',['will rain','rained'],'Después de if, presente.'],
  ['If you heat ice, it ___.','melts',['will melt','melted'],'Verdad general: presente y presente.'],
  ['I ___ you if I need help.','will call',['call','would call'],'Primer condicional: will + verbo.'],
  ['___ we hurry, we’ll miss the bus.','Unless',['If','When'],'unless = if not.'],
  ['I’ll text you when I ___.','arrive',['will arrive','arrived'],'Después de when (futuro), presente.'],
  ['As soon as she ___, we’ll start.','comes',['will come','come'],'as soon as + presente.'],
  ['If you don’t study, you ___ the exam.','will fail',['fail','would fail'],'Consecuencia futura: will.'],
  ['What will you do if they ___ you the job?','offer',['will offer','offered'],'Después de if, presente.'],
  ['If he ___ late again, he will lose his job.','is',['will be','was'],'Después de if, presente.'],
  ['We won’t go out ___ it stops raining.','unless',['if','because'],'unless = a menos que.'],
  ["If you ___ the button, the door opens.","press",["will press","pressed"],"Condicional 0: if + presente, presente."],
  ["If it’s sunny, we ___ to the beach.","will go",["go to","would go"],"Condicional 1: if + presente, will + verbo."],
  ["I won’t go ___ you come with me.","unless",["if","when"],"unless = a menos que."],
  ["If she ___ the train, she’ll be late.","misses",["will miss","missed"],"Después de if, presente (no will)."],
  ["Call me when you ___ home.","get",["will get","got"],"when + presente para el futuro."],
  ["If you mix blue and yellow, you ___ green.","get",["will got","would get"],"Verdad general: condicional 0."],
  ["What ___ you do if it rains?","will",["do","would"],"Condicional 1: What will you do if …?"],
  ["If I see him, I ___ him.","’ll tell",["tell","told"],"Resultado futuro: will."],
  ["We’ll stay here until the rain ___.","stops",["will stop","stopped"],"until + presente."],
  ["If you don’t hurry, we ___ late.","’ll be",["are","would be"],"Condicional 1: will be."]]},
 cond2:{lv:'B1',t:'Segundo condicional',items:[
  ['If I ___ more money, I would buy a house.','had',['have','would have'],'if + past simple.'],
  ['If I ___ you, I would take the job.','were',['am','would be'],'If I were you.'],
  ['She ___ travel more if she had time.','would',['will','does'],'Segundo condicional: would.'],
  ['What would you do if you ___ the lottery?','won',['win','would win'],'if + past simple.'],
  ['If we lived near the sea, we ___ every day.','would swim',['will swim','swam'],'would + verbo base.'],
  ['I wouldn’t do that if I ___ you.','were',['was being','am'],'If I were you.'],
  ['If he ___ English, he could work abroad.','spoke',['speaks','would speak'],'if + past simple.'],
  ['If I got the job, I ___ to London.','would move',['will move','moved'],'Imaginario: would.'],
  ['If it ___ cheaper, I would buy it.','was',['is','will be'],'if + past simple (was o were).'],
  ['If she knew the answer, she ___ tell us.','would',['will','is'],'would + verbo base.'],
  ["If I ___ a car, I would drive to work.","had",["have","would have"],"Condicional 2: if + pasado."],
  ["I ___ him if I knew his number.","would call",["will call","called"],"Resultado: would + verbo."],
  ["If she ___ here, she would know what to do.","were",["is","be"],"Con be se usa were para todas las personas."],
  ["What ___ you do if you lost your job?","would",["will","did"],"Pregunta: What would you do if …?"],
  ["If they ___ harder, they would pass.","studied",["study","would study"],"if + pasado."],
  ["We ___ buy that house if it weren’t so expensive.","would",["will","did"],"would + verbo."],
  ["If I ___ fly, I would go to the moon.","could",["can","would"],"if + could (habilidad imaginaria)."],
  ["She would be happier if she ___ in the city.","didn’t live",["doesn’t live","wouldn’t live"],"if + pasado negativo."],
  ["If I were rich, I ___ work.","wouldn’t",["won’t","don’t"],"Resultado negativo: wouldn’t."],
  ["If you ___ more, you’d feel better. (sleep)","slept",["sleep","would sleep"],"if + pasado."]]},
 passive:{lv:'B1',t:'La voz pasiva',items:[
  ['English ___ spoken in many countries.','is',['are','was being'],'Presente: is + participio.'],
  ['The bridge ___ built in 1890.','was',['is','were'],'Pasado: was + participio.'],
  ['The report has been ___.','sent',['send','sending'],'has been + participio.'],
  ['These cars ___ made in Japan.','are',['is','was'],'Plural, presente: are + participio.'],
  ['The results will ___ published tomorrow.','be',['been','being'],'will be + participio.'],
  ['The window was broken ___ the kids.','by',['from','of'],'Quien lo hace va con by.'],
  ['The data ___ collected last year.','was',['is','has'],'Pasado: was + participio.'],
  ['It must be ___ today.','done',['do','did'],'modal + be + participio.'],
  ['My bike ___ stolen yesterday.','was',['has','is'],'Pasado: was stolen.'],
  ['The emails ___ been answered.','have',['has','are'],'Plural: have been + participio.'],
  ["Rice ___ grown in Asia.","is",["are","was being"],"Hecho general: is + participio."],
  ["The letter ___ sent yesterday.","was",["is","were"],"Pasado singular: was."],
  ["The new hospital ___ opened next year.","will be",["is","was"],"Futuro: will be + participio."],
  ["My phone ___ been stolen!","has",["have","is"],"Present perfect pasivo: has been."],
  ["The house is ___ painted right now.","being",["been","be"],"Pasiva continua: is being."],
  ["The books ___ written by a famous author.","were",["was","are being"],"Pasado plural: were."],
  ["The meeting has been ___. (cancel)","cancelled",["cancel","cancelling"],"Participio: cancelled."],
  ["This song was ___ by Shakira. (sing)","sung",["sang","singed"],"sing → sang → sung."],
  ["Cars must not ___ parked here.","be",["been","being"],"Modal + be + participio."],
  ["Where ___ you born?","were",["was","did"],"be born: Where were you born?"]]},
 rel:{lv:'B1',t:'who, which, where, whose',items:[
  ['The woman ___ called is my boss.','who',['which','where'],'Persona: who.'],
  ['This is the laptop ___ I bought.','which',['who','where'],'Cosa: which.'],
  ['That’s the café ___ we met.','where',['which','who'],'Lugar: where.'],
  ['The man ___ car was stolen called the police.','whose',['who','which'],'De quien: whose.'],
  ['My sister, ___ lives in Madrid, is a doctor.','who',['that','which'],'Con comas no va that.'],
  ['The film ___ we saw was great.','that',['who','where'],'that sirve para cosas.'],
  ['I need a colleague ___ speaks German.','who',['which','whose'],'Persona: who.'],
  ['The house ___ I grew up is now a shop.','where',['which','who'],'Lugar: where.'],
  ['Is this the bus ___ goes to the airport?','that',['who','where'],'Cosa: that o which.'],
  ['The student ___ project won got a prize.','whose',['who','that'],'El proyecto de él: whose.'],
  ["The man ___ lives next door is a doctor.","who",["which","where"],"Persona: who."],
  ["The book ___ you lent me is great.","that",["who","where"],"Cosa: that / which."],
  ["That’s the hotel ___ we stayed.","where",["which","who"],"Lugar: where."],
  ["The girl ___ father is a pilot is my friend.","whose",["who","which"],"Posesión: whose."],
  ["I don’t like films ___ end badly.","that",["who","what"],"Cosa: that / which."],
  ["Do you know anyone ___ can fix computers?","who",["which","whose"],"Persona: who."],
  ["Santiago, ___ is the capital, is very big.","which",["that","where"],"Oración explicativa con comas: which (no that)."],
  ["The day ___ we met was rainy.","when",["where","which"],"Tiempo: when."],
  ["This is the colleague ___ I told you about.","who",["which","whose"],"Persona: who / that."],
  ["The phone ___ I bought broke after a week.","that",["who","what"],"Cosa: that / which."]]},
 ger:{lv:'B1',t:'Gerundio o infinitivo',items:[
  ['I enjoy ___.','reading',['to read','read'],'enjoy + -ing.'],
  ['She decided ___ in Chile.','to stay',['staying','stay'],'decide + to.'],
  ['Would you mind ___ the window?','opening',['to open','open'],'mind + -ing.'],
  ['We hope ___ you soon.','to see',['seeing','see'],'hope + to.'],
  ['He is good at ___.','cooking',['to cook','cook'],'Después de preposición, -ing.'],
  ['I stopped ___. Now I don’t smoke.','smoking',['to smoke','smoke'],'stop + -ing = dejar de.'],
  ['Remember ___ the door when you leave.','to lock',['locking','lock'],'remember to = acordarse de hacer.'],
  ['I’m looking forward to ___ you.','seeing',['see','to see'],'look forward to + -ing.'],
  ['They managed ___ the problem.','to solve',['solving','solve'],'manage + to.'],
  ['___ is good for your health.','Swimming',['Swim','To swimming'],'-ing como sujeto.'],
  ["I’m interested in ___ photography.","learning",["learn","to learn"],"Después de preposición: -ing."],
  ["He agreed ___ me.","to help",["helping","help"],"agree + to."],
  ["She avoids ___ in the rain.","driving",["to drive","drive"],"avoid + -ing."],
  ["I can’t afford ___ a new car.","to buy",["buying","buy"],"afford + to."],
  ["They suggested ___ a taxi.","taking",["to take","take"],"suggest + -ing."],
  ["I promise ___ on time.","to be",["being","be"],"promise + to."],
  ["She keeps ___ me the same question.","asking",["to ask","ask"],"keep + -ing."],
  ["We plan ___ to Peru next year.","to travel",["travelling","travel"],"plan + to."],
  ["Do you mind ___ a bit?","waiting",["to wait","wait"],"mind + -ing."],
  ["I forgot ___ the lights off. (no lo hice)","to turn",["turning","turn"],"forget + to = olvidarse de hacer algo."]]},
 ppc:{lv:'B1',t:'Present perfect continuous',items:[
  ['I have been ___ English for two years.','learning',['learn','learned'],'have been + -ing.'],
  ['How long ___ you been waiting?','have',['are','did'],'have you been + -ing.'],
  ['She ___ been working all day.','has',['have','is'],'she → has been.'],
  ['It has been raining ___ this morning.','since',['for','from'],'since + punto de inicio.'],
  ['We have been living here ___ ten years.','for',['since','during'],'for + duración.'],
  ['I ___ three emails. (resultado)','have written',['have been writing','am writing'],'Resultado, cuántos: perfect simple.'],
  ['I have been ___ emails all morning.','writing',['written','write'],'Duración: continuous.'],
  ['“Llevo una hora esperando”: I ___ for an hour.','have been waiting',['am waiting','wait'],'llevar + tiempo = have been + -ing.'],
  ['You look tired. What ___ you been doing?','have',['are','did'],'have been + -ing.'],
  ['They have been ___ about this for weeks.','talking',['talk','talked'],'have been + -ing.'],
  ["She’s been ___ for three hours. (study)","studying",["studied","study"],"have/has been + -ing."],
  ["We’ve been waiting ___ ages.","for",["since","from"],"Duración: for."],
  ["I’ve been feeling tired ___ Monday.","since",["for","from"],"Desde un momento: since."],
  ["Your eyes are red. ___ you been crying?","Have",["Has","Did"],"you → Have."],
  ["They’ve ___ working on this project all year.","been",["be","being"],"have been + -ing."],
  ["How long ___ she been learning Spanish?","has",["have","is"],"she → has."],
  ["I’ve ___ this book twice. (read, resultado)","read",["been reading","reading"],"Resultado terminado: present perfect simple."],
  ["It’s been ___ all day. (rain)","raining",["rained","rain"],"Acción continua hasta ahora."],
  ["He ___ been sleeping well lately.","hasn’t",["haven’t","isn’t"],"he → hasn’t been."],
  ["I’m tired because I’ve been ___. (run)","running",["run","ran"],"Causa visible ahora: present perfect continuous."]]},
 pastp:{lv:'B2',t:'Past perfect',items:[
  ['When I arrived, the film ___ started.','had',['has','have'],'Antes de otro momento pasado: had.'],
  ['She had never ___ snow before.','seen',['saw','see'],'had + participio.'],
  ['By the time we got there, everyone ___.','had left',['left','has left'],'by the time + past perfect.'],
  ['I didn’t watch it because I ___ it.','had already seen',['already saw','have already seen'],'Ya había pasado antes.'],
  ['He ___ been waiting for an hour when the bus came.','had',['has','was'],'Past perfect continuous: had been + -ing.'],
  ['After she ___ dinner, she went to bed.','had had',['has had','had have'],'had + had (participio de have).'],
  ['They ___ known each other for years before they married.','had',['have','were'],'had + participio.'],
  ['I realized I ___ my keys.','had forgotten',['have forgotten','forget'],'Pasó antes de darme cuenta.'],
  ['The train ___ already left when we reached the station.','had',['has','was'],'had already + participio.'],
  ['Had you ever ___ abroad before 2020?','worked',['work','working'],'had + participio.'],
  ["The plane ___ already left when we arrived.","had",["has","was"],"Pasado del pasado: had + participio."],
  ["I wasn’t hungry because I ___ eaten.","had",["have","was"],"Antes de otro momento pasado: had eaten."],
  ["She told me she had ___ the film. (see)","seen",["saw","see"],"had + participio."],
  ["By 2020 they ___ moved to Spain.","had",["have","were"],"by + fecha pasada: past perfect."],
  ["We ___ never been to a concert before that day.","had",["have","did"],"had never been."],
  ["When I got home, my wife ___ dinner. (cook)","had cooked",["cooked has","has cooked"],"La cena ya estaba hecha: had cooked."],
  ["He ___ worked there for ten years before he quit.","had",["has","was"],"had + participio."],
  ["___ you finished your work before the meeting?","Had",["Have","Did"],"Pregunta: Had you …?"],
  ["The shop ___ closed, so we went home.","had",["has","have"],"Ya estaba cerrada: had closed."],
  ["She hadn’t ___ about it until I told her. (hear)","heard",["hear","hearing"],"hadn’t + participio."]]},
 reported:{lv:'B2',t:'Estilo indirecto',items:[
  ['“I am tired.” → She said she ___ tired.','was',['is','will be'],'is → was.'],
  ['“I will call you.” → He said he ___ call me.','would',['will','can'],'will → would.'],
  ['“I can help.” → She said she ___ help.','could',['can','would can'],'can → could.'],
  ['“I have finished.” → He said he ___ finished.','had',['has','have'],'have done → had done.'],
  ['She ___ me that she was busy.','told',['said','say'],'tell + persona.'],
  ['He ___ that he was busy.','said',['told','told me to'],'say sin persona.'],
  ['“Where do you live?” → He asked where I ___.','lived',['do live','did live'],'Pregunta indirecta: orden normal, sin do.'],
  ['“Are you ready?” → She asked ___ I was ready.','if',['that','what'],'Preguntas de sí o no: if / whether.'],
  ['“I saw it.” → She said she ___ it.','had seen',['has seen','sees'],'Pasado → had + participio.'],
  ['“I work here.” → He said he ___ there.','worked',['works','was work'],'Presente → pasado.'],
  ["“I like it.” → She said she ___ it.","liked",["likes","like"],"Presente → pasado."],
  ["“We are leaving.” → They said they ___ leaving.","were",["are","was"],"are → were."],
  ["“I’ll be late.” → He told me he ___ be late.","would",["will","shall"],"will → would."],
  ["“I’ve lost my keys.” → She said she ___ her keys.","had lost",["has lost","lost has"],"Present perfect → past perfect."],
  ["“Don’t be late.” → He told me ___ late.","not to be",["to not","don’t be"],"Orden negativa: told me not to …"],
  ["“Call me.” → She asked me ___ her.","to call",["call","calling"],"Pedido: asked me to …"],
  ["“What time is it?” → He asked what time ___.","it was",["was it","is it"],"Pregunta indirecta: orden normal."],
  ["“I can’t come.” → She said she ___ come.","couldn’t",["can’t","won’t"],"can’t → couldn’t."],
  ["He ___ me he was tired.","told",["said","said to"],"tell + persona: told me."],
  ["“Did you see it?” → She asked if I ___ it.","had seen",["did see","saw it did"],"Pasado → past perfect."]]},
 cond3:{lv:'B2',t:'Tercer condicional',items:[
  ['If I ___ known, I would have told you.','had',['would have','have'],'if + had + participio.'],
  ['If we had left earlier, we ___ missed the flight.','wouldn’t have',['won’t have','didn’t'],'would (not) have + participio.'],
  ['She would have passed if she ___ harder.','had studied',['studied','would have studied'],'if + had + participio.'],
  ['If you had asked me, I would have ___ you.','helped',['help','helping'],'would have + participio.'],
  ['If it hadn’t rained, we ___ gone to the beach.','would have',['will have','had'],'would have + participio.'],
  ['If I had studied medicine, I ___ a doctor now.','would be',['would have been','will be'],'Mixto: resultado en el presente.'],
  ['If he ___ the bus, he wouldn’t have been late.','hadn’t missed',['didn’t miss','wouldn’t miss'],'if + had (not) + participio.'],
  ['We would have won if we ___ better.','had played',['played','have played'],'if + had + participio.'],
  ['If I had seen you, I ___ said hello.','would have',['would','had'],'would have + participio.'],
  ['If she hadn’t taken the job, she ___ live in London now.','wouldn’t',['wouldn’t have','won’t'],'Mixto: presente distinto.'],
  ["If you ___ me, I would have come.","had called",["called","would call"],"if + past perfect."],
  ["We ___ the match if we had played better.","would have won",["would win","had won"],"would have + participio."],
  ["If she hadn’t been ill, she ___ to the party.","would have gone",["would go","had gone"],"Resultado en el pasado: would have gone."],
  ["I wouldn’t have known if you ___ me.","hadn’t told",["didn’t tell","wouldn’t tell"],"if + hadn’t + participio."],
  ["If they had left on time, they ___ the train.","wouldn’t have missed",["wouldn’t miss","hadn’t missed"],"would have + participio."],
  ["___ I had more time, I would have finished.","If",["When","Unless"],"Condicional: if."],
  ["If he had saved money, he ___ a house now.","could buy",["could have bought now","had bought"],"Mixto: pasado → presente."],
  ["What would you have done if you ___ the lottery?","had won",["won","would win"],"if + past perfect."],
  ["If I ___ so tired, I would have gone out.","hadn’t been",["wasn’t","wouldn’t be"],"if + hadn’t been."],
  ["She ___ have helped you if you had asked.","would",["will","had"],"would have + participio."]]},
 deduc:{lv:'B2',t:'must, might, can’t',items:[
  ['He worked all night. He ___ be tired.','must',['can’t','mustn’t'],'Seguro que sí: must.'],
  ['That ___ be true! It’s impossible.','can’t',['mustn’t','must'],'Seguro que no: can’t.'],
  ['She isn’t answering. She ___ be in a meeting.','might',['must not','can'],'Es posible: might.'],
  ['The ground is wet. It must have ___.','rained',['rain','raining'],'must have + participio.'],
  ['He ___ have seen us; we were hiding.','can’t',['must','mustn’t'],'Seguro que no (pasado): can’t have.'],
  ['They’re late. They might have ___ the bus.','missed',['miss','missing'],'might have + participio.'],
  ['I ___ have saved the file. Now it’s lost.','should',['must','might'],'Arrepentimiento: should have.'],
  ['You ___ have said that. She was upset.','shouldn’t',['mustn’t','can’t'],'Crítica: shouldn’t have.'],
  ['The lights are on. Someone ___ be at home.','must',['can’t','should'],'Deducción lógica: must.'],
  ['She may ___ forgotten our meeting.','have',['has','had'],'may have + participio.'],
  ["He has three cars. He ___ be rich.","must",["can’t","should"],"Deducción segura: must."],
  ["She ___ be at home. I just saw her at the office.","can’t",["must","might"],"Imposible: can’t."],
  ["I’m not sure. He ___ come later.","might",["must","can’t"],"Posibilidad: might / may / could."],
  ["They didn’t answer. They must have ___ out. (go)","gone",["went","go"],"must have + participio."],
  ["You ___ have told me! I would have helped.","should",["must","can"],"Reproche: should have."],
  ["He ___ have taken the money. He was with me all day.","can’t",["must","should"],"Imposible en pasado: can’t have."],
  ["The road is wet. It ___ have rained.","must",["can’t","should"],"Deducción segura en pasado: must have."],
  ["She ___ have forgotten. Let’s call her.","may",["must not","can"],"Posibilidad en pasado: may have."],
  ["We ___ have left so late. Now we’re stuck in traffic.","shouldn’t",["mustn’t","couldn’t"],"Arrepentimiento: shouldn’t have."],
  ["That ___ be Tom at the door. He’s in Paris.","can’t",["mustn’t","won’t"],"Imposible: can’t (no mustn’t)."]]},
 wish:{lv:'B2',t:'wish / if only',items:[
  ['I wish I ___ more time. (ahora)','had',['have','will have'],'Presente: wish + past simple.'],
  ['I wish I ___ harder at school. (antes)','had studied',['studied','would study'],'Pasado: wish + past perfect.'],
  ['I wish you ___ stop talking!','would',['will','had'],'Queja: wish + would.'],
  ['I wish I ___ taller.','were',['am','would be'],'wish + were.'],
  ['If only I ___ listened to you!','had',['have','would'],'Pasado: had + participio.'],
  ['She wishes she ___ speak French.','could',['can','will'],'can → could.'],
  ['I wish it ___ raining.','would stop',['stops','will stop'],'Queja sobre algo que no controlas.'],
  ['He wishes he ___ that email.','hadn’t sent',['didn’t send','wouldn’t send'],'Arrepentimiento: hadn’t + participio.'],
  ['I wish I ___ the answer.','knew',['know','had know'],'Presente: past simple.'],
  ['If only we ___ live closer.','could',['can','will'],'can → could.'],
  ["I wish I ___ speak Chinese.","could",["can","would"],"Deseo sobre habilidad: could."],
  ["I wish I ___ that. I’m sorry.","hadn’t said",["didn’t say","wouldn’t say"],"Arrepentimiento pasado: hadn’t + participio."],
  ["I wish my neighbours ___ so noisy.","weren’t",["aren’t","wouldn’t"],"Deseo presente: pasado (weren’t)."],
  ["If only I ___ his number!","knew",["know","would know"],"If only + pasado."],
  ["I wish it ___ summer.","were",["is","be"],"wish + were."],
  ["I wish you ___ smoking. It bothers me.","would stop",["stopped had","stop"],"Queja sobre la conducta de otro: would."],
  ["She wishes she ___ to the party last night.","had gone",["went","would go"],"Pasado: had gone."],
  ["I wish I ___ a car. I have to walk everywhere.","had",["have","would have"],"Presente: had."],
  ["If only we ___ more time!","had",["have","would"],"If only + pasado."],
  ["I wish I ___ invested in that company years ago.","had",["would","have"],"Pasado: had invested."]]},
 link:{lv:'B2',t:'although, despite, however',items:[
  ['___ it was late, we kept working.','Although',['Despite','However'],'although + frase.'],
  ['___ the rain, we went out.','Despite',['Although','However'],'despite + sustantivo.'],
  ['The plan is good. ___, it is expensive.','However',['Although','Despite'],'however abre una frase nueva.'],
  ['In spite ___ the traffic, we arrived on time.','of',['–','to'],'in spite of.'],
  ['Despite ___ tired, she came.','being',['she was','be'],'despite + -ing.'],
  ['I left early ___ catch the bus.','in order to',['so that','despite'],'in order to + verbo.'],
  ['She spoke slowly ___ everyone could understand.','so that',['in order to','although'],'so that + frase.'],
  ['It was late, ___ we went home.','so',['although','despite'],'so = así que.'],
  ['___ he is rich, he lives simply.','Even though',['Despite','In spite of'],'even though + frase.'],
  ['We went out despite the fact ___ it was raining.','that',['of','which'],'despite the fact that + frase.'],
  ["___ the price, it sold well.","Despite",["Although","However"],"despite + sustantivo."],
  ["___ she was tired, she finished the report.","Although",["Despite","However"],"although + oración."],
  ["It was cold. ___, we went swimming.","Nevertheless",["Although","Despite"],"Entre oraciones: Nevertheless / However."],
  ["He saved money ___ buy a house.","in order to",["so that","despite"],"Propósito + verbo: in order to."],
  ["I’ll take an umbrella ___ it rains.","in case",["so","although"],"Por si acaso: in case."],
  ["We stayed at home ___ the storm.","because of",["because","although"],"because of + sustantivo."],
  ["___ the fact that it rained, we enjoyed the day.","Despite",["Although","However"],"despite the fact that + oración."],
  ["She’s clever, ___ she’s lazy.","but",["despite","however of"],"Contraste simple: but."],
  ["The film was long. ___, it was very good.","However",["Although","Despite"],"However, + oración."],
  ["Speak louder ___ everyone can hear you.","so that",["in order","despite"],"Propósito + sujeto: so that."]]},
 vB2:{lv:'B2',t:'Verbos B2: formas y tiempos',items:[
  ['She ___ many problems. (overcome, pasado)','overcame',['overcomed','overcome'],'overcome → overcame → overcome.'],
  ['A problem has ___. (arise)','arisen',['arised','arose'],'arise → arose → arisen.'],
  ['I ___ money yesterday. (withdraw)','withdrew',['withdrawed','withdrawn'],'withdraw → withdrew.'],
  ['The company is ___ new talent. (seek)','seeking',['sought','seek'],'Present continuous: is + -ing.'],
  ['The news ___ quickly. (spread, pasado)','spread',['spreaded','sprad'],'Las tres formas iguales.'],
  ['Smoking is ___ here. (forbid)','forbidden',['forbade','forbid'],'Pasiva: is + participio.'],
  ['We have ___ a big project. (undertake)','undertaken',['undertook','undertaked'],'Como take: took, taken.'],
  ['The idea ___ me in the shower. (strike)','struck',['striked','strook'],'strike → struck → struck.'],
  ['We ___ sales for next year. (forecast, pasado)','forecast',['forecasted','forecasten'],'forecast no cambia (forecasted también se oye).'],
  ['He ___ everything. (deny, pasado)','denied',['denyed','denid'],'consonante + y → ied.'],
  ['I can’t ___ this noise. (bear)','bear',['bore','born'],'can + verbo base.'],
  ['She ___ that she was right. (claim, pasado)','claimed',['claimt','claim'],'Regular: + ed.'],
  ["She ___ me to apply. (persuade, pasado)","persuaded",["persuadded","persuade"],"Regular: persuaded."],
  ["He ___ over to pick up the pen. (bend, pasado)","bent",["bended","bend"],"bend → bent."],
  ["A wasp has ___ me! (sting)","stung",["stinged","stang"],"sting → stung → stung."],
  ["The door ___ open. (swing, pasado)","swung",["swinged","swang"],"swing → swung."],
  ["She has ___ her own dress. (sew)","sewn",["sewed up","sown"],"sew → sewed → sewn."],
  ["The risks ___ the benefits. (outweigh, presente)","outweigh",["outweighs","outweighed"],"Sujeto plural: outweigh."],
  ["We have ___ the permits. (obtain)","obtained",["obtain","obtaining"],"Participio regular: obtained."],
  ["I really ___ your help yesterday. (appreciate)","appreciated",["appreciate","appreciating"],"Pasado: appreciated."],
  ["He ___ that it was urgent. (emphasize, pasado)","emphasized",["emphasize","emphasizing"],"Pasado: emphasized."],
  ["They couldn’t ___ the cost. (justify)","justify",["justified","justifying"],"Después de could: verbo base."],
  ["By the time we arrived, the film ___. (start)","had started",["has started","started already"],"Antes de otro pasado: past perfect."],
  ["She ___ for the company since 2019. (work)","has worked",["worked","works"],"since → present perfect."],
  ["I ___ dinner when the phone rang. (cook)","was cooking",["cooked","have cooked"],"Acción de fondo: was + -ing."],
  ["The report ___ by Friday. (finish, pasiva futura)","will be finished",["will finish","is finishing"],"Pasiva: will be + participio."],
  ["The bridge ___ in 1890. (build, pasiva)","was built",["built","has built"],"Pasiva en pasado: was + participio."],
  ["He ___ the truth all along. (know, past perfect)","had known",["has known","knew known"],"had + participio."],
  ["We ___ here for three hours. (wait)","have been waiting",["are waiting","waited since"],"Duración hasta ahora: have been + -ing."],
  ["The problem ___ last year. (arise)","arose",["arised","arisen"],"arise → arose → arisen."],
  ["New issues have ___ since the update. (arise)","arisen",["arose","arised"],"Participio: arisen."],
  ["She ___ all the difficulties. (overcome, pasado)","overcame",["overcomed","overcome"],"Como come: came."],
  ["They have ___ every obstacle. (overcome)","overcome",["overcame","overcomed"],"Participio igual al infinitivo."],
  ["He ___ €500 from the ATM. (withdraw)","withdrew",["withdrawed","withdrawn"],"Como draw: drew."],
  ["The offer has been ___. (withdraw)","withdrawn",["withdrew","withdrawed"],"Como draw: drawn."],
  ["Photos are ___ in this museum. (forbid)","forbidden",["forbade","forbid"],"Pasiva: are + participio."],
  ["Her parents ___ her to go out. (forbid, pasado)","forbade",["forbidded","forbidden"],"forbid → forbade → forbidden."],
  ["He ___ he would never lie again. (swear, pasado)","swore",["sweared","sworn"],"swear → swore → sworn."],
  ["She has ___ to tell the truth. (swear)","sworn",["swore","sweared"],"swear → swore → sworn."],
  ["The fire ___ to the next building. (spread, pasado)","spread",["spreaded","spred"],"Las tres formas iguales."],
  ["The project was ___ by a local team. (undertake)","undertaken",["undertook","undertaked"],"Como take: taken."],
  ["They ___ a huge task last year. (undertake)","undertook",["undertaked","undertaken"],"Como take: took."],
  ["A sudden thought ___ me. (strike, pasado)","struck",["striked","stroke"],"strike → struck."],
  ["I couldn’t ___ to watch. (bear)","bear",["bore","born"],"could + forma base."],
  ["She ___ the pain bravely. (bear, pasado)","bore",["beared","born"],"bear → bore → borne."],
  ["The company is ___ a new manager. (seek)","seeking",["sought","seek"],"is + -ing."],
  ["They ___ advice from a lawyer. (seek, pasado)","sought",["seeked","saught"],"seek → sought."],
  ["He ___ having seen her. (deny, pasado)","denied",["denyed","deny"],"Consonante + y → ied."],
  ["She ___ to be an expert. (claim, presente)","claims",["claim","claiming"],"she → + s."],
  ["We ___ on public transport. (rely, presente)","rely",["relies","relying"],"we: forma base."],
  ["She ___ on her parents for years. (rely, pasado)","relied",["relyed","relies"],"Consonante + y → ied."],
  ["The meeting has been ___ until Monday. (postpone)","postponed",["postpone","postponing"],"Pasiva: has been + participio."],
  ["They ___ the launch twice already. (postpone)","have postponed",["postponed already","are postponing"],"Dos veces hasta ahora: present perfect."],
  ["He finally ___ his mistake. (acknowledge, pasado)","acknowledged",["acknowledge","acknowledging"],"Regular: + d."],
  ["We must ___ that everyone is safe. (ensure)","ensure",["ensures","ensured"],"must + forma base."],
  ["This job ___ a lot of patience. (require)","requires",["require","required to"],"it → + s."],
  ["Her teachers ___ her to apply. (encourage, pasado)","encouraged",["encouraging","encourage"],"Regular: + d."],
  ["I ___ you already knew. (assume, pasado)","assumed",["assume","assuming"],"Regular: + d."],
  ["They have ___ all their goals. (achieve)","achieved",["achieve","achieving"],"Participio regular."],
  ["The risks clearly ___ the benefits. (outweigh)","outweigh",["outweighs","outweighed by"],"Sujeto plural: forma base."],
  ["She ___ a dress for the wedding. (sew, pasado)","sewed",["sewn","sew"],"sew → sewed → sewn."],
  ["The bee ___ him on the arm. (sting, pasado)","stung",["stinged","stang"],"sting → stung."],
  ["The gate ___ shut. (swing, pasado)","swung",["swinged","swang"],"swing → swung."],
  ["He ___ down to tie his shoe. (bend, pasado)","bent",["bended","bend"],"bend → bent."],
  ["The deal ___ yesterday. (negotiate, pasiva)","was negotiated",["negotiated","has negotiated"],"Pasiva: was + participio."],
  ["We need to ___ the risks first. (assess)","assess",["assessed","assessing"],"need to + forma base."],
  ["The costs were ___ at $2 million. (estimate)","estimated",["estimate","estimating"],"Pasiva: were + participio."],
  ["She ___ most tasks to her team. (delegate, presente)","delegates",["delegate","delegating"],"she → + s."],
  ["You should ___ the urgent tasks. (prioritize)","prioritize",["prioritized","prioritizes"],"should + forma base."],
  ["The new system ___ next month. (implement, pasiva futura)","will be implemented",["will implement","is implemented"],"Pasiva futura."],
  ["The data has been ___. (validate)","validated",["validate","validating"],"Pasiva perfecta: has been + participio."],
  ["She ___ me to stay. (persuade, pasado)","persuaded",["persuade","persuading"],"Regular: + d."],
  ["I would ___ your help. (appreciate)","appreciate",["appreciated","appreciating"],"would + forma base."],
  ["You need to ___ the permit first. (obtain)","obtain",["obtained","obtaining"],"need to + forma base."],
  ["He ___ that safety comes first. (emphasize, pasado)","emphasized",["emphasize","emphasizing"],"Regular: + d."],
  ["Can you ___ that decision? (justify)","justify",["justified","justifies"],"can + forma base."],
  ["If I ___ more time, I would travel. (have)","had",["have","would have"],"Segundo condicional: if + pasado."],
  ["If she ___ harder, she would have passed. (study)","had studied",["studied","would study"],"Tercer condicional: had + participio."],
  ["I wish I ___ the answer. (know)","knew",["know","have known"],"wish + pasado para el presente."],
  ["He said he ___ tired. (be)","was",["is","has been"],"Estilo indirecto: un tiempo atrás."],
  ["She told me she ___ the film. (see)","had seen",["has seen","saw yet"],"Estilo indirecto: present perfect → past perfect."],
  ["The car ___ right now. (repair, pasiva)","is being repaired",["is repairing","repairs"],"Pasiva continua: is being + participio."],
  ["The windows ___ yet. (not clean, pasiva)","haven’t been cleaned",["haven’t cleaned","didn’t clean"],"Pasiva perfecta negativa."],
  ["She ___ in Berlin before she moved to Paris. (live)","had lived",["has lived","lives"],"Antes de otro pasado: past perfect."],
  ["How long ___ you been learning English?","have",["did","are"],"Present perfect continuous: have been + -ing."],
  ["I ___ for this exam all week. (study)","have been studying",["am studying since","studied since"],"Duración hasta ahora."],
  ["They ___ when the storm started. (sail)","were sailing",["sailed","have sailed"],"Acción de fondo: were + -ing."],
  ["By 2030, they ___ the new line. (build)","will have built",["will build","have built"],"Futuro perfecto: will have + participio."],
  ["This time tomorrow, I ___ to Lima. (fly)","will be flying",["will fly","fly"],"Futuro continuo: will be + -ing."],
  ["She ___ smoking last year. (give up)","gave up",["gived up","given up"],"give up → gave up."],
  ["We have ___ out of milk. (run)","run",["ran","runned"],"run out → ran out → run out."],
  ["Prices ___ a lot recently. (rise)","have risen",["have rose","rised"],"rise → rose → risen."],
  ["The sun ___ at 6:40 yesterday. (rise)","rose",["rised","risen"],"rise → rose."],
  ["Please ___ the box on the table. (lay)","lay",["lie","laid"],"lay (poner algo) + objeto."],
  ["She ___ the baby in the cot. (lay, pasado)","laid",["layed","lay"],"lay → laid → laid."],
  ["I ___ down for an hour after lunch. (lie, pasado)","lay",["laid","lied"],"lie (acostarse) → lay → lain."],
  ["He ___ to the police about his age. (lie = mentir, pasado)","lied",["lay","laid"],"lie (mentir) es regular: lied."],
  ["The book was ___ in 1950. (write)","written",["wrote","writed"],"Pasiva: was + participio."],
  ["The thief was ___ by the police. (catch)","caught",["catched","catch"],"Pasiva: was + participio."],
  ["English is ___ all over the world. (speak)","spoken",["spoke","speaked"],"Pasiva: is + participio."],
  ["The letters were ___ yesterday. (send)","sent",["sended","send"],"Pasiva: were + participio."],
  ["My bike has been ___! (steal)","stolen",["stole","stealed"],"Pasiva perfecta: has been + participio."],
  ["He is said to ___ very rich. (be)","be",["being","been"],"is said to + forma base."],
  ["She isn’t here. She ___ have left early.","must",["can’t","should to"],"Deducción segura: must have + participio."],
  ["They can’t have ___ it. (see)","seen",["saw","see"],"can’t have + participio."],
  ["You should have ___ me. (tell)","told",["telled","tell"],"should have + participio."],
  ["I’d rather you ___ smoke here. (not)","didn’t",["don’t","won’t"],"would rather + pasado."],
  ["It’s time we ___ home. (go)","went",["go","gone"],"It’s time + pasado."],
  ["He’s used to ___ early. (get up)","getting up",["get up","got up"],"be used to + -ing."],
  ["I used to ___ in a band. (play)","play",["playing","played"],"used to + forma base."],
  ["She stopped ___ to her friend. (talk)","to talk",["talk","talked"],"stop to + verbo: parar para hacer otra cosa."],
  ["I remember ___ the door. (lock)","locking",["to locked","lock"],"remember + -ing: recordar algo hecho."],
  ["Don’t forget ___ the lights. (turn off)","to turn off",["turning off","turned off"],"forget to: no olvidar hacer algo."],
  ["I’m looking forward to ___ you. (see)","seeing",["see","saw"],"look forward to + -ing."],
  ["He avoided ___ the question. (answer)","answering",["to answer","answered"],"avoid + -ing."],
  ["They managed ___ on time. (finish)","to finish",["finishing","finished"],"manage + to."],
  ["She suggested ___ a taxi. (take)","taking",["to take","took"],"suggest + -ing."],
  ["I had my hair ___ yesterday. (cut)","cut",["cutted","cutting"],"have something + participio."],
  ["We’re getting the house ___. (paint)","painted",["paint","painting"],"get something + participio."],
  ["The match ___ off because of the rain. (call, pasiva)","was called",["called","has called"],"call off = cancelar; pasiva."],
  ["The results ___ tomorrow. (announce, pasiva futura)","will be announced",["will announce","are announcing"],"Pasiva futura: will be + participio."],
  ["Not until later ___ I understand. (do)","did",["do","have"],"Inversión: Not until … did + sujeto."]]},
 ff:{lv:'B1',t:'Falsos amigos',items:[
  ['___, I don’t like coffee. (En realidad)','Actually',['Currently','Nowadays'],'actually = en realidad.'],
  ['I’m ___ working in a bank. (actualmente)','currently',['actually','eventually'],'actualmente = currently.'],
  ['I was so ___ when I fell in front of everyone.','embarrassed',['pregnant','constipated'],'embarrassed = avergonzado.'],
  ['Can I ___ you? (ayudar)','assist',['attend','assist to'],'assist = ayudar.'],
  ['I ___ the meeting yesterday. (asistí)','attended',['assisted','assisted to'],'asistir a = attend.'],
  ['I borrowed it from the ___. (biblioteca)','library',['bookshop','librery'],'library = biblioteca.'],
  ['That’s a very ___ idea. (sensata)','sensible',['sensitive','sensitivity'],'sensible = sensato.'],
  ['I ___ I had forgotten my keys. (me di cuenta)','realised',['realized out','carried out'],'realise = darse cuenta.'],
  ['I can’t ___ that noise. (soportar)','stand',['support','suport'],'soportar = stand / bear.'],
  ['I have a ___ in economics. (carrera universitaria)','degree',['career','race'],'career = carrera profesional.'],
  ["My new job is very ___. (exigente)","demanding",["exigent","claiming"],"exigente = demanding; exigent casi no se usa."],
  ["She’s very ___. (sensible, que se emociona)","sensitive",["sensible","sensitives"],"sensible (español) = sensitive."],
  ["I need to ___ my English. (mejorar)","improve",["upgrade","better"],"mejorar = improve."],
  ["The ___ of the book is great. (argumento)","plot",["argument","discussion"],"argumento (de una historia) = plot."],
  ["We had an ___ about money. (discusión, pelea)","argument",["discussion","advice"],"discusión con enojo = argument."],
  ["Can you ___ me with this box? (ayudar)","help",["attend","assist to"],"ayudar = help."],
  ["I was ___ to hear the news. (contento)","glad",["content","contented"],"contento = glad / happy."],
  ["That’s a ___ question. (complicada)","tricky",["compromised","complicate"],"complicada = tricky / complicated."],
  ["The prices are very ___. (razonables)","reasonable",["rational","sensible"],"precio razonable = reasonable."],
  ["She’s a very ___ person. (educada, con buenos modales)","polite",["educated","educative"],"educado (modales) = polite; educated = con estudios."]]},
 phr:{lv:'C1',t:'Phrasal verbs',items:[
  ['The music is too loud. Can you turn ___?','it down',['down it','it off down'],'Pronombre en medio: turn it down.'],
  ['They ___ the meeting because the boss was ill.','called off',['called out','called up'],'call off = cancelar.'],
  ['We need to ___ the cause of the error.','look into',['look after','look up to'],'look into = investigar.'],
  ['I ___ an old photo while cleaning.','came across',['came up','came over'],'come across = encontrarse con.'],
  ['We can’t ___ a hardware failure yet.','rule out',['rule over','rule in'],'rule out = descartar.'],
  ['I’m looking forward ___ you.','to seeing',['to see','seeing'],'look forward to + -ing.'],
  ['Don’t worry, I’ll ___.','sort it out',['sort out it','sort it'],'Pronombre en medio: sort it out.'],
  ['The company ___ 200 workers last year.','laid off',['laid out','laid down'],'lay off = despedir.'],
  ['She ___ the project when the manager left.','took over',['took up','took off'],'take over = hacerse cargo.'],
  ['The deal ___ at the last minute.','fell through',['fell out','fell down'],'fall through = fracasar.'],
  ["Can you ___ the kids after school?","pick up",["pick on","pick out"],"pick up = ir a buscar."],
  ["I need to ___ my notes before the exam.","go over",["go on","go off"],"go over = repasar."],
  ["We’ve ___ milk. Can you buy some?","run out of",["run into","run over"],"run out of = quedarse sin."],
  ["Please ___ the form and send it back.","fill in",["fill up","fill on"],"fill in = rellenar."],
  ["She ___ her father. They have the same eyes.","takes after",["takes over","takes off"],"take after = parecerse a (familiar)."],
  ["The plane ___ at six.","took off",["took after","took up"],"take off = despegar."],
  ["I ___ an old friend at the station.","ran into",["ran out","ran over"],"run into = encontrarse por casualidad."],
  ["Let’s ___ the meeting until next week.","put off",["put up","put on"],"put off = posponer."],
  ["I can’t ___ this noise any longer!","put up with",["put on","put away"],"put up with = soportar."],
  ["We need to ___ a solution quickly.","come up with",["come across","come along"],"come up with = idear."]]},
 colloc:{lv:'C1',t:'make, do, take, have',items:[
  ['We need to ___ a decision today.','make',['do','take'],'make a decision.'],
  ['She ___ research on climate change.','does',['makes','takes'],'do research.'],
  ['Let’s ___ a ten-minute break.','take',['make','do'],'take a break.'],
  ['I ___ a mistake in the formula.','made',['did','had'],'make a mistake.'],
  ['Could you ___ me a favour?','do',['make','give'],'do someone a favour.'],
  ['We must ___ the weather into account.','take',['make','have'],'take into account.'],
  ['There was ___ rain all night.','heavy',['strong','big'],'heavy rain.'],
  ['This plan carries a ___ risk.','high',['big','tall'],'high risk.'],
  ['They ___ a lot of progress this month.','made',['did','took'],'make progress.'],
  ['Let’s ___ a look at the data.','have',['do','make'],'have / take a look.'],
  ["Could you ___ a photo of us?","take",["make","do"],"take a photo."],
  ["I ___ my best, but it wasn’t enough.","did",["made","took"],"do your best."],
  ["We ___ a lot of noise last night. Sorry!","made",["did","had"],"make noise."],
  ["Let’s ___ a party on Saturday.","have",["do","make"],"have a party."],
  ["She ___ friends easily.","makes",["does","takes"],"make friends."],
  ["You should ___ some exercise.","do",["make","take"],"do exercise."],
  ["He ___ an exam tomorrow.","takes",["makes","does a"],"take an exam (también do an exam)."],
  ["I need to ___ a phone call.","make",["do","take"],"make a call."],
  ["There’s a ___ chance it will rain.","strong",["heavy","big"],"a strong chance."],
  ["She ___ a speech at the wedding.","gave",["made of","did"],"give a speech."]]},
 invers:{lv:'C1',t:'Inversión',items:[
  ['Never ___ such a mess.','have I seen',['I have seen','I saw'],'Never + auxiliar + sujeto.'],
  ['Rarely ___ such good results.','do we get',['we get','we do get'],'Se agrega do: Rarely do we…'],
  ['Not only ___ early, but she also helped others.','did she finish',['she finished','finished she'],'Not only + did + sujeto.'],
  ['No sooner had I arrived ___ it started to rain.','than',['when','that'],'No sooner … than.'],
  ['Hardly had we started ___ the power went out.','when',['than','that'],'Hardly … when.'],
  ['Under no circumstances ___ share your password.','should you',['you should','you shouldn’t'],'Inversión: should you.'],
  ['Only then ___ the problem.','did I understand',['I understood','I did understand'],'Only then + did + sujeto.'],
  ['Little ___ what would happen.','did they know',['they knew','knew they'],'Little did they know.'],
  ['Seldom ___ so happy.','has she been',['she has been','she was'],'Seldom + has + sujeto.'],
  ['Not until the end ___ the truth.','did we learn',['we learned','we did learn'],'Not until … + did + sujeto.'],
  ["Not until the next day ___ the truth.","did she learn",["she learned","she did learn"],"Not until …: inversión con did."],
  ["Only after the meeting ___ how serious it was.","did we realise",["we realised","we did realise"],"Only after …: inversión."],
  ["So difficult ___ that nobody passed.","was the test",["the test was","did the test"],"So + adjetivo: inversión con be."],
  ["Never before ___ so many people.","had I seen",["I had seen","I saw"],"Never before + inversión."],
  ["At no time ___ in danger.","were the passengers",["the passengers were","did the passengers"],"At no time + inversión."],
  ["Not once ___ thank me.","did he",["he did","he"],"Not once + did."],
  ["Scarcely had she left ___ he called.","when",["than","then"],"Scarcely … when."],
  ["Only by working together ___ succeed.","can we",["we can","we will"],"Only by …: inversión con modal."],
  ["Little ___ that he was being watched.","did he realise",["he realised","he did realise"],"Little + inversión."],
  ["Seldom ___ such talent.","do we see",["we see","we do see"],"Seldom + inversión."]]},
 mixcond:{lv:'C1',t:'Condicionales avanzados',items:[
  ['If I had taken that job, I ___ in London now.','would be living',['would have lived','will live'],'Mixto: resultado en el presente.'],
  ['If I were more organised, I ___ the deadline.','wouldn’t have missed',['wouldn’t miss','didn’t miss'],'Mixto: resultado en el pasado.'],
  ['___ you need help, call me.','Should',['Would','Had'],'Should you… = If you…'],
  ['___ I known, I would have come.','Had',['If','Have'],'Had I known = If I had known.'],
  ['___ I in your position, I would resign.','Were',['Was','Had'],'Were I = If I were.'],
  ['___ your help, we would have failed.','But for',['Except','Unless'],'But for = si no fuera por.'],
  ['You can borrow it ___ you bring it back.','provided that',['unless','otherwise'],'provided that = siempre que.'],
  ['Save it now, ___ you’ll lose it.','otherwise',['unless','provided'],'otherwise = de lo contrario.'],
  ['If she ___ harder, she would be a manager now.','had worked',['worked','would work'],'Mixto: pasado → presente.'],
  ['Were it not for the rain, we ___ outside.','would eat',['will eat','had eaten'],'Were it not for = si no fuera por.'],
  ["If I hadn’t missed the bus, I ___ here now.","would be",["would have been","will be"],"Pasado → presente: would be."],
  ["If she spoke French, she ___ the job last year.","would have got",["would get","got"],"Presente → pasado: would have got."],
  ["___ it rain, the match will be cancelled.","Should",["Would","Had"],"Should + sujeto = If it should …"],
  ["___ we left earlier, we wouldn’t have missed it.","Had",["If had","Should"],"Had + sujeto = If we had …"],
  ["I’ll help you ___ you help me.","as long as",["unless","otherwise"],"Condición: as long as."],
  ["___ I to win, I would buy a boat.","Were",["Was","If"],"Were + sujeto + to …: condición formal."],
  ["___ you hurry, you’ll miss the flight.","Unless",["Provided","As long as"],"unless = si no."],
  ["Take a jacket ___ it gets cold.","in case",["unless","provided"],"in case = por si."],
  ["___ his help, I would never have finished.","Without",["Unless","Except"],"Without + sustantivo = si no hubiera sido por."],
  ["Supposing you ___ the lottery, what would you do?","won",["win","would win"],"Supposing + pasado."]]},
 subj:{lv:'C1',t:'Subjuntivo e irreales',items:[
  ['I suggest that he ___ a break.','take',['takes','to take'],'suggest that + verbo base.'],
  ['It is vital that everyone ___ on time.','be',['is','will be'],'It is vital that + be.'],
  ['It’s time we ___.','left',['leave','will leave'],'It’s time + past simple.'],
  ['I’d rather you ___ tell her.','didn’t',['don’t','won’t'],'would rather + past simple.'],
  ['He talks as if he ___ the boss.','were',['is','will be'],'as if + were.'],
  ['The doctor recommended that she ___ more water.','drink',['drinks','to drink'],'recommend that + verbo base.'],
  ['They insisted that he ___ the meeting.','attend',['attends','attended to'],'insist that + verbo base.'],
  ['It’s high time you ___ a new phone.','bought',['buy','will buy'],'It’s high time + past simple.'],
  ['I’d rather ___ at home tonight. (yo)','stay',['stayed','to stay'],'Mismo sujeto: would rather + verbo base.'],
  ['It is essential that the data ___ checked.','be',['is being','are'],'essential that + be.'],
  ["The manager demanded that he ___ immediately.","leave",["leaves","left"],"demand that + verbo base."],
  ["It’s important that she ___ informed.","be",["is","was"],"It’s important that + be."],
  ["I’d rather we ___ about it tomorrow.","talked",["talk","will talk"],"would rather + sujeto + pasado."],
  ["If I ___ you, I’d accept.","were",["was","am"],"were en irreales formales."],
  ["They recommend that each employee ___ a password manager.","use",["uses","used"],"recommend that + verbo base."],
  ["It’s about time the government ___ something.","did",["does","do"],"It’s about time + pasado."],
  ["She acts as though she ___ everything.","knew",["knows","know"],"as though + pasado (irreal)."],
  ["I propose that the meeting ___ postponed.","be",["is","was"],"propose that + be."],
  ["Suppose he ___ the truth. What then?","knew",["knows","know"],"Suppose + pasado (hipótesis)."],
  ["It is crucial that he ___ late again.","not be",["isn’t","won’t be"],"Negativo del subjuntivo: not be."]]},
 cpass:{lv:'C1',t:'Pasiva avanzada',items:[
  ['It ___ that the company will grow.','is believed',['believes','is believing'],'It is believed that…'],
  ['He is said ___ the country last year.','to have left',['to leave','having left'],'Pasado: to have + participio.'],
  ['The company is thought ___ well right now.','to be doing',['to do','doing'],'Ahora: to be + -ing.'],
  ['I had my car ___.','repaired',['repair','to repair'],'have + objeto + participio.'],
  ['I need to get my hair ___.','cut',['cutting','to cut'],'get + objeto + participio.'],
  ['I don’t like ___ interrupted.','being',['be','been'],'Pasiva con -ing: being + participio.'],
  ['The report needs to ___ today.','be finished',['finish','finished'],'to be + participio.'],
  ['The suspect is reported ___ by the police yesterday.','to have been arrested',['to be arrested','being arrested'],'Pasado y pasiva: to have been + participio.'],
  ['We’re having the office ___ next week.','painted',['paint','painting'],'have something done.'],
  ['She is known ___ five languages.','to speak',['speaking','speak'],'is known + to infinitivo.'],
  ["The bridge ___ to be the oldest in Europe.","is said",["says","is saying"],"is said + to."],
  ["She got her phone ___. (steal)","stolen",["stole","steal"],"get something + participio."],
  ["It ___ that the minister will resign.","is expected",["expects","expected is"],"It is expected that …"],
  ["The painting is believed ___ by Picasso.","to have been painted",["to paint","painting"],"Pasado + pasiva: to have been + participio."],
  ["I need to have my eyes ___.","tested",["test","testing"],"have something + participio."],
  ["The suspects are thought ___ the country.","to have left",["leaving","to leave yesterday"],"Pasado: to have left."],
  ["He hates ___ told what to do.","being",["be","been"],"hate + being + participio."],
  ["The project is expected ___ next year.","to be completed",["completing","to complete"],"Futuro pasivo: to be completed."],
  ["They’re having their kitchen ___ this week.","redone",["redo","redoing"],"have something + participio."],
  ["It ___ reported that prices will rise.","has been",["has","is being had"],"It has been reported that …"]]},
 cleft:{lv:'C1',t:'Énfasis y oraciones hendidas',items:[
  ['___ I need is more time.','What',['That','Which'],'What … is.'],
  ['It was Ana ___ found the bug.','who',['which','what'],'It was + persona + who.'],
  ['All I want ___ a quiet weekend.','is',['are','be'],'All … is.'],
  ['I ___ send it, I promise!','did',['do','was'],'did enfático + verbo base.'],
  ['She does ___ about her team.','care',['cares','caring'],'does + verbo base.'],
  ['The reason I left ___ that I was bored.','is',['was because','it was'],'The reason … is that…'],
  ['It was in 2020 ___ we met.','that',['when that','which'],'It was + tiempo + that.'],
  ['What surprised me ___ his reaction.','was',['were','it was'],'What … was.'],
  ['___ was the price that worried us.','It',['What','That'],'It was … that.'],
  ['I do ___ your point, but I disagree.','understand',['understood','understanding'],'do + verbo base.'],
  ["What I like most ___ the people.","is",["are","be"],"What … is …"],
  ["It was the noise ___ kept me awake.","that",["what","who"],"It was … that …"],
  ["___ we need is a better plan.","What",["That","Which"],"What we need is …"],
  ["It’s you ___ I want to talk to.","that",["what","which"],"It’s … that …"],
  ["All she did ___ complain.","was",["is","were"],"All she did was + verbo."],
  ["I ___ like your idea. Really!","do",["am","did to"],"do enfático en presente."],
  ["It wasn’t until midnight ___ he arrived.","that",["when it","what"],"It wasn’t until … that …"],
  ["The thing that worries me ___ the cost.","is",["are","be"],"The thing that … is …"],
  ["What happened was that the server ___.","crashed",["crash","crashing"],"What happened was that + pasado."],
  ["He ___ apologise in the end.","did",["does to","was"],"did enfático en pasado."]]},
 email:{lv:'C1',t:'Correos formales',items:[
  ['Formal: ___ Ms Smith,','Dear',['Hi','Hey'],'Saludo formal: Dear.'],
  ['I am writing to ___ about the position.','enquire',['ask you','know'],'I am writing to enquire about…'],
  ['I would be grateful if you ___ send me the details.','could',['can','will'],'I would be grateful if you could…'],
  ['Please find ___ my CV.','attached',['attach','in attached'],'Please find attached…'],
  ['I ___ for the delay in replying.','apologise',['sorry','excuse'],'Formal: I apologise for…'],
  ['I look forward to ___ from you.','hearing',['hear','heard'],'look forward to + -ing.'],
  ['Formal closing: ___ regards,','Kind',['Many','Big'],'Kind regards.'],
  ['I was ___ if you could help me.','wondering',['wonder','wondered'],'I was wondering if… (suave).'],
  ['___ to clarify, the meeting is on Monday?','Just',['Only','Simply to'],'Just to clarify,…'],
  ['Formal: “I want a refund” → I ___ like a refund.','would',['will','do'],'I would like suena más cortés.'],
  ["Formal opening, name unknown: Dear ___,","Sir or Madam",["Friend","Mister"],"Desconocido: Dear Sir or Madam."],
  ["I am writing ___ response to your advert.","in",["on","for"],"in response to."],
  ["Please do not hesitate ___ me.","to contact",["contacting","contact"],"do not hesitate to + verbo."],
  ["I would like to ___ my interest in the position.","express",["say","tell"],"express interest."],
  ["Further ___ our phone call, I attach the report.","to",["of","with"],"Further to = en relación con."],
  ["Could you ___ me know by Friday?","let",["make","allow"],"let me know."],
  ["I am ___ to inform you that your application was successful.","pleased",["happy for","glad of"],"Formal: I am pleased to inform you …"],
  ["Formal closing to someone you named: Yours ___,","sincerely",["faithfully","truly yours"],"Dear Ms X → Yours sincerely."],
  ["Formal closing after “Dear Sir or Madam”: Yours ___,","faithfully",["sincerely","kindly"],"Dear Sir or Madam → Yours faithfully (UK)."],
  ["I would ___ it if you could reply soon.","appreciate",["thank","grateful"],"I would appreciate it if …"]]},
 rverbs:{lv:'C2',t:'Verbos para citar',items:[
  ['She refused ___ the contract.','to sign',['signing','sign'],'refuse + to.'],
  ['He denied ___ the money.','taking',['to take','take'],'deny + -ing.'],
  ['They accused him ___ lying.','of',['for','about'],'accuse of + -ing.'],
  ['He suggested ___ a break.','taking',['us to take','to take'],'suggest + -ing (nunca + objeto + to).'],
  ['My boss urged me ___ for the job.','to apply',['applying','apply'],'urge + objeto + to.'],
  ['She apologised ___ late.','for being',['to be','of being'],'apologise for + -ing.'],
  ['He insisted ___ the bill.','on paying',['to pay','paying'],'insist on + -ing.'],
  ['She admitted ___ a mistake.','making',['to make','make'],'admit + -ing.'],
  ['They warned us ___ the bridge.','not to cross',['to not crossing','not crossing'],'warn + objeto + not to.'],
  ['He conceded ___ we were right.','that',['to','about'],'concede + that.'],
  ["She threatened ___ the police.","to call",["calling","call"],"threaten + to."],
  ["He offered ___ me home.","to drive",["driving","drive"],"offer + to."],
  ["They congratulated her ___ the promotion.","on",["for","of"],"congratulate someone on."],
  ["She reminded me ___ the tickets.","to buy",["buying","buy"],"remind someone to."],
  ["He blamed me ___ the mistake.","for",["of","on"],"blame someone for."],
  ["The doctor advised him ___ smoking.","to stop",["stopping","stop"],"advise someone to."],
  ["She complained ___ the noise.","about",["of","for"],"complain about."],
  ["He thanked us ___ coming.","for",["to","of"],"thank someone for + -ing."],
  ["They agreed ___ the meeting.","to postpone",["postponing","postpone"],"agree + to."],
  ["She explained ___ she was late.","why",["me why","to me why to"],"explain why (no explain me)."]]},
 hedge:{lv:'C2',t:'Suavizar y matizar',items:[
  ['It would ___ that sales have peaked.','appear',['seem to','look'],'It would appear that…'],
  ['The data ___ that demand is falling.','suggests',['says sure','proves totally'],'suggest = matiza.'],
  ['This ___ indicate a problem with the sensor.','may',['must','will'],'may = posibilidad.'],
  ['People ___ to buy more in December.','tend',['use','are used'],'tend to = suelen.'],
  ['It is ___ the best option we have.','arguably',['argue','arguing'],'arguably = se podría decir.'],
  ['The CEO is reported ___ leaving.','to be',['be','being'],'is reported to + infinitivo.'],
  ['To some ___, I agree with you.','extent',['part','degree of'],'To some extent.'],
  ['The model ___ to underestimate demand.','appears',['is appear','appear'],'appears to.'],
  ['There is ___ evidence that it works.','some',['a','many'],'some evidence (incontable).'],
  ['The results are ___ encouraging.','relatively',['relative','relation'],'Adverbio: relatively.'],
  ["The results seem ___ that the treatment works.","to suggest",["suggesting","suggest"],"seem + to."],
  ["It is ___ that prices will rise.","likely",["like","likely to"],"It is likely that …"],
  ["There ___ be some errors in the data.","may",["must to","should to"],"Posibilidad: may."],
  ["Sales have, ___, improved.","to some extent",["at extent","in extent"],"to some extent = hasta cierto punto."],
  ["This could ___ explain the drop.","partly",["partial","part"],"partly = en parte."],
  ["It is ___ assumed that the market will recover.","generally",["general","in general to"],"It is generally assumed …"],
  ["The evidence ___ to support this view.","tends",["tend","is tending to"],"tend to."],
  ["It ___ be argued that the policy failed.","could",["would to","must to"],"It could be argued that …"],
  ["These figures are ___ estimates.","rough",["roughly","rugged"],"rough estimates = estimaciones aproximadas."],
  ["The trend is ___ clear, although there are exceptions.","fairly",["fair","fairness"],"fairly = bastante."]]},
 ellip:{lv:'C2',t:'Elipsis y sustitución',items:[
  ['Will it rain? — I hope ___.','not',['no','don’t'],'I hope not.'],
  ['Is he coming? — I think ___.','so',['it','yes'],'I think so.'],
  ['I love jazz. — So ___ I.','do',['am','love'],'So + do + I.'],
  ['I can’t swim. — Neither ___ I.','can',['do','can’t'],'Neither + can + I.'],
  ['She’s tired. — So ___ I.','am',['do','is'],'So + am + I.'],
  ['I prefer the blue ___.','one',['it','ones'],'one para no repetir el sustantivo.'],
  ['He said he’d help, and he ___.','did',['helped it','was'],'Auxiliar solo: and he did.'],
  ['I wanted to call, but I didn’t have time ___.','to',['–','it'],'to sin repetir el verbo.'],
  ['He promised to fix it, but he didn’t do ___.','so',['it so','that so'],'do so.'],
  ['Did you pass? — I’m afraid ___.','not',['no','don’t'],'I’m afraid not.'],
  ["I haven’t finished yet, but I will ___ soon.","–",["it","do"],"Elipsis: I will (finish) soon."],
  ["She can play the piano, and so ___ her brother.","can",["does","is"],"so + auxiliar + sujeto."],
  ["I don’t eat meat. — Nor ___ I.","do",["am","have"],"Nor/Neither + auxiliar."],
  ["I’d like a coffee. — Me ___.","too",["neither","so"],"Informal: Me too."],
  ["Are you coming? — I might ___.","–",["do","it"],"I might (come)."],
  ["Will you help me? — Of course I ___.","will",["do","help"],"Respuesta con el auxiliar."],
  ["He said he’d call, but he never ___.","did",["called it","was"],"Sustitución con did."],
  ["Which shirt do you want? — The white ___.","one",["ones","it"],"Sustituir un sustantivo contable: one."],
  ["Is it going to rain? — I’m afraid ___.","so",["it","yes"],"I’m afraid so = me temo que sí."],
  ["She hasn’t called, and neither ___ he.","has",["did","is"],"neither + auxiliar."]]},
 partc:{lv:'C2',t:'Cláusulas de participio',items:[
  ['___ the report, she went home.','Having finished',['Finished','Having finish'],'Antes: Having + participio.'],
  ['___ tired, I went to bed early.','Feeling',['Felt','To feel'],'Causa: -ing.'],
  ['___ in 1990, the code is hard to read.','Written',['Writing','Having writing'],'Pasivo: participio.'],
  ['While ___, I checked my email.','waiting',['waited','wait'],'While + -ing.'],
  ['After ___ promoted, he moved to Madrid.','being',['been','be'],'After being + participio.'],
  ['___ the answer, she raised her hand.','Knowing',['Known','Knew'],'Causa: -ing.'],
  ['The man ___ next to me was very rude.','sitting',['sat down','sits'],'-ing = who was sitting.'],
  ['The products ___ in China are cheaper.','made',['making','make'],'Participio = which are made.'],
  ['___ lost my keys, I couldn’t get in.','Having',['Had','Have'],'Having + participio.'],
  ['Not ___ what to say, I stayed quiet.','knowing',['know','known'],'Negativo: Not + -ing.'],
  ["___ by the noise, I couldn’t sleep.","Disturbed",["Disturbing","Having disturbed"],"Pasivo: participio pasado."],
  ["___ the door, she saw the mess.","Opening",["Opened","Having opened by"],"Activo y simultáneo: -ing."],
  ["___ in a hurry, he forgot his keys.","Being",["Been","Having"],"Causa: Being + adjetivo."],
  ["___ three times, the email finally arrived.","Having been sent",["Sending","Having sent"],"Pasivo y anterior: Having been + participio."],
  ["The woman ___ the meeting is my boss.","leading",["led","leads"],"Activo: -ing."],
  ["The data ___ last month was incomplete.","collected",["collecting","collect"],"Pasivo: participio."],
  ["Not ___ what to say, I stayed silent.","knowing",["known","know"],"Negativo: Not + -ing."],
  ["___ his work, he went for a walk.","Having finished",["Finished","Finish"],"Anterior: Having + participio."],
  ["When ___ to the meeting, please bring your ID.","coming",["came","come to"],"when + -ing."],
  ["Anyone ___ to join should sign up today.","wishing",["wished","wish"],"Activo: -ing."]]},
 vC1:{lv:'C1',t:'Verbos C1: formas',items:[
  ['Nobody ___ the crisis. (foresee)','foresaw',['foresighted','foreseen'],'foresee → foresaw → foreseen.'],
  ['The bridge ___ the earthquake. (withstand)','withstood',['withstanded','withstand'],'Como stand: stood.'],
  ['The company has ___ big changes. (undergo)','undergone',['underwent','undergoed'],'Como go: went, gone.'],
  ['The chart ___ readers. (mislead, pasado)','misled',['misleaded','mislead'],'Como lead: led.'],
  ['She has ___ three teams. (oversee)','overseen',['oversaw','overseed'],'Como see: saw, seen.'],
  ['The manager ___ the decision. (override, pasado)','overrode',['overrided','overridden'],'Como ride: rode.'],
  ['We have ___ this office. (outgrow)','outgrown',['outgrew','outgrowed'],'Como grow: grew, grown.'],
  ['The court ___ the ruling. (uphold, pasado)','upheld',['upholded','uphold'],'Como hold: held.'],
  ['Who ___ the meeting? (lead, pasado)','led',['leaded','lead'],'lead → led.'],
  ['He has ___ his word. (keep)','kept',['keeped','kep'],'keep → kept.'],
  ["We need to ___ the risks. (mitigate)","mitigate",["mitigating","mitigated"],"need to + verbo base."],
  ["Online sales have ___ store sales. (overtake)","overtaken",["overtook","overtaked"],"overtake → overtook → overtaken."],
  ["The company ___ key information. (withhold, pasado)","withheld",["withholded","withhold"],"withhold → withheld."],
  ["I ___ them talking about me. (overhear, pasado)","overheard",["overheared","overhear"],"overhear → overheard."],
  ["I’ve ___ my glasses again. (mislay)","mislaid",["mislayed","mislay"],"mislay → mislaid."],
  ["She has really ___ herself. (outdo)","outdone",["outdid","outdoed"],"outdo → outdid → outdone."],
  ["Can you ___ that change? (undo)","undo",["undid","undone"],"can + verbo base."],
  ["He ___ it at the gym yesterday. (overdo)","overdid",["overdone","overdoed"],"overdo → overdid."],
  ["The new method ___ great results. (yield, pasado)","yielded",["yeld","yield"],"Regular: yielded."],
  ["We ___ the problem head-on last week. (tackle)","tackled",["tackle","tackling"],"Regular: tackled."],
  ["Experts had ___ the crash years before. (foresee)","foreseen",["foresaw","foreseed"],"Como see: saw, seen."],
  ["Few people ___ how fast it would grow. (foresee, pasado)","foresaw",["foreseen","foreseed"],"foresee → foresaw."],
  ["The walls have ___ two earthquakes. (withstand)","withstood",["withstanded","withstand"],"Como stand: stood, stood."],
  ["Can this material ___ high heat? (withstand)","withstand",["withstood","withstands"],"can + forma base."],
  ["The system ___ my settings every time. (override, presente)","overrides",["override","overrode"],"it → + s."],
  ["Her decision was ___ by the board. (override)","overridden",["overrode","overrided"],"Como ride: rode, ridden."],
  ["The judge ___ the original verdict. (uphold, pasado)","upheld",["upholded","uphold"],"Como hold: held."],
  ["These values must be ___. (uphold)","upheld",["uphold","upholded"],"Pasiva: be + participio."],
  ["We were ___ by the advert. (mislead)","misled",["misleaded","mislead"],"Como lead: led."],
  ["The figures could ___ investors. (mislead)","mislead",["misled","misleads"],"could + forma base."],
  ["The patient ___ surgery last week. (undergo)","underwent",["undergone","undergoed"],"Como go: went."],
  ["The town is ___ major changes. (undergo)","undergoing",["underwent","undergone"],"is + -ing."],
  ["She ___ the whole project last year. (oversee)","oversaw",["overseen","overseed"],"Como see: saw."],
  ["The work will be ___ by an engineer. (oversee)","overseen",["oversaw","overseed"],"Pasiva: be + participio."],
  ["The kids ___ their shoes so fast. (outgrow, presente)","outgrow",["outgrows","outgrew"],"Sujeto plural: forma base."],
  ["He ___ his old hobbies. (outgrow, pasado)","outgrew",["outgrown","outgrowed"],"Como grow: grew."],
  ["Steps were taken to ___ the damage. (mitigate)","mitigate",["mitigated","mitigates"],"to + forma base."],
  ["The risk has been ___ by new rules. (mitigate)","mitigated",["mitigate","mitigating"],"Pasiva perfecta."],
  ["We should ___ our network more. (leverage)","leverage",["leveraged","leverages"],"should + forma base."],
  ["The firm ___ its brand to enter Asia. (leverage, pasado)","leveraged",["leverage","leveraging"],"Regular: + d."],
  ["The new tool has ___ our workflow. (streamline)","streamlined",["streamline","streamlining"],"Participio regular."],
  ["We are ___ the approval process. (streamline)","streamlining",["streamlined","streamline"],"are + -ing (la e se pierde)."],
  ["Constant criticism ___ her confidence. (undermine, pasado)","undermined",["undermine","undermining"],"Regular: + d."],
  ["This could ___ the whole plan. (undermine)","undermine",["undermined","undermines"],"could + forma base."],
  ["She has long ___ for women’s rights. (advocate)","advocated",["advocate","advocating"],"has + participio."],
  ["The group ___ stricter laws. (advocate, presente)","advocates",["advocate","advocating"],"it → + s."],
  ["Funds were ___ to each school. (allocate)","allocated",["allocate","allocating"],"Pasiva: were + participio."],
  ["We need to ___ more time to testing. (allocate)","allocate",["allocated","allocating"],"need to + forma base."],
  ["Nobody ___ such a strong reaction. (anticipate, pasado)","anticipated",["anticipate","anticipating"],"Regular: + d."],
  ["We ___ some delays next week. (anticipate, presente)","anticipate",["anticipates","anticipating"],"we: forma base."],
  ["Could you ___ what you mean? (clarify)","clarify",["clarified","clarifies"],"could + forma base."],
  ["The manager ___ the new rules. (clarify, pasado)","clarified",["clarifyed","clarifies"],"Consonante + y → ied."],
  ["The two companies have ___. (consolidate)","consolidated",["consolidate","consolidating"],"Participio regular."],
  ["We plan to ___ all our offices. (consolidate)","consolidate",["consolidated","consolidating"],"to + forma base."],
  ["Her face ___ deep sadness. (convey, pasado)","conveyed",["conveied","convey"],"Vocal + y: + ed."],
  ["It’s hard to ___ this in words. (convey)","convey",["conveyed","conveys"],"to + forma base."],
  ["The party ___ her as its candidate. (endorse, pasado)","endorsed",["endorse","endorsing"],"Regular: + d."],
  ["The plan was ___ by the minister. (endorse)","endorsed",["endorse","endorsing"],"Pasiva: was + participio."],
  ["The new layout ___ teamwork. (facilitate, presente)","facilitates",["facilitate","facilitating"],"it → + s."],
  ["The talks were ___ by the UN. (facilitate)","facilitated",["facilitate","facilitating"],"Pasiva: were + participio."],
  ["Bad weather ___ the rescue. (hinder, pasado)","hindered",["hinderred","hinder"],"Regular: + ed (no se dobla la r)."],
  ["Nothing should ___ your progress. (hinder)","hinder",["hindered","hinders"],"should + forma base."],
  ["It’s hard to ___ work and family. (reconcile)","reconcile",["reconciled","reconciles"],"to + forma base."],
  ["After years apart, they finally ___. (reconcile)","reconciled",["reconcile","reconciling"],"Pasado regular."],
  ["Every claim was ___ by the press. (scrutinize)","scrutinized",["scrutinize","scrutinizing"],"Pasiva: was + participio."],
  ["The panel will ___ the results. (scrutinize)","scrutinize",["scrutinized","scrutinizes"],"will + forma base."],
  ["We need to ___ this issue now. (tackle)","tackle",["tackled","tackles"],"need to + forma base."],
  ["The study ___ some surprising results. (yield, pasado)","yielded",["yield","yold"],"Regular: + ed."],
  ["She always ___ herself. (outdo, presente)","outdoes",["outdo","outdid"],"she → outdoes."],
  ["The rival firm was ___. (outdo)","outdone",["outdid","outdoed"],"Como do: done."],
  ["Electric cars ___ diesel sales last year. (overtake)","overtook",["overtaked","overtaken"],"Como take: took."],
  ["The lorry was ___ by a motorbike. (overtake)","overtaken",["overtook","overtaked"],"Como take: taken."],
  ["The bank ___ the payment. (withhold, pasado)","withheld",["withholded","withhold"],"Como hold: held."],
  ["Information was ___ from the public. (withhold)","withheld",["withhold","withholded"],"Pasiva: was + participio."],
  ["She ___ her boss on the phone. (overhear, pasado)","overheard",["overheared","overhear"],"Como hear: heard."],
  ["I’ve ___ my keys somewhere. (mislay)","mislaid",["mislayed","mislay"],"Como lay: laid."],
  ["Don’t ___ it on your first day. (overdo)","overdo",["overdid","overdone"],"Don’t + forma base."],
  ["The meat was ___. (overdo)","overdone",["overdid","overdoed"],"Como do: done."],
  ["He ___ all my work by mistake. (undo, pasado)","undid",["undone","undoed"],"Como do: did."],
  ["The damage cannot be ___. (undo)","undone",["undid","undoed"],"Pasiva: be + participio."],
  ["He ___ his family for his career. (forsake, pasado)","forsook",["forsaked","forsaken"],"Como take: took."],
  ["They felt ___ by their friends. (forsake)","forsaken",["forsook","forsaked"],"Como take: taken."],
  ["We ___ our prices against the market. (benchmark, presente)","benchmark",["benchmarks","benchmarked by"],"we: forma base."],
  ["This function has been ___. (deprecate)","deprecated",["deprecate","deprecating"],"Pasiva perfecta."],
  ["We ___ five new staff last month. (onboard)","onboarded",["onboard","onboarding"],"Pasado regular."],
  ["Had I known, I ___ earlier. (come)","would have come",["would come","had come"],"Inversión en el tercer condicional."],
  ["Were she here, she ___ what to do. (know)","would know",["would have known","knows"],"Inversión del segundo condicional."],
  ["Should you ___ any problems, call us. (have)","have",["had","having"],"Should + sujeto + forma base."],
  ["Never before ___ I seen such a view. (have)","had",["did","was"],"Inversión: Never before had I …"],
  ["No sooner ___ we left than it rained. (have)","had",["did","have"],"No sooner had … than."],
  ["Hardly ___ he arrived when the phone rang. (have)","had",["did","was"],"Hardly had … when."],
  ["Little ___ they know what was coming. (do)","did",["had","were"],"Inversión: Little did they know."],
  ["Only then ___ I realise my mistake. (do)","did",["had","was"],"Only then did + sujeto."],
  ["It is essential that he ___ on time. (be)","be",["is","was"],"Subjuntivo: that + be."],
  ["They insisted that she ___ the meeting. (attend)","attend",["attends","attended"],"Subjuntivo: forma base."],
  ["I’d rather you ___ tell anyone. (not)","didn’t",["don’t","wouldn’t"],"would rather + pasado."],
  ["If only I ___ to her advice! (listen)","had listened",["listened to","would listen"],"Lamento del pasado: had + participio."],
  ["She is thought ___ the country. (leave)","to have left",["to leave yet","leaving"],"Pasiva impersonal: to have + participio."],
  ["The suspect is believed ___ armed. (be)","to be",["being","been"],"is believed to + base."],
  ["He is reported ___ last night. (arrest)","to have been arrested",["to arrest","arresting"],"Pasiva perfecta impersonal."],
  ["Having ___ the report, she left. (finish)","finished",["finish","finishing"],"Having + participio."],
  ["___ in 1900, the house needs repairs. (build)","Built",["Building","Builds"],"Participio pasivo al inicio."],
  ["What I need ___ a holiday. (be)","is",["are","be"],"Oración hendida: What I need is …"],
  ["It was Tom who ___ the window. (break)","broke",["broken","breaked"],"Oración hendida: It was … who + pasado."],
  ["She’d sooner ___ than apologise. (quit)","quit",["quitted","quitting"],"would sooner + forma base."],
  ["You’d better ___ a coat. (take)","take",["to take","took"],"had better + forma base."],
  ["He must ___ working all night. (be)","have been",["been","had been"],"Deducción continua: must have been + -ing."],
  ["By next June, I ___ here for ten years. (work)","will have been working",["will be working","have worked"],"Futuro perfecto continuo."],
  ["She ___ to call, but she forgot. (be supposed)","was supposed",["supposed","has supposed"],"was supposed to: debía."],
  ["The train ___ to arrive at six. (be due)","is due",["due","has due"],"be due to: está previsto."],
  ["The minister ___ to resign tomorrow. (be)","is",["will","has"],"be to + base: plan oficial."],
  ["We ___ on the verge of giving up. (be, pasado)","were",["was","had"],"we → were."],
  ["I ___ have gone, but I was too tired. (could)","could",["can","would to"],"could have + participio: posibilidad no usada."],
  ["You needn’t have ___ so much food. (buy)","bought",["buy","buyed"],"needn’t have + participio."],
  ["She ___ a new strategy last quarter. (devise, pasado)","devised",["devise","devising"],"Regular: + d."],
  ["The data ___ every hour by the system. (update, pasiva)","is updated",["updates","is updating"],"Pasiva presente: is + participio."],
  ["This rule ___ to everyone. (apply)","applies",["apply","applys"],"Consonante + y → ies."],
  ["He has ___ the company for twenty years. (lead)","led",["leaded","lead"],"lead → led → led."],
  ["The new policy has ___ widespread criticism. (draw)","drawn",["drew","drawed"],"draw → drew → drawn."],
  ["The lights ___ on automatically. (switch, presente)","switch",["switches","switching"],"Sujeto plural: forma base."]]},
 vC2:{lv:'C2',t:'Verbos C2: formas',items:[
  ['He ___ his bonus. (forgo, pasado)','forwent',['forgoed','forgone'],'Como go: went.'],
  ['They ___ to the old methods. (cling, pasado)','clung',['clinged','clang'],'cling → clung.'],
  ['This path is well ___. (tread)','trodden',['treaded','trod'],'tread → trod → trodden.'],
  ['The story is ___ from many sources. (weave)','woven',['weaved','wove'],'weave → wove → woven.'],
  ['He ___ out his shirt. (wring, pasado)','wrung',['wringed','wrang'],'wring → wrung.'],
  ['She ___ into the room. (stride, pasado)','strode',['strided','stridden'],'stride → strode.'],
  ['Three firms ___ for the contract. (bid, pasado)','bid',['bidded','bade'],'bid no cambia.'],
  ['The idea has ___ me before. (strike)','struck',['striken','striked'],'strike → struck.'],
  ['He has ___ the rules. (abide by)','abided by',['abode by','abidden by'],'abide by → abided.'],
  ['She ___ the problem easily. (overcome, pasado)','overcame',['overcomed','overcome'],'Como come: came.'],
  ["We ___ to give the best service. (strive, presente)","strive",["strove","striven"],"Presente: strive."],
  ["She ___ to finish on time. (strive, pasado)","strove",["strived up","striven"],"strive → strove → striven."],
  ["The knight was ___ in battle. (slay)","slain",["slew","slayed"],"slay → slew → slain."],
  ["A strange fate ___ them. (befall, pasado)","befell",["befallen","befalled"],"befall → befell → befallen."],
  ["Several factors ___ the decline. (underlie, presente)","underlie",["underlay","underlain"],"Presente plural: underlie."],
  ["Nobody could have ___ it. (foretell)","foretold",["foretelled","foretell"],"foretell → foretold."],
  ["The sheep were ___ in spring. (shear)","shorn",["sheared off","shore"],"shear → sheared → shorn."],
  ["The project has been ___ by delays. (beset)","beset",["besetted","besat"],"beset no cambia."],
  ["He was ___ with her at first sight. (smite)","smitten",["smote","smited"],"smite → smote → smitten."],
  ["She ___ control of the company. (relinquish, pasado)","relinquished",["relinquish","relinquishing"],"Regular: relinquished."],
  ["She has ___ a promotion to stay with her team. (forgo)","forgone",["forwent","forgoed"],"Como go: gone."],
  ["We must ___ short-term profits. (forgo)","forgo",["forwent","forgone"],"must + forma base."],
  ["The child ___ to his mother’s hand. (cling, pasado)","clung",["clinged","clang"],"cling → clung → clung."],
  ["Old habits ___ on for years. (cling, presente)","cling",["clings","clung"],"Sujeto plural: forma base."],
  ["He ___ carefully across the ice. (tread, pasado)","trod",["treaded","trodden"],"tread → trod → trodden."],
  ["Grapes were once ___ by foot. (tread)","trodden",["trod","treaded"],"Pasiva: were + participio."],
  ["She ___ a basket from reeds. (weave, pasado)","wove",["weaved","woven"],"weave → wove → woven."],
  ["The rug was ___ by hand. (weave)","woven",["wove","weaved"],"Pasiva: was + participio."],
  ["She ___ the towel dry. (wring, pasado)","wrung",["wringed","wrang"],"wring → wrung → wrung."],
  ["They have ___ every detail out of him. (wring)","wrung",["wrang","wringed"],"Participio: wrung."],
  ["He ___ confidently onto the stage. (stride, pasado)","strode",["strided","stridden"],"stride → strode → stridden."],
  ["Everyone must ___ by the rules. (abide)","abide",["abode","abided"],"must + forma base."],
  ["She has always ___ by her principles. (abide)","abided",["abode","abidden"],"Hoy se usa abided."],
  ["He ___ farewell to his homeland. (bid, ‘decir adiós’, pasado)","bade",["bidded","bidden"],"bid (decir) → bade; bid (pujar) → bid."],
  ["We ___ €200 for the painting. (bid, pujar, pasado)","bid",["bade","bidded"],"bid (pujar) no cambia."],
  ["Many difficulties ___ the expedition. (beset, pasado)","beset",["besetted","besat"],"beset no cambia."],
  ["He ___ never to drink again. (forswear, pasado)","forswore",["forsweared","forsworn"],"Como swear: swore."],
  ["She has ___ all luxuries. (forswear)","forsworn",["forswore","forsweared"],"Como swear: sworn."],
  ["The hero ___ the dragon. (slay, pasado)","slew",["slayed","slain"],"slay → slew → slain (literario)."],
  ["Thousands were ___ in the battle. (slay)","slain",["slew","slayed"],"Pasiva: were + participio."],
  ["We ___ for excellence in everything. (strive, presente)","strive",["strives","strove"],"we: forma base."],
  ["They have ___ to improve every year. (strive)","striven",["strove","strived up"],"strive → strove → striven (también strived)."],
  ["A terrible fate ___ the village. (befall, pasado)","befell",["befallen","befalled"],"Como fall: fell."],
  ["Whatever has ___ them? (befall)","befallen",["befell","befalled"],"Como fall: fallen."],
  ["Fear ___ much of his behaviour. (underlie, presente)","underlies",["underlie","underlay"],"Sujeto singular: + s (y → ies)."],
  ["Deeper problems ___ the crisis. (underlie, pasado)","underlay",["underlied","underlain"],"Como lie: lay."],
  ["The prophet ___ the king’s death. (foretell, pasado)","foretold",["foretelled","foretell"],"Como tell: told."],
  ["Nobody can ___ the future. (foretell)","foretell",["foretold","foretells"],"can + forma base."],
  ["She ___ from comment. (forbear, pasado)","forbore",["forbeared","forborne"],"Como bear: bore."],
  ["The cloth was ___ in two. (rend)","rent",["rended","rend"],"rend → rent → rent."],
  ["The silence was ___ by a scream. (rend)","rent",["rended","rend"],"Pasiva: was + rent."],
  ["The farmer ___ his sheep in May. (shear, pasado)","sheared",["shore","shorn"],"Pasado: sheared; participio: shorn."],
  ["Small firms ___ in this climate. (thrive, presente)","thrive",["thrives","throve"],"Sujeto plural: forma base."],
  ["The business has ___ since the move. (thrive)","thrived",["throve on","thriven up"],"Hoy se usa thrived."],
  ["The cuts only ___ the problem. (exacerbate, pasado)","exacerbated",["exacerbate","exacerbating"],"Regular: + d."],
  ["Stress can ___ the symptoms. (exacerbate)","exacerbate",["exacerbated","exacerbates"],"can + forma base."],
  ["You must ___ these claims with data. (substantiate)","substantiate",["substantiated","substantiates"],"must + forma base."],
  ["None of the claims were ___. (substantiate)","substantiated",["substantiate","substantiating"],"Pasiva: were + participio."],
  ["They ___ the rules with a loophole. (circumvent, pasado)","circumvented",["circumvent","circumventing"],"Regular: + ed."],
  ["Two witnesses ___ her story. (corroborate, pasado)","corroborated",["corroborate","corroborating"],"Regular: + d."],
  ["The evidence has yet to be ___. (corroborate)","corroborated",["corroborate","corroborating"],"Pasiva: be + participio."],
  ["This drug ___ pain quickly. (alleviate, presente)","alleviates",["alleviate","alleviating"],"it → + s."],
  ["Measures were taken to ___ poverty. (alleviate)","alleviate",["alleviated","alleviates"],"to + forma base."],
  ["Let me ___ our main point. (reiterate)","reiterate",["reiterated","reiterates"],"let + forma base."],
  ["The CEO ___ his commitment. (reiterate, pasado)","reiterated",["reiterate","reiterating"],"Regular: + d."],
  ["She ___ the spirit of the age. (epitomize, presente)","epitomizes",["epitomize","epitomizing"],"she → + s."],
  ["The report ___ the real figures. (obfuscate, pasado)","obfuscated",["obfuscate","obfuscating"],"Regular: + d."],
  ["He tried to ___ the angry crowd. (placate)","placate",["placated","placates"],"tried to + forma base."],
  ["She ___ her claim to the throne. (relinquish, pasado)","relinquished",["relinquish","relinquishing"],"Regular: + ed."],
  ["The speech ___ the whole nation. (galvanize, pasado)","galvanized",["galvanize","galvanizing"],"Regular: + d."],
  ["We can ___ from these trends. (extrapolate)","extrapolate",["extrapolated","extrapolates"],"can + forma base."],
  ["The exhibition ___ old and new art. (juxtapose, presente)","juxtaposes",["juxtapose","juxtaposing"],"it → + s."],
  ["The plan has not yet been ___. (operationalize)","operationalized",["operationalize","operationalizing"],"Pasiva perfecta."],
  ["He was ___ by her beauty. (smite)","smitten",["smote","smited"],"smite → smote → smitten."],
  ["The god ___ his enemies. (smite, pasado)","smote",["smitten","smited"],"smite → smote."],
  ["Her hair was ___ short. (shear)","shorn",["shore","sheared off"],"Participio literario: shorn."],
  ["The mill has ___ for centuries. (grind)","ground",["grinded","grounded"],"grind → ground → ground."],
  ["The spider ___ a huge web. (spin, pasado)","spun",["spinned","span"],"spin → spun → spun."],
  ["The dog ___ the cat out of the yard. (drive, pasado)","drove",["drived","driven"],"drive → drove → driven."],
  ["She ___ the letter to pieces. (tear, pasado)","tore",["teared","torn"],"tear → tore → torn."],
  ["The ship ___ in minutes. (sink, pasado)","sank",["sunk","sinked"],"sink → sank → sunk."],
  ["The baby ___ his first tooth. (cut, pasado)","cut",["cutted","cutten"],"Las tres formas iguales."],
  ["The sweater has ___ in the wash. (shrink)","shrunk",["shrank","shrinked"],"shrink → shrank → shrunk."],
  ["The dog has ___ a hole. (dig)","dug",["digged","dag"],"dig → dug → dug."],
  ["The candle ___ all night. (burn, pasado)","burned",["burnd","brunt"],"burned (también burnt en el Reino Unido)."],
  ["He ___ the sword from its sheath. (draw, pasado)","drew",["drawed","drawn"],"draw → drew."],
  ["She ___ her son’s death deeply. (mourn, pasado)","mourned",["mourn","mourning"],"Regular: + ed."],
  ["The wind ___ through the trees. (sweep, pasado)","swept",["sweeped","swep"],"sweep → swept → swept."],
  ["A smile ___ across her face. (creep, pasado)","crept",["creeped","crep"],"creep → crept → crept."],
  ["He ___ to the wall in fear. (shrink, pasado)","shrank",["shrunk","shrinked"],"shrink → shrank."],
  ["She ___ out of the room in anger. (stride, pasado)","strode",["strided","stridden"],"stride → strode."],
  ["The lake ___ in the moonlight. (gleam, pasado)","gleamed",["glam","gleam"],"Regular: + ed."],
  ["They ___ the old building to the ground. (raze, pasado)","razed",["rased","raze"],"Regular: + d."],
  ["The army ___ the city for months. (besiege, pasado)","besieged",["besiege","besieging"],"Regular: + d."],
  ["He ___ the offer without a second thought. (spurn, pasado)","spurned",["spurnt","spurn"],"Regular: + ed."],
  ["The scandal ___ his reputation. (tarnish, pasado)","tarnished",["tarnish","tarnishing"],"Regular: + ed."],
  ["Had they ___ the warning, lives would have been saved. (heed)","heeded",["heed","heeding"],"Had + participio."],
  ["Scarcely ___ she spoken when he interrupted. (have)","had",["did","was"],"Scarcely had … when."],
  ["So convincing ___ his argument that we agreed. (be)","was",["were","did"],"Inversión: So + adj + be + sujeto."],
  ["Not once ___ he apologise. (do)","did",["had","has"],"Not once did + sujeto + base."],
  ["Were it not for her help, we ___. (fail)","would have failed",["failed","had failed"],"Were it not for … + would."],
  ["Be that as it ___, we must go on. (may)","may",["might be","will"],"Fórmula fija: Be that as it may."],
  ["Come what ___, I’ll be there. (may)","may",["might","will"],"Fórmula fija: Come what may."],
  ["So ___ it. (be, subjuntivo)","be",["is","was"],"Fórmula fija: So be it."],
  ["God ___ the Queen! (save, subjuntivo)","save",["saves","saved"],"Subjuntivo: forma base."],
  ["Suffice it ___ that we disagree. (say)","to say",["saying","said"],"Fórmula fija: Suffice it to say."],
  ["The board demanded that he ___ immediately. (resign)","resign",["resigns","resigned"],"Subjuntivo: forma base."],
  ["It is vital that the data ___ secure. (remain)","remain",["remains","remained"],"Subjuntivo: forma base."],
  ["Having been ___ twice, she was cautious. (betray)","betrayed",["betray","betraying"],"Having been + participio."],
  ["The house, ___ in 1820, is listed. (build)","built",["building","having building"],"Participio pasivo."],
  ["___ the facts, the jury acquitted him. (give)","Given",["Giving","Gave"],"Given … = teniendo en cuenta."],
  ["He would ___ have died than surrender. (rather)","rather",["better","sooner to"],"would rather have + participio."],
  ["She is said ___ a fortune. (amass, perfecto)","to have amassed",["to amass yet","amassing"],"is said to have + participio."],
  ["The ruins ___ to date from 500 BC. (believe, pasiva)","are believed",["believe","are believing"],"Pasiva impersonal: are believed to."],
  ["No sooner ___ the doors opened than crowds rushed in. (have)","had",["did","were"],"No sooner had … than."],
  ["Under no circumstances ___ leave the room.","should you",["you should","you must"],"Inversión: Under no circumstances should you …"],
  ["Rarely ___ we see such talent. (do)","do",["are","have to"],"Inversión: Rarely do we …"],
  ["The decision, once ___, cannot be reversed. (take)","taken",["took","taking"],"Participio en cláusula reducida."],
  ["The truth slowly ___ on me. (dawn, pasado)","dawned",["dawn","dawning"],"Regular: + ed."],
  ["The project was ___ by delays from the start. (dog)","dogged",["dog","dogging"],"be dogged by = estar plagado de."]]}
};
var VDRILL={A1:'vA1',A2:'vA2',B1:'vB1',B2:'vB2',C1:'vC1',C2:'vC2'};
var RPASS=8;
function ruleLevel(){return curLevel()||'C2'}
function rpBest(k){return (S.rp||{})[k]}
function rpPassed(k){return (rpBest(k)||0)>=RPASS}
function rpUnits(lv){return Object.keys(DRILLS).filter(function(k){return DRILLS[k].lv===lv})}
function lvHead(lv,i,ci){
  var u=rpUnits(lv), p=u.filter(rpPassed).length, ip=u.filter(function(k){return rpBest(k)&&!rpPassed(k)}).length;
  return '<h3 class="rt lvh"><span class="lvt'+(i>ci?' lock':'')+'">'+(i>ci?'🔒 ':'')+lv+'</span> '+(i<ci?tl('Earlier level'):i===ci?tl('Your level'):tl('Coming later'))+(u.length?'<span class="lvn">'+p+'/'+u.length+tl(' practices passed')+(ip?' · '+ip+' en camino':'')+'</span>':'')+'</h3>';
}
function rcard(k,inLesson){
  var u=DRILLS[k], b=rpBest(k), ok=rpPassed(k);
  return '<div class="story"><b>'+(ok?'<span class="tick">✓</span> ':'')+'Práctica: '+esc(u.t)+'</b><span class="exen">'+(b==null?'Aún sin practicar. Apruebas con 8 de 10.':'Mejor: '+b+'/10'+(ok?' · aprobada':' · apruebas con 8 de 10'))+'</span><div class="row" style="margin-top:8px">'+
    (u.lv&&VDRILL[u.lv]===k&&!inLesson?'<button class="btn ghost" data-a="vlgo">Leer las lecciones</button>':'')+'<button class="btn" data-a="drgo" data-v="'+k+'">Practicar</button></div></div>';
}
function ruleOf(k){return EN_RULES.find(function(r){return r.dr===k})}
function ruleBox(r,open){return '<details class="rule a-none" id="rf-'+r.id+'"'+(open?' open':'')+'><summary><span>'+esc(r.t)+'</span></summary><div class="rule-body">'+r.b()+'</div></details>'}
function vRules(){
  if(ui.dr) return vDrill();
  var cur=ruleLevel(), ci=LV.indexOf(cur);
  var h='<p class="rules-intro">Las reglas están ordenadas por nivel, de lo simple a lo complejo. Empieza por tu nivel. Aprobar las prácticas de un nivel (8 de 10) cuenta para ese nivel en tu camino.</p>';
  LV.forEach(function(lv,i){
    var rs=EN_RULES.filter(function(r){return r.lv===lv});
    h+=lvHead(lv,i,ci);
    if(i>ci&&!(ui.rshow&&ui.rshow[lv])){h+='<button class="btn ghost wide" data-a="rshow" data-v="'+lv+'">Ver igual las reglas de '+lv+'</button>';return}
    rs.forEach(function(r){h+=ruleBox(r,false)+(r.dr?rcard(r.dr):'')});
    if(VDRILL[lv]) h+=rcard(VDRILL[lv]);
    if(!rs.length&&!VDRILL[lv]) h+='<p class="sub">Todavía no hay reglas para '+lv+'. Sigue con las conversaciones e historias.</p>';
  });
  return h;
}
// ---- Daily goal and activity log: S.days[YYYY-MM-DD]={n:answers,l:words that reached "learned"} ----
var GOALS=[10,20,30,50];
function today(){return fmt(new Date())}
var PRAISE=['Correct!','Great!','Exactly!','Well done!','Perfect!','Nice!'];
function fbk(ok,ans){return '<div class="fbk '+(ok?'ok':'bad')+'" role="status"><span class="ico" aria-hidden="true">'+(ok?'✓':'✕')+'</span>'+(ok?PRAISE[Math.floor(Math.random()*PRAISE.length)]:tl('Correct answer: <span>')+esc(ans)+'</span>')+'</div>'}
// Short answer sounds (Web Audio, no files). Off switch in Me → Progress.
var _ac=null;
function sfx(ok){
  exAns(ok);
  if(S.sfx===false||S.mute) return;
  try{
    _ac=_ac||new (window.AudioContext||window.webkitAudioContext)();
    var t=_ac.currentTime, notes=ok?[[660,0],[880,.09]]:[[220,0],[196,.12]];
    notes.forEach(function(n){var o=_ac.createOscillator(),g=_ac.createGain();o.type=ok?'sine':'triangle';o.frequency.value=n[0];g.gain.setValueAtTime(0.0001,t+n[1]);g.gain.exponentialRampToValueAtTime(ok?0.18:0.12,t+n[1]+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+n[1]+0.18);o.connect(g);g.connect(_ac.destination);o.start(t+n[1]);o.stop(t+n[1]+0.2)});
  }catch(e){}
}
// "Check" with nothing typed: say why nothing happened instead of staying silent
function nudge(el){el.focus();toast(tl('Type your answer first'))}
function toast(msg){try{var o=document.querySelector('.toast');if(o)o.remove();var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=msg;document.body.appendChild(d);setTimeout(function(){d.remove()},2700)}catch(e){}}
function heatmap(){
  var days=S.days||{}, start=new Date(); start.setHours(12,0,0,0); start.setDate(start.getDate()-((start.getDay()+6)%7)-7*15);
  var h=tl('<div class="heat" role="img" aria-label="Study days, last 16 weeks">'), now=Date.now();
  for(var i=0;i<16*7;i++){var d=new Date(start.getTime()+i*864e5), k=fmt(d), n=(days[k]&&days[k].n)||0;
    var c=d.getTime()>now?'fut':n>=goal()?'l3':n>=goal()/2?'l2':n>0?'l1':'';
    h+='<i class="'+c+'" title="'+k+': '+n+tl(' answers"></i>')}
  return h+tl('</div><div class="heatkey">Less <i style="background:var(--line)"></i><i class="l1" style="background:color-mix(in srgb,var(--das) 35%,var(--line))"></i><i style="background:color-mix(in srgb,var(--das) 65%,var(--line))"></i><i style="background:var(--das)"></i> Goal reached</div>');
}
function dayRec(d){S.days=S.days||{};d=d||today();return S.days[d]||(S.days[d]={n:0,l:0})}
function tick(learned){
  var x=dayRec(); x.n++; if(learned) x.l++;
  if(x.n===goal()) setTimeout(function(){toast(tl('🎉 Daily goal reached: ')+goal()+tl(' answers!'))},350);
  var cut=fmt(new Date(Date.now()-180*864e5));
  for(var k in S.days) if(k<cut) delete S.days[k];
  save();
}
function goal(){return S.goal||20}
function doneToday(){return (S.days&&S.days[today()]&&S.days[today()].n)||0}
function ring(n,g,size){
  var r=size/2-4, c=2*Math.PI*r, f=Math.min(1,n/g);
  return '<svg class="ring" viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="5"/>'+
    (f>0?'<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(f>=1?'var(--das)':'var(--ink)')+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="'+(c*f).toFixed(1)+' '+c.toFixed(1)+'" transform="rotate(-90 '+size/2+' '+size/2+')"/>':'')+'</svg>';
}
// Current level at a glance: one chip per path goal, each opens that level's practice
function lvRow(){
  var lv=curLevel(); if(!lv) return '';
  var name=function(go){return go==='write'?tl('Words'):go==='verbs'?tl('Verbs'):go==='case'?tl('Cases'):go==='rules'?tl('Rules'):go==='read'?tl('Stories'):tl('Conversations')};
  return '<div class="lvrow" role="group" aria-label="'+tl('Your level')+'"><span class="lvt">'+lv+'</span>'+pathGoals(lv).map(function(x){var ok=x.have>=x.need;
    return '<button class="lvc'+(ok?' done':'')+'" data-a="go" data-v="'+x.go+'">'+name(x.go)+' '+(ok?'✓':Math.min(x.have,x.need)+'/'+x.need)+(!ok&&x.prog?'<span class="lvip"> · '+x.prog+' en camino</span>':'')+(ok?'':gBar(x,'lvbar'))+'</button>'}).join('')+'</div>';
}
function todayStrip(){
  var n=doneToday(), g=goal(), nx=nextUp(), left=g-n;
  var msg=n>=g?tl('Daily goal reached. Great work!'):(new Date().getHours()>=18&&n<g?tl('Only ')+left+tl(' more today to keep your goal.'):left+tl(' more answers to reach today’s goal.'));
  return '<div class="today">'+ring(n,g,44)+'<div class="tt"><b>'+Math.min(n,g)+' / '+g+tl(' today</b><span>')+esc(msg)+'</span>'+
    (nx?'<button class="link nx" data-a="go" data-v="'+nx.go+tl('">Next up: ')+esc(nx.t)+' →</button>':'')+'</div></div>';
}

// ---- Path A1 → B2 ----
var LV=['A1','A2','B1','B2','C1','C2'];
function halfN(){return allWords().filter(function(w){var k=S.know&&S.know[w.id];return k&&k.pd&&k.pd.length>0&&!isMastered(w.id)}).length}
function learnedN(){return allWords().filter(function(w){return isMastered(w.id)}).length}
function verbsN(){return VERBS.filter(function(v){return vbox(v)>=3}).length}
function pathGoals(lv){
  var i=LV.indexOf(lv);
  // Only this level's own content counts: its words, its verbs, its conversations, stories, case answers and rule practices
  var ws=allWords().filter(function(w){return wLevel(w)===lv}), vs=VERBS.filter(function(v){return vLevel(v)===lv});
  var W=Math.max(1,Math.min([60,90,110,120,90,60][i],Math.round(ws.length*0.8))), V=Math.max(1,Math.min([15,20,25,25,8,8][i],Math.round(vs.length*0.8))), C=0;
  var convs=CONVS.filter(function(c){return c.lv===lv}), st=STORIES.filter(function(s){return s.lv===lv});
  var g=[
    {t:tl('Master N LV words').replace('N',W).replace('LV',lv),have:ws.filter(function(w){return isMastered(w.id)}).length,need:W,go:'write'},
    {t:tl('Master N LV verbs').replace('N',V).replace('LV',lv),have:vs.filter(function(v){return vbox(v)>=3}).length,need:V,go:'verbs'},
    {t:tl('Finish the ')+lv+tl(' conversations'),have:convs.filter(function(c){return S.conv&&S.conv[c.id]}).length,need:convs.length,go:'conv'+lv},
    {t:tl('Read the ')+lv+tl(' stories'),have:st.filter(function(s){return S.read&&S.read[s.id]}).length,need:st.length,go:'read'}
  ].filter(function(x,k){return k>1||(k===0?ws.length:vs.length)});
  if(C) g.push({t:C+tl(' right answers in Cases'),have:(S.csl||{})[lv]||0,need:C,go:'case'});
  var ru=rpUnits(lv).filter(function(k){return !(DRILLS[k].extra&&S.lvDone&&S.lvDone[lv])}); if(ru.length) g.push({t:tl('Pass the ')+lv+tl(' rule practices'),have:ru.filter(rpPassed).length,need:ru.length,go:'rules'});
  return goalPart(lv,g.filter(function(x){return x.need>0}));
}
function levelDone(lv){var gg=pathGoals(lv);return gg.length>0&&gg.every(function(x){return x.have>=x.need})}
function startIdx(){return S.place?LV.indexOf(S.place.lvl):0}
// Celebrate each level the moment its last goal is met (once per level; levels already done before this existed are noted silently)
function lvCheck(){
  if(!S.onb||ui.lvUp||busy()) return;
  var seed=!S.lvDone; S.lvDone=S.lvDone||{}; var got=null;
  for(var i=seed?0:startIdx();i<LV.length;i++){var lv=LV[i]; if(S.lvDone[lv]) continue; if(levelDone(lv)){S.lvDone[lv]=today(); if(!seed&&!got) got=lv} else if(!seed) break}
  if(seed||got) save();
  if(got){ui.lvUp=got;setTimeout(lvShow,250)}
}
function lvShow(){
  var lv=ui.lvUp; if(!lv||document.querySelector('.lvup')) return;
  var nx=LV[LV.indexOf(lv)+1], cols=['var(--der)','var(--die)','var(--das)','#f5b700','#8b5cf6','#0f766e'], cf='';
  for(var i=0;i<60;i++) cf+='<i style="left:'+(Math.random()*100).toFixed(1)+'%;background:'+cols[i%5]+';animation-delay:'+(Math.random()*0.9).toFixed(2)+'s;animation-duration:'+(2.2+Math.random()*1.6).toFixed(2)+'s;--dx:'+Math.round(Math.random()*160-80)+'px;--r:'+Math.round(Math.random()*720-360)+'deg"></i>';
  var d=document.createElement('div'); d.className='lvup'; d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-labelledby','lvup-t');
  d.innerHTML='<div class="lvcf" aria-hidden="true">'+cf+'</div><div class="lvcard"><div class="lvbadge">'+lv+'</div><h2 id="lvup-t">'+tl('Level LV complete!').replace('LV',lv)+'</h2><p class="sub">'+
    (nx?tl('You met every LV goal. Next stop: NX.').replace('LV',lv).replace('NX',nx):tl('You finished the whole path up to B2. Wahnsinn!'))+'</p>'+
    '<button class="btn wide big" data-a="lvupx">'+(nx?tl('On to NX').replace('NX',nx)+' →':tl('Continue'))+'</button></div>';
  document.body.appendChild(d); gc('level-'+lv,1);
  if(S.sfx!==false&&!S.mute){try{_ac=_ac||new (window.AudioContext||window.webkitAudioContext)();var t=_ac.currentTime;[[523,0],[659,.12],[784,.24],[1047,.4]].forEach(function(n){var o=_ac.createOscillator(),g=_ac.createGain();o.type='triangle';o.frequency.value=n[0];g.gain.setValueAtTime(0.0001,t+n[1]);g.gain.exponentialRampToValueAtTime(0.18,t+n[1]+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+n[1]+(n[1]>.3?0.6:0.2));o.connect(g);g.connect(_ac.destination);o.start(t+n[1]);o.stop(t+n[1]+0.7)})}catch(e){}}
  try{if(!S.mute&&navigator.vibrate)navigator.vibrate([60,40,60,40,120])}catch(e){}
  var b=d.querySelector('button'); if(b) b.focus();
}
function curLevel(){for(var i=startIdx();i<LV.length;i++) if(!levelDone(LV[i])) return LV[i]; return null}
function nextUp(){
  if(!S.place) return {t:tl('take the placement test'),go:'place'};
  var lv=curLevel(); if(!lv) return null;
  var g=pathGoals(lv).find(function(x){return x.have<x.need});if(!g) return null;
  return {t:lv+' · '+g.t.charAt(0).toLowerCase()+g.t.slice(1)+' ('+Math.min(g.have,g.need)+'/'+g.need+')',go:g.go};
}

// ---- Placement test: PLACE is defined with the content above ----
function startPlace(){ui.pl={qs:PLACE.map(function(p){return {lv:p[0],q:p[1],ans:p[2][0],opts:shuffle(p[2])}}),i:0,right:{},picked:null};ui.tab=ui.msub='prog'}
function placeResult(r){
  var lvl='A1';
  for(var i=0;i<LV.length;i++){ if((r[LV[i]]||0)>=4) lvl=LV[Math.min(i+1,LV.length-1)]; else break; }
  if((r.C2||0)>=4) lvl='C2';
  return lvl;
}
function vPlace(){
  var q=ui.pl, h='';
  if(q.i>=q.qs.length){
    var lvl=S.place.lvl;
    h+=tl('<div class="done"><h2>Your level: ')+lvl+'</h2><p class="sub">'+LV.map(function(l){return l+': '+(q.right[l]||0)+'/5'}).join(' · ')+tl('</p><p class="sub">Your path starts at ')+lvl+'. '+(lvl!=='A1'?tl('The levels below are marked as passed, but you can still practice them.'):'')+tl('</p><button class="btn wide" data-a="plclose">See my path</button></div>');
    return h;
  }
  var c=q.qs[q.i];
  h+=tl('<div class="qtop"><button class="link exit" data-a="plclose">✕ Exit</button></div><div class="prog"><i style="width:')+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+=tl('<p class="qn">Placement test · ')+(q.i+1)+tl(' of ')+q.qs.length+'</p><div class="qprompt" style="margin:6px 0 14px">'+esc(c.q)+'</div><div class="opts">';
  c.opts.forEach(function(o){var cls='opt';if(q.picked!==null){if(o===c.ans)cls+=' ok';else if(o===q.picked)cls+=' bad'}h+='<button class="'+cls+'" data-a="plpick" data-v="'+esc(o)+'"'+(q.picked!==null?' disabled':'')+'>'+esc(o)+'</button>'});
  h+='</div>';
  if(q.picked!==null) h+=fbk(q.picked===c.ans,c.ans);
  if(q.picked!==null) h+='<button class="btn wide" data-a="plnext">'+(q.i+1>=q.qs.length?tl('See my level'):tl('Next'))+'</button>';
  else h+=tl('<button class="link" data-a="plpick" data-v="" style="margin-top:12px">I don’t know</button>');
  return h;
}

// ---- English → German: write the word ----
function wordKey(w){return (w.art?w.art+' ':'')+w.de}
function checkWord(v,w){
  var strip=function(s){return s.replace(/^(to|a|an|the) /,'')};
  var t=toks(strip(norm(v))).map(function(x){return x.n}), art=w.art, wd=strip(norm(w.de));
  var given=t.join(' '), full=wd;
  if(given===full) return {ok:true};
  var hasArt=art&&['der','die','das'].indexOf(t[0])>-1, rest=hasArt?t.slice(1).join(' '):given;
  var wordOk=rest===wd||(wd.length>=5&&lev(rest,wd)<=1);
  if(art&&wordOk&&!hasArt) return {ok:false,note:tl('Right word, but add the article.')};
  if(art&&wordOk&&t[0]!==art) return {ok:false,note:tl('Right word, wrong article.')};
  if(wordOk) return {ok:true,typo:rest!==wd};
  return {ok:false};
}

// ---- Cases: der/den/dem ----
var ART={def:{nom:{der:'der',die:'die',das:'das'},akk:{der:'den',die:'die',das:'das'},dat:{der:'dem',die:'der',das:'dem'}},
  ind:{nom:{der:'ein',die:'eine',das:'ein'},akk:{der:'einen',die:'eine',das:'ein'},dat:{der:'einem',die:'einer',das:'einem'}}};
var CASE_T=[
 ['nom','def','___ {N} ist hier.',tl('Who or what is here? The subject is in the Nominativ.')],
 ['nom','ind','Das ist ___ {N}.',tl('After “Das ist” the noun stays in the Nominativ.')],
 ['akk','def','Ich suche ___ {N}.',tl('suchen takes a direct object: Akkusativ.')],
 ['akk','ind','Wir brauchen ___ {N}.',tl('brauchen takes a direct object: Akkusativ.')],
 ['akk','def','Das ist für ___ {N}.',tl('für always takes the Akkusativ.')],
 ['akk','def','Ohne ___ {N} geht es nicht.',tl('ohne always takes the Akkusativ.')],
 ['akk','ind','Ich sehe ___ {N}.',tl('sehen takes a direct object: Akkusativ.')],
 ['dat','def','Was machen wir mit ___ {N}?',tl('mit always takes the Dativ.')],
 ['dat','def','Ich bin zufrieden mit ___ {N}.',tl('mit always takes the Dativ.')],
 ['dat','ind','Hier ist ein Foto von ___ {N}.',tl('von always takes the Dativ.')],
 ['dat','def','Hast du ein Problem mit ___ {N}?',tl('mit always takes the Dativ.')],
 ['dat','ind','Ich träume von ___ {N}.',tl('von always takes the Dativ.')]
];
var WEAK=/(e|ent|ant|ist|at|oge|af)$/;
function caseNoun(w){return w.art&&w.pl!=='pl'&&/^[A-ZÄÖÜ][a-zäöüß]+$/.test(w.de)&&!(w.art==='der'&&(WEAK.test(w.de)||/^(Herr|Mensch|Nachbar|Bauer|Held|Bär)$/.test(w.de)))}
function makeCase(w,ti){
  if(ti===undefined) ti=Math.floor(Math.random()*CASE_T.length);
  var T=CASE_T[ti], ans=ART[T[1]][T[0]][w.art];
  var opts=T[1]==='def'?['der','die','das','den','dem']:['ein','eine','einen','einem','einer'];
  var s=T[2].replace('{N}',w.de); if(s.indexOf('___')===0) ans=ans.charAt(0).toUpperCase()+ans.slice(1), opts=opts.map(function(o){return o.charAt(0).toUpperCase()+o.slice(1)});
  return {mode:'case',w:w,ti:ti,opts:opts,ans:ans,sent:s,why:T[3],cs:T[0]};
}
var CASE_NAME={nom:tl('Nominativ'),akk:tl('Akkusativ'),dat:tl('Dativ')};
function casesRule(){
  var row=function(k){return '<tr><th>'+CASE_NAME[k]+'</th><td class="a-der">'+ART.def[k].der+' / '+ART.ind[k].der+'</td><td class="a-die">'+ART.def[k].die+' / '+ART.ind[k].die+'</td><td class="a-das">'+ART.def[k].das+' / '+ART.ind[k].das+tl('</td><td>die / –</td></tr>')};
  return tl('<details class="rule a-none"><summary><span>Cases · der, den, dem</span></summary><div class="rule-body">')+
    tl('<p class="sub" style="margin:6px 0 0">The article changes with the job of the noun in the sentence.</p>')+
    tl('<div class="tbl"><table class="ctab"><thead><tr><th></th><th>der</th><th>die</th><th>das</th><th>plural</th></tr></thead><tbody>')+row('nom')+row('akk')+row('dat')+'</tbody></table></div>'+
    tl('<p class="vcap">Dativ plural: den … + n (mit den Kindern)</p>')+
    tl('<p class="rt">Nominativ: who does it (the subject)</p><div class="exs">')+exChips('Der Hund schläft., Die Frau arbeitet.')+'</div>'+
    tl('<p class="rt">Akkusativ: what you do something to (direct object)</p><div class="exs">')+exChips(tl('Ich sehe den Hund., Ich kaufe einen Tisch.'))+'</div>'+
    tl('<p class="rt">Dativ: to whom / with whom (indirect object)</p><div class="exs">')+exChips(tl('Ich helfe dem Mann., Ich gebe der Frau das Buch.'))+'</div>'+
    '<p class="rt">Always Akkusativ</p><p class="sub" style="margin:4px 0 0">durch, für, gegen, ohne, um</p>'+
    tl('<p class="rt">Always Dativ</p><p class="sub" style="margin:4px 0 0">aus, bei, mit, nach, seit, von, zu</p>')+
    tl('<p class="rt">Two-way: Akkusativ for movement, Dativ for place</p><p class="sub" style="margin:4px 0 0">an, auf, hinter, in, neben, über, unter, vor, zwischen. Ich gehe in den Park (where to?). Ich bin im Park (where?).</p>')+
    tl('<p class="warn">Only masculine (der) changes in the Akkusativ: der → den. In the Dativ, der → dem, die → der, das → dem.</p>')+
    tl('<button class="btn wide" data-a="go" data-v="case">Practice cases</button></div></details>');
}

// ---- Reading and listening: see STORIES above ----
function storyQs(s){return s.qs.map(function(q){return {q:q[0],ans:q[1][0],opts:shuffle(q[1])}})}
function startStory(s,listen){ui.rd={s:s,listen:!!listen,show:!listen,en:false,qs:storyQs(s),picks:{}};}
function myWords(){
  var ws=allWords().filter(function(w){var g=S.progress[w.id];return g&&g.box>=1&&g.box<5});
  var mw=mistKeys().map(function(k){return byId(k.split(':')[1].split('|')[0])}).filter(Boolean);
  var all=shuffle(mw).concat(shuffle(ws)), seen={}, out=[];
  all.forEach(function(w){if(!seen[w.id]&&out.length<12){seen[w.id]=1;out.push(w)}});
  if(out.length<6) shuffle(BASE).slice(0,12-out.length).forEach(function(w){out.push(w)});
  return out;
}
function vRead(){
  var h='', r=ui.rd;
  if(!r){
    h+=tl('<div class="panel"><h2>Read and listen</h2><p class="sub">Short stories with questions. Choose <b>Read</b> to see the text, or <b>Listen</b> to hear it first without the text.</p>');
    h+=tl('<div class="lvls" role="group" aria-label="Level">')+LV.map(function(l){return '<button data-a="rdl" data-v="'+l+'" aria-pressed="'+(ui.rdl===l)+'">'+l+'</button>'}).join('')+'</div>';
    h+=STORIES.filter(function(s){return s.lv===ui.rdl}).map(function(s){return '<div class="story"><b>'+(S.read&&S.read[s.id]?tl('<span class="tick" aria-label="done">✓ </span>'):'')+esc(s.t)+'</b><div class="row" style="margin-top:8px"><button class="btn ghost small" data-a="rdgo" data-v="'+s.id+tl('">Read</button><button class="btn ghost small" data-a="rdgo" data-v="')+s.id+tl('" data-l="1">Listen</button></div></div>')}).join('');
    if(SAMPLE) h+=tl('<div class="story"><b>A new story with your words</b><span class="exen">Claude writes a ')+ui.rdl+tl(' story using words you are learning.</span><button class="btn wide" data-a="rdnew"')+(ui.rdBusy?' disabled':'')+'>'+(ui.rdBusy?tl('Writing your story…'):tl('Write a new story'))+'</button>'+(ui.rdErr?'<p class="note">'+esc(ui.rdErr)+'</p>':'')+'</div>';
    return h+'</div>';
  }
  var s=r.s, all=r.qs.length, got=Object.keys(r.picks).length;
  h+=tl('<div class="qtop"><button class="link exit" data-a="rdexit">✕ Exit</button></div>');
  h+='<p class="qn">'+s.lv+(s.gen?tl(' · new story'):'')+' · '+(r.listen?tl('Listening'):tl('Reading'))+'</p><h2 class="st">'+esc(s.t)+'</h2>';
  h+=tl('<div class="row"><button class="btn" data-a="rdplay">▶ Listen</button><button class="btn ghost" data-a="rdstop">■ Stop</button></div>');
  if(r.show){
    h+='<p class="stext">'+esc(s.de)+'</p>';
    h+=r.en?'<p class="exen stext-en">'+esc(s.en)+'</p>':tl('<button class="link" data-a="rden">Show in English</button>');
    if(s.words) h+=tl('<p class="trkey">Your words in this story: ')+s.words.map(esc).join(', ')+'</p>';
  } else h+=tl('<p class="sub" style="margin-top:12px">Listen as often as you like, then answer. </p><button class="link" data-a="rdshow">Show the text</button>');
  h+=tl('<h3 class="rt" style="margin:18px 0 6px">Questions</h3>');
  r.qs.forEach(function(q,k){
    var p=r.picks[k];
    h+='<p class="qlabel" style="margin-top:12px">'+esc(q.q)+'</p><div class="opts">'+q.opts.map(function(o){var cls='opt';if(p!==undefined){if(o===q.ans)cls+=' ok';else if(o===p)cls+=' bad'}return '<button class="'+cls+'" data-a="rdpick" data-k="'+k+'" data-v="'+esc(o)+'"'+(p!==undefined?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+'</div>';
  });
  if(got===all){
    var sc=r.qs.filter(function(q,k){return r.picks[k]===q.ans}).length;
    var rpass=sc>=passN(all);
    h+='<div class="done" style="margin-top:16px"><h2>'+sc+' / '+all+'</h2><p class="sub">'+(sc===all?tl('You understood everything.'):rpass?tl('Read it once more and listen again.'):esc(needTxt('You need {n} of {m} to pass. Read it once more and listen again.',all)))+'</p>'+(rpass||s.gen?'':'<button class="btn wide" data-a="rdgo" data-v="'+s.id+'"'+(r.listen?' data-l="1"':'')+'>'+tl('Try again')+'</button>')+'<button class="btn '+(rpass||s.gen?'':'ghost ')+'wide" data-a="rdexit">'+tl('More stories')+'</button></div>';
  }
  return h;
}
function learnNav(){return subnav('lsub',ui.tab==='read'?'read':'learn',[['learn',tl('Cards')],['read',tl('Read & listen')]])}

// ---- Stats ----
function weekStart(d){var x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function bars(data,label,unit){
  var W=320,H=140,pad=22,max=Math.max.apply(null,data.map(function(d){return d.v}).concat([1])),bw=(W-8)/data.length;
  var top=Math.ceil(max/5)*5||5;
  var s='<svg viewBox="0 0 '+W+' '+(H+pad)+'" class="chart" role="img" aria-label="'+esc(label)+'">';
  s+='<line x1="0" x2="'+W+'" y1="'+H+'" y2="'+H+'" stroke="var(--line)"/>';
  s+='<text x="'+W+'" y="10" text-anchor="end" class="cl">'+top+'</text><line x1="0" x2="'+(W-24)+'" y1="6" y2="6" stroke="var(--line)" stroke-dasharray="2 4"/>';
  data.forEach(function(d,i){
    var h=d.v/top*(H-8), x=4+i*bw+bw*0.18, w=bw*0.64;
    s+='<g class="bar"><title>'+esc(d.k+': '+d.v+' '+unit)+'</title><rect x="'+(i*bw+4)+'" y="0" width="'+bw+'" height="'+H+'" fill="transparent"/>';
    if(d.v) s+='<path d="M'+x+' '+H+'V'+(H-h+4)+'q0-4 4-4h'+(w-8)+'q4 0 4 4V'+H+'z" fill="var(--ink)" opacity="'+(i===data.length-1?1:.55)+'"/>';
    s+='</g>';
    if(i%Math.ceil(data.length/7)===0||i===data.length-1) s+='<text x="'+(x+w/2)+'" y="'+(H+15)+'" text-anchor="middle" class="cl">'+esc(d.s)+'</text>';
  });
  return s+'</svg>';
}
function vStats(){
  var days=S.days||{}, h=tl('<h3 class="rt" style="margin:18px 0 4px">Words mastered per week</h3>');
  var wk=[], ws=weekStart(Date.now());
  for(var i=7;i>=0;i--){var a=new Date(ws);a.setDate(a.getDate()-7*i);var b=new Date(a);b.setDate(b.getDate()+7);var v=0;for(var k in days){var d=new Date(k+'T12:00');if(d>=a&&d<b)v+=days[k].l||0}wk.push({k:tl('Week of ')+a.getDate()+'.'+(a.getMonth()+1)+'.',s:a.getDate()+'.'+(a.getMonth()+1)+'.',v:v})}
  h+=bars(wk,tl('Words mastered per week, last 8 weeks'),tl('words'))+tl('<p class="vcap">A word counts when you type it correctly on ')+MASTER_DAYS+tl(' different days. Weeks before 11 October 2026 used the old flashcard rule.</p>');
  var dd=[];for(var j=13;j>=0;j--){var t=new Date(Date.now()-j*864e5), key=fmt(t);dd.push({k:key,s:t.getDate()+'.',v:(days[key]&&days[key].n)||0})}
  h+=tl('<h3 class="rt" style="margin:18px 0 4px">Study calendar</h3>')+heatmap();
  h+=tl('<h3 class="rt" style="margin:18px 0 4px">Answers per day</h3>')+bars(dd,tl('Answers per day, last 14 days'),tl('answers'));
  var cats={};
  allWords().forEach(function(w){var c=cats[w.cat]||(cats[w.cat]={n:0,seen:0,l:0,m:0});c.n++;var g=S.progress[w.id];if((g&&g.box)||isRecognized(w.id)){c.seen++;if(isMastered(w.id))c.l++}});
  mistKeys().forEach(function(k){var w=byId(k.split(':')[1].split('|')[0]);if(w&&cats[w.cat])cats[w.cat].m++});
  var list=Object.keys(cats).map(function(c){var x=cats[c];x.c=c;x.p=x.l/x.n;return x}).filter(function(x){return x.seen||x.m});
  list.sort(function(a,b){return (b.m/b.n-a.m/a.n)||(a.p-b.p)});
  h+=tl('<h3 class="rt" style="margin:18px 0 4px">Weakest categories</h3>');
  if(!list.length) h+=tl('<p class="sub">Start learning words to see your categories here.</p>');
  else h+=tl('<p class="sub" style="margin-bottom:6px">Most mistakes first. The bar shows how many words you have mastered.</p>')+list.slice(0,5).map(function(x){return '<div class="catrow"><div class="ch"><b>'+esc(catL(x.c))+'</b><span>'+x.l+'/'+x.n+tl(' mastered')+(x.m?' · '+x.m+PL(x.m,' mistake',' mistakes',' error',' errores'):'')+'</span></div><div class="prog"><i style="width:'+Math.round(x.p*100)+'%"></i></div></div>'}).join('');
  return h;
}

// ---- Backup: file export/import and sync to the Claude account ----
var CLOUD={db:null,uid:null,state:'off',busy:false,again:false,timer:null};
var LOCAL_FRESH=(function(){try{return !localStorage.getItem(KEY)}catch(e){return true}})();
function hasProg(o){return !!o&&['know','days','progress','verbs'].some(function(k){return o[k]&&Object.keys(o[k]).length>0})}
function cloudRef(){return CLOUD.db.doc('data/users/'+CLOUD.uid+'/save')}
function cloudPush(){
  if(!CLOUD.db) return;
  if(CLOUD.busy){CLOUD.again=true;return}
  CLOUD.busy=true;
  cloudRef().set({state:JSON.stringify(S),at:S.savedAt||Date.now()}).then(function(){CLOUD.state='on';CLOUD.at=Date.now()},function(e){CLOUD.state=e&&e.code==='quota_exceeded'?'full':'err'}).then(function(){CLOUD.busy=false;if(CLOUD.again){CLOUD.again=false;cloudPush()}if(ui.tab==='prog')render()});
}
function cloudSoon(){if(!CLOUD||!CLOUD.db)return;clearTimeout(CLOUD.timer);CLOUD.timer=setTimeout(cloudPush,2500)}
function adopt(o){var d=fresh();for(var k in d) if(o[k]===undefined) o[k]=d[k];S=o;migrateKnow();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){};ui.session=null;ui.quiz=null}
function cloudInit(){
  try{ if(!(window.claude&&claude.use)) return; }catch(e){return}
  Promise.all([claude.use('db'),claude.use('user')]).then(function(r){
    var db=r[0], user=r[1]; if(!db||!user) return;
    return user.id().then(function(id){
      if(!id) return;
      CLOUD.db=db; CLOUD.uid=id; CLOUD.state='sync';
      return cloudRef().get().then(function(snap){
        var d=snap.exists&&snap.data();
        if(d&&d.state&&(LOCAL_FRESH||!hasProg(S)||(d.at||0)>(S.savedAt||0))){
          try{adopt(JSON.parse(d.state));CLOUD.state='on';CLOUD.at=Date.now();if(!ui.cv&&!ui.tr&&!ui.vq&&!ui.quiz&&!ui.rd&&!ui.pl)render();else stats();return}catch(e){}
        }
        cloudPush();
      });
    });
  }).catch(function(){CLOUD.state='err';CLOUD.db=null});
}
function backupData(){return JSON.stringify({app:'wordhoard',v:1,exported:new Date().toISOString(),state:S})}
function vBackup(){
  var st={off:tl('Saved only in this browser.'),sync:tl('Connecting to your Claude account…'),on:tl('Synced to your Claude account. Open the app on another device signed in to Claude and your progress follows you.'),err:tl('Could not reach your Claude account. Your progress is still saved in this browser.'),full:tl('Cloud storage is full. Export a backup file instead.')}[CLOUD.state];
  var h=tl('<h3 class="rt" style="margin:18px 0 4px">Backup</h3><p class="sub" style="margin-bottom:8px">')+(CLOUD.state==='on'?'☁ ':'')+esc(st)+'</p>';
  h+=tl('<div class="row"><button class="btn ghost" data-a="bkexp">Export file</button><button class="btn ghost" data-a="bkimp">Import file</button></div><input type="file" id="bk-file" accept=".json,application/json" hidden>');
  if(ui.bkMsg) h+='<p class="note">'+esc(ui.bkMsg)+'</p>';
  if(ui.bkPending) h+=tl('<div class="gres a-die" style="margin-top:10px"><p><b>Replace your progress?</b></p><p class="sub" style="margin:0">This backup is from ')+esc(ui.bkPending.when)+tl('. Your current progress in this browser will be replaced.</p><div class="row"><button class="btn ghost" data-a="bkno">Cancel</button><button class="btn" data-a="bkyes">Replace</button></div></div>');
  return h;
}

// ---- Progress tab ----
function vProg(){
  if(ui.pl) return vPlace();
  var h=meNav(), n=doneToday(), g=goal();
  h+='<div class="panel"><div class="goalrow">'+ring(n,g,72)+'<div><h2 style="margin:0">'+Math.min(n,g)+' / '+g+tl('</h2><p class="sub" style="margin:0">answers today · streak ')+shownStreak()+PL(shownStreak(),' day',' days',' día',' días')+'</p></div></div>';
  h+=tl('<p class="qlabel" style="margin-top:14px">Daily goal</p><div class="lvls" role="group" aria-label="Daily goal">')+GOALS.map(function(x){return '<button data-a="setgoal" data-v="'+x+'" aria-pressed="'+(g===x)+'">'+x+'</button>'}).join('')+'</div>';
  h+=tl('<p class="sub" style="margin:0">Every answer counts: cards, quizzes, sentences, verbs, conversations and stories.</p>');
  h+='<div class="sfx"><span>'+tl('Mute all sounds and vibration')+'</span><button class="chip" data-a="mutet" aria-pressed="'+!!S.mute+'">'+(S.mute?tl('On'):tl('Off'))+'</button></div><p class="ghint" style="margin:0 0 6px">'+tl('Silences pronunciation, answer sounds and vibration in this app, whether your phone is on sound, vibrate or silent.')+'</p>';
  h+=(S.mute?'<div class="sfx"><span>'+tl('Sounds for right and wrong answers')+'</span><button class="chip" disabled aria-disabled="true">'+tl('Muted')+'</button></div>':tl('<div class="sfx"><span>Sounds for right and wrong answers</span><button class="chip" data-a="sfxt" aria-pressed="')+(S.sfx!==false)+'">'+(S.sfx!==false?tl('On'):tl('Off'))+'</button></div>')+
    '<div class="sfx"><span>'+tl('Short tips before exercises')+'</span><button class="chip" data-a="tipoff" aria-pressed="'+!S.tipsOff+'">'+(!S.tipsOff?tl('On'):tl('Off'))+'</button></div>'+vAudioSet()+'</div>';
  var cur=curLevel(), si=startIdx();
  h+=tl('<h3 class="rt" style="margin:18px 0 4px">Your path</h3>');
  h+='<p class="sub" style="margin-bottom:8px">'+(S.place?tl('Placement test: ')+S.place.lvl+'. ':tl('Take the placement test to find your starting level. '))+'<button class="link" data-a="go" data-v="place">'+(S.place?tl('Take it again'):tl('Start the test'))+'</button></p>';
  LV.forEach(function(lv,i){
    var gs=pathGoals(lv), done=levelDone(lv), skipped=i<si&&!done;
    h+='<details class="lvl'+(lv===cur?' cur':'')+'"'+(lv===cur?' open':'')+'><summary><b>'+lv+'</b><span>'+(done?tl('✓ Done'):skipped?tl('Passed in the test'):lv===cur?tl('You are here'):tl('Coming up'))+'</span></summary><div class="lvb">';
    gs.forEach(function(x){var f=Math.min(1,x.have/x.need);h+='<button class="goalline" data-a="go" data-v="'+x.go+'"><span>'+(f>=1?'✓ ':'')+esc(x.t)+'</span><span class="gn">'+Math.min(x.have,x.need)+'/'+x.need+'</span>'+gBar(x,'prog two')+(gProg(x)?'<span class="gip">'+gProg(x)+'</span>':'')+'</button>'});
    if(lv===cur){var hn=halfN();h+='<p class="sub" style="margin:8px 2px 0">'+tl('A word is mastered when you type it right, with its article, in Practice → Write the word on 2 different days. A wrong answer starts it over.')+(hn?' '+tl('Halfway now: ')+hn+tl(' words (right on one day).'):'')+'</p><p class="sub" style="margin:6px 2px 0">'+tl('A verb is mastered after 3 right answers in a row in Practice → Verb forms, the verb lessons or verb challenges. A wrong answer or a skip starts it over.')+(vCounts('past')?'':' '+tl('In A1 only the present tense counts.'))+'</p>'}
    h+='</div></details>';
  });
  h+=vStats()+'<div id="bkp">'+vBackup()+'</div>';
  return h;
}

// ---- Navigation: Today · Learn · Practice · Challenges · Me. Other screens open from one of these and show a back link. ----
var HUBS={today:1,path:1,practice:1,chal:1,me:1};
function dueIds(){var now=Date.now();return allWords().filter(function(w){var g=S.progress[w.id];return g&&g.due<=now}).map(function(w){return w.id})}
// ---- Feedback: on the web it goes to Supabase (table comentarios, insert only); in Claude to this artifact's shared data ----
function fbSend(p){
  if(typeof SB_CFG!=='undefined'&&SB_CFG.url&&SB_CFG.anonKey)
    return fetch(SB_CFG.url+'/rest/v1/comentarios',{method:'POST',headers:{apikey:SB_CFG.anonKey,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(p)}).then(function(r){if(!r.ok)throw new Error('http '+r.status)});
  if(CLOUD.db) return CLOUD.db.doc('feedback/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)).set(p);
  return Promise.reject(new Error('offline'));
}
function vFeedback(){
  var f=ui.fb||(ui.fb={tipo:'idea',msg:'',email:(typeof CLOUD!=='undefined'&&CLOUD.email)||''});
  var h='<div class="panel fbp" id="fbp"><h2>'+tl('Send feedback')+'</h2>';
  if(f.ok) return h+'<p class="sub">'+tl('Thank you! Your comment was sent. It helps us make the app better.')+'</p><button class="btn ghost wide" data-a="fbnew">'+tl('Send another one')+'</button></div>';
  h+='<p class="sub">'+tl('An idea, something that doesn’t work, or anything else. We read every message.')+'</p>';
  h+='<div class="seg trseg" role="group" aria-label="'+tl('Type')+'">'+[['idea',tl('Idea')],['error',tl('Problem')],['otro',tl('Other')]].map(function(o){return '<button data-a="fbtipo" data-v="'+o[0]+'" aria-pressed="'+(f.tipo===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>';
  h+='<textarea id="fb-msg" rows="4" maxlength="2000" placeholder="'+tl('Write your comment')+'" aria-label="'+tl('Your comment')+'" style="margin-top:12px">'+esc(f.msg)+'</textarea>';
  h+='<input id="fb-email" type="email" autocomplete="email" maxlength="254" placeholder="'+tl('Your email (optional, if you want an answer)')+'" aria-label="'+tl('Your email (optional)')+'" value="'+esc(f.email)+'" style="margin-top:8px;width:100%">';
  if(f.err) h+='<p class="note">'+esc(f.err)+'</p>';
  return h+'<button class="btn wide" data-a="fbsend"'+(f.busy?' disabled':'')+' style="margin-top:12px">'+(f.busy?tl('Sending…'):tl('Send'))+'</button></div>';
}
// ---- Anonymous, cookieless usage counts (GoatCounter, web only): which screens open and which steps finish ----
var GCQ=[], _scr='';
function gc(path,ev){var o={path:'app/'+path,title:path,event:!!ev};try{if(window.goatcounter&&goatcounter.count)goatcounter.count(o);else if(GCQ.length<30)GCQ.push(o)}catch(e){}}
window.gcFlush=function(){try{GCQ.splice(0).forEach(function(o){goatcounter.count(o)})}catch(e){}};
// ---- Exercise stats (anonymous, same GoatCounter): which exercises people start, finish or leave, and how well they do ----
// Paths: ex/<kind>/start, ex/<kind>/done, ex/<kind>/score-<band>, ex/<kind>/quit-after-<answers>. Closing the app mid-exercise sends nothing, so start minus done is every exercise left unfinished.
var EX=null;
function exNow(){
  var t=ui.tab,q;
  if(ui.pl&&(t==='prog'||!S.onb)) return {k:'placement',ref:ui.pl,fin:ui.pl.i>=ui.pl.qs.length};
  if(!S.onb) return null;
  if(t==='chal'){
    if(ui.ta) return {k:'chal-time',ref:ui.ta,fin:!!ui.ta.done};
    q=ui.vq&&ui.vq.ch?ui.vq:ui.quiz&&ui.quiz.ch?ui.quiz:null;
    return q&&{k:'chal-'+q.ch.k,ref:q,fin:q.i>=q.qs.length};
  }
  if(t==='quiz'&&ui.quiz){q=ui.quiz;return {k:'quiz-'+((q.qs[0]&&q.qs[0].mode)||ui.mode||'meaning'),ref:q,fin:q.i>=q.qs.length}}
  if(t==='verbs'&&ui.vq){q=ui.vq;return {k:q.les!=null?'verbs-lesson':q.learn?'verbs-new':q.review?'verbs-review':'verbs-practice',ref:q,fin:q.i>=q.qs.length}}
  if(t==='translate'&&ui.tr){q=ui.tr;return {k:'translate',ref:q,fin:q.i>=q.qs.length}}
  if(t==='conv'&&ui.cv){q=ui.cv;return {k:'conversation',ref:q,fin:q.i>=q.items.length}}
  if(t==='rules'&&ui.dr){q=ui.dr;return {k:'rule-'+q.k,ref:q,fin:q.i>=q.qs.length}}
  if(t==='learn'&&ui.session){q=ui.session;return {k:q.practice?'cards-practice':'cards',ref:q,fin:!q.queue.length}}
  if(t==='read'&&ui.rd){q=ui.rd;return {k:'story',ref:q,fin:Object.keys(q.picks).length>=q.qs.length}}
  return null;
}
// Every answer passes through sfx(ok), so this sees all of them once
function exAns(ok){
  var c=exNow(); if(!c) return;
  if(!EX||EX.ref!==c.ref){exEnd(null,true);EX={k:c.k,ref:c.ref,n:0,ok:0};gc('ex/'+c.k+'/start',1)}
  EX.n++; if(ok) EX.ok++;
}
// Runs on every render: the exercise finished, or the learner went somewhere else
function exEnd(c,force){
  if(!EX) return;
  var same=c&&c.ref===EX.ref;
  if(!force&&((same&&!c.fin)||(!c&&ui.ruleBack))) return;
  var e=EX; EX=null;
  if(same&&c.fin){var p=e.ok/e.n;gc('ex/'+e.k+'/done',1);gc('ex/'+e.k+'/score-'+(p>=.8?'80-100':p>=.5?'50-79':'0-49'),1)}
  else gc('ex/'+e.k+'/quit-after-'+(e.n<=2?'1-2':e.n<=5?'3-5':'6+'),1);
}
// ---- Coming back: one anonymous count per learner when they return 1, 7 and 30 days after their first day ----
function retCheck(){
  if(!S.onb) return;
  var d, r=S.ret;
  if(!r){
    var ds=Object.keys(S.days||{}).sort();
    r=S.ret={first:ds[0]||today(),sent:{}};
    d=dnum(today())-dnum(r.first);
    [1,7,30].forEach(function(n){if(d>=n)r.sent[n]=1}); // learners from before this count: their past returns are not counted again
    save(); return;
  }
  d=dnum(today())-dnum(r.first); r.sent=r.sent||{};
  var ch=0; [1,7,30].forEach(function(n){if(d>=n&&!r.sent[n]){r.sent[n]=1;ch=1;gc('ret/day-'+n,1)}});
  if(ch) save();
}
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')retCheck()});
function badge(){var b=document.getElementById('pbadge');if(!b)return;var n=mistKeys().length+dueIds().length;b.hidden=!n||!S.onb;b.textContent=n>99?'99+':n}
function stats(){
  badge();
  var on=S.lastDay===today();
  document.getElementById('stats').innerHTML=(ui.tab==='today'?'':'<div class="strk'+(on?' on':'')+'" title="'+(on?tl('Today’s session is done'):tl('Finish today’s session to keep your streak'))+'"><b>'+shownStreak()+'</b><span>'+tl('streak')+'</span></div>')+'<button class="help" data-a="help" aria-label="'+tl('Help')+'" aria-expanded="'+ui.help+'" aria-controls="helpbox">?</button>';
}
function helpHtml(){
  if(!ui.help) return '';
  return '<div class="helpbox" id="helpbox"><p><b>'+tl('Today')+'</b>: '+tl('your session for the day. Tap Continue and the app picks the next step: reviews, mistakes to recover, new words and a sentence.')+'</p>'+
  '<p><b>'+tl('Learn')+'</b>: '+tl('your path by level, in short units that mix words, verbs, a rule and a conversation.')+'</p>'+
  '<p><b>'+tl('Practice')+'</b>: '+tl('every exercise in one place. The red number counts cards due and mistakes to recover.')+'</p>'+
  '<p><b>'+tl('Me')+'</b>: '+tl('your progress, daily goal, language, words and backup.')+'</p>'+
  '<p><b>reconocidas</b>: palabras que respondiste bien en un ejercicio que la app revisa (Significados, Completar la frase, Traducir, Escribir la palabra). Las tarjetas de Aprender no cuentan aquí, porque esas las calificas tú.</p>'+
  tl('<p><b>mastered</b>: words you can produce. You typed the German word, with its article for nouns, correctly on ')+MASTER_DAYS+tl(' different days in Practice → Write the word. A wrong answer there starts the count again.</p>')+
  tl('<button class="link" data-a="help">Close</button></div>');
}
// An exercise is running: hide the back link so the screen stays calm
function busy(){
  var t=ui.tab;
  return (t==='quiz'&&ui.quiz&&ui.quiz.i<ui.quiz.qs.length)||(t==='translate'&&ui.tr&&ui.tr.i<ui.tr.qs.length)||(t==='verbs'&&((ui.vq&&ui.vq.i<ui.vq.qs.length)||ui.vl))||
    (t==='conv'&&ui.cv&&ui.cv.i<ui.cv.items.length)||(t==='learn'&&ui.session&&ui.session.queue.length&&!ui.session.exited)||(t==='rules'&&ui.dr&&ui.dr.i<ui.dr.qs.length)||(t==='read'&&ui.rd);
}
// "See the rule" from an exercise: remember where you were, so one tap brings you back to the same question
function markBack(){if(!ui.ruleBack)ui.ruleBack={tab:ui.tab,hub:ui.hub,lvf:ui.lvf,only:ui.only,planCur:ui.planCur,y:document.getElementById('main').scrollTop}}
function crumb(){
  if(ui.ruleBack&&(ui.tab==='rules'||(ui.tab==='verbs'&&ui.vlesson))) return '<button class="btn ghost wide backex" data-a="ruleback">← '+tl('Back to the exercise')+'</button>';
  var h=ui.hub; if(!h||h==='chal'||busy()) return '';
  var n={today:tl('Today'),path:tl('Learn'),practice:tl('Practice'),me:tl('Me')}[h];
  return '<button class="link crumb" data-a="tab" data-v="'+h+'">← '+n+'</button>';
}
function render(){
  _cmp=null;
  var m=document.getElementById('main');
  applySkin(); onbAuto();
  document.body.classList.toggle('onbm',!S.onb);
  var t=ui.tab;
  var scr=S.onb?(t==='prog'||t==='words'?'me-'+t:t):'welcome-'+(ui.onb||S.onbStep||1); exEnd(exNow());if(scr!==_scr){_scr=scr;window.wsScreen=scr;gc(scr)}
  m.innerHTML=!S.onb?vOnb():helpHtml()+(t==='today'?vToday():t==='path'?vPath():t==='practice'?vPractice():t==='chal'?vChTab():(t==='prog'||t==='words')?vMe():
    crumb()+(t==='mist'?vMist():t==='learn'?vLearn():t==='read'?vRead():t==='quiz'?vQuiz():t==='translate'?vTrans():t==='conv'?vConv():t==='verbs'?vVerbs():t==='rules'?vRules():t==='dict'?vDict():t==='freew'?vFree():vToday()));
  var grp=HUBS[t]?t:(t==='prog'||t==='words')?'me':ui.hub||'today';
  document.querySelectorAll('nav button').forEach(function(b){
    b.setAttribute('aria-current',b.dataset.tab===grp?'page':'false');
  });
  stats(); unitCont(m); lvGain(m); tipCard(m); lvCheck();
  m.querySelectorAll('.chips').forEach(function(c){var b=c.querySelector('[aria-pressed="true"]');if(b&&b.offsetLeft+b.offsetWidth>c.clientWidth+c.offsetLeft)c.scrollLeft=b.offsetLeft-c.offsetLeft-16});
  try{if(matchMedia('(pointer:fine)').matches){var inp=m.querySelector('#verb-in,#w-in,#gap-in,#tr-in,#cv-in,#wd-in,#dc-in');if(inp&&document.activeElement!==inp)inp.focus({preventScroll:true})}}catch(e){}
}

// ---- Welcome: language, daily goal, where to start. Shown once, to new learners only. ----
function onbAuto(){
  if(!S.onb&&S.onbNext&&S.lang===LANG) S.onb=1;
  if(S.onb&&S.onbNext){var nx=S.onbNext;delete S.onbNext;save();if(nx==='test'){startPlace();ui.afterPl='path';ui.hub='today'}}
if(!S.onb&&(S.lastDay||S.place||Object.keys(S.progress||{}).length||Object.keys(S.know||{}).length||Object.keys(S.verbs||{}).length)){S.onb=1;save()}}
// The welcome follows the language picked in step 1 right away; the rest of the app switches when it reloads at the end
var OTES={"Step N of 3":"Paso N de 3","Your daily goal":"Tu meta diaria","A little every day works better than a lot once a week. You can change it later in Me.":"Un poco cada día funciona mejor que mucho una vez por semana. Puedes cambiarla después en Yo.","Relaxed":"Tranquila","Steady":"Normal","Serious":"Intensa","recommended":"recomendada","about N minutes":"unos N minutos"," answers a day":" respuestas al día","Where do you start?":"¿Desde dónde empiezas?","Start from zero":"Empezar desde cero","Begin at A1 with the most useful words.":"Empiezas en A1 con las palabras más útiles.","I already know some German":"Ya sé algo de inglés","Take a short placement test (30 questions) and start at your level.":"Haz una prueba de nivel corta (30 preguntas) y empieza en tu nivel.","Vocabulary for your job (optional)":"Vocabulario para tu trabajo (opcional)","Job":"Trabajo","You can change it any time.":"Puedes cambiarlo cuando quieras.","Data science":"Ciencia de datos","Medicine":"Medicina","IT / Software":"TI / Software","Business / Office":"Negocios / Oficina","Engineering":"Ingeniería","Teaching":"Docencia","Getting the app ready…":"Preparando la app…"};
function ot(x){return (ui.olang||S.lang||LANG)==='es'?(OTES[x]||tl(x)):x}
function vOnb(){
  if(ui.onbWait) return '<div class="onb"><p class="sub">'+ot('Getting the app ready…')+'</p></div>';
  var st=ui.onb||S.onbStep||2, h='<div class="onb"><p class="onbstep">'+ot('Step N of 3').replace('N',st-1).replace('3','2')+'</p>';
  if(st===1){
    h+='<h2>Willkommen! 👋</h2><p class="sub">'+(LANG==='es'?'Elige el idioma de la app · Choose the app language':'Choose the app language · Elige el idioma de la app')+'</p>';
    h+='<div class="onbopts"><button class="opt" data-a="onblang" data-v="es"><b>Español</b></button><button class="opt" data-a="onblang" data-v="en"><b>English</b></button></div>';
  } else if(st===2){
    h+='<h2>'+ot('Your daily goal')+'</h2><p class="sub">'+ot('A little every day works better than a lot once a week. You can change it later in Me.')+'</p><div class="onbopts">'+
      [[10,ot('Relaxed'),'5'],[20,ot('Steady'),'10'],[30,ot('Serious'),'15']].map(function(x){return '<button class="opt" data-a="onbgoal" data-v="'+x[0]+'"'+(x[0]===20?' aria-describedby="onbrec"':'')+'><b>'+x[1]+(x[0]===20?' <span class="rec" id="onbrec">'+ot('recommended')+'</span>':'')+'</b><span class="exen">'+ot('about N minutes').replace('N',x[2])+' · '+x[0]+ot(' answers a day')+'</span></button>'}).join('')+'</div>';
  } else {
    h+='<h2>'+ot('Where do you start?')+'</h2><div class="onbopts">'+
      '<button class="opt" data-a="onbgo" data-v="zero"><b>'+ot('Start from zero')+'</b><span class="exen">'+ot('Begin at A1 with the most useful words.')+'</span></button>'+
      '<button class="opt" data-a="onbgo" data-v="test"><b>'+ot('I already know some German')+'</b><span class="exen">'+ot('Take a short placement test (30 questions) and start at your level.')+'</span></button></div>';
    h+='<p class="qlabel" style="margin-top:22px">'+ot('Vocabulary for your job (optional)')+'</p><div class="chips wrap" role="group" aria-label="'+ot('Job')+'">'+JOBS.map(function(j){return '<button class="chip" data-a="onbjob" data-v="'+j.key+'" aria-pressed="'+(S.job===j.key)+'">'+esc(ot(j.name))+'</button>'}).join('')+'</div><p class="sub" style="margin-top:6px">'+ot('You can change it any time.')+'</p>';
  }
  return h+'</div>';
}

// ---- Today: streak and goal first, then one Continue button that runs the day's session ----
function todayPlan(){var p=S.plan;if(!p||p.day!==today())p=S.plan={day:today(),done:{}};return p}
function unseenLevel(){
  var lv=curLevel()||'A1', ids=[];
  pathUnits(lv).forEach(function(u){u.items.forEach(function(it){if(it.k==='w')it.ids.forEach(function(id){if(!S.progress[id])ids.push(id)})})});
  return ids;
}
function planSteps(){
  var P=todayPlan(), due=dueIds().length, op=mistKeys().length, nw=unseenLevel().length, lv=curLevel()||'A1', say=srOk();
  return [
    {k:'rev',t:tl('Review cards'),d:due?Math.min(due,20)+' '+PL(Math.min(due,20),'card due','cards due','tarjeta pendiente','tarjetas pendientes'):tl('No cards due right now'),skip:!due},
    {k:'opp',t:tl('Recover mistakes'),d:op?op+' '+PL(op,'mistake to recover','mistakes to recover','error por recuperar','errores por recuperar'):tl('No mistakes saved'),skip:!op},
    {k:'new',t:tl('New words · LV').replace('LV',lv),d:nw?tl('N new words from your path').replace('N',Math.min(8,nw)):tl('No new words left in this level'),skip:!nw},
    {k:'sent',t:say?tl('Say sentences out loud'):tl('Build sentences'),d:tl('3 sentences from your level')}
  ].map(function(x){x.done=!!P.done[x.k];if(x.done)x.skip=false;return x});
}
// The streak grows when today's session is finished, not with the first answer
function planDone(){var P=planSteps();return P.some(function(x){return x.done})&&!P.some(function(x){return !x.done&&!x.skip})}
function streakCheck(){if(S.lastDay!==today()&&planDone()){touch();save();setTimeout(function(){toast(tl('🔥 Today’s session done! Streak: N').replace('N',S.streak))},300)}}
function planNext(){return planSteps().find(function(x){return !x.done&&!x.skip})}
// When a step of today's session ends, mark it and offer the next one
function planHit(keys){
  if(ui.planCur&&keys.indexOf(ui.planCur)>-1){todayPlan().done[ui.planCur]=1;save();gc('step-'+ui.planCur,true);streakCheck();ui.planBox=ui.planCur;ui.planCur=null}
  if(!ui.planBox||keys.indexOf(ui.planBox)<0) return '';
  var nx=planNext();
  return '<div class="planbox"><p><b>✓ '+tl('Step done.')+'</b> '+(nx?tl('Next: ')+esc(nx.t):tl('That was the last step for today. 🎉'))+'</p><button class="btn wide" data-a="cont">'+(nx?tl('Continue'):tl('Back to Today'))+'</button></div>';
}
function planStart(k){
  ui.only=null;ui.lvf=null;ui.cat='All';ui.fopen=false;ui.planCur=k;ui.planBox=null;ui.hub='today';
  if(k==='rev'||k==='new'){
    var q=k==='rev'?shuffle(dueIds()).slice(0,20):unseenLevel().slice(0,8);
    ui.session={queue:q,total:q.length,done:0,practice:false};ui.flipped=false;ui.tab='learn';
  } else if(k==='opp'){
    var kind=mistKeys('mean').length+mistKeys('art').length+mistKeys('gap').length+mistKeys('prod').length+mistKeys('case').length?'words':mistKeys('tr').length?'tr':mistKeys('verb').length?'verbs':'conv';
    var t0=ui.tab; A.mrev({v:kind});
    if(ui.tab===t0){todayPlan().done.opp=1;save();ui.planCur=null;streakCheck();render()}
    return;
  } else {
    ui.trmo=srOk()?'say':'build';
    ui.tr={qs:freshFirst(trPool(),trKey).slice(0,3),i:0,score:0,res:null,ans:'',hint:false};ui.tab='translate';
  }
  render();document.getElementById('main').scrollTop=0;
}
function vToday(){
  streakCheck();
  var n=doneToday(), g=goal(), st=shownStreak(), on=S.lastDay===today(), left=Math.max(0,g-n);
  var msg=n>=g?tl('Daily goal reached. Great work!'):on?left+tl(' more answers to reach today’s goal.'):tl('Finish today’s session to keep your streak');
  var h='<div class="panel hero"><div class="streakb'+(on?' on':'')+'"><span class="fl" aria-hidden="true">🔥</span><b>'+st+'</b><span>'+PL(st,'day in a row','days in a row','día seguido','días seguidos')+'</span></div>'+
    '<div class="goalb">'+ring(n,g,64)+'<div><b>'+Math.min(n,g)+' / '+g+'</b><span>'+tl('answers today')+'</span></div></div><p class="sub hmsg">'+esc(msg)+'</p></div>';
  var P=planSteps(), nx=planNext(), any=P.some(function(x){return x.done});
  h+='<div class="panel plan"><h2>'+tl('Your session today')+'</h2><ol class="steps">'+P.map(function(x){
    return '<li class="'+(x.done?'done':x===nx?'cur':x.skip?'skip':'')+'"><span class="sk" aria-hidden="true">'+(x.done?'✓':x.skip?'–':'')+'</span><span><b>'+esc(x.t)+'</b><span class="exen">'+esc(x.d)+'</span></span></li>'}).join('')+'</ol>';
  h+=nx?'<button class="btn wide big" data-a="cont">'+(any?tl('Continue'):tl('Start'))+'</button>':'<p class="sub">🎉 '+tl('You finished today’s session. Extra practice still counts toward your goal.')+'</p><button class="btn ghost wide" data-a="tab" data-v="practice">'+tl('Keep practicing')+'</button>';
  h+='</div>';
  if(typeof SB_CFG!=='undefined'&&!CLOUD.uid&&!(typeof sbSignedIn==='function'&&sbSignedIn())&&Object.keys(S.days||{}).length&&!S.acctNo)
    h+='<div class="panel acct"><b>'+tl('Save your progress')+'</b><p class="sub">'+tl('Create a free account to keep your progress safe and use it on your other devices.')+'</p><div class="row"><button class="btn ghost" data-a="acctno">'+tl('Not now')+'</button><button class="btn" data-a="acct">'+tl('Create account')+'</button></div></div>';
  var cl=curLevel();
  h+='<div class="panel lvp"><div class="lvph"><b>'+tl('Your level')+'</b><button class="link" data-a="tab" data-v="path">'+tl('See your path')+' →</button></div>'+(cl?lvRow():'<p class="sub">'+'Terminaste todos los niveles. Awesome!'+'</p>')+
    (S.place?'':'<button class="link" data-a="go" data-v="place" style="margin-top:8px">'+tl('Know some German already? Take the placement test')+'</button>')+'</div>';
  var c=CH(), keys=dailyKeys(), nd=keys.filter(function(k){return c.daily.done[k]}).length, w=wotd();
  h+='<div class="tlinks"><button class="tl2" data-a="tab" data-v="chal"><span class="hi" aria-hidden="true">🏆</span><span><b>'+tl('Today’s challenges')+'</b><span class="exen">'+nd+'/3 · +30 XP</span></span></button>'+
    '<button class="tl2" data-a="tab" data-v="chal"><span class="hi" aria-hidden="true">📅</span><span><b>'+tl('Word of the day')+'</b><span class="exen">'+esc(w.de)+'</span></span></button></div>';
  return h;
}

// ---- Practice: one place for every exercise, with reviews first ----
function vPractice(){
  var due=dueIds().length, op=mistKeys().length, n=due+op;
  var h='<div class="panel revp"><div class="revh"><h2>'+tl('Review now')+'</h2>'+(n?'<span class="cnt">'+(n>99?'99+':n)+'</span>':'')+'</div><p class="sub">'+
    (n?due+' '+PL(due,'card due','cards due','tarjeta pendiente','tarjetas pendientes')+tl(' and ')+op+' '+PL(op,'mistake to recover','mistakes to recover','error por recuperar','errores por recuperar')+'. '+tl('Reviewing right before you forget is what makes words stick.'):tl('Nothing to review right now. Learn something new and it will come back here at the right time.'))+'</p>'+
    (n?'<button class="btn wide" data-a="revnow">'+tl('Review now')+'</button>':'')+'</div>';
  var items=[['cards','🃏',tl('Flashcards'),tl('New words and reviews, one card at a time.')],
    ['quiz','✅',tl('Quick quiz'),'Significados, completar la frase y escribir la palabra.'],
    ['write','✍️',tl('Write the word'),tl('Type the German word. This is how words become mastered.')],
    ['sent','🗣️',tl('Sentences and speaking'),tl('Write, build or say whole sentences.')],
    ['conv','💬',tl('Conversation'),tl('Reply in short role-play chats.')],
    ['verbs','🔁',tl('Verb forms'),tl('Conjugate in the present, past and perfect.')],
    ['dict','🎧','Dictado','Escucha frases (acento de EE.UU. o británico) y escríbelas.'],
    ['freew','📝','Escritura libre','Correos y textos con revisión y un texto modelo.'],
    ['ta','⏱️',tl('Time attack'),tl('60 seconds: as many meanings as you can.')],
    ['mist','🎯',tl('My opportunities'),op?op+' '+PL(op,'mistake to recover','mistakes to recover','error por recuperar','errores por recuperar'):tl('Your wrong answers, ready to recover.')]];
  return h+'<div class="hub">'+items.map(function(x){return '<button class="hubc" data-a="pgo" data-v="'+x[0]+'"><span class="hi" aria-hidden="true">'+x[1]+'</span><b>'+x[2]+'</b><span class="exen">'+x[3]+'</span></button>'}).join('')+'</div>';
}

// ---- Learn: the path by level, in short units that mix words, verbs, a rule and a conversation or story ----
function pathUnits(lv){
  var all=allWords(), ws=all.filter(function(w){return wLevel(w)===lv}), vs=VERBS.filter(function(v){return vLevel(v)===lv});
  var chunks=[];
  CATS.concat(['Other']).forEach(function(c){
    var cw=ws.filter(function(w){return c==='Other'?CATS.indexOf(w.cat)<0:w.cat===c}); if(!cw.length) return;
    var k=Math.ceil(cw.length/12), sz=Math.ceil(cw.length/k);
    for(var i=0;i<cw.length;i+=sz) chunks.push({cat:c==='Other'?cw[0].cat:c,ids:cw.slice(i,i+sz).map(function(w){return w.id})});
  });
  var ex=[], ru=rpUnits(lv), cv=CONVS.filter(function(c){return c.lv===lv}), st=STORIES.filter(function(s){return s.lv===lv});
  for(var e=0;e<Math.max(ru.length,cv.length,st.length);e++){if(ru[e])ex.push({k:'r',key:ru[e]});if(cv[e])ex.push({k:'c',id:cv[e].id});if(st[e])ex.push({k:'s',id:st[e].id})}
  var U=chunks.length||Math.ceil(vs.length/4)||ex.length; if(!U) return [];
  var vsz=chunks.length?Math.max(2,Math.min(5,Math.ceil(vs.length/U))):4, units=[];
  for(var u=0;u<U;u++){
    var items=[];
    if(chunks[u]) items.push({k:'w',ids:chunks[u].ids});
    var vv=vs.slice(u*vsz,u*vsz+vsz); if(vv.length) items.push({k:'v',vs:vv});
    units.push({t:chunks[u]?catL(chunks[u].cat):vv.length?tl('Verbs'):'',items:items});
  }
  ex.forEach(function(x,k){var u=Math.min(U-1,Math.floor((k+1)*U/(ex.length+1)));units[u].items.push(x)});
  units.forEach(function(u){
    u.items.forEach(function(it){
      if(it.k==='w'){it.have=it.ids.filter(isRecognized).length;it.done=it.have>=Math.ceil(it.ids.length*0.8)}
      else if(it.k==='v') it.done=it.vs.every(function(v){return S.vlearn&&S.vlearn[v.inf]});
      else if(it.k==='r') it.done=rpPassed(it.key);
      else if(it.k==='c') it.done=!!(S.conv&&S.conv[it.id]);
      else it.done=!!(S.read&&S.read[it.id]);
    });
    if(!u.t){var f=u.items[0];u.t=f.k==='r'?tl(DRILLS[f.key].t):f.k==='c'?convById(f.id).t:STORIES.find(function(s){return s.id===f.id}).t}
    u.n=u.items.filter(function(it){return it.done}).length; u.done=u.n===u.items.length;
  });
  return units;
}
function uLabel(it){
  if(it.k==='w') return ['📖',tl('Words')+' · '+it.ids.length,it.done?'✓':it.have+'/'+it.ids.length];
  if(it.k==='v') return ['🔁',tl('Verbs')+': '+it.vs.map(function(v){return v.inf}).join(', '),it.done?'✓':''];
  if(it.k==='r') return ['📏',tl('Rule')+': '+tl(DRILLS[it.key].t),it.done?'✓':''];
  if(it.k==='c') return ['💬',tl('Conversation')+': '+convById(it.id).t,it.done?'✓':''];
  return ['📚',tl('Story')+': '+STORIES.find(function(s){return s.id===it.id}).t,it.done?'✓':''];
}
// After a unit activity: the next unfinished item in the same unit, then in the next units of that level
function unitTarget(){
  var c=ui.uCur; if(!c) return null; var U=pathUnits(c.lv), u=U[c.u]; if(!u) return null;
  for(var j=c.k+1;j<u.items.length;j++) if(!u.items[j].done) return {u:c.u,k:j,it:u.items[j]};
  for(j=0;j<c.k;j++) if(!u.items[j].done) return {u:c.u,k:j,it:u.items[j]};
  for(var x=c.u+1;x<U.length;x++) for(j=0;j<U[x].items.length;j++) if(!U[x].items[j].done) return {u:x,k:j,it:U[x].items[j]};
  return null;
}
function unitCont(m){
  if(!ui.uCur||ui.hub!=='path'||busy()||['learn','quiz','verbs','rules','conv','read'].indexOf(ui.tab)<0) return;
  var d=m.querySelector('.done'); if(!d) return;
  var t=unitTarget(), b=document.createElement('button'); b.className='btn wide big ucont'; b.dataset.a='unext';
  b.innerHTML=t?esc(tl('Continue'))+' →<span class="exen">'+esc(tl('Next: ')+uLabel(t.it)[1])+'</span>':esc(tl('See your path'))+' →';
  var f=d.querySelector('.btn'); if(f) f.parentNode.insertBefore(b,f); else d.appendChild(b);
}
// A short tip above the first question: the first time for each kind of exercise, then about one session in three

function tipObj(){
  var t=ui.tab, q;
  if(t==='quiz'&&(q=ui.quiz)&&q.qs&&q.qs[0]){var md=q.qs[0].mode;return [q,md==='article'?'art':md==='case'?'case':md==='write'?'write':'']}
  if(t==='verbs'&&ui.vq&&!ui.vlesson&&!ui.vl) return [ui.vq,'verb'];
  if(t==='translate'&&ui.tr&&ui.tr.qs) return [ui.tr,'sent'];
  if(t==='rules'&&ui.dr) return [ui.dr,'dr-'+ui.dr.k];
  return null;
}
function tipCard(m){
  var o=tipObj(); ui.tipObj=o&&o[0]; if(!o||!TIPS[o[1]]||S.tipsOff) return;
  var q=o[0], k=o[1], L=TIPS[k];
  if(q._tip===undefined){
    S.tips=S.tips||{}; var n=S.tips[k]||0; S.tips[k]=n+1; q._tip=false;
    if(n%3===0){S.tipsI=S.tipsI||{}; var i=(S.tipsI[k]||0)%L.length; S.tipsI[k]=i+1; q._tip=i}
    save();
  }
  if(q._tip===false||q.i!==0) return;
  var x=L[q._tip], d=document.createElement('div'); d.className='tip'; d.setAttribute('role','note');
  d.innerHTML='<span class="tipi" aria-hidden="true">💡</span><div><p>'+esc(tl(x[0]))+'</p><div class="tipr">'+(x[1]?ruleLink(x[1],x[2]||'',x[3]||''):'')+'<button class="link" data-a="tipx">'+tl('Okay, got it')+'</button></div></div>';
  var at=m.querySelector('.prog')||m.querySelector('.qtop'); if(at) at.parentNode.insertBefore(d,at.nextSibling); else m.insertBefore(d,m.firstChild);
}
function tipGone(){if(ui.tipObj&&ui.tipObj._tip!==undefined)ui.tipObj._tip=false}
function vPath(){
  var cl=curLevel(), lv=ui.pathLv||cl||'A1', U=pathUnits(lv), ci=U.findIndex(function(u){return !u.done}), nd=U.filter(function(u){return u.done}).length;
  var h='<div class="lvls" role="group" aria-label="'+tl('Level')+'">'+LV.map(function(l){return '<button data-a="plv" data-v="'+l+'" aria-pressed="'+(l===lv)+'">'+l+(levelDone(l)?' ✓':'')+'</button>'}).join('')+'</div>';
  h+='<p class="sub" style="margin:0 0 6px">'+(lv===cl?tl('Your level.')+' ':'')+tl('N of M units done').replace('N',nd).replace('M',U.length)+(lv===cl&&ci>-1?' · '+tl('next: unit N').replace('N',ci+1):'')+'</p><div class="prog"><i style="width:'+(U.length?Math.round(nd/U.length*100):0)+'%"></i></div>';
  if(!U.length) h+='<p class="sub">'+tl('There are no units at this level yet. Use the Library below.')+'</p>';
  var open=ui.uOpen!=null&&ui.uLv===lv?ui.uOpen:ci;
  U.forEach(function(u,i){
    h+='<details class="unit'+(u.done?' done':i===ci?' cur':'')+'"'+(i===open?' open':'')+'><summary><span class="un">'+(u.done?'✓':i+1)+'</span><b>'+esc(u.t)+'</b><span class="us">'+u.n+'/'+u.items.length+'</span></summary><div class="ubody">'+
      u.items.map(function(it,k){var L=uLabel(it);return '<button class="uitem'+(it.done?' ok':'')+'" data-a="ugo" data-v="'+i+'" data-k="'+k+'"><span aria-hidden="true">'+L[0]+'</span><span>'+esc(L[1])+'</span><span class="st">'+L[2]+'</span></button>'}).join('')+'</div></details>';
  });
  h+='<p class="sub" style="margin-top:10px">'+tl('A unit’s words count when you recognize 8 of every 10 in a checked exercise. Verbs count once you study them.')+'</p>';
  h+='<h3 class="rt" style="margin:20px 0 4px">'+tl('Library')+'</h3><div class="hub">'+[['vlessons','🧩',tl('Verb lessons'),tl('How German verbs work, step by step.')],['rules','📏',tl('Grammar rules'),tl('Genders, plurals, cases and more.')],['read','🎧',tl('Read & listen'),tl('Short stories with audio and questions.')],['conv','💬',tl('Conversations'),tl('All role-play chats by level.')],['freew','📝','Escritura libre','Correos formales, ensayos e informes con un texto modelo.'],['dict','🎧','Dictado','Entrena el oído con distintos acentos y velocidades.']]
    .map(function(x){return '<button class="hubc" data-a="lgo" data-v="'+x[0]+'"><span class="hi" aria-hidden="true">'+x[1]+'</span><b>'+x[2]+'</b><span class="exen">'+x[3]+'</span></button>'}).join('')+'</div>';
  return h;
}

// ---- Me: numbers, progress and settings, my words ----
function meNav(){return subnav('msub',ui.tab,[['prog',tl('Progress')],['words',tl('My words')]])}
function vMe(){
  if(ui.pl) return vPlace();
  var all=allWords(), m=0, r=0;
  all.forEach(function(w){if(isMastered(w.id))m++;else if(isRecognized(w.id))r++});
  var h='<div class="mehead"><div><b>'+shownStreak()+'</b><span>'+tl('streak')+'</span></div><div><b>'+r+'</b><span>'+tl('recognized')+'</span></div><div><b>'+m+'/'+all.length+'</b><span>'+tl('mastered')+'</span></div></div>';
  
  return h+(ui.tab==='words'?meNav()+vWords():vProg());
}
var A={
  onblang:function(d){S.lang=d.v;ui.olang=d.v;S.onbStep=2;ui.onb=2;save();render()},
  onbgoal:function(d){S.goal=+d.v;S.onbStep=3;ui.onb=3;save();render()},
  onbjob:function(d){S.job=S.job===d.v?'':d.v;save();render()},
  onbgo:function(d){
    gc('welcome-done-'+d.v,true);S.ret={first:today(),sent:{}};
    delete S.onbStep;ui.onb=null;ui.tab=ui.hub='today';
    // A different language than the one the page loaded with: save, reload once, then open the test there
    if(S.lang&&S.lang!==LANG){S.onbNext=d.v;save();try{cloudPush()}catch(e){}ui.onbWait=true;render();
      setTimeout(function(){try{location.reload()}catch(e){}},700);
      setTimeout(function(){ui.onbWait=false;S.onb=1;save();render()},2500);return}
    S.onb=1;S.onbNext=d.v;save();render();document.getElementById('main').scrollTop=0},
  cont:function(){var s=planNext();ui.planBox=null;if(!s){ui.tab=ui.hub='today';render();document.getElementById('main').scrollTop=0;return}planStart(s.k)},
  acct:function(){ui.tab='prog';ui.msub='prog';ui.hub='me';render();var el=document.getElementById('bkp');if(el)el.scrollIntoView({block:'start'})},
  acctno:function(){S.acctNo=1;save();render()},
  fopen:function(){ui.fopen=!ui.fopen;render()},
  onlyx:function(){ui.uCur=null;ui.only=null;ui.quiz=null;ui.session=null;render()},
  revnow:function(){ui.only=null;ui.lvf=null;ui.cat='All';if(dueIds().length){var q=shuffle(dueIds()).slice(0,20);ui.session={queue:q,total:q.length,done:0,practice:false};ui.flipped=false;ui.tab='learn';render();document.getElementById('main').scrollTop=0}else A.mopen()},
  pgo:function(d){
    var v=d.v; ui.only=null; ui.lvf=null; ui.trmo=null;
    if(v==='cards'){ui.tab='learn';if(ui.session&&ui.session.exited)ui.session=null}
    else if(v==='quiz'){ui.tab='quiz';if(ui.mode==='write')ui.mode='meaning';ui.quiz=null;ui.msg=''}
    else if(v==='write'){ui.tab='quiz';ui.mode='write';ui.quiz=null;ui.msg=''}
    else if(v==='sent'){ui.tab='translate';ui.tr=null}
    else if(v==='conv'){ui.tab='conv';ui.cv=null}
    else if(v==='verbs'){ui.tab='verbs';ui.vmode='drill';ui.vq=null;ui.vl=null;ui.vlesson=false}
    else if(v==='dict'){ui.tab='dict';ui.dc=null}
    else if(v==='freew'){ui.tab='freew';ui.fw=null}
    else if(v==='ta'){ui.tab=ui.hub='chal';taStart()}
    else if(v==='mist'){A.mopen();return}
    render();document.getElementById('main').scrollTop=0;
  },
  plv:function(d){ui.pathLv=d.v;ui.uOpen=null;render()},
  ugo:function(d){
    var lv=ui.pathLv||curLevel()||'A1', u=pathUnits(lv)[+d.v], it=u&&u.items[+d.k]; if(!it) return;
    ui.lvf=null; ui.uOpen=+d.v; ui.uLv=lv; ui.uCur={lv:lv,u:+d.v,k:+d.k};
    if(it.k==='w'){
      var un=it.ids.filter(function(id){return !S.progress[id]}); ui.only=it.ids;
      if(un.length){ui.session={queue:un,total:un.length,done:0,practice:false,unit:1};ui.flipped=false;ui.tab='learn'}
      else {ui.tab='quiz';ui.mode='meaning';ui.quiz=null;startQuiz()}
    }
    else if(it.k==='v'){ui.vq=null;ui.vlesson=false;ui.vl={vs:it.vs,i:0};ui.tab='verbs'}
    else if(it.k==='r'){A.drgo({v:it.key});return}
    else if(it.k==='c'){startConv(it.id);ui.tab='conv'}
    else {var s=STORIES.find(function(x){return x.id===it.id});startStory(s,false);ui.tab='read'}
    render();document.getElementById('main').scrollTop=0;
  },
  uquiz:function(){ui.tab='quiz';ui.mode='meaning';ui.quiz=null;startQuiz();render();document.getElementById('main').scrollTop=0},
  unext:function(){
    var c=ui.uCur, t=unitTarget(); ui.uCur=null; ui.only=null;
    if(!t){ui.tab=ui.hub='path';render();document.getElementById('main').scrollTop=0;return}
    ui.pathLv=c.lv; A.ugo({v:t.u,k:t.k});
  },
  lgo:function(d){ui.uCur=null;
    if(d.v==='vlessons'){A.vlgo({});return}
    if(d.v==='rules'){A.go({v:'rules'});return}
    if(d.v==='freew'||d.v==='dict'){A.pgo(d);return}
    if(d.v==='read'){ui.tab='read';ui.rd=null;ui.rdl=curLevel()||'A1'}
    else {ui.tab='conv';ui.cv=null;ui.cvl=curLevel()||'A1'}
    render();document.getElementById('main').scrollTop=0;
  },
  fbtipo:function(d){ui.fb.tipo=d.v;render()},
  fbnew:function(){ui.fb=null;render();var el=document.getElementById('fbp');if(el)el.scrollIntoView({block:'start'})},
  fbsend:function(){
    var f=ui.fb; if(!f||f.busy) return; var msg=f.msg.trim(), em=f.email.trim();
    if(!msg){f.err=tl('Write your comment first.');render();return}
    if(em&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){f.err=tl('That email doesn’t look right. Fix it or leave it empty.');render();return}
    f.busy=true;f.err='';render();
    fbSend({mensaje:msg.slice(0,2000),tipo:f.tipo,email:em||null,idioma:LANG,nivel:curLevel()||'',origen:typeof SB_CFG!=='undefined'?'web':'claude'}).then(function(){
      f.busy=false;f.ok=true;f.msg='';gc('feedback-'+f.tipo,true);render();
    },function(){f.busy=false;f.err=tl('It couldn’t be sent. Check your connection and try again.');render()});
  },
  fbgo:function(){ui.tab=ui.msub='prog';render();var el=document.getElementById('fbp');if(el)el.scrollIntoView({block:'start'})},
  ruleback:function(){
    var b=ui.ruleBack; if(!b) return; ui.ruleBack=null;
    ui.vlesson=false; ui.vlFocus=null; ui.vlBack=null; ui.rFocus=null;
    ui.tab=b.tab; ui.hub=b.hub; ui.lvf=b.lvf; ui.only=b.only; ui.planCur=b.planCur;
    render(); document.getElementById('main').scrollTop=b.y;
  },
  lvupx:function(){var o=document.querySelector('.lvup');if(o)o.remove();ui.lvUp=null;ui.tab=ui.hub='path';ui.pathLv=null;ui.uOpen=null;render();document.getElementById('main').scrollTop=0},
  setlang:function(d){if(d.v===LANG)return;S.lang=d.v;save();try{location.reload()}catch(e){}},
  setjob:function(d){S.job=d.v;save();ui.tr=null;ui.pickJob=false;ui.session=null;ui.quiz=null;ui.msg='';render()},
  pickjob:function(){ui.pickJob=!ui.pickJob;render()},
  help:function(){ui.help=!ui.help;render();if(ui.help)document.getElementById('main').scrollTop=0},
  tab:function(d){if(ui.ruleBack){if(d.v===ui.ruleBack.hub||d.v===ui.ruleBack.tab){A.ruleback();return}ui.ruleBack=null}ui.uCur=null;srAbort();if(ui.tr)ui.tr.listening=false;if(d.v!=='chal'){if(ui.quiz&&ui.quiz.ch)ui.quiz=null;if(ui.vq&&ui.vq.ch)ui.vq=null;if(ui.ta){taStop();ui.ta=null}}ui.hub=d.v;ui.tab=d.v==='me'?(ui.msub==='words'?'words':'prog'):d.v;ui.only=null;ui.trmo=null;ui.planCur=null;ui.planBox=null;ui.lvf=null;ui.fopen=false;ui.err='';render();document.getElementById('main').scrollTop=0},
  wsub:function(d){ui.wsub=ui.tab=d.v;render()},
  chgo:function(d){chStart(d.v,'daily');ui.tab='chal';render();document.getElementById('main').scrollTop=0},
  chboss:function(){bossStart();ui.tab='chal';render();document.getElementById('main').scrollTop=0},
  chhome:function(){ui.quiz=null;ui.vq=null;taStop();ui.ta=null;render();document.getElementById('main').scrollTop=0},
  chchest:function(){chestOpen();ui.quiz=null;ui.vq=null;render();document.getElementById('main').scrollTop=0;var r=S.ch.chest.r;toast(r.freeze?tl('❄️ You found a streak freeze!'):tl('🎁 You found ')+r.xp+tl(' XP!'))},
  tastart:function(){taStart();render();document.getElementById('main').scrollTop=0},
  taexit:function(){taStop();ui.ta=null;render();document.getElementById('main').scrollTop=0},
  tapick:function(d){
    var t=ui.ta; if(!t||t.done||t.picked!==null) return;
    t.picked=d.v; var ok=d.v===t.q.ans; t.n++;
    mist('mean:'+t.q.w.id,ok); if(ok){t.ok++;t.pts+=10*chMult()}
    tick(); render();
    setTimeout(function(){if(ui.ta!==t||t.done) return; if(Date.now()>=t.end){taFinish();return} taNextQ(); if(ui.tab==='chal') render()},ok?350:900);
  },
  wdcheck:function(){
    var el=document.getElementById('wd-in'); if(!el) return;
    var v=el.value.trim(); if(!v){nudge(el);return}
    var w=wotd(), st=wotdState(); if(st.res) return;
    var r=checkWord(v,w), cw=wotdCustom(w); st.res={ok:r.ok,given:v};
    if(cw){mist('prod:'+cw.id,r.ok);if(!r.typo)prodAns(cw.id,r.ok)} else sfx(r.ok);
    if(r.ok){var c=CH();addXp(15);c.wotdN++;if(c.wotdN>=7)medal('wotd7')}
    tick(); render();
  },
  wdadd:function(){var w=wotd();if(wotdCustom(w))return;S.custom.push({id:'c'+Date.now(),cat:'Basics',art:w.art,de:w.de,en:w.en,ex:w.ex,exEn:w.exEn});save();toast(tl('Added to your words'));render()},
  skin:function(d){var c=CH();c.theme=d.v||'';save();render()},

  lsub:function(d){ui.lsub=ui.tab=d.v;render()},
  go:function(d){
    if(d.v==='rules'&&d.f) markBack();
    var v=d.v; ui.lvf=['write','verbs','case'].indexOf(v)>-1?curLevel():null;
    if(v==='place'){startPlace()}
    else if(v==='learn'){ui.tab=ui.lsub='learn'}
    else if(v==='verbs'){ui.tab='verbs';ui.vmode='drill';ui.vq=null;ui.vg='all';ui.vp='all'}
    else if(v==='read'){ui.tab=ui.lsub='read';ui.rd=null;ui.rdl=curLevel()||'A1'}
    else if(v==='write'){ui.tab='quiz';ui.mode='write';ui.quiz=null;ui.msg='';ui.cat='All'}
    else if(v==='case'){ui.tab='quiz';ui.mode='case';ui.quiz=null;ui.msg='';ui.cat='All'}
    else if(v==='rules'){ui.tab=ui.msub='rules';ui.dr=null;ui.rFocus=d.f||null;if(d.f==='#rf-cases'){ui.rshow=ui.rshow||{};ui.rshow.A2=true}}
    else if(v.indexOf('conv')===0){ui.tab=ui.wsub='conv';ui.cv=null;ui.cvl=v.slice(4)}
    render();document.getElementById('main').scrollTop=0;
    if(ui.rFocus){var el=document.querySelector(ui.rFocus);ui.rFocus=null;if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView({block:'start'})}}
  },
  tipx:function(){render()},
  tipoff:function(){S.tipsOff=!S.tipsOff;save();render()},
  sfxt:function(){S.sfx=S.sfx===false;save();render();if(S.sfx)sfx(true)},
  mutet:function(){S.mute=!S.mute;if(S.mute){try{speechSynthesis.cancel()}catch(e){}}save();render();toast(S.mute?tl('All sounds muted'):tl('Sounds on'))},
  setgoal:function(d){S.goal=+d.v;save();render()},
  drgo:function(d){var k=d.v||'contr';ui.dr={k:k,qs:freshFirst(DRILLS[k].items,function(c){return 'dr:'+k+':'+c[0]}).slice(0,10).map(function(c){return {q:c[0],ans:c[1],opts:shuffle([c[1]].concat(c[2])),why:c[3]}}),i:0,ok:0,picked:null};ui.tab=ui.msub='rules';render();document.getElementById('main').scrollTop=0},
  drpick:function(d){var q=ui.dr;if(!q||q.picked!==null)return;q.picked=d.v;var c=q.qs[q.i];var ok=d.v===c.ans;seenMark('dr:'+q.k+':'+c.q);sfx(ok);if(ok)q.ok++;tick();save();render()},
  drnext:function(){var q=ui.dr;q.i++;q.picked=null;if(q.i>=q.qs.length){S.rp=S.rp||{};S.rp[q.k]=Math.max(S.rp[q.k]||0,q.ok);save()}render();document.getElementById('main').scrollTop=0},
  lvfx:function(){ui.lvf=null;ui.quiz=null;ui.vq=null;render()},
  rshow:function(d){ui.rshow=ui.rshow||{};ui.rshow[d.v]=true;render()},
  vlgo:function(d){if(d&&d.v!=null&&d.v!=='')markBack();ui.dr=null;ui.vlBack=ui.tab!=='verbs'?ui.tab:null;ui.vlFocus=d&&d.v!=null&&d.v!==''?+d.v:null;if(!ui.vq)ui.vmode='learn';ui.tab='verbs';ui.vlesson=true;render();var el=document.getElementById('vlf');if(el)el.scrollIntoView({block:'start'});else document.getElementById('main').scrollTop=0},
  drx:function(){ui.dr=null;render();document.getElementById('main').scrollTop=0},
  plpick:function(d){var q=ui.pl;if(!q||q.picked!==null)return;q.picked=d.v;var c=q.qs[q.i];sfx(d.v===c.ans);if(d.v===c.ans)q.right[c.lv]=(q.right[c.lv]||0)+1;render()},
  plnext:function(){var q=ui.pl;q.i++;q.picked=null;if(q.i>=q.qs.length){S.place={lvl:placeResult(q.right),at:today()};save()}render();document.getElementById('main').scrollTop=0},
  plclose:function(){ui.pl=null;if(ui.afterPl){ui.tab=ui.hub=ui.afterPl;ui.afterPl=null}render();document.getElementById('main').scrollTop=0},
  rdl:function(d){ui.rdl=d.v;ui.rdErr='';render()},
  rdgo:function(d){var s=STORIES.find(function(x){return x.id===d.v});if(!s)return;startStory(s,d.l);render();document.getElementById('main').scrollTop=0},
  rdplay:function(){if(ui.rd)speak(ui.rd.s.de)},
  rdstop:function(){try{speechSynthesis.cancel()}catch(e){}},
  rden:function(){ui.rd.en=true;render()},
  rdshow:function(){ui.rd.show=true;render()},
  rdpick:function(d){var r=ui.rd;if(!r||r.picks[d.k]!==undefined)return;r.picks[d.k]=d.v;sfx(d.v===r.qs[+d.k].ans);tick();
    if(Object.keys(r.picks).length===r.qs.length&&!r.s.gen&&r.qs.filter(function(x,k){return r.picks[k]===x.ans}).length>=passN(r.qs.length)){S.read=S.read||{};S.read[r.s.id]=1;save()}
    var y=document.getElementById('main').scrollTop;render();document.getElementById('main').scrollTop=y},
  rdexit:function(){try{speechSynthesis.cancel()}catch(e){};ui.rd=null;render();document.getElementById('main').scrollTop=0},
  rdnew:function(){
    if(!SAMPLE||ui.rdBusy) return;
    var lv=ui.rdl, ws=myWords(), len={A1:'60 to 90',A2:'90 to 130',B1:'120 to 160',B2:'150 to 200',C1:'200 to 260',C2:'250 to 320'}[lv];
    ui.rdBusy=true; ui.rdErr=''; render();
    var prompt='Write a short English reading text for a Spanish-speaking learner at CEFR level '+lv+' ('+len+' words). Use only grammar and vocabulary suitable for '+lv+'. '+
      'Use as many of these words as fit naturally: '+ws.map(wordKey).join(', ')+'. Topic: everyday life or work as a data scientist.\n'+
      'Answer with JSON only: {"title": "short English title", "de": "the English text", "en": "a '+(LANG==='es'?'Spanish':'English')+' translation", "used": ["the words from the list that you used, as given"], "questions": [{"q": "a comprehension question in '+(LANG==='es'?'Spanish':'English')+'", "options": ["the correct answer", "a wrong answer", "a wrong answer"]}]} with exactly 3 questions.';
    SAMPLE.json(prompt,{modelTier:'quick',cache:false}).then(function(j){
      if(!j||typeof j.de!=='string'||!Array.isArray(j.questions)||!j.questions.length) throw {code:'invalid_json'};
      var s={id:'gen',gen:true,lv:lv,t:String(j.title||'Neue Geschichte'),de:j.de,en:String(j.en||''),words:(j.used||[]).map(String).slice(0,12),
        qs:j.questions.slice(0,3).filter(function(q){return q&&q.q&&Array.isArray(q.options)&&q.options.length>=2}).map(function(q){return [String(q.q),q.options.map(String)]})};
      ui.rdBusy=false; startStory(s,false); render(); document.getElementById('main').scrollTop=0;
    }).catch(function(e){
      ui.rdBusy=false;
      if(e&&e.code==='not_granted') SAMPLE=null;
      ui.rdErr=e&&e.code==='rate_limited'?tl('Claude is busy right now. Try again in a little while.'):tl('Claude could not write a story this time. Try again later.');
      render();
    });
  },
  bkexp:function(){
    var name='wordhoard-backup-'+today()+'.json', data=backupData();
    function fallback(){try{var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();ui.bkMsg=tl('Backup file saved.')}catch(e){ui.bkMsg=tl('This browser could not save the file.')}render()}
    var p=null; try{if(window.claude&&claude.use)p=claude.use('downloads')}catch(e){}
    if(!p){fallback();return}
    p.then(function(dl){
      if(!dl){fallback();return}
      return dl.save({filename:name,data:data}).then(function(){ui.bkMsg=tl('Backup file saved.');render()},function(e){ui.bkMsg=e&&e.code==='declined'?tl('Export cancelled.'):tl('The file could not be saved here.');render()});
    },fallback);
  },
  bkimp:function(){ui.bkMsg='';var f=document.getElementById('bk-file');if(f)f.click()},
  bkno:function(){ui.bkPending=null;render()},
  bkyes:function(){var p=ui.bkPending;if(!p)return;adopt(p.state);ui.bkPending=null;save();ui.bkMsg=tl('Backup restored.');render()},
  msub:function(d){ui.msub=ui.tab=d.v;render()},
  cvl:function(d){ui.cvl=d.v;render()},
  cvstart:function(d){startConv(d.v);render();document.getElementById('main').scrollTop=0},
  cvexit:function(){ui.planCur=null;if(ui.cv&&ui.cv.req)ui.cv.req.abort();ui.cv=null;render();document.getElementById('main').scrollTop=0},
  cven:function(){var el=document.getElementById('cv-in');if(el)ui.cv.ans=el.value;S.cvTr=S.cvTr===false;save();render()},
  cvhint:function(d){var q=ui.cv,el=document.getElementById('cv-in');if(el)q.ans=el.value;q.hint[d.v]=true;render();var e2=document.getElementById('cv-in');if(e2){e2.focus();e2.setSelectionRange(e2.value.length,e2.value.length)}},
  cvcheck:function(){
    var q=ui.cv, el=document.getElementById('cv-in'); if(!q||q.res||!el) return;
    var v=el.value.trim(); if(!v){nudge(el);return}
    q.ans=v;
    var it=q.items[q.i], t=it.c.turns[it.i], key='conv:'+it.c.id+'|'+it.i;
    function finish(r){
      if(ui.cv!==q) return;
      q.res=r; q.req=null;
      var credit=r.ok?(q.hint.m?0.5:1):0; q.score+=credit;
      mist(key,r.ok&&!q.hint.m);
      tick(); render();
    }
    if(!SAMPLE){finish(localConvCheck(v,t));return}
    q.res={loading:true}; render();
    var ctl=new AbortController(); q.req=ctl;
    SAMPLE.json(convPrompt(it,v),{modelTier:'quick',cache:false,signal:ctl.signal}).then(function(j){
      if(!j||typeof j.ok!=='boolean') throw {code:'invalid_json'};
      finish({ai:true,ok:j.ok,corrected:String(j.corrected||''),feedback:String(j.feedback||'')});
    }).catch(function(e){
      if(e&&e.code==='cancelled') return;
      if(e&&e.code==='not_granted') SAMPLE=null;
      var r=localConvCheck(v,t);
      r.err=e&&e.code==='rate_limited'?tl('Claude is busy right now, so this was checked against the model answer.'):tl('Claude could not check this one, so it was checked against the model answer.');
      finish(r);
    });
  },
  cvskip:function(){var q=ui.cv; if(!q||q.res) return; var it=q.items[q.i]; q.ans=''; q.res={skip:true,ok:false}; mist('conv:'+it.c.id+'|'+it.i,false); render()},
  cvnext:function(){
    var q=ui.cv, it=q.items[q.i], t=it.c.turns[it.i], r=q.res;
    q.log.push({u:q.ans||t.m,c:r.skip||!q.ans?t.m:(r.ai&&r.corrected?r.corrected:q.ans)});
    q.i++; q.res=null; q.ans=''; q.hint={}; q.en=false;
    if(q.i>=q.items.length&&!q.review&&q.score>=passN(q.items.length)){S.conv=S.conv||{};S.conv[it.c.id]=1;save()}
    render(); document.getElementById('main').scrollTop=0;
  },
  cat:function(d){ui.cat=d.v;ui.fopen=false;ui.pickJob=false;ui.tr=null;ui.trMsg='';ui.session=null;ui.quiz=null;ui.msg='';render()},
  rev:function(){S.reverse=!S.reverse;save();ui.flipped=false;render()},
  flip:function(){if(!ui.flipped){ui.flipped=true;render()}},
  again:function(){grade(false)},
  good:function(){grade(true)},
  practice:function(){buildSession(true);render()},
  say:function(d){
    var id=d.id||(ui.session&&ui.session.queue[0]);
    var w=id&&byId(id);
    if(w&&d.ex&&d.sx&&EXS[w.id]&&EXS[w.id][d.sx-1]){speak(EXS[w.id][d.sx-1][0]);return}
    if(w) speak(d.ex?w.ex:(w.art?w.art+' ':'')+w.de);
  },
  mode:function(d){ui.mode=d.v;ui.msg='';render()},
  qstart:function(){ui.quiz=null;startQuiz();render()},
  qpick:function(d){
    var q=ui.quiz; if(q.picked!==null) return;
    q.picked=d.v;
    var cq=q.qs[q.i], okk=d.v===cq.ans;
    if(okk) q.score++;
    if(cq.mode==='case'){mist('case:'+cq.w.id+'|'+cq.ti,okk);if(okk){S.cs=(S.cs||0)+1;var cl=curLevel();if(cl){S.csl=S.csl||{};S.csl[cl]=(S.csl[cl]||0)+1}}}
    else mist((cq.mode==='article'?'art:':'mean:')+cq.w.id,okk);
    tick(); render();
  },
  gcheck:function(){
    var q=ui.quiz, el=document.getElementById('gap-in'); if(!q||q.picked!==null||!el) return;
    var v=el.value.trim(); if(!v){nudge(el);return}
    q.picked=v;
    var gok=norm(v)===norm(q.qs[q.i].ans);
    if(gok) q.score++;
    mist('gap:'+q.qs[q.i].w.id,gok);
    tick(); render();
  },
  wcheck:function(){
    var q=ui.quiz, el=document.getElementById('w-in'); if(!q||q.picked!==null||!el) return;
    var v=el.value.trim(); if(!v){nudge(el);return}
    var cur=q.qs[q.i]; q.picked=v; q.res=checkWord(v,cur.w);
    if(q.res.ok) q.score++;
    mist('prod:'+cur.w.id,q.res.ok); if(!q.res.typo) prodAns(cur.w.id,q.res.ok); tick(); render();
  },
  wskip:function(){var q=ui.quiz; if(!q||q.picked!==null) return; q.picked='';q.res={ok:false};mist('prod:'+q.qs[q.i].w.id,false);prodAns(q.qs[q.i].w.id,false);render()},
  gskip:function(){var q=ui.quiz; if(!q||q.picked!==null) return; q.picked='';mist('gap:'+q.qs[q.i].w.id,false);render()},
  trstart:function(){startTrans();render()},
  trhint:function(){var q=ui.tr,el=document.getElementById('tr-in');if(el)q.ans=el.value;q.hint=true;render();var e2=document.getElementById('tr-in');if(e2)e2.focus()},
  trcheck:function(){
    var q=ui.tr; if(!q||q.res) return;
    if(trm()==='build'){if(!q.tiles||q.pick.length<q.tiles.length){toast(tl('Use all the words first'));return} trDone(q,q.pick.map(function(k){return q.qs[q.i].ex.split(/\s+/).filter(Boolean)[k]}).join(' ')); render(); return}
    var el=document.getElementById('tr-in'); if(!el) return;
    var v=el.value.trim(); if(!v){nudge(el);return}
    trDone(q,v); render();
  },
  trm:function(d){ui.trmo=null;S.trm=d.v;save();ui.trMsg='';render()},
  tadd:function(d){var q=ui.tr;if(!q||q.res)return;var k=+d.v;if(q.pick.indexOf(k)<0)q.pick.push(k);render()},
  tdel:function(d){var q=ui.tr;if(!q||q.res)return;q.pick.splice(+d.v,1);render()},
  trlisten:function(){listen()},
  trstop:function(){srStop()},
  trredo:function(){var q=ui.tr;if(!q)return;q.heard='';q.sess='';if(q.listening){srAbort();srStart(q)}var el=document.getElementById('sr-live');if(el){el.textContent='…';el.classList.add('empty')}},
  tragain:function(){var q=ui.tr;if(!q)return;q.again=true;q.res=null;listen()},
  trreveal:function(){var q=ui.tr;if(q){q.rev=true;render()}},
  trself:function(d){var q=ui.tr;if(!q||q.res)return;var ok=d.v==='1';sfx(ok);if(ok)q.score++;tick();q.res=checkTrans(ok?q.qs[q.i].ex:'',q.qs[q.i].ex);q.res.self=1;A.trnext()},
  trskip:function(){var q=ui.tr; if(!q||q.res) return; srAbort(); q.listening=false; q.res=checkTrans('',q.qs[q.i].ex);seenMark(trKey(q.qs[q.i]));if(!q.again)mist('tr:'+q.qs[q.i].id,false);render()},
  trnext:function(){srAbort();var q=ui.tr;q.i++;q.res=null;q.ans='';q.hint=false;q.tiles=null;q.pick=[];q.rev=false;q.again=false;q.srMsg='';render();document.getElementById('main').scrollTop=0},
  mopen:function(){ui.tab=ui.msub='mist';if(ui.ta){taStop();ui.ta=null}ui.rd=null;ui.quiz=null;ui.tr=null;ui.vq=null;ui.cv=null;ui.confirmClear=false;render();document.getElementById('main').scrollTop=0},
  mclose:function(){ui.tab=ui.hub||'today';render()},
  mclear:function(){if(!ui.confirmClear){ui.confirmClear=true;render();return}S.mist={};save();ui.confirmClear=false;render()},
  mrev:function(d){
    var keys=shuffle(mistKeys()), qs=[];
    if(d.v==='words'){
      keys.forEach(function(k){
        var kind=k.split(':')[0]; if(['mean','art','gap','prod','case'].indexOf(kind)<0||qs.length>=15) return;
        var rp=k.slice(kind.length+1).split('|'), w=byId(rp[0]); if(!w) return;
        if(kind==='prod'){qs.push(makeQ(w,'write'));return}
        if(kind==='case'){if(CASE_T[+rp[1]])qs.push(makeCase(w,+rp[1]));return}
        if(kind==='gap'&&!gapFor(w)) return;
        if(kind==='art'&&!w.art) return;
        qs.push(makeQ(w,kind==='mean'?'meaning':kind==='art'?'article':'gap'));
      });
      if(!qs.length) return;
      ui.quiz={qs:qs,i:0,score:0,picked:null,review:true}; ui.tab='quiz';
    } else if(d.v==='tr'){
      keys.forEach(function(k){if(k.indexOf('tr:')!==0||qs.length>=15) return; var w=byId(k.slice(3)); if(w&&w.ex&&w.exEn) qs.push(w)});
      if(!qs.length) return;
      ui.tr={qs:qs,i:0,score:0,res:null,ans:'',hint:false,review:true}; ui.tab=ui.wsub='translate';
    } else if(d.v==='conv'){
      keys.forEach(function(k){if(k.indexOf('conv:')!==0||qs.length>=15) return; var a=k.slice(5).split('|'), c=convById(a[0]); if(c&&c.turns[+a[1]]) qs.push({c:c,i:+a[1]})});
      if(!qs.length) return;
      ui.cv={items:qs,i:0,score:0,ans:'',hint:{},en:false,res:null,log:[],review:true}; ui.tab=ui.wsub='conv';
    } else {
      keys.forEach(function(k){if(k.indexOf('verb:')!==0||qs.length>=15) return; var a=k.slice(5).split('|'), v=VERBS.find(function(x){return x.inf===a[0]}); if(v) qs.push({v:v,t:a[1],p:+a[2]})});
      if(!qs.length) return;
      ui.vq={qs:qs,i:0,score:0,res:null,review:true}; ui.tab='verbs';
    }
    render();document.getElementById('main').scrollTop=0;
  },
  vsay:function(d){if(d.t) speak(d.t)},
  lexit:function(){ui.planCur=null;if(ui.session){ui.session.exited=true;ui.flipped=false};render();document.getElementById('main').scrollTop=0},
  lresume:function(){ui.session=null;render()},
  qexit:function(){ui.planCur=null;ui.quiz=null;render();document.getElementById('main').scrollTop=0},
  trexit:function(){srAbort();ui.planCur=null;ui.tr=null;ui.trMsg='';render();document.getElementById('main').scrollTop=0},
  vexit:function(){ui.planCur=null;ui.vq=null;render();document.getElementById('main').scrollTop=0},
  vgroup:function(d){ui.vg=d.v;render()},
  vptype:function(d){ui.vp=d.v;if(d.v!=='all')ui.vt='perf';render()},
  vtense:function(d){ui.vt=d.v;render()},
  vlpr:function(d){var k=+d.v,qs=lessonQs(k);if(!qs.length)return;ui.vq={qs:qs,i:0,score:0,res:null,les:k};ui.vl=null;ui.vlesson=false;ui.vlFocus=null;ui.tab='verbs';render();document.getElementById('main').scrollTop=0},
  vlback:function(d){ui.vq=null;ui.vlesson=true;ui.vlFocus=+d.v;render();var el=document.getElementById('vlf');if(el)el.scrollIntoView({block:'start'})},
  vstart:function(){startVerbs();render()},
  vreset:function(){ui.vq=null;render()},
  vcheck:function(){
    var q=ui.vq, el=document.getElementById('verb-in'); if(!q||q.res||!el) return;
    var val=el.value.trim(); if(!val){nudge(el);return}
    var c=q.qs[q.i], ok=vnorm(val)===vnorm(vForm(c.v,c.t,c.p));
    q.res={ok:ok,given:val}; if(ok) q.score++;
    mist('verb:'+c.v.inf+'|'+c.t+'|'+c.p,ok); seenMark(vfKey(c));
    S.verbs=S.verbs||{}; if(vCounts(c.t)) S.verbs[c.v.inf]=ok?Math.min(5,vbox(c.v)+1):0;
    tick(); render();
  },
  vskip:function(){
    var q=ui.vq; if(!q||q.res) return; var c=q.qs[q.i];
    q.res={ok:false,given:''}; S.verbs=S.verbs||{}; if(vCounts(c.t)) S.verbs[c.v.inf]=0; mist('verb:'+c.v.inf+'|'+c.t+'|'+c.p,false); seenMark(vfKey(c)); render();
  },
  vmode:function(d){ui.vmode=d.v;render()},
  vlesson:function(){if(ui.vlesson&&ui.ruleBack){A.ruleback();return}ui.vlesson=!ui.vlesson;if(!ui.vlesson){ui.vlFocus=null;if(ui.vlBack){ui.tab=ui.vlBack;ui.vlBack=null}}render();document.getElementById('main').scrollTop=0},
  vlstart:function(d){var vs=d.r?shuffle(vPool()).slice(0,5):vlPool().slice(0,5);if(!vs.length)return;ui.vq=null;ui.vl={vs:vs,i:0};render();document.getElementById('main').scrollTop=0},
  vlstudy:function(){var vs=ui.vq&&ui.vq.learn;if(!vs)return;ui.vq=null;ui.vl={vs:vs,i:0};render();document.getElementById('main').scrollTop=0},
  vlnext:function(){ui.vl.i++;render();document.getElementById('main').scrollTop=0},
  vlprev:function(){ui.vl.i--;render();document.getElementById('main').scrollTop=0},
  vlexit:function(){ui.vl=null;render();document.getElementById('main').scrollTop=0},
  vlprac:function(){var vs=ui.vl.vs;ui.vl=null;startVlPractice(vs);render();document.getElementById('main').scrollTop=0},
  vnext:function(){ui.vq.i++;ui.vq.res=null;if(ui.vq.learn&&ui.vq.i>=ui.vq.qs.length&&ui.vq.score>=passN(ui.vq.qs.length)){S.vlearn=S.vlearn||{};ui.vq.learn.forEach(function(v){S.vlearn[v.inf]=1});save()}render();document.getElementById('main').scrollTop=0},
  qnext:function(){ui.quiz.i++;ui.quiz.picked=null;render()},
  qreset:function(){ui.quiz=null;render()},
  qart:function(){ui.tab='quiz';ui.mode='article';ui.quiz=null;ui.msg='';render();document.getElementById('main').scrollTop=0},
  addt:function(){ui.adding=!ui.adding;ui.err='';render()},
  addsave:function(){
    var de=document.getElementById('f-de').value.trim();
    var en=document.getElementById('f-en').value.trim();
    if(!de||!en){ui.err=tl('Enter both the German word and its meaning.');
      var keep={a:document.getElementById('f-art').value,x:document.getElementById('f-ex').value,c:document.getElementById('f-cat').value};
      render();
      document.getElementById('f-de').value=de;document.getElementById('f-en').value=en;
      document.getElementById('f-art').value=keep.a;document.getElementById('f-ex').value=keep.x;document.getElementById('f-cat').value=keep.c;
      return;
    }
    S.custom.push({id:'c'+Date.now(),cat:document.getElementById('f-cat').value,art:document.getElementById('f-art').value,de:de,en:en,ex:document.getElementById('f-ex').value.trim(),exEn:''});
    save();
    ui.adding=false;ui.err='';ui.session=null;ui.quiz=null;
    render();
  },
  del:function(d){
    if(ui.confirmDel!==d.id){ui.confirmDel=d.id;render();return}
    S.custom=S.custom.filter(function(w){return w.id!==d.id});
    delete S.progress[d.id];
    ui.confirmDel=null;ui.session=null;ui.quiz=null;
    save();render();
  }
};

document.addEventListener('click',function(e){
  var t=e.target.closest('[data-a]');
  if(!t) return;
  if(!/^(go|vlgo|vsay|ruleback|vlesson|tipoff)$/.test(t.dataset.a)) tipGone();
  var f=A[t.dataset.a];
  if(f) f(t.dataset,e);
});
document.addEventListener('keydown',function(e){
  if(e.key==='Enter'&&/^(tr-in|verb-in|w-in|gap-in)$/.test(e.target.id)) tipGone();
  if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='tr-in'){e.preventDefault();A.trcheck();return}
  if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='cv-in'){e.preventDefault();A.cvcheck();return}
  if(e.key==='Enter'&&e.target.id==='verb-in'){e.preventDefault();A.vcheck();return}
  if(e.key==='Enter'&&e.target.id==='w-in'){e.preventDefault();A.wcheck();return}
  if(e.key==='Enter'&&e.target.id==='gap-in'){e.preventDefault();A.gcheck();return}
  if(e.key==='Enter'&&e.target.id==='wd-in'){e.preventDefault();A.wdcheck();return}
  if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('card')){
    e.preventDefault();A.flip();return;
  }
  keyNav(e);
});
// Keyboard shortcuts for computers: 1-5 pick an answer, Enter / Space for next, arrows in verb cards, Esc to exit
function keyNav(e){
  if(e.ctrlKey||e.metaKey||e.altKey) return;
  var m=document.getElementById('main'), tag=e.target.tagName;
  if(e.key==='Escape'){var x=m.querySelector('.qtop .exit, .qtop [data-a=vlesson]');if(x){e.preventDefault();x.click()}return}
  if(/^(INPUT|TEXTAREA|SELECT|BUTTON|SUMMARY|A)$/.test(tag)) return;
  var click=function(sel){var b=m.querySelector(sel);if(b&&!b.disabled){e.preventDefault();b.click();return true}return false};
  if(/^[1-5]$/.test(e.key)){
    var n=+e.key-1;
    if(m.querySelector('[data-a=good]')){click(n===0?'[data-a=again]':'[data-a=good]');return}
    var groups=m.querySelectorAll('.opts');
    for(var i=0;i<groups.length;i++){
      var bs=[].filter.call(groups[i].querySelectorAll('button[data-a]'),function(b){return /^(qpick|plpick|rdpick|tapick)$/.test(b.dataset.a)});
      if(bs.length&&!bs[0].disabled){if(bs[n]){e.preventDefault();bs[n].click()}return}
    }
    return;
  }
  if(e.key==='Enter'||e.key===' '){click('[data-a=qnext],[data-a=vnext],[data-a=trnext],[data-a=cvnext],[data-a=plnext],[data-a=vlnext],[data-a=vlprac],.btn[data-a=flip]');return}
  if(e.key==='ArrowRight'){click('[data-a=vlnext],[data-a=vlprac]');return}
  if(e.key==='ArrowLeft'){click('[data-a=vlprev]');return}
}
document.addEventListener('change',function(e){
  if(e.target.id!=='bk-file'||!e.target.files||!e.target.files[0]) return;
  var rd=new FileReader();
  rd.onload=function(){
    try{
      var o=JSON.parse(rd.result), st=o&&o.state?o.state:o;
      if(!st||typeof st!=='object'||!st.progress) throw 0;
      ui.bkPending={state:st,when:o.exported?new Date(o.exported).toLocaleString():tl('an unknown date')}; ui.bkMsg='';
    }catch(err){ui.bkMsg='Ese archivo no es una copia de Wordhoard.'}
    render();
  };
  rd.readAsText(e.target.files[0]);
});
document.addEventListener('input',function(e){
  if(ui.fb&&(e.target.id==='fb-msg'||e.target.id==='fb-email')){ui.fb[e.target.id==='fb-msg'?'msg':'email']=e.target.value;return}
  if(e.target.id==='q'){
    ui.search=e.target.value;
    document.getElementById('list').innerHTML=listHtml();
  }
});

applyLang();
// ---- Wordhoard extras: accent and speed, dictation, free writing ----
var ACC={us:'en-US',gb:'en-GB'}, RATES={slow:.7,normal:.9,fast:1.1}, RATE_MUL=1;
function voiceLang(){return ACC[S.acc]||'en-US'}
function voiceRate(){return (RATES[S.rate]||.9)*RATE_MUL}
function pickVoice(lang){try{var vs=speechSynthesis.getVoices()||[];return vs.find(function(v){return v.lang===lang})||vs.find(function(v){return String(v.lang).replace('_','-').indexOf(lang)===0})||null}catch(e){return null}}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){}}catch(e){}
function vAudioSet(){
  var acc=S.acc||'us', rt=S.rate||'normal';
  return '<div class="sfx"><span>Acento de la voz</span><span class="chips" style="margin:0">'+[['us','EE.UU.'],['gb','Reino Unido']].map(function(o){return '<button class="chip" data-a="accset" data-v="'+o[0]+'" aria-pressed="'+(acc===o[0])+'">'+o[1]+'</button>'}).join('')+'</span></div>'+
    '<div class="sfx"><span>Velocidad de la voz</span><span class="chips" style="margin:0">'+[['slow','Lenta'],['normal','Normal'],['fast','Rápida']].map(function(o){return '<button class="chip" data-a="rateset" data-v="'+o[0]+'" aria-pressed="'+(rt===o[0])+'">'+o[1]+'</button>'}).join('')+'</span></div>'+
    (pickVoice(voiceLang())||!('speechSynthesis' in window)?'':'<p class="ghint" style="margin:4px 0 0">'+(S.acc==='gb'?'Tu dispositivo no tiene voz británica instalada; se usa la que haya en inglés.':'')+'</p>');
}

// ---- Dictation: listen to a sentence and type it ----
function dictPool(){
  var lv=curLevel()||'C2', mx=LV.indexOf(lv), out=[];
  allWords().forEach(function(w){var l=wLevel(w);if(w.ex&&w.exEn&&(!l||LV.indexOf(l)<=mx)&&toks(w.ex).length<=18)out.push({t:w.ex,es:w.exEn,lv:l||lv});(EXS[w.id]||[]).forEach(function(s){if(toks(s[0]).length<=18)out.push({t:s[0],es:s[1],lv:l||lv})})});
  STORIES.forEach(function(s){if(s.gen||LV.indexOf(s.lv)>mx||LV.indexOf(s.lv)<2)return;String(s.de).split(/(?<=[.!?])\s+/).forEach(function(x){var n=toks(x).length;if(n>=6&&n<=22)out.push({t:x,es:'',lv:s.lv})})});
  return out;
}
function startDict(){
  var p=dictPool(), lv=curLevel()||'C2', top=p.filter(function(x){return x.lv===lv});
  var dk=function(x){return 'dc:'+x.t}, pick=freshFirst(top,dk).slice(0,6); pick=pick.concat(freshFirst(p.filter(function(x){return pick.indexOf(x)<0}),dk).slice(0,10-pick.length));
  ui.dc={qs:shuffle(pick),i:0,score:0,res:null,ans:''};
  setTimeout(function(){dcPlay(false)},350);
}
function dcPlay(slow){var q=ui.dc;if(!q||q.i>=q.qs.length)return;RATE_MUL=slow?.75:1;speak(q.qs[q.i].t);RATE_MUL=1}
function vDict(){
  var q=ui.dc, h='';
  if(!q){
    h+='<div class="panel"><h2>Dictado</h2><p class="sub">Escuchas una frase en inglés y la escribes tal cual. Entrena el oído para el inglés hablado rápido y con distintos acentos.</p>'+(S.mute?'<div class="gres a-die"><p>Tienes todos los sonidos silenciados y el dictado necesita audio.</p><button class="btn ghost" data-a="mutet">Activar sonidos</button></div>':'')+vAudioSet()+
      '<p class="ghint" style="margin-top:10px">Frases hasta tu nivel'+(curLevel()?', '+curLevel():'')+'. Desde B1 también salen frases de las historias.</p>'+
      '<button class="btn wide" data-a="dcstart">Empezar</button></div>';
    return h;
  }
  if(q.i>=q.qs.length){
    var sc=Math.round(q.score*10)/10;
    return h+'<div class="done"><h2>Dictado terminado</h2><div class="score">'+sc+'/'+q.qs.length+'</div><p class="sub">'+(sc>=q.qs.length*0.8?'Muy buen oído.':sc>=q.qs.length*0.5?'Bien. Prueba con la velocidad normal o el otro acento.':'Prueba con la velocidad lenta y escucha cada frase dos veces.')+'</p><button class="btn wide" data-a="dcstart">10 frases más</button><button class="btn ghost wide" data-a="dcexit">Volver</button></div>';
  }
  var it=q.qs[q.i], r=q.res;
  h+='<div class="qtop"><button class="link exit" data-a="dcexit">✕ Salir</button></div><div class="prog"><i style="width:'+Math.round(q.i/q.qs.length*100)+'%"></i></div>';
  h+='<p class="qn">Frase '+(q.i+1)+' de '+q.qs.length+' · '+(S.acc==='gb'?'Reino Unido':'EE.UU.')+'</p><p class="qlabel">Escucha y escribe</p>';
  h+='<div class="row"><button class="btn" data-a="dcplay">'+ICON+' Escuchar</button><button class="btn ghost" data-a="dcplay" data-v="slow">Más lento</button></div>';
  if(!r){
    h+='<input id="dc-in" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Escribe lo que oyes" aria-label="Escribe lo que oyes" value="'+esc(q.ans||'')+'">';
    h+='<div class="row"><button class="btn ghost" data-a="dcskip">Mostrar la frase</button><button class="btn" data-a="dccheck">Revisar</button></div>';
  } else {
    h+='<div class="gres '+(r.perfect?'a-das':r.pct>=0.75?'a-der':'a-bad')+'"><p><b>'+(r.skip?'Esta era la frase':r.perfect?'¡Perfecto!':r.pct>=0.75?'Casi. Mira lo marcado.':'Escucha otra vez y compara.')+'</b></p>';
    if(r.u&&r.u.length) h+='<p class="trl">Tu respuesta</p><p class="trs">'+r.u.map(function(t,k){return '<span class="tw '+r.um[k]+'">'+esc(t.raw)+'</span>'}).join(' ')+'</p>';
    h+='<p class="trl">Frase</p><div class="exrow"><p class="trs">'+(r.t||toks(it.t)).map(function(t,k){return '<span class="tw '+(r.u&&r.u.length?r.tm[k]:'')+'">'+esc(t.raw)+'</span>'}).join(' ')+'</p><button class="icon" data-a="vsay" data-t="'+esc(it.t)+'" aria-label="Escuchar">'+ICON+'</button></div>';
    if(it.es) h+='<p class="exen">'+esc(it.es)+'</p>';
    h+='</div><button class="btn wide" data-a="dcnext">'+(q.i+1<q.qs.length?'Siguiente':'Ver resultado')+'</button>';
  }
  return h;
}

// ---- Free writing: a task, your text, an automatic check and a model answer (Claude corrects it inside the Claude app) ----
var WPR=[
 {id:'w-b1-mail',lv:'B1',k:'Correo informal',t:'Invitar a un amigo',task:'Escríbele a un amigo para invitarlo a tu cumpleaños: cuándo y dónde es, qué van a hacer y qué debe llevar.',min:60,max:100,use:['would you like to','on Saturday','bring','let me know'],
  model:'Hi Tom,\n\nHow are you? I’m having a small party for my birthday on Saturday and I’d love you to come. It starts at eight at my place, and we’re going to have a barbecue in the garden. If it rains, we’ll just stay inside and play some board games. Would you like to bring something to drink? Maybe some juice or a bottle of wine. My sister is coming too, and I think you’ll get on really well. Let me know by Thursday if you can make it.\n\nSee you soon,\nLuis'},
 {id:'w-b1-trip',lv:'B1',k:'Relato',t:'Un viaje que recuerdas',task:'Cuenta un viaje que hiciste: adónde fuiste, con quién, qué pasó y por qué lo recuerdas.',min:80,max:120,use:['last year','when we arrived','was','used to'],
  model:'Last year I went to Patagonia with two friends from university. We had planned the trip for months, but the first day was a disaster: our bus broke down and we arrived at the hotel at midnight. The next morning, however, the weather was perfect and we started walking towards the mountains. When we arrived at the lake, we couldn’t believe how blue the water was. We used to go camping when we were students, so we felt young again. I remember this trip because it reminded me how important it is to make time for friends.'},
 {id:'w-b1-opinion',lv:'B1',k:'Opinión',t:'¿Trabajar desde casa?',task:'Da tu opinión: ¿es mejor trabajar desde casa o en la oficina? Da dos razones y un ejemplo.',min:80,max:120,use:['in my opinion','because','however','for example'],
  model:'In my opinion, working from home is better for most people, but not every day. Firstly, you save a lot of time because you don’t have to commute. For example, I used to spend almost two hours a day on the bus. Secondly, it is easier to concentrate without noise and interruptions. However, working at home can be lonely, and it is harder to learn from colleagues. That is why I think the best option is a mix: two or three days at home and the rest in the office.'},
 {id:'w-b2-formal',lv:'B2',k:'Correo formal',t:'Reclamar por un pedido',task:'Escribe a una tienda en línea: tu pedido llegó dañado. Explica el problema, adjunta fotos y pide una solución.',min:100,max:150,formal:true,use:['I am writing to','order','please find attached','I would be grateful if','I look forward to hearing from you'],
  model:'Dear Sir or Madam,\n\nI am writing to complain about order number 48213, which I received yesterday. Unfortunately, the laptop arrived with a cracked screen, although the box itself did not appear to be damaged. Please find attached three photos showing the problem.\n\nAs you can imagine, this is very disappointing, since I need the computer for work. I would be grateful if you could either send me a replacement as soon as possible or refund the full amount. I would also appreciate it if you could arrange for the damaged item to be collected from my address.\n\nI look forward to hearing from you.\n\nYours faithfully,\nLuis Rojas'},
 {id:'w-b2-essay',lv:'B2',k:'Opinión',t:'Redes sociales: ¿más ventajas o desventajas?',task:'Escribe un texto con introducción, un párrafo a favor, uno en contra y una conclusión.',min:150,max:220,use:['on the one hand','on the other hand','although','to sum up'],
  model:'Social media has become part of almost everyone’s daily life, but its effects are still widely debated.\n\nOn the one hand, it allows people to stay in touch with friends and family who live far away. It is also a powerful tool for small businesses, which can reach customers without spending a fortune on advertising. What is more, social networks have helped many people find communities that share their interests.\n\nOn the other hand, there is growing evidence that spending too much time online can harm our mental health, especially among teenagers. Although these platforms are free, we pay with our attention and our personal data. Fake news also spreads faster than ever before.\n\nTo sum up, social media is neither good nor bad in itself. The key is to use it consciously, set limits and question what we read.'},
 {id:'w-b2-report',lv:'B2',k:'Informe',t:'Resultados de un proyecto',task:'Escribe un breve informe para tu jefa sobre un proyecto: objetivo, qué hicieron, resultados y próximos pasos.',min:120,max:180,use:['the aim of','we found that','as a result','next steps'],
  model:'Project update: customer churn model\n\nThe aim of this project was to predict which customers are likely to cancel their subscription in the next month.\n\nWe combined data from the billing system and the customer service platform, cleaned around 40,000 records and compared three models. We found that a gradient boosting model performed best, with an accuracy of 87 percent. The most important factors were late payments and the number of complaints.\n\nAs a result, the retention team can now contact high-risk customers before they leave. In a two-week pilot, cancellations among these customers fell by 12 percent.\n\nNext steps: we will monitor the model every month and present the results to management on 15 March.'},
 {id:'w-c1-cover',lv:'C1',k:'Correo formal',t:'Carta de presentación',task:'Postula a un puesto de científico de datos senior en una empresa internacional. Destaca un logro y por qué te interesa la empresa.',min:150,max:220,formal:true,use:['I am writing to apply for','with a proven track record','I would welcome the opportunity','I look forward to hearing from you'],
  model:'Dear Hiring Manager,\n\nI am writing to apply for the position of Senior Data Scientist advertised on your website. With six years of experience in predictive modelling and a proven track record of turning data into business decisions, I believe I could make a valuable contribution to your team.\n\nIn my current role, I led a project that reduced customer churn by fifteen percent, which involved not only building the model but also persuading the sales team to change the way they worked. This experience taught me that the technical solution is only half of the job; communicating it clearly is just as important.\n\nI am particularly drawn to your company because of its commitment to responsible AI and its international outlook. I would welcome the opportunity to discuss how my skills could support your plans for next year.\n\nI look forward to hearing from you.\n\nKind regards,\nLuis Rojas'},
 {id:'w-c1-feedback',lv:'C1',k:'Correo de trabajo',t:'Dar feedback difícil por correo',task:'Escríbele a un colega cuyo informe tenía errores importantes. Sé claro pero amable, explica el problema y propón cómo seguir.',min:120,max:180,use:['thanks for','I noticed that','would it be possible','happy to'],
  model:'Hi Daniel,\n\nThanks for sending the quarterly report so quickly; I know you had a lot on your plate this week.\n\nWhile going over it, I noticed that the revenue figures for March seem to be counted twice, which would explain why growth looks so much higher than we expected. I also think the chart on page four may be slightly misleading, as the axis doesn’t start at zero.\n\nWould it be possible to correct these two points before we send the report to management on Friday? I’m happy to go through the numbers with you tomorrow morning if that helps. It’s an easy mistake to make, and the rest of the analysis is really solid.\n\nBest,\nLuis'},
 {id:'w-c1-essay',lv:'C1',k:'Ensayo',t:'¿Debe la IA reemplazar decisiones humanas?',task:'Escribe un ensayo argumentativo con una postura clara, matices y un contraargumento.',min:200,max:280,use:['it could be argued that','nevertheless','not only','in conclusion'],
  model:'Artificial intelligence is increasingly used to make decisions that were once made by people, from approving loans to screening job applicants. While the efficiency gains are undeniable, I would argue that AI should support human judgement rather than replace it.\n\nIt could be argued that algorithms are more consistent than people. A model does not get tired, nor is it influenced by a bad mood or a first impression. Not only can it process thousands of cases in seconds, but it can also be audited in ways that a human decision cannot.\n\nNevertheless, models learn from historical data, and historical data often reflects past discrimination. A system trained on biased hiring decisions will simply reproduce that bias at scale, and with an air of objectivity that makes it harder to challenge. Moreover, many decisions involve values, not just predictions: deciding who deserves a second chance is not a purely statistical question.\n\nIn conclusion, AI is a powerful tool, but accountability must remain with people. The most sensible approach is to let algorithms inform decisions, while ensuring that a human being can always understand, question and override them.'},
 {id:'w-c1-proposal',lv:'C1',k:'Propuesta',t:'Proponer un cambio en el equipo',task:'Propón a tu gerencia un cambio (por ejemplo, revisión de código obligatoria). Explica el problema, la propuesta, los costos y los beneficios.',min:150,max:220,formal:true,use:['I would like to propose','currently','this would','in the long run'],
  model:'Proposal: mandatory peer review for analytical work\n\nI would like to propose that every analysis sent to clients be reviewed by a second analyst before delivery.\n\nCurrently, reports are checked only by their author. In the last quarter, three reports contained errors that were spotted by clients, which damaged our credibility and cost us around forty hours of rework.\n\nThis would require roughly two hours of reviewer time per report. In the short term, delivery might be delayed by one day. However, in the long run, the benefits clearly outweigh the costs: fewer errors, shared knowledge within the team and better training for junior analysts.\n\nI suggest that we run a two-month pilot and then assess the results. I would be happy to coordinate it.'},
 {id:'w-c2-op',lv:'C2',k:'Columna de opinión',t:'La paradoja de la productividad',task:'Escribe una columna de opinión: ¿por qué, con tanta tecnología, sentimos que trabajamos más? Usa ironía o matices.',min:220,max:320,use:['arguably','little did we know','it would appear that','whereas'],
  model:'We were promised that technology would set us free. Email would save us trips to the post office, video calls would spare us long commutes, and automation would take over the tedious tasks, leaving us time to think. Little did we know that every minute saved would be swiftly reinvested in yet more work.\n\nIt would appear that the problem is not the tools themselves, but the expectations that come with them. Whereas a letter once allowed days for a considered reply, a message now carries the implicit demand of an answer within the hour. Being reachable has quietly become a virtue, and being unavailable something to apologise for.\n\nArguably, the most valuable skill in the modern workplace is no longer speed but discernment: the ability to decide what not to do. Ironically, this is precisely the kind of slow, deliberate thinking that our always-on culture makes so elusive.\n\nPerhaps the answer lies not in another productivity app, but in reclaiming a few hours a week that belong to no one but ourselves.'},
 {id:'w-c2-crisis',lv:'C2',k:'Correo delicado',t:'Comunicar un error a un cliente',task:'Informa a un cliente importante que un error de tu equipo afectó sus informes. Asume la responsabilidad, explica sin tecnicismos y propone medidas.',min:150,max:230,formal:true,use:['I regret to inform you','we take full responsibility','as far as we can tell','to prevent this from happening again'],
  model:'Dear Ms Hall,\n\nI regret to inform you that an error in our data pipeline affected the sales reports we sent you for September. Some transactions were counted twice, which overstated revenue in three regions by between four and seven percent.\n\nWe take full responsibility for this. As far as we can tell, no other reports were affected, and no personal data was exposed at any point. Corrected versions of all three reports are attached, together with a short note explaining each change.\n\nTo prevent this from happening again, we have introduced automated checks that flag duplicate records before any report is produced, and every client report will now be reviewed by a second analyst.\n\nI appreciate that this may have caused you some difficulty, and I would welcome the chance to discuss it with you in person. Please let me know a time that would suit you this week.\n\nYours sincerely,\nLuis Rojas'},
 {id:'w-c2-review',lv:'C2',k:'Reseña',t:'Reseña de un libro o película',task:'Escribe una reseña crítica: de qué trata, qué funciona, qué no y para quién la recomiendas.',min:200,max:300,use:['albeit','what makes it','falls short','well worth'],
  model:'At first glance, the film is a familiar story: a young scientist uncovers a dangerous secret at the company she works for. What makes it stand out, however, is the restraint with which it is told. There are no car chases or dramatic speeches; the tension builds slowly, through ambiguous conversations and long silences.\n\nThe lead performance is outstanding. Rather than playing a fearless heroine, the actress portrays someone torn between ambition and integrity, which makes her final decision all the more powerful. The cinematography, albeit somewhat cold, perfectly captures the sterile atmosphere of the office.\n\nWhere the film falls short is in its second half. A subplot about the protagonist’s family feels underdeveloped, and the ending, though bold, is rushed.\n\nNevertheless, it is well worth watching, particularly for anyone interested in the ethics of technology. Just don’t expect a conventional thriller.'},
 {"id":"w-a1-me","lv":"A1","k":"Presentación","t":"Preséntate","task":"Escribe sobre ti: tu nombre, de dónde eres, dónde vives, tu trabajo y qué te gusta hacer.","min":30,"max":60,"use":["my name is","I live in","I work","I like"],
  model:"Hello! My name is Luis and I am from Chile. I live in Santiago with my partner and our cat. I work as a data scientist in a big company. I like music, cooking and walking in the park. At the weekend I often visit my family. I want to speak English very well."},
 {"id":"w-a1-family","lv":"A1","k":"Descripción","t":"Mi familia","task":"Describe a tu familia: cuántas personas son, cómo se llaman, qué edad tienen y qué hacen.","min":30,"max":60,"use":["I have","his name is","her name is","years old"],
  model:"I have a small family. My mother is a teacher and her name is Carmen. She is sixty years old. My father is retired. I have one brother. His name is Pablo and he is thirty years old. He lives in Valparaíso and he works in a hotel. We eat lunch together every Sunday."},
 {"id":"w-a1-day","lv":"A1","k":"Rutina","t":"Un día normal","task":"Cuenta tu día normal: a qué hora te levantas, qué comes, cómo vas al trabajo y qué haces en la noche.","min":30,"max":60,"use":["I get up","at seven","then","in the evening"],
  model:"I get up at seven every day. I have a shower and I drink a coffee. Then I take the metro to work. I start work at nine. At one o’clock I have lunch with my colleagues. I finish work at six. In the evening I cook dinner, watch a series and go to bed at eleven."},
 {"id":"w-a1-msg","lv":"A1","k":"Mensaje","t":"Un mensaje a un amigo","task":"Escribe un mensaje corto a un amigo: invítalo a un café, di el día, la hora y el lugar.","min":25,"max":50,"use":["are you free","on Friday","at","see you"],
  model:"Hi Ana! How are you? Are you free on Friday? I want to go to the new café near the park. It is very nice and the cakes are good. We can meet at five o’clock in front of the café. Write me back, please. See you soon! Luis"},
 {"id":"w-a2-weekend","lv":"A2","k":"Relato","t":"Mi último fin de semana","task":"Cuenta qué hiciste el fin de semana pasado: adónde fuiste, con quién y qué te gustó.","min":50,"max":80,"use":["last weekend","went","with","it was"],
  model:"Last weekend I went to the coast with two friends. We left on Saturday morning and drove for two hours. The weather was sunny but windy. We walked on the beach, ate fresh fish in a small restaurant and took a lot of photos. In the evening we played cards at the hotel. On Sunday we came back home. It was a really nice weekend and I want to go again soon."},
 {"id":"w-a2-city","lv":"A2","k":"Descripción","t":"Mi ciudad","task":"Describe tu ciudad: dónde está, qué hay, qué te gusta y qué no te gusta.","min":50,"max":80,"use":["there is","there are","my favourite","but"],
  model:"I live in Santiago, the capital of Chile. It is a big city near the mountains. There are many parks, museums and good restaurants. My favourite place is a hill in the centre, because you can see the whole city from the top. The public transport is quite good and the metro is fast. But there is a lot of traffic, and in winter the air is often dirty. I still love my city."},
 {"id":"w-a2-mail","lv":"A2","k":"Correo informal","t":"Pedir un favor","task":"Escribe a un vecino: vas a viajar y le pides que riegue tus plantas. Di cuándo te vas, cuándo vuelves y dónde está la llave.","min":50,"max":80,"use":["could you","I’m going to","the key","thank you"],
  model:"Hi Mr Brown,\n\nI’m going to visit my parents in the south next week. I leave on Monday and I come back on Sunday evening. Could you water my plants on Wednesday and Saturday, please? They need a little water every three days. I’m going to leave the key with the porter downstairs. Thank you very much for your help! I’ll bring you something from the south.\n\nBest wishes,\nLuis"},
 {"id":"w-a2-plans","lv":"A2","k":"Planes","t":"Mis planes para el próximo año","task":"Escribe sobre tus planes para el próximo año: qué vas a aprender, adónde vas a viajar y por qué.","min":50,"max":80,"use":["next year","I’m going to","I want to","because"],
  model:"Next year I’m going to work hard on my English, because I want to apply for a job in another country. I’m going to take a course online and practise every day with an app. In the summer I want to travel to Canada with my partner. We are going to visit Toronto and Vancouver. I also want to run a half marathon, so I’m going to start training in January. It is going to be a busy year!"},
 {"id":"w-b1-complaint","lv":"B1","k":"Correo semiformal","t":"Un problema en el hotel","task":"Escribe al hotel donde te alojaste: explica dos problemas que tuviste y qué esperas que hagan.","min":80,"max":120,"use":["I stayed","unfortunately","I would like","I hope"],
  model:"Dear Sir or Madam,\n\nI stayed at your hotel from 3 to 6 May and, unfortunately, I had two problems during my visit. First, the air conditioning in my room didn’t work, and it was very hot at night. I told reception twice, but nobody came to fix it. Second, I was charged for breakfast, although it was included in my booking. I would like a refund for the breakfasts, and I hope you can check the air conditioning for future guests.\n\nKind regards,\nLuis Rojas"},
 {"id":"w-b1-review","lv":"B1","k":"Reseña","t":"Reseña de un restaurante","task":"Escribe una reseña de un restaurante que visitaste: comida, servicio, precio y si lo recomiendas.","min":80,"max":120,"use":["the food was","the staff","a bit","I would recommend"],
  model:"Last Saturday I had dinner at La Piccola, a small Italian restaurant in the centre. The food was excellent: my pasta was fresh and the sauce tasted homemade. The portions were big, so we didn’t have room for dessert. The staff were friendly, although the service was a bit slow because the place was full. Prices are fair for the quality, about twenty dollars per person. If you like Italian food, I would recommend booking a table, especially at the weekend."},
 {"id":"w-b2-advice","lv":"B2","k":"Consejo","t":"Consejos para un nuevo colega","task":"Un colega nuevo te pide consejos para sus primeros meses en la empresa. Escríbele con al menos tres consejos concretos.","min":120,"max":180,"use":["if I were you","it’s worth","make sure","don’t hesitate to"],
  model:"Hi Sam,\n\nWelcome to the team! You asked me for some advice, so here are a few things I wish someone had told me.\n\nFirst, if I were you, I would spend the first weeks listening rather than proposing big changes. It’s worth understanding why things are done a certain way before trying to improve them.\n\nSecond, make sure you document what you learn. Our systems are quite complex, and you will be surprised how quickly you forget the details.\n\nFinally, build relationships outside our team. The people in sales and support know a lot about our customers, and their insights will make your analysis much better.\n\nAnd don’t hesitate to ask me anything, even if it seems obvious.\n\nBest,\nLuis"},
 {"id":"w-b2-compare","lv":"B2","k":"Comparación","t":"Ciudad o campo","task":"Compara vivir en la ciudad y vivir en el campo. Da ventajas de ambos y concluye cuál prefieres.","min":120,"max":180,"use":["whereas","compared to","while","all things considered"],
  model:"Many people dream of leaving the city for a quieter life in the countryside, but both options have clear advantages.\n\nLiving in a city offers convenience. Public transport, hospitals and shops are close, and there are far more job opportunities. Cultural life is also richer, whereas in a village there may be nothing to do in the evening.\n\nOn the other hand, compared to the city, the countryside is calmer, cleaner and usually cheaper. While city dwellers spend hours in traffic, people in rural areas often have more time for their families and hobbies. Remote work has made this option realistic for many professionals.\n\nAll things considered, I would choose a small town near a big city. That way, I could enjoy nature without losing access to the services and opportunities I need."},
 {"id":"w-c1-summary","lv":"C1","k":"Resumen ejecutivo","t":"Resumen para la gerencia","task":"Resume para la gerencia el análisis de por qué bajaron las ventas: hallazgos clave, causas probables y una recomendación clara.","min":150,"max":220,"formal":true,"use":["in summary","the analysis suggests","this is largely due to","we recommend"],
  model:"In summary, sales fell by 12% in the third quarter, with the decline concentrated in two regions and among first-time customers.\n\nThe analysis suggests that the drop is not related to product quality: returns and complaints remained stable throughout the period. Instead, conversion rates on our website fell sharply after the new checkout page was introduced in July. This is largely due to an additional registration step, which roughly a third of new customers abandoned. Returning customers, who were already logged in, were barely affected.\n\nA smaller part of the decline can be attributed to a competitor’s discount campaign in the northern region, although its impact appears to be temporary.\n\nWe recommend reinstating guest checkout as soon as possible and running an A/B test before any further changes to the purchase process. We estimate that this alone could recover most of the lost revenue within one quarter, at very little cost."},
 {"id":"w-c2-reflect","lv":"C2","k":"Ensayo reflexivo","t":"¿Qué significa dominar un idioma?","task":"Escribe un ensayo reflexivo: ¿qué significa realmente dominar un idioma extranjero? Usa tu experiencia y matiza tu postura.","min":200,"max":300,"use":["far from","it is not so much","arguably","by the same token"],
  model:"For years I assumed that mastering a language meant speaking it without mistakes. I now suspect that this definition is far from adequate, and perhaps even counterproductive.\n\nIt is not so much accuracy that distinguishes a proficient speaker as the ability to navigate uncertainty: to sense when a joke has misfired, to soften a request without sounding servile, or to recover gracefully from a word that will not come. Native speakers, after all, make errors constantly; what they rarely lack is the confidence to keep going.\n\nArguably, the most telling sign of mastery is not what one can say but what one notices. When I first moved abroad, I understood the words of a meeting yet missed its subtext entirely: who deferred to whom, which silences signalled disagreement. That layer of meaning only became visible after years of immersion.\n\nBy the same token, mastery is never complete. Every new context, whether a negotiation, a funeral or a flirtation, demands its own register, and one can be fluent in one and clumsy in another.\n\nPerhaps, then, the goal should not be to sound native, but to be fully oneself in a second language, which is a more modest ambition and, paradoxically, a far harder one."}
];
var WERR=[
 [/\bpeople is\b/i,'people es plural: people are.'],
 [/\bdepend(s|ed|ing)? of\b/i,'Se dice depend on.'],
 [/\bexplain(s|ed)? (me|him|her|us|them)\b/i,'explain to me / to him… (explain no lleva objeto directo de persona).'],
 [/\bmore (better|worse|bigger|easier|cheaper)\b/i,'No juntes more con -er: better, bigger…'],
 [/\bdiscuss(ed|es|ing)? about\b/i,'discuss va sin about: discuss the problem.'],
 [/\bmak(e|es|ing|ed|e a) (a )?research\b|\bmade (a )?research\b/i,'Se dice do research.'],
 [/\b(do|did|does|doing) (a |many |some )?mistakes?\b/i,'Se dice make a mistake.'],
 [/\bI am agree\b|\bI'm agree\b/i,'Se dice I agree (sin am).'],
 [/\bsince (\d+|two|three|four|five|six|ten) (years|months|weeks|days|hours)\b/i,'Para una duración usa for: for two years. since va con un punto de inicio.'],
 [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i,'Con días se usa on: on Monday.'],
 [/\b(I|he|she|we|they) (have|has) \d+ years\b/i,'La edad va con be: I am 30 (years old).'],
 [/\bassist(s|ed|ing)? to\b/i,'asistir a = attend (assist significa ayudar).'],
 [/\bsuggest(s|ed)? (me|him|her|us|them) to\b/i,'suggest no lleva objeto + to: suggest going / suggest that I go.'],
 [/\b(informations|advices|equipments|feedbacks|knowledges|researches)\b/i,'Esa palabra es incontable: no lleva -s (information, advice, feedback…).'],
 [/\beveryone (are|have|were)\b|\beverybody (are|have|were)\b/i,'everyone es singular: everyone is / has.'],
 [/\bthe most of\b/i,'Para “la mayoría de” se dice most (of the): most people, most of the time.'],
 [/\bactually\b/i,'Revisa actually: significa “en realidad”. Si querías decir “actualmente”, es currently.',1],
 [/\b(look|looking|looks) forward to (see|meet|hear|work)\b/i,'look forward to + -ing: looking forward to seeing.'],
 [/\bwould (be )?(grateful|appreciate) if you can\b/i,'Más cortés: if you could.'],
 [/\bcan to\b|\bmust to\b|\bshould to\b/i,'Después de can, must o should no va to.'],
 [/\bthe (people|life|nature|money|society) (is|are)\b/i,'En general, sin the: People are…, Life is…'],
 [/\bvery (unique|perfect|essential)\b/i,'Ese adjetivo ya es absoluto: no necesita very.'],
 [/\b(he|she|it) (don't|have|go|want|need|work|like)\b/i,'Con he / she / it el presente lleva -s: she works, he doesn’t.']
];
function fwWords(t){return (t.match(/[A-Za-zÀ-ÿ’'-]+/g)||[]).length}
function fwCheck(p,txt){
  var n=fwWords(txt), out=[], low=' '+norm(txt)+' ';
  var used=p.use.filter(function(u){return low.indexOf(' '+norm(u)+' ')>-1});
  if(n<p.min) out.push(['bad','Tu texto tiene '+n+' palabras; el mínimo es '+p.min+'. Desarrolla un poco más tus ideas.']);
  else if(n>p.max*1.25) out.push(['near','Tu texto tiene '+n+' palabras; el objetivo era hasta '+p.max+'. Intenta ser más conciso.']);
  else out.push(['ok','Largo correcto: '+n+' palabras.']);
  if(p.formal){var c=txt.match(/\b\w+(’|')(m|re|s|ve|ll|d|t)\b/gi);if(c&&c.length)out.push(['near','Es un texto formal: evita contracciones como '+c.slice(0,3).join(', ')+'. Escribe la forma completa (I am, I would, do not).'])}
  if(/(^|[.!?]\s+)[a-z]/.test(txt.trim())) out.push(['near','Hay frases que empiezan con minúscula.']);
  if(/(^|\s)i(\s|’|')/.test(txt)) out.push(['bad','El pronombre I siempre va con mayúscula.']);
  var dbl=txt.match(/\b(\w+)\s+\1\b/i); if(dbl&&!/^(that|had|is|very)$/i.test(dbl[1])) out.push(['near','Palabra repetida: “'+dbl[0]+'”.']);
  var longS=txt.split(/[.!?]+/).filter(function(s){return fwWords(s)>40}).length; if(longS) out.push(['near',longS+' frase(s) de más de 40 palabras. Divídelas para que se lean mejor.']);
  WERR.forEach(function(e){var m=txt.match(e[0]);if(m)out.push([e[2]?'near':'bad','“'+m[0].trim()+'”: '+e[1]])});
  return {n:n,used:used,notes:out};
}
function fwState(id){S.fw=S.fw||{};return S.fw[id]||(S.fw[id]={txt:''})}
function vFree(){
  var h='';
  if(!ui.fw){
    var lvs=LV.filter(function(l){return WPR.some(function(p){return p.lv===l})}), sel=ui.fwl||(lvs.indexOf(curLevel())>-1?curLevel():lvs[0]);
    h+='<div class="panel"><h2>Escritura libre</h2><p class="sub">Escribe correos y textos reales. La app revisa el largo, las expresiones clave y errores típicos de hispanohablantes, y después comparas con un texto modelo.'+(SAMPLE?' Claude además corrige tu texto.':'')+'</p>';
    h+='<div class="lvls" role="group" aria-label="Nivel">'+lvs.map(function(l){return '<button data-a="fwl" data-v="'+l+'" aria-pressed="'+(l===sel)+'">'+l+'</button>'}).join('')+'</div>';
    h+='<div class="opts">'+WPR.filter(function(p){return p.lv===sel}).map(function(p){var st=(S.fw||{})[p.id];return '<button class="opt" data-a="fwgo" data-v="'+p.id+'">'+(st&&st.done?'<span class="tick" aria-label="Hecho">✓</span> ':'')+'<b>'+esc(p.t)+'</b><span class="exen">'+esc(p.k)+' · '+p.min+'–'+p.max+' palabras'+(st&&st.txt&&!st.done?' · borrador guardado':'')+'</span></button>'}).join('')+'</div></div>';
    return h;
  }
  var p=WPR.find(function(x){return x.id===ui.fw.id}), st=fwState(p.id), r=ui.fw.res;
  h+='<div class="qtop"><button class="link exit" data-a="fwexit">✕ Salir</button></div>';
  h+='<div class="panel"><p class="qlabel">'+esc(p.k)+' · '+p.lv+'</p><h2>'+esc(p.t)+'</h2><p class="sub">'+esc(p.task)+'</p><p class="ghint">'+p.min+'–'+p.max+' palabras. Intenta usar: '+p.use.map(function(u){return '<span class="chip-ex">'+esc(u)+'</span>'}).join(' ')+'</p>';
  h+='<textarea id="fw-in" rows="12" style="width:100%;font:inherit;padding:10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:inherit" aria-label="Tu texto" placeholder="Escribe aquí tu texto en inglés">'+esc(st.txt||'')+'</textarea>';
  h+='<p class="ghint" id="fw-n">'+fwWords(st.txt||'')+' palabras</p>';
  h+='<div class="row"><button class="btn" data-a="fwcheck">Revisar</button><button class="btn ghost" data-a="fwmodel">'+(ui.fw.model?'Ocultar el modelo':'Ver texto modelo')+'</button></div>';
  if(SAMPLE) h+='<button class="btn ghost wide" data-a="fwai"'+(ui.fw.busy?' disabled':'')+' style="margin-top:8px">'+(ui.fw.busy?'Claude está corrigiendo…':'Corregir con Claude')+'</button>';
  h+='</div>';
  if(r){
    h+='<div class="gres '+(r.notes.some(function(x){return x[0]==='bad'})?'a-der':'a-das')+'"><p><b>Revisión automática</b></p>'+r.notes.map(function(x){return '<p class="fb">'+(x[0]==='ok'?'✓ ':x[0]==='near'?'• ':'✗ ')+esc(x[1])+'</p>'}).join('')+
      '<p class="fb">Expresiones clave: '+p.use.map(function(u){return (r.used.indexOf(u)>-1?'✓ ':'○ ')+esc(u)}).join(' · ')+'</p>'+
      '<p class="ghint">La revisión automática no ve todo. Compara con el modelo: estructura, conectores y tono.</p></div>';
  }
  if(ui.fw.ai){var a=ui.fw.ai;
    h+='<div class="gres a-die"><p><b>Corrección de Claude</b>'+(a.level?' · nivel estimado '+esc(a.level):'')+'</p>'+(a.summary?'<p class="fb">'+esc(a.summary)+'</p>':'')+
      (a.comments||[]).map(function(c){return '<p class="fb">✗ <s>'+esc(c.original||'')+'</s> → <b>'+esc(c.fix||'')+'</b><br><span class="exen">'+esc(c.why||'')+'</span></p>'}).join('')+
      (a.corrected?'<p class="trl">Texto corregido</p><p class="trs" style="white-space:pre-wrap">'+esc(a.corrected)+'</p>':'')+'</div>';
  }
  if(ui.fw.err) h+='<p class="note">'+esc(ui.fw.err)+'</p>';
  if(ui.fw.model) h+='<div class="panel"><div class="exrow"><p class="qlabel">Texto modelo</p><button class="icon" data-a="vsay" data-t="'+esc(p.model)+'" aria-label="Escuchar">'+ICON+'</button></div><p class="trs" style="white-space:pre-wrap">'+esc(p.model)+'</p></div>';
  return h;
}
function fwSave(){if(!ui.fw)return;var el=document.getElementById('fw-in');if(el){fwState(ui.fw.id).txt=el.value;save()}}
document.addEventListener('input',function(e){
  if(e.target.id==='fw-in'){var n=document.getElementById('fw-n');if(n)n.textContent=fwWords(e.target.value)+' palabras';clearTimeout(ui.fwT);ui.fwT=setTimeout(fwSave,800)}
  else if(e.target.id==='dc-in'&&ui.dc) ui.dc.ans=e.target.value;
});
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.id==='dc-in'){e.preventDefault();A.dccheck()}});
Object.assign(A,{
  accset:function(d){S.acc=d.v;save();render();speak(d.v==='gb'?'Hello! This is a British voice.':'Hello! This is an American voice.')},
  rateset:function(d){S.rate=d.v;save();render();speak('This is how fast I speak.')},
  dcstart:function(){startDict();render();document.getElementById('main').scrollTop=0},
  dcplay:function(d){dcPlay(d&&d.v==='slow')},
  dccheck:function(){
    var q=ui.dc; if(!q||q.res) return; var el=document.getElementById('dc-in'), v=el?el.value.trim():'';
    if(!v){if(el)nudge(el);return}
    q.ans=v; q.res=checkTrans(v,q.qs[q.i].t); seenMark('dc:'+q.qs[q.i].t); q.score+=q.res.perfect?1:q.res.pct>=0.75?0.5:0; sfx(q.res.perfect);
    S.dict=(S.dict||0)+1; tick(); render();
  },
  dcskip:function(){var q=ui.dc;if(!q||q.res)return;q.res={skip:true,t:toks(q.qs[q.i].t)};seenMark('dc:'+q.qs[q.i].t);render()},
  dcnext:function(){var q=ui.dc;q.i++;q.res=null;q.ans='';render();if(q.i<q.qs.length)setTimeout(function(){dcPlay(false)},300)},
  dcexit:function(){try{speechSynthesis.cancel()}catch(e){};ui.dc=null;render()},
  fwl:function(d){ui.fwl=d.v;render()},
  fwgo:function(d){ui.fw={id:d.v};render();document.getElementById('main').scrollTop=0},
  fwexit:function(){fwSave();ui.fw=null;render()},
  fwmodel:function(){fwSave();ui.fw.model=!ui.fw.model;render()},
  fwcheck:function(){
    var el=document.getElementById('fw-in'), v=el?el.value.trim():'';
    if(!v){if(el)nudge(el);return}
    var p=WPR.find(function(x){return x.id===ui.fw.id}), st=fwState(p.id); st.txt=v;
    ui.fw.res=fwCheck(p,v); if(ui.fw.res.n>=p.min&&!st.done){st.done=today();tick()} save(); render();
  },
  fwai:function(){
    var el=document.getElementById('fw-in'), v=el?el.value.trim():'', p=WPR.find(function(x){return x.id===ui.fw.id});
    if(!SAMPLE||ui.fw.busy) return; if(!v){if(el)nudge(el);return}
    fwState(p.id).txt=v; save(); ui.fw.busy=true; ui.fw.err=''; render();
    var prompt='You are an experienced English teacher for a Spanish-speaking adult (CEFR target level '+p.lv+'). Task given to the learner: "'+p.task+'" (text type: '+p.k+', '+p.min+'-'+p.max+' words'+(p.formal?', formal register':'')+').\n'+
      'Learner text:\n"""\n'+v.slice(0,4000)+'\n"""\nCorrect it. Answer with JSON only: {"level": "the CEFR level the text shows", "summary": "2-3 sentences in Spanish: strengths and the most important thing to improve", '+
      '"comments": [{"original": "a short wrong or unnatural fragment, copied exactly", "fix": "the corrected fragment", "why": "a short explanation in Spanish"}] (at most 8, most important first), "corrected": "the full text, corrected and made natural, keeping the learner’s ideas"}.';
    SAMPLE.json(prompt,{modelTier:'quick',cache:false}).then(function(j){
      if(!j||typeof j.corrected!=='string') throw {code:'invalid_json'};
      ui.fw.busy=false; ui.fw.ai={level:String(j.level||''),summary:String(j.summary||''),corrected:j.corrected,comments:Array.isArray(j.comments)?j.comments.slice(0,8):[]};
      var st=fwState(p.id); if(!st.done){st.done=today();tick()} save(); render();
    }).catch(function(e){
      ui.fw.busy=false; if(e&&e.code==='not_granted') SAMPLE=null;
      ui.fw.err=e&&e.code==='rate_limited'?'Claude está ocupado. Inténtalo en un rato.':'Claude no pudo corregir esta vez. Usa la revisión automática y el modelo.'; render();
    });
  }
});
// ---- Partial progress: what is on its way to a level goal, so practice shows right away ----
// The mastery rules stay the same. "En camino" = a word right on 1 day, a verb with 1 or 2 right answers in a row,
// a rule practice tried but under 8/10. The bar shows mastered items solid and partial credit lighter.
function goalPart(lv,g){
  g.forEach(function(x){
    var prog=0, part=0;
    if(x.go==='write') allWords().forEach(function(w){if(wLevel(w)!==lv||isMastered(w.id))return;var k=S.know&&S.know[w.id];if(k&&k.pd&&k.pd.length){prog++;part+=k.pd.length/MASTER_DAYS}});
    else if(x.go==='verbs') VERBS.forEach(function(v){var b=vbox(v);if(vLevel(v)===lv&&b>0&&b<3){prog++;part+=b/3}});
    else if(x.go==='rules') rpUnits(lv).forEach(function(k){var b=rpBest(k)||0;if(DRILLS[k].extra&&S.lvDone&&S.lvDone[lv])return;if(b>0&&b<RPASS){prog++;part+=b/RPASS}});
    x.prog=prog; x.part=part;
  });
  return g;
}
function gBar(x,cls){
  var a=Math.min(1,x.have/x.need), b=Math.max(0,Math.min(1,(x.have+(x.part||0))/x.need)-a);
  return '<span class="'+cls+'"><i style="width:'+Math.round(a*100)+'%"></i><i class="pt" style="width:'+Math.round(b*100)+'%"></i></span>';
}
function gProg(x){return x.prog&&x.have<x.need?x.prog+' en camino':''}
var GHINT={
  write:'Una palabra queda dominada cuando la escribes bien en '+MASTER_DAYS+' días distintos (Practicar → Escribir la palabra). Las que van en camino ya están bien en 1 día: repásalas mañana.',
  verbs:'Un verbo queda dominado con 3 aciertos seguidos. Los que van en camino ya tienen 1 o 2; un error los devuelve a 0.',
  rules:'Una práctica se aprueba con '+RPASS+' de 10. Las que van en camino ya tienen un intento: repítelas para subir tu mejor puntaje.'
};
// On the done screen of verbs, rule practice and Write the word: how this level's goal moved
function lvExNow(){
  var t=ui.tab, q;
  if(t==='verbs'&&ui.vq&&!ui.vq.learn) return [ui.vq,'verbs'];
  if(t==='rules'&&ui.dr) return [ui.dr,'rules'];
  if(t==='quiz'&&(q=ui.quiz)&&q.qs&&q.qs[0]&&q.qs[0].mode==='write') return [q,'write'];
  return null;
}
function lvGoal(go){var lv=curLevel();if(!lv)return null;var x=pathGoals(lv).find(function(y){return y.go===go});return x?{lv:lv,x:x}:null}
function lvGain(m){
  var e=lvExNow(); if(!e) return;
  var d=m.querySelector('.done'), r=lvGoal(e[1]); if(!r) return;
  var x=r.x, sn=ui.lvSnap;
  if(!d){if(!sn||sn.o!==e[0]) ui.lvSnap={o:e[0],have:x.have,prog:x.prog,pts:x.have+x.part};return}
  var dh=sn&&sn.o===e[0]?x.have-sn.have:0, dp=sn&&sn.o===e[0]?x.prog-sn.prog:0, moved=sn&&sn.o===e[0]&&x.have+x.part>sn.pts+0.001;
  var nm={write:'Palabras',verbs:'Verbos',rules:'Reglas'}[e[1]], un={write:' dominadas',verbs:' dominados',rules:' aprobadas'}[e[1]], u1={write:' dominada',verbs:' dominado',rules:' aprobada'}[e[1]];
  var ch=[]; if(dh>0) ch.push('+'+dh+(dh===1?u1:un)); if(dp>0) ch.push('+'+dp+' en camino');
  var b=document.createElement('div'); b.className='lvgain';
  b.innerHTML='<div class="lgh"><b>Tu nivel '+r.lv+' · '+nm+'</b>'+(ch.length?'<span class="lgd">'+ch.join(' · ')+'</span>':moved?'<span class="lgd">Avanzaste</span>':'')+'</div>'+
    '<div class="lgn">'+Math.min(x.have,x.need)+'/'+x.need+un+(gProg(x)?' · '+gProg(x):'')+'</div>'+gBar(x,'prog two')+
    '<p class="sub">'+GHINT[e[1]]+(e[1]==='verbs'&&!vCounts('past')?' En '+r.lv+' solo cuenta el presente.':'')+'</p>';
  var f=d.querySelector('.btn'); if(f) f.parentNode.insertBefore(b,f); else d.appendChild(b);
}
// Home "Tu nivel": rule practices passed at other levels count for those levels, not the current one.
// Show them under the row so they don't look lost (e.g. A1 rules passed while the path is at B1).
var lvRow0=lvRow;
lvRow=function(){
  var h=lvRow0(), cur=curLevel(); if(!h||!cur) return h;
  var by=[]; LV.forEach(function(lv){if(lv===cur)return;var n=rpUnits(lv).filter(rpPassed).length;if(n)by.push(lv+': '+n)});
  if(!by.length) return h;
  return h+'<p class="sub lvox">Reglas aprobadas en otros niveles · '+by.join(' · ')+'. Cuentan para esos niveles; aquí solo suman las de '+cur+'.</p>';
};
var SB_CFG={"url":"https://xyprmvlgjfdvuwjgmutu.supabase.co","anonKey":"sb_publishable_K_Z1oV_FomxXzzc5YjbuiA_ZDvbsHvk","lib":"/app/vendor/supabase-2.117.2.js"};
// ---- Web: free account and progress sync with Supabase (replaces the Claude account sync) ----
// Inserted by tools/build.js into app.js. SB_CFG comes from tools/supabase.json; when it is empty the app
// keeps progress on the device only, as before. The Supabase library loads only for people who sign in.
var SB=null, SB_LINK='wordhoard-cloud-user', SB_AUTH='wordhoard-auth';
if(LANG==='es') Object.assign(ES,{
  '<h3 class="rt" style="margin:18px 0 4px">Backup</h3>':'<h3 class="rt" style="margin:18px 0 4px">Copia de seguridad</h3>',
  'Saved only on this device. Create a free account to keep your progress on all your devices.':'Guardado solo en este dispositivo. Crea una cuenta gratis para conservar tu progreso en todos tus dispositivos.',
  'Your email':'Tu email',
  'Send me a sign-in link':'Envíame un enlace para entrar',
  'No password needed. We email you a link and a code.':'Sin contraseña. Te enviamos por email un enlace y un código.',
  'Check your email: ':'Revisa tu email: ',
  '. Open the link on this device, or type the code from the email here.':'. Abre el enlace en este dispositivo o escribe aquí el código del email.',
  'Code from the email':'Código del email',
  'Sign in':'Entrar',
  'Use another email':'Usar otro email',
  'Sending…':'Enviando…',
  'Type a valid email.':'Escribe un email válido.',
  'Type the code from the email.':'Escribe el código del email.',
  'The email could not be sent. Try again in a minute.':'No se pudo enviar el email. Inténtalo de nuevo en un minuto.',
  'That code is wrong or has expired. Ask for a new email.':'Ese código es incorrecto o ha caducado. Pide un email nuevo.',
  'Could not connect. Check your internet and try again.':'No se pudo conectar. Revisa tu internet e inténtalo de nuevo.',
  'Connecting to your account…':'Conectando con tu cuenta…',
  'Synced with your account ':'Sincronizado con tu cuenta ',
  '. Sign in with the same email on another device and your progress follows you.':'. Entra con el mismo email en otro dispositivo y tu progreso te acompaña.',
  'No connection right now. Your progress is saved on this device and syncs when you are back online.':'Sin conexión ahora mismo. Tu progreso está guardado en este dispositivo y se sincroniza cuando vuelvas a tener internet.',
  'Your progress is too large to sync. Export a backup file instead.':'Tu progreso es demasiado grande para sincronizarlo. Exporta un archivo de copia.',
  'Sign out':'Cerrar sesión',
  'Delete account':'Borrar cuenta',
  'Your account already has progress':'Tu cuenta ya tiene progreso',
  'The account was last saved on ':'La cuenta se guardó por última vez el ',
  '. Which progress do you want to keep? The other one is replaced.':'. ¿Qué progreso quieres conservar? El otro se reemplaza.',
  'Keep the account progress':'Conservar el de la cuenta',
  'Keep this device':'Conservar el de este dispositivo',
  'Delete your account?':'¿Borrar tu cuenta?',
  'Your account and the progress saved in it are deleted for good. The progress on this device stays.':'Tu cuenta y el progreso guardado en ella se borran para siempre. El progreso de este dispositivo se queda.',
  'Cancel':'Cancelar',
  'Delete':'Borrar',
  'Account deleted.':'Cuenta borrada.',
  'The account could not be deleted. Try again later.':'No se pudo borrar la cuenta. Inténtalo más tarde.',
  'Signed out. Your progress stays on this device.':'Sesión cerrada. Tu progreso se queda en este dispositivo.'
});
function sbLib(){
  if(window.supabase&&supabase.createClient) return Promise.resolve();
  return new Promise(function(ok,no){var s=document.createElement('script');s.src=SB_CFG.lib;s.onload=ok;s.onerror=no;document.head.appendChild(s)});
}
function sbClient(){
  if(SB) return Promise.resolve(SB);
  return sbLib().then(function(){
    SB=supabase.createClient(SB_CFG.url,SB_CFG.anonKey,{auth:{flowType:'implicit',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:SB_AUTH}});
    // Supabase asks not to call it from inside this callback, so start the sync on the next tick.
    SB.auth.onAuthStateChange(function(ev,session){
      var u=session&&session.user;
      setTimeout(function(){
        if(u&&u.id!==CLOUD.uid) cloudStart(u);
        else if(!u&&CLOUD.uid){CLOUD.uid=null;CLOUD.db=null;CLOUD.state='off';cloudShow()}
      },0);
    });
    return SB;
  });
}
// Progress worth protecting: a placement result alone counts, so signing in never silently replaces it with an empty account
function hasProgress(o){return !!o&&(!!o.place||['know','days','progress','verbs','conv','read','lvDone','fw'].some(function(k){return o[k]&&Object.keys(o[k]).length>0}))}
// A saved Supabase session (or a sign-in link just opened) means the person is signed in, even before the session finishes loading
function sbSignedIn(){try{return !!localStorage.getItem(SB_AUTH)||/access_token=/.test(location.hash)}catch(e){return false}}
function cloudShow(){if((ui.tab==='prog'||ui.tab==='today')&&!ui.pl)render();else stats()}
function cloudFree(){return !ui.cv&&!ui.tr&&!ui.vq&&!ui.quiz&&!ui.rd&&!ui.pl&&!ui.session}
function cloudRow(){return SB.from('progress_en').select('data,saved_at').eq('user_id',CLOUD.uid).maybeSingle().then(function(r){if(r.error)throw r.error;return r.data})}
// Taking the account's progress keeps this device's placement result when the account has none, and saves it back to the account
function cloudTake(row){var d=JSON.parse(JSON.stringify(row.data)),keep=!d.place&&S.place;if(keep)d.place=S.place;adopt(d);S.savedAt=row.saved_at;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(keep)save();if(cloudFree())render();else stats()}
function cloudStart(u){
  CLOUD.uid=u.id;CLOUD.email=u.email||'';CLOUD.db=SB;CLOUD.state='sync';ui.clSent=null;ui.clErr='';cloudShow();
  var linked=null;try{linked=localStorage.getItem(SB_LINK)}catch(e){}
  cloudRow().then(function(row){
    if(CLOUD.uid!==u.id) return;
    if(row&&row.data){
      if(!hasProgress(S)||(linked===u.id&&row.saved_at>(S.savedAt||0))){cloudLink();CLOUD.state='on';CLOUD.at=Date.now();cloudTake(row);return}
      if(linked!==u.id&&row.saved_at!==S.savedAt&&hasProgress(row.data)){CLOUD.state='pick';ui.clPick=row;ui.tab=ui.msub='prog';ui.pl=null;render();return}
    }
    cloudLink();cloudPush();
  },function(){CLOUD.state='err';cloudShow()});
}
function cloudLink(){try{localStorage.setItem(SB_LINK,CLOUD.uid)}catch(e){}}
function cloudPush(){
  if(!SB||!CLOUD.uid||CLOUD.state==='pick') return;
  if(CLOUD.busy){CLOUD.again=true;return}
  CLOUD.busy=true;clearTimeout(CLOUD.timer);
  var at=S.savedAt||Date.now();
  SB.from('progress_en').upsert({user_id:CLOUD.uid,data:S,saved_at:at,updated_at:new Date().toISOString()}).then(function(r){
    if(r.error) throw r.error;
    CLOUD.state='on';CLOUD.at=Date.now();
  }).catch(function(e){CLOUD.state=e&&/check constraint|too large/i.test(e.message||'')?'full':'err'}).then(function(){
    CLOUD.busy=false;if(CLOUD.again){CLOUD.again=false;cloudPush()}if(ui.tab==='prog'&&!ui.pl)render();
  });
}
// Coming back to the app: take newer progress from another device. Leaving it: save right away.
function cloudPull(){
  if(!SB||!CLOUD.uid||CLOUD.state==='pick'||CLOUD.busy) return;
  cloudRow().then(function(row){
    if(row&&row.data&&row.saved_at>(S.savedAt||0)){CLOUD.state='on';CLOUD.at=Date.now();cloudTake(row)}
    else if(CLOUD.state==='err') cloudPush();
  },function(){});
}
function cloudInit(){
  if(!SB_CFG.url||!SB_CFG.anonKey) return;
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')cloudPull();else if(CLOUD.timer&&CLOUD.state!=='pick')cloudPush()});
  addEventListener('online',function(){if(CLOUD.uid)cloudPull()});
  document.addEventListener('input',function(e){if(e.target.id==='cl-email')ui.clEmail=e.target.value;else if(e.target.id==='cl-code')ui.clCode=e.target.value});
  document.addEventListener('keydown',function(e){if(e.key==='Enter'&&/^cl-(email|code)$/.test(e.target.id)){e.preventDefault();A[e.target.id==='cl-email'?'clsend':'clcode']()}});
  var stored=false;try{stored=!!localStorage.getItem(SB_AUTH)}catch(e){}
  var back=/access_token=|error_description=/.test(location.hash);
  if(stored||back) sbClient().catch(function(){CLOUD.state='err';cloudShow()});
}
function cloudStatus(){
  var d=CLOUD.at?new Date(CLOUD.at).toLocaleTimeString(LANG==='es'?'es':'en',{hour:'2-digit',minute:'2-digit'}):'';
  return {sync:tl('Connecting to your account…'),on:'☁ '+tl('Synced with your account ')+CLOUD.email+(d?' ('+d+')':'')+tl('. Sign in with the same email on another device and your progress follows you.'),err:tl('No connection right now. Your progress is saved on this device and syncs when you are back online.'),full:tl('Your progress is too large to sync. Export a backup file instead.')}[CLOUD.state]||'';
}
function vBackup(){
  var on=SB_CFG.url&&SB_CFG.anonKey, h=tl('<h3 class="rt" style="margin:18px 0 4px">Backup</h3>');
  if(!on) h+='<p class="sub" style="margin-bottom:8px">'+tl('Saved only in this browser.')+'</p>';
  else if(CLOUD.state==='pick'&&ui.clPick){
    h+='<div class="gres a-die" style="margin:6px 0 10px"><p><b>'+tl('Your account already has progress')+'</b></p><p class="sub" style="margin:0">'+tl('The account was last saved on ')+esc(new Date(ui.clPick.saved_at).toLocaleString(LANG==='es'?'es':'en',{dateStyle:'medium',timeStyle:'short'}))+tl('. Which progress do you want to keep? The other one is replaced.')+'</p><div class="row"><button class="btn" data-a="clpick" data-v="cloud">'+tl('Keep the account progress')+'</button><button class="btn ghost" data-a="clpick" data-v="local">'+tl('Keep this device')+'</button></div></div>';
  }else if(CLOUD.uid){
    h+='<p class="sub" style="margin-bottom:8px">'+esc(cloudStatus())+'</p>';
    if(ui.clDel) h+='<div class="gres a-die" style="margin:6px 0 10px"><p><b>'+tl('Delete your account?')+'</b></p><p class="sub" style="margin:0">'+tl('Your account and the progress saved in it are deleted for good. The progress on this device stays.')+'</p><div class="row"><button class="btn ghost" data-a="cldel" data-v="no">'+tl('Cancel')+'</button><button class="btn" data-a="cldel" data-v="yes">'+tl('Delete')+'</button></div></div>';
    else h+='<div class="row" style="margin-bottom:8px"><button class="btn ghost" data-a="clout">'+tl('Sign out')+'</button><button class="btn ghost" data-a="cldel" data-v="ask">'+tl('Delete account')+'</button></div>';
  }else if(CLOUD.state==='sync'){
    h+='<p class="sub" style="margin-bottom:8px">'+tl('Connecting to your account…')+'</p>';
  }else{
    h+='<p class="sub" style="margin-bottom:8px">'+tl('Saved only on this device. Create a free account to keep your progress on all your devices.')+'</p><div class="form" style="margin-bottom:10px">';
    if(ui.clSent) h+='<p class="sub" style="margin:0 0 8px">'+tl('Check your email: ')+'<b>'+esc(ui.clSent)+'</b>'+tl('. Open the link on this device, or type the code from the email here.')+'</p><input id="cl-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="'+tl('Code from the email')+'" aria-label="'+tl('Code from the email')+'" value="'+esc(ui.clCode||'')+'"><div class="row"><button class="btn" data-a="clcode">'+tl('Sign in')+'</button><button class="btn ghost" data-a="clsend" data-v="again">'+tl('Use another email')+'</button></div>';
    else h+='<input id="cl-email" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="'+tl('Your email')+'" aria-label="'+tl('Your email')+'" value="'+esc(ui.clEmail||'')+'"><div class="row"><button class="btn"'+(ui.clBusy?' disabled':'')+' data-a="clsend">'+(ui.clBusy?tl('Sending…'):tl('Send me a sign-in link'))+'</button></div><p class="sub" style="margin:4px 0 0">'+tl('No password needed. We email you a link and a code.')+'</p>';
    h+='</div>';
  }
  if(ui.clErr) h+='<p class="note">'+esc(ui.clErr)+'</p>';
  h+=tl('<div class="row"><button class="btn ghost" data-a="bkexp">Export file</button><button class="btn ghost" data-a="bkimp">Import file</button></div><input type="file" id="bk-file" accept=".json,application/json" hidden>');
  if(ui.bkMsg) h+='<p class="note">'+esc(ui.bkMsg)+'</p>';
  if(ui.bkPending) h+=tl('<div class="gres a-die" style="margin-top:10px"><p><b>Replace your progress?</b></p><p class="sub" style="margin:0">This backup is from ')+esc(ui.bkPending.when)+tl('. Your current progress in this browser will be replaced.</p><div class="row"><button class="btn ghost" data-a="bkno">Cancel</button><button class="btn" data-a="bkyes">Replace</button></div></div>');
  return h;
}
function clFail(msg){return function(){ui.clBusy=false;ui.clErr=msg;render()}}
Object.assign(A,{
  clsend:function(d){
    ui.clErr='';
    if(d&&d.v==='again'){ui.clSent=null;ui.clCode='';render();return}
    var el=document.getElementById('cl-email'), em=((el&&el.value)||ui.clEmail||'').trim().toLowerCase();
    ui.clEmail=em;
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)){ui.clErr=tl('Type a valid email.');render();return}
    ui.clBusy=true;render();
    sbClient().then(function(sb){
      return sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:location.origin+location.pathname}}).then(function(r){
        if(r.error) throw r.error;
        ui.clBusy=false;ui.clSent=em;ui.clCode='';render();var c=document.getElementById('cl-code');if(c)c.focus();
      }).catch(clFail(tl('The email could not be sent. Try again in a minute.')));
    },clFail(tl('Could not connect. Check your internet and try again.')));
  },
  clcode:function(){
    var el=document.getElementById('cl-code'), code=((el&&el.value)||ui.clCode||'').replace(/\s/g,'');
    ui.clErr='';
    if(!/^\d{6,10}$/.test(code)){ui.clErr=tl('Type the code from the email.');render();return}
    sbClient().then(function(sb){
      return sb.auth.verifyOtp({email:ui.clSent,token:code,type:'email'}).then(function(r){if(r.error)throw r.error});
    }).catch(clFail(tl('That code is wrong or has expired. Ask for a new email.')));
  },
  clpick:function(d){
    var row=ui.clPick;ui.clPick=null;cloudLink();
    if(d.v==='cloud'&&row){CLOUD.state='on';CLOUD.at=Date.now();cloudTake(row)}
    else{CLOUD.state='sync';save();cloudPush();render()}
  },
  clout:function(){
    if(CLOUD.timer) cloudPush();
    SB.auth.signOut().catch(function(){}).then(function(){CLOUD.uid=null;CLOUD.db=null;CLOUD.state='off';ui.bkMsg=tl('Signed out. Your progress stays on this device.');render()});
  },
  cldel:function(d){
    if(d.v!=='yes'){ui.clDel=d.v==='ask';render();return}
    ui.clDel=false;
    SB.from('progress_en').delete().eq('user_id',CLOUD.uid).then(function(r){
      if(r.error) throw r.error;
      try{localStorage.removeItem(SB_LINK)}catch(e){}
      return SB.auth.signOut({scope:'local'}).catch(function(){}).then(function(){CLOUD.uid=null;CLOUD.db=null;CLOUD.state='off';ui.bkMsg=tl('Account deleted.');render()});
    }).catch(function(){ui.bkMsg=tl('The account could not be deleted. Try again later.');render()});
  }
});

Object.assign(ES,{'Delete account':'Borrar progreso de la nube','Delete your account?':'¿Borrar tu progreso de la nube?','Your account and the progress saved in it are deleted for good. The progress on this device stays.':'Se borra para siempre el progreso de inglés guardado en tu cuenta. El de este dispositivo se queda y tu cuenta sigue existiendo.','Account deleted.':'Progreso de la nube borrado.','The account could not be deleted. Try again later.':'No se pudo borrar. Inténtalo más tarde.'});

cloudInit();
retCheck();
render();
})();

if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
