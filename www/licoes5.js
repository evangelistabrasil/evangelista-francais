// Evangelista Français — conteúdo original, nível B1, lições 41–50
// Formato: dlg = [personagem, francês, português, espanhol]
//          voc = [francês, português, espanhol]
//          ex  = [frase com ___, resposta, [opções]]
window.LICOES = window.LICOES || [];
window.LICOES.push(
{
  id: 41, fr: "Un voyage raté", pt: "Mais-que-perfeito", es: "Pluscuamperfecto",
  dlg: [
    ["Inès", "Alors, tes vacances en Grèce, c'était bien ?", "E aí, suas férias na Grécia foram boas?", "¿Qué tal tus vacaciones en Grecia?"],
    ["Tom", "Une catastrophe ! Quand je suis arrivé à l'aéroport, l'avion était déjà parti.", "Uma catástrofe! Quando cheguei ao aeroporto, o avião já tinha partido.", "¡Un desastre! Cuando llegué al aeropuerto, el avión ya había salido."],
    ["Inès", "Quoi ? Tu t'étais trompé d'heure ?", "O quê? Você tinha se enganado de horário?", "¿Qué? ¿Te habías equivocado de hora?"],
    ["Tom", "Non, la compagnie avait changé l'horaire, mais je n'avais pas lu l'e-mail.", "Não, a companhia tinha mudado o horário, mas eu não tinha lido o e-mail.", "No, la compañía había cambiado el horario, pero yo no había leído el correo."],
    ["Inès", "Oh là là… Et qu'est-ce que tu as fait ?", "Nossa… E o que você fez?", "Madre mía… ¿Y qué hiciste?"],
    ["Tom", "J'ai pris le vol suivant, mais ils avaient perdu ma valise !", "Peguei o voo seguinte, mas eles tinham perdido minha mala!", "Cogí el siguiente vuelo, ¡pero habían perdido mi maleta!"],
    ["Inès", "Et l'hôtel ? Tu l'avais réservé à l'avance, j'espère.", "E o hotel? Você tinha reservado com antecedência, espero.", "¿Y el hotel? Lo habías reservado con antelación, espero."],
    ["Tom", "Oui, heureusement ! Finalement, le reste du séjour s'est très bien passé.", "Sim, felizmente! No fim, o resto da estadia correu muito bem.", "¡Sí, por suerte! Al final, el resto de la estancia fue muy bien."]
  ],
  voc: [
    ["rater / manquer", "perder (o trem, o voo)", "perder (el tren, el vuelo)"],
    ["déjà", "já", "ya"],
    ["se tromper de", "enganar-se de / errar", "equivocarse de"],
    ["l'horaire", "o horário", "el horario"],
    ["la compagnie aérienne", "a companhia aérea", "la compañía aérea"],
    ["le vol suivant", "o voo seguinte", "el siguiente vuelo"],
    ["la valise", "a mala", "la maleta"],
    ["à l'avance", "com antecedência", "con antelación"],
    ["heureusement", "felizmente", "por suerte / afortunadamente"],
    ["malheureusement", "infelizmente", "desgraciadamente"],
    ["le séjour", "a estadia", "la estancia"],
    ["finalement", "no fim / finalmente", "al final / finalmente"]
  ],
  gram: {
    pt: "<b>Plus-que-parfait (mais-que-perfeito)</b><br>Uma ação que aconteceu <b>antes</b> de outra ação no passado (“eu tinha feito”).<br><br><b>Formação:</b> <i>avoir</i> ou <i>être</i> no <b>imparfait</b> + particípio:<br>j'<b>avais</b> lu · tu <b>avais</b> lu · il <b>avait</b> lu · nous <b>avions</b> lu · vous <b>aviez</b> lu · ils <b>avaient</b> lu<br>j'<b>étais</b> parti(e) · elle <b>était</b> partie · ils <b>étaient</b> partis<br><br><b>Linha do tempo:</b><br><i>L'avion <b>était parti</b></i> (1º) → <i>quand je <b>suis arrivé</b></i> (2º)<br><br>As mesmas regras do passé composé valem aqui: verbos de movimento e pronominais usam <i>être</i> e concordam: <i>Elle s'était trompée.</i>",
    es: "<b>Plus-que-parfait (pluscuamperfecto)</b><br>Una acción que ocurrió <b>antes</b> de otra acción en el pasado (“había hecho”).<br><br><b>Formación:</b> <i>avoir</i> o <i>être</i> en <b>imparfait</b> + participio:<br>j'<b>avais</b> lu · tu <b>avais</b> lu · il <b>avait</b> lu · nous <b>avions</b> lu · vous <b>aviez</b> lu · ils <b>avaient</b> lu<br>j'<b>étais</b> parti(e) · elle <b>était</b> partie · ils <b>étaient</b> partis<br><br><b>Línea del tiempo:</b><br><i>L'avion <b>était parti</b></i> (1º) → <i>quand je <b>suis arrivé</b></i> (2º)<br><br>Las mismas reglas del passé composé valen aquí: los verbos de movimiento y pronominales usan <i>être</i> y concuerdan: <i>Elle s'était trompée.</i>"
  },
  ex: [
    ["Quand je suis arrivé, le film ___ déjà commencé.", "avait", ["avait", "a", "était"]],
    ["Elle était triste parce qu'elle ___ perdu son sac.", "avait", ["avait", "était", "a"]],
    ["Nous ___ partis avant la pluie.", "étions", ["étions", "avions", "sommes"]],
    ["Il n'avait pas ___ l'e-mail.", "lu", ["lu", "lire", "lisait"]]
  ]
},
{
  id: 42, fr: "Il faut que tu viennes !", pt: "O subjuntivo (obrigação)", es: "El subjuntivo (obligación)",
  dlg: [
    ["Agathe", "Bienvenue dans la colocation ! Il faut que je t'explique les règles.", "Bem-vindo à república! Preciso te explicar as regras.", "¡Bienvenido al piso compartido! Tengo que explicarte las normas."],
    ["Samir", "D'accord, je t'écoute.", "Certo, estou ouvindo.", "Vale, te escucho."],
    ["Agathe", "D'abord, il faut que chacun fasse la vaisselle après le repas.", "Primeiro, é preciso que cada um lave a louça depois da refeição.", "Primero, hace falta que cada uno friegue los platos después de comer."],
    ["Samir", "Normal. Et pour le ménage ?", "Normal. E a faxina?", "Normal. ¿Y la limpieza?"],
    ["Agathe", "On fait un planning. Cette semaine, il faut que tu nettoies la salle de bains.", "A gente faz uma escala. Esta semana, você tem que limpar o banheiro.", "Hacemos un turno. Esta semana tienes que limpiar el baño."],
    ["Samir", "Pas de problème. Il y a d'autres choses que je dois savoir ?", "Sem problema. Tem mais alguma coisa que eu preciso saber?", "Sin problema. ¿Hay algo más que deba saber?"],
    ["Agathe", "Oui : il ne faut pas que tu mettes la musique trop fort après 22 heures.", "Sim: você não pode colocar música alta depois das 22h.", "Sí: no puedes poner la música muy alta después de las 22:00."],
    ["Samir", "Promis ! Et il faut qu'on soit tous là le vendredi soir pour la soirée pizza ?", "Prometido! E é preciso que todos estejamos aqui na sexta à noite para a noite da pizza?", "¡Prometido! ¿Y hace falta que estemos todos el viernes por la noche para la noche de pizza?"]
  ],
  voc: [
    ["la colocation", "o apartamento compartilhado / república", "el piso compartido"],
    ["le / la colocataire", "o(a) colega de apartamento", "el / la compañero(a) de piso"],
    ["la règle", "a regra", "la norma / la regla"],
    ["faire la vaisselle", "lavar a louça", "fregar los platos"],
    ["faire le ménage", "fazer a faxina", "hacer la limpieza"],
    ["nettoyer", "limpar", "limpiar"],
    ["les tâches ménagères", "as tarefas domésticas", "las tareas domésticas"],
    ["le planning", "a escala / o cronograma", "el turno / el calendario"],
    ["chacun / chacune", "cada um / cada uma", "cada uno / cada una"],
    ["trop fort", "alto demais (volume)", "demasiado alto"],
    ["il faut que + subj.", "é preciso que", "hace falta que / es necesario que"],
    ["la soirée", "a noite / a festinha", "la velada / la fiesta"]
  ],
  gram: {
    pt: "<b>O subjuntivo presente (subjonctif)</b><br>Depois de <i>il faut que</i> (é preciso que), o verbo vai para o subjuntivo — como em português!<br><br><b>Formação:</b> pegue o <i>ils</i> do presente, tire <i>-ent</i>, coloque: <b>-e, -es, -e, -ions, -iez, -ent</b><br>ils parl<s>ent</s> → que je parl<b>e</b>, que tu parl<b>es</b>, qu'il parl<b>e</b>, que nous parl<b>ions</b>, que vous parl<b>iez</b>, qu'ils parl<b>ent</b><br>ils nettoi<s>ent</s> → que tu nettoi<b>es</b> · ils mett<s>ent</s> → que tu mett<b>es</b><br><br><b>Irregulares essenciais:</b><br>être → que je <b>sois</b>, qu'on <b>soit</b>, que nous <b>soyons</b> · avoir → que j'<b>aie</b>, qu'il <b>ait</b><br>faire → que je <b>fasse</b> · aller → que j'<b>aille</b> · pouvoir → que je <b>puisse</b> · savoir → que je <b>sache</b> · venir → que je <b>vienne</b><br><br><b>Il ne faut pas que</b> = é proibido / não se pode.",
    es: "<b>El subjuntivo presente (subjonctif)</b><br>Después de <i>il faut que</i> (hace falta que), el verbo va en subjuntivo — ¡como en español!<br><br><b>Formación:</b> toma el <i>ils</i> del presente, quita <i>-ent</i>, añade: <b>-e, -es, -e, -ions, -iez, -ent</b><br>ils parl<s>ent</s> → que je parl<b>e</b>, que tu parl<b>es</b>, qu'il parl<b>e</b>, que nous parl<b>ions</b>, que vous parl<b>iez</b>, qu'ils parl<b>ent</b><br>ils nettoi<s>ent</s> → que tu nettoi<b>es</b> · ils mett<s>ent</s> → que tu mett<b>es</b><br><br><b>Irregulares esenciales:</b><br>être → que je <b>sois</b>, qu'on <b>soit</b>, que nous <b>soyons</b> · avoir → que j'<b>aie</b>, qu'il <b>ait</b><br>faire → que je <b>fasse</b> · aller → que j'<b>aille</b> · pouvoir → que je <b>puisse</b> · savoir → que je <b>sache</b> · venir → que je <b>vienne</b><br><br><b>Il ne faut pas que</b> = está prohibido / no se puede."
  },
  ex: [
    ["Il faut que tu ___ tes devoirs.", "fasses", ["fasses", "fais", "feras"]],
    ["Il faut que nous ___ à l'heure.", "soyons", ["soyons", "sommes", "serons"]],
    ["Il faut qu'elle ___ chez le médecin.", "aille", ["aille", "va", "allait"]],
    ["Il faut que vous ___ la cuisine.", "nettoyiez", ["nettoyiez", "nettoyez", "nettoyer"]]
  ]
},
{
  id: 43, fr: "Je suis content que tu sois là", pt: "Subjuntivo: sentimentos e vontade", es: "Subjuntivo: sentimientos y voluntad",
  dlg: [
    ["Maman", "Ma chérie, je suis tellement contente que tu sois venue pour mon anniversaire !", "Minha querida, estou tão feliz que você tenha vindo para o meu aniversário!", "¡Cariño, estoy tan contenta de que hayas venido a mi cumpleaños!"],
    ["Léa", "Je n'allais pas rater ça ! Mais je regrette que Paul ne puisse pas venir.", "Eu não ia perder isso! Mas lamento que o Paul não possa vir.", "¡No me lo iba a perder! Pero siento que Paul no pueda venir."],
    ["Maman", "Il travaille trop. Je voudrais qu'il prenne un peu de vacances.", "Ele trabalha demais. Eu queria que ele tirasse umas férias.", "Trabaja demasiado. Me gustaría que se tomara unas vacaciones."],
    ["Léa", "Moi aussi. J'ai peur qu'il soit très fatigué.", "Eu também. Tenho medo de que ele esteja muito cansado.", "Yo también. Me da miedo que esté muy cansado."],
    ["Maman", "Et toi, ça va avec ton nouveau travail ?", "E você, está tudo bem com o novo trabalho?", "¿Y tú, qué tal con tu nuevo trabajo?"],
    ["Léa", "Oui, mais mon chef veut que je fasse des heures supplémentaires.", "Sim, mas meu chefe quer que eu faça horas extras.", "Sí, pero mi jefe quiere que haga horas extra."],
    ["Maman", "Il est important que tu te reposes aussi, hein !", "É importante que você descanse também, hein!", "¡Es importante que descanses también, eh!"],
    ["Léa", "Promis, maman. Allez, souffle tes bougies avant que le gâteau fonde !", "Prometo, mãe. Vamos, sopre as velas antes que o bolo derreta!", "Prometido, mamá. ¡Venga, sopla las velas antes de que se derrita la tarta!"]
  ],
  voc: [
    ["être content(e) que", "ficar feliz que", "alegrarse de que"],
    ["regretter que", "lamentar que", "sentir / lamentar que"],
    ["avoir peur que", "ter medo de que", "tener miedo de que"],
    ["vouloir que", "querer que", "querer que"],
    ["souhaiter que", "desejar que", "desear que"],
    ["il est important que", "é importante que", "es importante que"],
    ["avant que", "antes que", "antes de que"],
    ["les heures supplémentaires", "as horas extras", "las horas extra"],
    ["c'est dommage que", "é uma pena que", "es una pena que"],
    ["souffler les bougies", "soprar as velas", "soplar las velas"],
    ["fondre", "derreter", "derretirse"],
    ["tellement", "tão / tanto", "tan / tanto"]
  ],
  gram: {
    pt: "<b>Quando usar o subjuntivo</b><br>Depois de expressões de <b>vontade, sentimento, dúvida e necessidade</b> + <i>que</i>:<br>• Vontade: <i>je veux que, je voudrais que, je souhaite que</i><br>• Sentimento: <i>je suis content que, je regrette que, j'ai peur que, c'est dommage que</i><br>• Necessidade: <i>il faut que, il est important que</i><br>• Conjunções: <i>avant que, pour que, bien que</i><br><br><b>Atenção:</b> só usamos <i>que</i> + subjuntivo quando os <b>sujeitos são diferentes</b>:<br><i>Je veux <b>partir</b>.</i> (eu quero, eu parto → infinitivo)<br><i>Je veux <b>qu'il parte</b>.</i> (eu quero, ele parte → subjuntivo)<br><br><b>Não</b> se usa subjuntivo depois de <i>je pense que, je crois que, je sais que</i> (afirmativos).",
    es: "<b>Cuándo usar el subjuntivo</b><br>Después de expresiones de <b>voluntad, sentimiento, duda y necesidad</b> + <i>que</i>:<br>• Voluntad: <i>je veux que, je voudrais que, je souhaite que</i><br>• Sentimiento: <i>je suis content que, je regrette que, j'ai peur que, c'est dommage que</i><br>• Necesidad: <i>il faut que, il est important que</i><br>• Conjunciones: <i>avant que, pour que, bien que</i><br><br><b>Ojo:</b> solo se usa <i>que</i> + subjuntivo cuando los <b>sujetos son distintos</b>:<br><i>Je veux <b>partir</b>.</i> (yo quiero, yo me voy → infinitivo)<br><i>Je veux <b>qu'il parte</b>.</i> (yo quiero, él se va → subjuntivo)<br><br><b>No</b> se usa subjuntivo después de <i>je pense que, je crois que, je sais que</i> (afirmativos)."
  },
  ex: [
    ["Je suis content que tu ___ là.", "sois", ["sois", "es", "seras"]],
    ["Mon chef veut que je ___ ce rapport.", "finisse", ["finisse", "finis", "finir"]],
    ["Je pense qu'il ___ raison.", "a", ["a", "ait", "avoir"]],
    ["Je veux ___ en France l'année prochaine.", "vivre", ["vivre", "que je vive", "vis"]]
  ]
},
{
  id: 44, fr: "J'aurais dû…", pt: "Arrependimentos (condicional passado)", es: "Arrepentimientos (condicional compuesto)",
  dlg: [
    ["Hugo", "J'ai raté mon examen de mathématiques…", "Fui mal na prova de matemática…", "He suspendido el examen de matemáticas…"],
    ["Clara", "Oh non ! Tu avais révisé ?", "Ah, não! Você tinha estudado?", "¡Oh, no! ¿Habías estudiado?"],
    ["Hugo", "Pas assez. J'aurais dû commencer plus tôt.", "Não o suficiente. Eu devia ter começado mais cedo.", "No lo suficiente. Debería haber empezado antes."],
    ["Clara", "Tu aurais pu me demander de l'aide, je suis bonne en maths !", "Você podia ter me pedido ajuda, sou boa em matemática!", "¡Podrías haberme pedido ayuda, se me dan bien las mates!"],
    ["Hugo", "Je sais… J'aurais aimé travailler avec toi, mais j'avais honte.", "Eu sei… Eu teria gostado de estudar com você, mas tinha vergonha.", "Lo sé… Me habría gustado estudiar contigo, pero me daba vergüenza."],
    ["Clara", "Il ne faut pas ! Tout le monde a des difficultés.", "Não precisa! Todo mundo tem dificuldades.", "¡No hace falta! Todo el mundo tiene dificultades."],
    ["Hugo", "Tu as raison. Il y a une deuxième session en juillet.", "Você tem razão. Tem uma segunda chamada em julho.", "Tienes razón. Hay una convocatoria de recuperación en julio."],
    ["Clara", "Alors, on commence à réviser ensemble dès demain !", "Então vamos começar a estudar juntos a partir de amanhã!", "¡Pues empezamos a repasar juntos desde mañana!"]
  ],
  voc: [
    ["rater un examen", "ir mal numa prova / reprovar", "suspender un examen"],
    ["réussir un examen", "passar numa prova", "aprobar un examen"],
    ["réviser", "revisar / estudar para prova", "repasar / estudiar"],
    ["j'aurais dû", "eu devia ter", "debería haber"],
    ["tu aurais pu", "você podia ter", "podrías haber"],
    ["j'aurais aimé", "eu teria gostado", "me habría gustado"],
    ["avoir honte", "ter vergonha", "tener vergüenza"],
    ["la difficulté", "a dificuldade", "la dificultad"],
    ["être bon(ne) en", "ser bom/boa em", "dársele bien"],
    ["demander de l'aide", "pedir ajuda", "pedir ayuda"],
    ["la deuxième session", "a recuperação / segunda chamada", "la recuperación"],
    ["dès demain", "a partir de amanhã", "desde mañana mismo"]
  ],
  gram: {
    pt: "<b>Condicional passado (conditionnel passé)</b><br>Para <b>arrependimentos, críticas e coisas que não aconteceram</b>.<br><br><b>Formação:</b> <i>avoir</i> ou <i>être</i> no <b>condicional</b> + particípio:<br>j'<b>aurais</b> aimé · tu <b>aurais</b> pu · il <b>aurait</b> dû · nous <b>aurions</b> fait · vous <b>auriez</b> vu · ils <b>auraient</b> dit<br>je <b>serais</b> venu(e) · elle <b>serait</b> partie<br><br><b>Três expressões muito úteis:</b><br>• <i>J'aurais dû</i> + infinitivo = eu devia ter… (arrependimento)<br>• <i>Tu aurais pu</i> + infinitivo = você podia ter… (crítica)<br>• <i>J'aurais aimé / voulu</i> + infinitivo = eu teria gostado de…",
    es: "<b>Condicional compuesto (conditionnel passé)</b><br>Para <b>arrepentimientos, reproches y cosas que no ocurrieron</b>.<br><br><b>Formación:</b> <i>avoir</i> o <i>être</i> en <b>condicional</b> + participio:<br>j'<b>aurais</b> aimé · tu <b>aurais</b> pu · il <b>aurait</b> dû · nous <b>aurions</b> fait · vous <b>auriez</b> vu · ils <b>auraient</b> dit<br>je <b>serais</b> venu(e) · elle <b>serait</b> partie<br><br><b>Tres expresiones muy útiles:</b><br>• <i>J'aurais dû</i> + infinitivo = debería haber… (arrepentimiento)<br>• <i>Tu aurais pu</i> + infinitivo = podrías haber… (reproche)<br>• <i>J'aurais aimé / voulu</i> + infinitivo = me habría gustado…"
  },
  ex: [
    ["J'___ dû étudier plus.", "aurais", ["aurais", "avais", "aurai"]],
    ["Tu aurais ___ me téléphoner !", "pu", ["pu", "pouvoir", "peux"]],
    ["Elle ___ venue, mais elle était malade.", "serait", ["serait", "aurait", "sera"]],
    ["Nous aurions ___ voyager en Italie.", "aimé", ["aimé", "aimer", "aimons"]]
  ]
},
{
  id: 45, fr: "Si j'avais su…", pt: "As três hipóteses com si", es: "Las tres hipótesis con si",
  dlg: [
    ["Journaliste", "Madame Morel, vous avez quitté Paris pour ouvrir une ferme. Pourquoi ?", "Senhora Morel, a senhora deixou Paris para abrir uma fazenda. Por quê?", "Señora Morel, dejó París para abrir una granja. ¿Por qué?"],
    ["Mme Morel", "J'étouffais en ville. Si j'étais restée là-bas, j'aurais été malheureuse.", "Eu me sentia sufocada na cidade. Se eu tivesse ficado lá, teria sido infeliz.", "Me ahogaba en la ciudad. Si me hubiera quedado allí, habría sido infeliz."],
    ["Journaliste", "Ça n'a pas été trop difficile au début ?", "Não foi difícil demais no começo?", "¿No fue demasiado difícil al principio?"],
    ["Mme Morel", "Si, très ! Si j'avais su, j'aurais suivi une formation avant.", "Foi sim, muito! Se eu soubesse, teria feito um curso antes.", "¡Sí, mucho! Si lo hubiera sabido, habría hecho una formación antes."],
    ["Journaliste", "Et aujourd'hui, si vous pouviez changer quelque chose ?", "E hoje, se a senhora pudesse mudar alguma coisa?", "¿Y hoy, si pudiera cambiar algo?"],
    ["Mme Morel", "Si j'avais plus d'argent, j'achèterais un deuxième terrain.", "Se eu tivesse mais dinheiro, compraria um segundo terreno.", "Si tuviera más dinero, compraría un segundo terreno."],
    ["Journaliste", "Un conseil pour ceux qui rêvent de partir ?", "Um conselho para quem sonha em ir embora?", "¿Un consejo para los que sueñan con irse?"],
    ["Mme Morel", "Si vous avez un rêve, préparez-vous bien et lancez-vous !", "Se vocês têm um sonho, preparem-se bem e se joguem!", "Si tienen un sueño, prepárense bien y ¡lánzense!"]
  ],
  voc: [
    ["quitter", "deixar (um lugar, alguém)", "dejar / abandonar"],
    ["étouffer", "sufocar", "ahogarse / asfixiarse"],
    ["malheureux / malheureuse", "infeliz", "infeliz / desgraciado(a)"],
    ["si j'avais su", "se eu soubesse (antes)", "si lo hubiera sabido"],
    ["suivre une formation", "fazer um curso / capacitação", "hacer una formación"],
    ["le terrain", "o terreno", "el terreno"],
    ["rêver de", "sonhar com / em", "soñar con"],
    ["se lancer", "lançar-se / arriscar", "lanzarse / animarse"],
    ["ceux qui", "aqueles que / quem", "los que / quienes"],
    ["l'argent", "o dinheiro", "el dinero"],
    ["regretter", "arrepender-se / lamentar", "arrepentirse / lamentar"],
    ["changer de vie", "mudar de vida", "cambiar de vida"]
  ],
  gram: {
    pt: "<b>As três hipóteses com SI</b><br><br>1. <b>Real/possível:</b> si + <b>presente</b> → presente, futuro ou imperativo<br><i>Si tu as un rêve, lance-toi !</i> · <i>S'il pleut, je resterai à la maison.</i><br><br>2. <b>Imaginária (agora):</b> si + <b>imparfait</b> → <b>condicional</b><br><i>Si j'avais de l'argent, j'achèterais un terrain.</i> (= Se eu tivesse…, compraria)<br><br>3. <b>Passado que não aconteceu:</b> si + <b>plus-que-parfait</b> → <b>condicional passado</b><br><i>Si j'avais su, j'aurais suivi une formation.</i> (= Se eu tivesse sabido, teria feito)<br><br><b>Regra de ouro:</b> nunca use futuro nem condicional logo depois de <i>si</i>!",
    es: "<b>Las tres hipótesis con SI</b><br><br>1. <b>Real/posible:</b> si + <b>presente</b> → presente, futuro o imperativo<br><i>Si tu as un rêve, lance-toi !</i> · <i>S'il pleut, je resterai à la maison.</i><br><br>2. <b>Imaginaria (ahora):</b> si + <b>imparfait</b> → <b>condicional</b><br><i>Si j'avais de l'argent, j'achèterais un terrain.</i> (= Si tuviera…, compraría)<br><br>3. <b>Pasado que no ocurrió:</b> si + <b>plus-que-parfait</b> → <b>condicional compuesto</b><br><i>Si j'avais su, j'aurais suivi une formation.</i> (= Si lo hubiera sabido, habría hecho)<br><br><b>Regla de oro:</b> ¡nunca uses futuro ni condicional justo después de <i>si</i>!"
  },
  ex: [
    ["S'il fait beau demain, nous ___ à la plage.", "irons", ["irons", "irions", "serions allés"]],
    ["Si j'étais riche, je ___ une maison.", "achèterais", ["achèterais", "achèterai", "aurais acheté"]],
    ["Si tu ___ venu, tu aurais rencontré Marie.", "étais", ["étais", "serais", "es"]],
    ["Si j'avais su, je ne ___ pas venu.", "serais", ["serais", "suis", "étais"]]
  ]
},
{
  id: 46, fr: "Il m'a dit que…", pt: "Discurso indireto", es: "Estilo indirecto",
  dlg: [
    ["Lucie", "Tu as parlé avec le directeur ? Qu'est-ce qu'il a dit ?", "Você falou com o diretor? O que ele disse?", "¿Hablaste con el director? ¿Qué dijo?"],
    ["Omar", "Il m'a dit que le projet était très important pour l'entreprise.", "Ele me disse que o projeto era muito importante para a empresa.", "Me dijo que el proyecto era muy importante para la empresa."],
    ["Lucie", "Et il t'a demandé quand on pouvait le terminer ?", "E ele te perguntou quando a gente podia terminar?", "¿Y te preguntó cuándo podíamos terminarlo?"],
    ["Omar", "Oui, il m'a demandé si on aurait fini avant la fin du mois.", "Sim, ele me perguntou se a gente teria terminado antes do fim do mês.", "Sí, me preguntó si habríamos terminado antes de fin de mes."],
    ["Lucie", "Tu lui as répondu quoi ?", "E você respondeu o quê?", "¿Y qué le respondiste?"],
    ["Omar", "Je lui ai expliqué qu'il nous manquait deux personnes dans l'équipe.", "Expliquei para ele que faltavam duas pessoas na equipe.", "Le expliqué que nos faltaban dos personas en el equipo."],
    ["Lucie", "Et alors ?", "E aí?", "¿Y entonces?"],
    ["Omar", "Il a promis qu'il engagerait quelqu'un la semaine prochaine. Il m'a dit de ne pas m'inquiéter.", "Ele prometeu que contrataria alguém na semana que vem. Me disse para não me preocupar.", "Prometió que contrataría a alguien la semana que viene. Me dijo que no me preocupara."]
  ],
  voc: [
    ["dire que", "dizer que", "decir que"],
    ["demander si", "perguntar se", "preguntar si"],
    ["répondre que", "responder que", "responder que"],
    ["expliquer que", "explicar que", "explicar que"],
    ["promettre que", "prometer que", "prometer que"],
    ["dire de + infinitivo", "dizer para (fazer)", "decir que (haga)"],
    ["le directeur / la directrice", "o(a) diretor(a)", "el / la director(a)"],
    ["il manque", "falta(m)", "falta(n)"],
    ["engager / embaucher", "contratar", "contratar"],
    ["s'inquiéter", "preocupar-se", "preocuparse"],
    ["la fin du mois", "o fim do mês", "el fin de mes"],
    ["l'équipe", "a equipe", "el equipo"]
  ],
  gram: {
    pt: "<b>Discurso indireto</b><br>Para contar o que alguém disse.<br>• Afirmação → <b>que</b>: <i>Il dit : « Je suis fatigué. » → Il dit <b>qu'</b>il est fatigué.</i><br>• Pergunta sim/não → <b>si</b>: <i>« Tu viens ? » → Il demande <b>si</b> je viens.</i><br>• Pergunta com palavra → a mesma palavra: <i>« Quand tu pars ? » → Il demande <b>quand</b> je pars.</i><br>• Ordem → <b>de</b> + infinitivo: <i>« Ne t'inquiète pas ! » → Il me dit <b>de</b> ne pas m'inquiéter.</i><br><br><b>Com verbo no passado</b> (il a dit), os tempos “recuam”:<br>presente → <b>imparfait</b> · passé composé → <b>plus-que-parfait</b> · futuro → <b>condicional</b><br><i>« Le projet est important. » → Il a dit que le projet <b>était</b> important.</i><br><i>« J'engagerai quelqu'un. » → Il a promis qu'il <b>engagerait</b> quelqu'un.</i>",
    es: "<b>Estilo indirecto</b><br>Para contar lo que alguien dijo.<br>• Afirmación → <b>que</b>: <i>Il dit : « Je suis fatigué. » → Il dit <b>qu'</b>il est fatigué.</i><br>• Pregunta sí/no → <b>si</b>: <i>« Tu viens ? » → Il demande <b>si</b> je viens.</i><br>• Pregunta con partícula → la misma palabra: <i>« Quand tu pars ? » → Il demande <b>quand</b> je pars.</i><br>• Orden → <b>de</b> + infinitivo: <i>« Ne t'inquiète pas ! » → Il me dit <b>de</b> ne pas m'inquiéter.</i><br><br><b>Con verbo en pasado</b> (il a dit), los tiempos “retroceden”:<br>presente → <b>imparfait</b> · passé composé → <b>plus-que-parfait</b> · futuro → <b>condicional</b><br><i>« Le projet est important. » → Il a dit que le projet <b>était</b> important.</i><br><i>« J'engagerai quelqu'un. » → Il a promis qu'il <b>engagerait</b> quelqu'un.</i>"
  },
  ex: [
    ["« Tu viens ce soir ? » → Il me demande ___ je viens ce soir.", "si", ["si", "que", "de"]],
    ["« Je suis malade. » → Elle a dit qu'elle ___ malade.", "était", ["était", "est", "sera"]],
    ["« Ferme la porte ! » → Il m'a dit ___ fermer la porte.", "de", ["de", "que", "si"]],
    ["« Je t'appellerai. » → Il a promis qu'il m'___.", "appellerait", ["appellerait", "appellera", "appelle"]]
  ]
},
{
  id: 47, fr: "La ville où je suis né", pt: "Pronomes relativos dont e où", es: "Pronombres relativos dont y où",
  dlg: [
    ["Yasmine", "C'est la photo de la ville où tu es né ?", "É a foto da cidade onde você nasceu?", "¿Es la foto de la ciudad donde naciste?"],
    ["Gabriel", "Oui, c'est Annecy. C'est une ville dont je suis très fier.", "Sim, é Annecy. É uma cidade da qual tenho muito orgulho.", "Sí, es Annecy. Es una ciudad de la que estoy muy orgulloso."],
    ["Yasmine", "Elle est magnifique ! Et ce lac, c'est celui dont tu m'as parlé ?", "É maravilhosa! E esse lago é aquele de que você me falou?", "¡Es preciosa! ¿Y ese lago es del que me hablaste?"],
    ["Gabriel", "Exactement. C'est le lac où je nageais tous les étés avec mon grand-père.", "Exatamente. É o lago onde eu nadava todo verão com meu avô.", "Exacto. Es el lago donde nadaba todos los veranos con mi abuelo."],
    ["Yasmine", "Et cette maison bleue ?", "E essa casa azul?", "¿Y esa casa azul?"],
    ["Gabriel", "C'est la maison dont mes parents rêvaient, mais elle était trop chère.", "É a casa com que meus pais sonhavam, mas era cara demais.", "Es la casa con la que soñaban mis padres, pero era demasiado cara."],
    ["Yasmine", "Je comprends. Tu y retournes souvent ?", "Entendo. Você volta lá com frequência?", "Entiendo. ¿Vuelves a menudo?"],
    ["Gabriel", "Deux fois par an. C'est l'endroit où je me sens vraiment chez moi.", "Duas vezes por ano. É o lugar onde eu me sinto realmente em casa.", "Dos veces al año. Es el lugar donde me siento de verdad en casa."]
  ],
  voc: [
    ["où", "onde / em que (lugar e tempo)", "donde / en que"],
    ["dont", "do qual / de que / cujo", "del que / de la que / cuyo"],
    ["être fier / fière de", "ter orgulho de", "estar orgulloso(a) de"],
    ["parler de", "falar de", "hablar de"],
    ["le souvenir d'enfance", "a lembrança de infância", "el recuerdo de infancia"],
    ["avoir besoin de", "precisar de", "necesitar"],
    ["le lac", "o lago", "el lago"],
    ["la ville natale", "a cidade natal", "la ciudad natal"],
    ["l'endroit", "o lugar", "el lugar / el sitio"],
    ["se sentir chez soi", "sentir-se em casa", "sentirse en casa"],
    ["natal(e)", "natal", "natal"],
    ["le jour où", "o dia em que", "el día en que"]
  ],
  gram: {
    pt: "<b>Pronomes relativos DONT e OÙ</b><br><br>• <b>OÙ</b> = lugar ou tempo:<br><i>La ville <b>où</b> je suis né.</i> (a cidade onde)<br><i>Le jour <b>où</b> je t'ai rencontré.</i> (o dia em que — atenção: em francês é <i>où</i>, não <i>que</i>!)<br><br>• <b>DONT</b> substitui algo com <b>de</b>: parler <b>de</b>, avoir besoin <b>de</b>, être fier <b>de</b>, rêver <b>de</b>…<br><i>Je suis fier <b>de</b> cette ville → La ville <b>dont</b> je suis fier.</i><br><i>Tu m'as parlé <b>du</b> lac → Le lac <b>dont</b> tu m'as parlé.</i><br><i>J'ai besoin <b>d'</b>un livre → Le livre <b>dont</b> j'ai besoin.</i><br><br>Também = “cujo”: <i>Un ami <b>dont</b> le père est médecin.</i> (um amigo cujo pai é médico)<br><br><b>Resumo:</b> qui (sujeito) · que (objeto) · où (lugar/tempo) · dont (de + …)",
    es: "<b>Pronombres relativos DONT y OÙ</b><br><br>• <b>OÙ</b> = lugar o tiempo:<br><i>La ville <b>où</b> je suis né.</i> (la ciudad donde)<br><i>Le jour <b>où</b> je t'ai rencontré.</i> (el día en que — ojo: en francés es <i>où</i>, ¡no <i>que</i>!)<br><br>• <b>DONT</b> sustituye algo con <b>de</b>: parler <b>de</b>, avoir besoin <b>de</b>, être fier <b>de</b>, rêver <b>de</b>…<br><i>Je suis fier <b>de</b> cette ville → La ville <b>dont</b> je suis fier.</i><br><i>Tu m'as parlé <b>du</b> lac → Le lac <b>dont</b> tu m'as parlé.</i><br><i>J'ai besoin <b>d'</b>un livre → Le livre <b>dont</b> j'ai besoin.</i><br><br>También = “cuyo”: <i>Un ami <b>dont</b> le père est médecin.</i> (un amigo cuyo padre es médico)<br><br><b>Resumen:</b> qui (sujeto) · que (objeto) · où (lugar/tiempo) · dont (de + …)"
  },
  ex: [
    ["C'est le livre ___ j'ai besoin.", "dont", ["dont", "que", "où"]],
    ["Paris est la ville ___ j'habite.", "où", ["où", "dont", "que"]],
    ["Le jour ___ il est arrivé, il pleuvait.", "où", ["où", "que", "dont"]],
    ["C'est le film ___ tout le monde parle.", "dont", ["dont", "que", "qui"]]
  ]
},
{
  id: 48, fr: "Lequel choisir ?", pt: "Lequel, auquel, duquel", es: "Lequel, auquel, duquel",
  dlg: [
    ["Vendeur", "Bonjour ! Vous cherchez un ordinateur portable ?", "Bom dia! O senhor está procurando um notebook?", "¡Buenos días! ¿Busca un portátil?"],
    ["Rui", "Oui, j'hésite entre ces deux modèles. Lequel me conseillez-vous ?", "Sim, estou em dúvida entre esses dois modelos. Qual o senhor me aconselha?", "Sí, dudo entre estos dos modelos. ¿Cuál me aconseja?"],
    ["Vendeur", "Ça dépend. C'est pour quoi faire ?", "Depende. É para fazer o quê?", "Depende. ¿Para qué es?"],
    ["Rui", "Pour programmer. J'ai besoin d'une machine avec laquelle je peux faire tourner des logiciels lourds.", "Para programar. Preciso de uma máquina com a qual eu possa rodar programas pesados.", "Para programar. Necesito una máquina con la que pueda ejecutar programas pesados."],
    ["Vendeur", "Alors, je vous conseille celui-ci. Le processeur avec lequel il fonctionne est très puissant.", "Então eu aconselho este. O processador com o qual ele funciona é muito potente.", "Entonces le aconsejo este. El procesador con el que funciona es muy potente."],
    ["Rui", "Et la batterie ? C'est un point auquel je fais très attention.", "E a bateria? É um ponto ao qual eu presto muita atenção.", "¿Y la batería? Es un aspecto al que presto mucha atención."],
    ["Vendeur", "Elle dure dix heures. Et il y a une garantie de deux ans.", "Ela dura dez horas. E tem garantia de dois anos.", "Dura diez horas. Y tiene una garantía de dos años."],
    ["Rui", "Parfait, je le prends. Est-ce que je peux payer en trois fois ?", "Perfeito, vou levar. Posso pagar em três vezes?", "Perfecto, me lo llevo. ¿Puedo pagar en tres plazos?"]
  ],
  voc: [
    ["lequel / laquelle", "qual (deles / delas)", "cuál (de ellos / de ellas)"],
    ["lesquels / lesquelles", "quais (deles / delas)", "cuáles"],
    ["hésiter entre", "estar em dúvida entre", "dudar entre"],
    ["conseiller", "aconselhar / recomendar", "aconsejar / recomendar"],
    ["l'ordinateur portable", "o notebook", "el portátil"],
    ["le processeur", "o processador", "el procesador"],
    ["puissant(e)", "potente", "potente"],
    ["la batterie", "a bateria", "la batería"],
    ["durer", "durar", "durar"],
    ["la garantie", "a garantia", "la garantía"],
    ["faire attention à", "prestar atenção a", "prestar atención a"],
    ["payer en trois fois", "pagar em três parcelas", "pagar en tres plazos"]
  ],
  gram: {
    pt: "<b>Lequel e os relativos compostos</b><br><br><b>1. Pergunta “qual (deles)?”</b><br>lequel (m.) · laquelle (f.) · lesquels (m. pl.) · lesquelles (f. pl.)<br><i>Il y a deux modèles. <b>Lequel</b> préférez-vous ?</i><br><br><b>2. Depois de preposição (avec, pour, sans, sur…)</b><br><i>la machine <b>avec laquelle</b> je travaille</i> · <i>le processeur <b>avec lequel</b> il fonctionne</i><br>Para pessoas, usa-se mais <b>qui</b>: <i>l'ami <b>avec qui</b> je travaille</i>.<br><br><b>3. Com à e de, eles se juntam:</b><br>à + lequel = <b>auquel</b> · à + lesquels = <b>auxquels</b> · à + lesquelles = <b>auxquelles</b> (à laquelle não muda)<br><i>un point <b>auquel</b> je fais attention</i> (faire attention <b>à</b>)<br>de + lequel = <b>duquel</b> (usado depois de expressões como <i>près de, à côté de</i>): <i>le parc près <b>duquel</b> j'habite</i>",
    es: "<b>Lequel y los relativos compuestos</b><br><br><b>1. Pregunta “¿cuál (de ellos)?”</b><br>lequel (m.) · laquelle (f.) · lesquels (m. pl.) · lesquelles (f. pl.)<br><i>Il y a deux modèles. <b>Lequel</b> préférez-vous ?</i><br><br><b>2. Después de preposición (avec, pour, sans, sur…)</b><br><i>la machine <b>avec laquelle</b> je travaille</i> · <i>le processeur <b>avec lequel</b> il fonctionne</i><br>Para personas se usa más <b>qui</b>: <i>l'ami <b>avec qui</b> je travaille</i>.<br><br><b>3. Con à y de, se contraen:</b><br>à + lequel = <b>auquel</b> · à + lesquels = <b>auxquels</b> · à + lesquelles = <b>auxquelles</b> (à laquelle no cambia)<br><i>un point <b>auquel</b> je fais attention</i> (faire attention <b>à</b>)<br>de + lequel = <b>duquel</b> (tras expresiones como <i>près de, à côté de</i>): <i>le parc près <b>duquel</b> j'habite</i>"
  },
  ex: [
    ["Voici deux robes. ___ préfères-tu ?", "Laquelle", ["Laquelle", "Lequel", "Quelle"]],
    ["C'est le stylo avec ___ j'écris.", "lequel", ["lequel", "laquelle", "qui"]],
    ["C'est un problème ___ je pense souvent.", "auquel", ["auquel", "duquel", "dont"]],
    ["L'ami avec ___ je voyage s'appelle Marc.", "qui", ["qui", "que", "dont"]]
  ]
},
{
  id: 49, fr: "Je te le prête", pt: "Pronomes duplos", es: "Pronombres dobles",
  dlg: [
    ["Nina", "Dis, tu as encore le livre de cuisine de ta mère ?", "Diz aí, você ainda está com o livro de receitas da sua mãe?", "Oye, ¿todavía tienes el libro de cocina de tu madre?"],
    ["Axel", "Oui, pourquoi ? Tu le veux ?", "Sim, por quê? Você quer?", "Sí, ¿por qué? ¿Lo quieres?"],
    ["Nina", "Tu pourrais me le prêter ? Je voudrais faire une tarte aux pommes.", "Você poderia me emprestar? Quero fazer uma torta de maçã.", "¿Me lo podrías prestar? Quiero hacer una tarta de manzana."],
    ["Axel", "Bien sûr, je te le prête. Mais il faut me le rendre avant dimanche.", "Claro, eu te empresto. Mas tem que me devolver antes de domingo.", "Claro, te lo presto. Pero tienes que devolvérmelo antes del domingo."],
    ["Nina", "Promis ! Et ton grand plat en verre, tu me le prêtes aussi ?", "Prometo! E a sua travessa grande de vidro, você me empresta também?", "¡Prometido! ¿Y tu fuente grande de cristal, también me la prestas?"],
    ["Axel", "Ah non, je l'ai déjà prêté à Paul. Je le lui ai donné hier.", "Ah, não, já emprestei para o Paul. Dei para ele ontem.", "Ah no, ya se la he prestado a Paul. Se la di ayer."],
    ["Nina", "Pas grave. Et si la tarte est réussie, je vous en apporte un morceau !", "Tudo bem. E se a torta der certo, eu trago um pedaço para vocês!", "No pasa nada. ¡Y si la tarta sale bien, os traigo un trozo!"],
    ["Axel", "Marché conclu ! Apporte-nous-en deux, plutôt !", "Fechado! Traga dois, melhor!", "¡Trato hecho! ¡Mejor tráenos dos!"]
  ],
  voc: [
    ["prêter", "emprestar (dar emprestado)", "prestar"],
    ["emprunter", "pegar emprestado", "pedir prestado"],
    ["rendre", "devolver", "devolver"],
    ["apporter", "trazer", "traer"],
    ["le livre de cuisine", "o livro de receitas", "el libro de cocina"],
    ["la tarte aux pommes", "a torta de maçã", "la tarta de manzana"],
    ["le plat", "a travessa / o prato (de servir)", "la fuente / el plato"],
    ["le verre", "o vidro / o copo", "el cristal / el vaso"],
    ["le morceau", "o pedaço", "el trozo"],
    ["réussi(e)", "que deu certo / bem-feito", "logrado(a) / bien hecho"],
    ["pas grave", "não tem problema", "no pasa nada"],
    ["marché conclu !", "fechado! / combinado!", "¡trato hecho!"]
  ],
  gram: {
    pt: "<b>Dois pronomes juntos</b><br>Quando há um objeto direto e um indireto, a ordem é fixa:<br><br><b>me / te / nous / vous</b> → <b>le / la / les</b> → <b>lui / leur</b> → <b>y</b> → <b>en</b><br><br>• <i>Tu me prêtes le livre ?</i> → Tu <b>me le</b> prêtes ?<br>• <i>Je donne le plat à Paul.</i> → Je <b>le lui</b> donne.<br>• <i>Il nous rend les clés.</i> → Il <b>nous les</b> rend.<br>• <i>Je vous apporte un morceau.</i> → Je <b>vous en</b> apporte un.<br><br><b>Imperativo afirmativo:</b> os pronomes vão depois, com hífen, e <i>me</i> → <i>moi</i>:<br><i>Prête-<b>le-moi</b> ! · Donne-<b>le-lui</b> ! · Apporte-<b>nous-en</b> !</i><br><b>Imperativo negativo:</b> ordem normal: <i>Ne <b>me le</b> prête pas.</i>",
    es: "<b>Dos pronombres juntos</b><br>Cuando hay un objeto directo y uno indirecto, el orden es fijo:<br><br><b>me / te / nous / vous</b> → <b>le / la / les</b> → <b>lui / leur</b> → <b>y</b> → <b>en</b><br><br>• <i>Tu me prêtes le livre ?</i> → Tu <b>me le</b> prêtes ? (¿me lo prestas?)<br>• <i>Je donne le plat à Paul.</i> → Je <b>le lui</b> donne. (se lo doy — ¡en francés no hay “se”!)<br>• <i>Il nous rend les clés.</i> → Il <b>nous les</b> rend.<br>• <i>Je vous apporte un morceau.</i> → Je <b>vous en</b> apporte un.<br><br><b>Imperativo afirmativo:</b> los pronombres van detrás, con guion, y <i>me</i> → <i>moi</i>:<br><i>Prête-<b>le-moi</b> ! · Donne-<b>le-lui</b> ! · Apporte-<b>nous-en</b> !</i><br><b>Imperativo negativo:</b> orden normal: <i>Ne <b>me le</b> prête pas.</i>"
  },
  ex: [
    ["Le livre ? Je te ___ prête.", "le", ["le", "lui", "en"]],
    ["La clé ? Je la ___ ai donnée. (à Marie)", "lui", ["lui", "leur", "le"]],
    ["Ton vélo ? Prête-le-___ !", "moi", ["moi", "me", "je"]],
    ["Des gâteaux ? Il nous ___ a apporté trois.", "en", ["en", "les", "y"]]
  ]
},
{
  id: 50, fr: "Les faits divers", pt: "A voz passiva", es: "La voz pasiva",
  dlg: [
    ["Présentatrice", "Bonsoir à tous. Voici les informations du soir.", "Boa noite a todos. Aqui estão as notícias da noite.", "Buenas noches a todos. Aquí están las noticias de la noche."],
    ["Présentatrice", "À Lyon, un tableau célèbre a été volé dans un musée la nuit dernière.", "Em Lyon, um quadro famoso foi roubado de um museu na noite passada.", "En Lyon, un cuadro famoso fue robado en un museo anoche."],
    ["Journaliste", "Les voleurs ont été filmés par les caméras de surveillance. Ils sont recherchés par la police.", "Os ladrões foram filmados pelas câmeras de segurança. Eles estão sendo procurados pela polícia.", "Los ladrones fueron grabados por las cámaras de vigilancia. La policía los busca."],
    ["Présentatrice", "Merci. À Marseille, un nouvel hôpital sera inauguré demain par la ministre de la Santé.", "Obrigada. Em Marselha, um novo hospital será inaugurado amanhã pela ministra da Saúde.", "Gracias. En Marsella, un nuevo hospital será inaugurado mañana por la ministra de Sanidad."],
    ["Journaliste", "Ce bâtiment a été construit en seulement deux ans.", "Esse prédio foi construído em apenas dois anos.", "Este edificio fue construido en solo dos años."],
    ["Présentatrice", "Enfin, une bonne nouvelle : un petit chien perdu a été retrouvé par des enfants dans la forêt.", "Por fim, uma boa notícia: um cachorrinho perdido foi encontrado por crianças na floresta.", "Por último, una buena noticia: unos niños han encontrado a un perrito perdido en el bosque."],
    ["Journaliste", "Il est en bonne santé et il a été rendu à ses propriétaires.", "Ele está bem de saúde e foi devolvido aos donos.", "Está bien de salud y ha sido devuelto a sus dueños."],
    ["Présentatrice", "Une belle histoire ! Bonne soirée et à demain.", "Uma bela história! Boa noite e até amanhã.", "¡Una bonita historia! Buenas noches y hasta mañana."]
  ],
  voc: [
    ["les informations / les infos", "as notícias / o jornal", "las noticias / el telediario"],
    ["le fait divers", "a notícia policial / ocorrência", "el suceso"],
    ["voler / le voleur", "roubar / o ladrão", "robar / el ladrón"],
    ["le tableau", "o quadro / a pintura", "el cuadro"],
    ["célèbre", "famoso(a)", "famoso(a) / célebre"],
    ["la caméra de surveillance", "a câmera de segurança", "la cámara de vigilancia"],
    ["rechercher", "procurar (a polícia)", "buscar"],
    ["inaugurer", "inaugurar", "inaugurar"],
    ["construire", "construir", "construir"],
    ["retrouver", "encontrar (o que estava perdido)", "encontrar (lo perdido)"],
    ["le / la ministre", "o(a) ministro(a)", "el / la ministro(a)"],
    ["la nouvelle", "a notícia", "la noticia"]
  ],
  gram: {
    pt: "<b>A voz passiva</b><br>Quando o importante é quem <b>sofre</b> a ação, não quem faz.<br><br><b>Formação:</b> <i>être</i> no tempo desejado + particípio (concorda com o sujeito) + <b>par</b> (quem fez):<br>• Presente: <i>Le musée <b>est visité par</b> des milliers de personnes.</i><br>• Passé composé: <i>Un tableau <b>a été volé</b>.</i> / <i>La porte <b>a été ouverte</b>.</i><br>• Futuro: <i>L'hôpital <b>sera inauguré</b> par la ministre.</i><br>• Imparfait: <i>Le château <b>était habité</b> par un roi.</i><br><br><b>Ativa → passiva:</b><br><i>La police recherche les voleurs.</i> → <i>Les voleurs <b>sont recherchés par</b> la police.</i><br><br><b>Dica:</b> no francês falado, muitas vezes se usa <i>on</i> no lugar da passiva: <i>On a volé un tableau.</i>",
    es: "<b>La voz pasiva</b><br>Cuando lo importante es quien <b>recibe</b> la acción, no quien la hace.<br><br><b>Formación:</b> <i>être</i> en el tiempo deseado + participio (concuerda con el sujeto) + <b>par</b> (quién lo hizo):<br>• Presente: <i>Le musée <b>est visité par</b> des milliers de personnes.</i><br>• Passé composé: <i>Un tableau <b>a été volé</b>.</i> / <i>La porte <b>a été ouverte</b>.</i><br>• Futuro: <i>L'hôpital <b>sera inauguré</b> par la ministre.</i><br>• Imparfait: <i>Le château <b>était habité</b> par un roi.</i><br><br><b>Activa → pasiva:</b><br><i>La police recherche les voleurs.</i> → <i>Les voleurs <b>sont recherchés par</b> la police.</i><br><br><b>Truco:</b> en el francés hablado se usa mucho <i>on</i> en lugar de la pasiva: <i>On a volé un tableau.</i> (= Han robado un cuadro / Se robó un cuadro)"
  },
  ex: [
    ["Le tableau a été ___ hier soir.", "volé", ["volé", "voler", "vole"]],
    ["Les lettres sont écrites ___ le directeur.", "par", ["par", "de", "pour"]],
    ["La maison a été ___ en 1900.", "construite", ["construite", "construit", "construits"]],
    ["Le pont ___ inauguré l'année prochaine.", "sera", ["sera", "a été", "est"]]
  ]
}
);
