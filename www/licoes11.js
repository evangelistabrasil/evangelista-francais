// Evangelista Français — conteúdo original, nível C2, lições 101–110
// Formato: dlg = [personagem, francês, português, espanhol]
//          voc = [francês, português, espanhol]
//          ex  = [frase com ___, resposta, [opções]]
window.LICOES = window.LICOES || [];
window.LICOES.push(
{
  id: 101, fr: "Quand il eut fini…", pt: "Passé antérieur e tempos do relato", es: "Passé antérieur y tiempos del relato",
  dlg: [
    ["Narrateur", "Lorsque le vieux marin eut fermé la porte, un silence épais envahit la pièce.", "Quando o velho marinheiro fechou a porta, um silêncio espesso invadiu o cômodo.", "Cuando el viejo marinero hubo cerrado la puerta, un silencio espeso invadió la habitación."],
    ["Narrateur", "Il s'assit près du feu et, dès qu'il eut allumé sa pipe, il commença son récit.", "Sentou-se perto do fogo e, assim que acendeu o cachimbo, começou o relato.", "Se sentó junto al fuego y, en cuanto hubo encendido su pipa, comenzó su relato."],
    ["Marin", "Il y a quarante ans, j'avais vingt ans et je n'avais jamais quitté mon village.", "Há quarenta anos, eu tinha vinte anos e nunca tinha saído da minha vila.", "Hace cuarenta años, tenía veinte años y nunca había salido de mi pueblo."],
    ["Narrateur", "Les enfants l'écoutaient, immobiles. À peine eut-il prononcé le mot « tempête » qu'un frisson les parcourut.", "As crianças o escutavam, imóveis. Mal ele pronunciou a palavra “tempestade”, um arrepio as percorreu.", "Los niños lo escuchaban, inmóviles. Apenas hubo pronunciado la palabra «tempestad», un escalofrío los recorrió."],
    ["Marin", "Cette nuit-là, la mer se déchaîna. Nous crûmes que nous ne reverrions jamais la terre.", "Naquela noite, o mar se enfureceu. Acreditamos que nunca mais veríamos a terra.", "Aquella noche, el mar se desató. Creímos que nunca volveríamos a ver tierra."],
    ["Narrateur", "Quand il eut terminé son histoire, la plus jeune demanda : « Et vous avez eu peur ? »", "Quando terminou a história, a mais nova perguntou: “E o senhor teve medo?”", "Cuando hubo terminado su historia, la más pequeña preguntó: «¿Y tuvo miedo?»"],
    ["Marin", "Peur ? Non, mon enfant. J'étais terrifié !", "Medo? Não, minha criança. Eu estava aterrorizado!", "¿Miedo? No, pequeña. ¡Estaba aterrorizado!"],
    ["Narrateur", "Et tous éclatèrent de rire, tandis que le vent sifflait au-dehors.", "E todos caíram na gargalhada, enquanto o vento assobiava lá fora.", "Y todos estallaron en carcajadas, mientras el viento silbaba fuera."]
  ],
  voc: [
    ["le marin", "o marinheiro", "el marinero"],
    ["envahir", "invadir", "invadir"],
    ["le récit", "o relato / a narrativa", "el relato"],
    ["immobile", "imóvel", "inmóvil"],
    ["le frisson", "o arrepio", "el escalofrío"],
    ["parcourir (fig.)", "percorrer", "recorrer"],
    ["la tempête", "a tempestade", "la tempestad"],
    ["se déchaîner", "enfurecer-se / desencadear-se", "desatarse / desencadenarse"],
    ["terrifié(e)", "aterrorizado(a)", "aterrorizado(a)"],
    ["éclater de rire", "cair na gargalhada", "estallar en carcajadas"],
    ["siffler", "assobiar / sibilar", "silbar"],
    ["au-dehors", "lá fora", "fuera / afuera"]
  ],
  gram: {
    pt: "<b>Os tempos do relato literário</b><br><br>Num romance, o sistema de tempos é diferente da fala:<br>• <b>Passé simple</b> — ações principais: <i>il s'assit, il commença, la mer se déchaîna</i><br>• <b>Imparfait</b> — cenário, descrição: <i>les enfants l'écoutaient, le vent sifflait</i><br>• <b>Plus-que-parfait</b> — anterioridade em relação ao imparfait: <i>je n'avais jamais quitté</i><br>• <b>Passé antérieur</b> — ação <b>imediatamente anterior</b> a um passé simple, depois de <i>quand, lorsque, dès que, après que, à peine</i>:<br><i>Lorsqu'il <b>eut fermé</b> la porte, un silence envahit la pièce.</i><br><br><b>Formação do passé antérieur:</b> <i>avoir / être</i> no <b>passé simple</b> + particípio:<br>il <b>eut</b> fini · ils <b>eurent</b> fini · il <b>fut</b> parti · elles <b>furent</b> arrivées<br><br>Na fala, corresponde ao <b>passé composé</b> ou ao <b>plus-que-parfait</b>.",
    es: "<b>Los tiempos del relato literario</b><br><br>En una novela, el sistema de tiempos es distinto del habla:<br>• <b>Passé simple</b> — acciones principales: <i>il s'assit, il commença, la mer se déchaîna</i><br>• <b>Imparfait</b> — escenario, descripción: <i>les enfants l'écoutaient, le vent sifflait</i><br>• <b>Plus-que-parfait</b> — anterioridad respecto al imparfait: <i>je n'avais jamais quitté</i><br>• <b>Passé antérieur</b> — acción <b>inmediatamente anterior</b> a un passé simple, tras <i>quand, lorsque, dès que, après que, à peine</i>:<br><i>Lorsqu'il <b>eut fermé</b> la porte, un silence envahit la pièce.</i> (= Cuando hubo cerrado…)<br><br><b>Formación del passé antérieur:</b> <i>avoir / être</i> en <b>passé simple</b> + participio:<br>il <b>eut</b> fini · ils <b>eurent</b> fini · il <b>fut</b> parti · elles <b>furent</b> arrivées<br><br>Equivale al pretérito anterior español (“hubo terminado”), igual de literario."
  },
  ex: [
    ["Dès qu'il ___ fini, il sortit.", "eut", ["eut", "avait", "a"]],
    ["Lorsqu'elle ___ arrivée, la fête commença.", "fut", ["fut", "eut", "était"]],
    ["À peine ___-il parlé que tous se turent.", "eut", ["eut", "avait", "a"]],
    ["Cette nuit-là, la mer ___. (passé simple)", "se déchaîna", ["se déchaîna", "se déchaînait", "s'est déchaînée"]]
  ]
},
{
  id: 102, fr: "Le seul qui puisse…", pt: "Subjuntivo nas relativas", es: "Subjuntivo en las relativas",
  dlg: [
    ["Directrice", "Nous cherchons un traducteur qui sache le portugais, l'espagnol et le français.", "Procuramos um tradutor que saiba português, espanhol e francês.", "Buscamos un traductor que sepa portugués, español y francés."],
    ["DRH", "J'ai un candidat qui parle ces trois langues couramment.", "Tenho um candidato que fala essas três línguas fluentemente.", "Tengo un candidato que habla esos tres idiomas con fluidez."],
    ["Directrice", "Parfait. C'est le seul qui puisse traduire nos contrats juridiques ?", "Perfeito. É o único que pode traduzir nossos contratos jurídicos?", "Perfecto. ¿Es el único que pueda traducir nuestros contratos jurídicos?"],
    ["DRH", "C'est le meilleur traducteur que je connaisse. Il n'y a personne qui soit aussi rigoureux.", "É o melhor tradutor que conheço. Não há ninguém que seja tão rigoroso.", "Es el mejor traductor que conozco. No hay nadie que sea tan riguroso."],
    ["Directrice", "Y a-t-il quelqu'un dans l'équipe qui ait déjà travaillé avec lui ?", "Há alguém na equipe que já tenha trabalhado com ele?", "¿Hay alguien en el equipo que ya haya trabajado con él?"],
    ["DRH", "Oui, Julien. Il dit que c'est le premier collaborateur qui lui ait rendu un travail sans aucune faute.", "Sim, o Julien. Ele diz que é o primeiro colaborador que lhe entregou um trabalho sem nenhum erro.", "Sí, Julien. Dice que es el primer colaborador que le haya entregado un trabajo sin ninguna falta."],
    ["Directrice", "Impressionnant. Organisez un entretien dès que possible.", "Impressionante. Marque uma entrevista o quanto antes.", "Impresionante. Organice una entrevista lo antes posible."],
    ["DRH", "Je m'en occupe. Je vous trouverai un créneau qui vous convienne.", "Eu cuido disso. Vou encontrar um horário que lhe convenha.", "Me encargo. Le encontraré un hueco que le venga bien."]
  ],
  voc: [
    ["le traducteur / la traductrice", "o(a) tradutor(a)", "el / la traductor(a)"],
    ["la DRH (direction des ressources humaines)", "o RH (recursos humanos)", "RR. HH. (recursos humanos)"],
    ["couramment", "fluentemente", "con fluidez"],
    ["juridique", "jurídico(a)", "jurídico(a)"],
    ["rigoureux / rigoureuse", "rigoroso(a)", "riguroso(a)"],
    ["le / la seul(e) qui + subj.", "o(a) único(a) que", "el / la único(a) que"],
    ["le premier / dernier qui + subj.", "o primeiro / último que", "el primero / último que"],
    ["il n'y a personne qui + subj.", "não há ninguém que", "no hay nadie que"],
    ["le collaborateur", "o colaborador", "el colaborador"],
    ["impressionnant(e)", "impressionante", "impresionante"],
    ["le créneau", "o horário livre / a brecha na agenda", "el hueco / la franja horaria"],
    ["convenir à", "convir a / ser conveniente para", "convenir / venir bien a"]
  ],
  gram: {
    pt: "<b>Subjuntivo em orações relativas</b><br>Depois de <i>qui, que, où, dont</i>, usa-se o subjuntivo quando a existência ou a característica é <b>incerta, desejada ou única</b>:<br><br>• <b>Busca / desejo</b> (ainda não se sabe se existe): <i>Je cherche un traducteur qui <b>sache</b> trois langues.</i><br>× com certeza: <i>J'ai un candidat qui <b>parle</b> trois langues.</i> (indicativo)<br><br>• <b>Negação / pergunta sobre existência:</b> <i>Il n'y a personne qui <b>soit</b> aussi rigoureux. Y a-t-il quelqu'un qui <b>ait</b>…?</i><br><br>• <b>Depois de superlativo e “único”</b> (<i>le seul, l'unique, le premier, le dernier, le meilleur</i>), para expressar subjetividade:<br><i>C'est le meilleur traducteur que je <b>connaisse</b>.</i><br><i>C'est le seul qui <b>puisse</b> le faire.</i><br>(O indicativo também é possível se for um fato objetivo: <i>C'est le premier homme qui <b>a marché</b> sur la Lune.</i>)",
    es: "<b>Subjuntivo en oraciones relativas</b><br>Tras <i>qui, que, où, dont</i>, se usa el subjuntivo cuando la existencia o la característica es <b>incierta, deseada o única</b> — ¡como en español!<br><br>• <b>Búsqueda / deseo</b> (no se sabe si existe): <i>Je cherche un traducteur qui <b>sache</b> trois langues.</i> (que sepa)<br>vs con certeza: <i>J'ai un candidat qui <b>parle</b> trois langues.</i> (indicativo)<br><br>• <b>Negación / pregunta sobre la existencia:</b> <i>Il n'y a personne qui <b>soit</b> aussi rigoureux. Y a-t-il quelqu'un qui <b>ait</b>…?</i><br><br>• <b>Tras superlativo y “único”</b> (<i>le seul, l'unique, le premier, le dernier, le meilleur</i>), para expresar subjetividad:<br><i>C'est le meilleur traducteur que je <b>connaisse</b>.</i><br><i>C'est le seul qui <b>puisse</b> le faire.</i><br>(El indicativo también es posible si es un hecho objetivo: <i>C'est le premier homme qui <b>a marché</b> sur la Lune.</i>)"
  },
  ex: [
    ["Je cherche un appartement qui ___ un jardin.", "ait", ["ait", "a", "aura"]],
    ["J'ai trouvé un appartement qui ___ un jardin.", "a", ["a", "ait", "avait eu"]],
    ["C'est le meilleur film que j'___ vu.", "aie", ["aie", "ai", "avais"]],
    ["Il n'y a personne qui ___ répondre.", "sache", ["sache", "sait", "saura"]]
  ]
},
{
  id: 103, fr: "Qui ne risque rien n'a rien", pt: "Provérbios", es: "Refranes",
  dlg: [
    ["Grand-père", "Alors, tu hésites encore à créer ton entreprise ?", "Então, você ainda hesita em criar sua empresa?", "¿Todavía dudas en crear tu empresa?"],
    ["Petite-fille", "Oui, j'ai peur d'échouer.", "Sim, tenho medo de fracassar.", "Sí, tengo miedo de fracasar."],
    ["Grand-père", "Qui ne risque rien n'a rien, ma chérie !", "Quem não arrisca não petisca, minha querida!", "¡Quien no se arriesga no gana nada, cariño!"],
    ["Petite-fille", "Je sais, mais je n'ai encore aucun client…", "Eu sei, mas ainda não tenho nenhum cliente…", "Lo sé, pero todavía no tengo ningún cliente…"],
    ["Grand-père", "Petit à petit, l'oiseau fait son nid. Commence modestement.", "De grão em grão, a galinha enche o papo. Comece modestamente.", "Poco a poco se va lejos. Empieza modestamente."],
    ["Petite-fille", "Un ami m'a déjà promis un gros contrat.", "Um amigo já me prometeu um contrato grande.", "Un amigo ya me ha prometido un gran contrato."],
    ["Grand-père", "Attention : il ne faut pas vendre la peau de l'ours avant de l'avoir tué. Attends la signature !", "Cuidado: não conte com o ovo antes de a galinha botar. Espere a assinatura!", "Cuidado: no vendas la piel del oso antes de cazarlo. ¡Espera a la firma!"],
    ["Petite-fille", "Tu as raison. De toute façon, mieux vaut tard que jamais !", "Você tem razão. De qualquer forma, antes tarde do que nunca!", "Tienes razón. ¡De todos modos, más vale tarde que nunca!"]
  ],
  voc: [
    ["le proverbe", "o provérbio", "el refrán / el proverbio"],
    ["échouer", "fracassar / falhar", "fracasar"],
    ["qui ne risque rien n'a rien", "quem não arrisca não petisca", "quien no se arriesga no gana nada"],
    ["petit à petit, l'oiseau fait son nid", "de grão em grão, a galinha enche o papo", "poco a poco se va lejos"],
    ["il ne faut pas vendre la peau de l'ours…", "não conte com o ovo antes da galinha", "no vendas la piel del oso antes de cazarlo"],
    ["mieux vaut tard que jamais", "antes tarde do que nunca", "más vale tarde que nunca"],
    ["l'habit ne fait pas le moine", "o hábito não faz o monge", "el hábito no hace al monje"],
    ["tel père, tel fils", "tal pai, tal filho", "de tal palo, tal astilla"],
    ["après la pluie, le beau temps", "depois da tempestade vem a bonança", "después de la tormenta llega la calma"],
    ["qui sème le vent récolte la tempête", "quem semeia vento colhe tempestade", "quien siembra vientos recoge tempestades"],
    ["à bon chat, bon rat", "a cada um o seu par / o feitiço contra o feiticeiro", "donde las dan, las toman"],
    ["modestement", "modestamente", "modestamente"]
  ],
  gram: {
    pt: "<b>Provérbios — sabedoria em fórmulas fixas</b><br>Têm estruturas antigas que não seguem as regras modernas:<br><br>• <b>Qui</b> = “quem” (sem antecedente): <i><b>Qui</b> ne risque rien n'a rien. <b>Qui</b> sème le vent récolte la tempête.</i><br>• Sem artigo: <i>Tel père, tel fils. Bonne renommée vaut mieux que ceinture dorée.</i><br>• <i>Il ne faut pas</i> + infinitivo (conselho): <i>Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.</i><br>• Comparativo sem artigo: <i><b>Mieux vaut</b> tard que jamais. <b>Mieux vaut</b> prévenir que guérir.</i><br><br><b>Outros muito usados:</b><br><i>Pierre qui roule n'amasse pas mousse. · Quand le chat n'est pas là, les souris dansent. · Les murs ont des oreilles. · Chacun son métier, les vaches seront bien gardées. · L'appétit vient en mangeant. · Il n'y a pas de fumée sans feu.</i><br><br><b>No C2:</b> você reconhece os provérbios, inclusive quando são <b>deformados</b> na imprensa e na publicidade (ex.: <i>Qui ne risque rien n'a rien… sauf des économies !</i>).",
    es: "<b>Refranes — sabiduría en fórmulas fijas</b><br>Tienen estructuras antiguas que no siguen las reglas modernas:<br><br>• <b>Qui</b> = “quien” (sin antecedente): <i><b>Qui</b> ne risque rien n'a rien. <b>Qui</b> sème le vent récolte la tempête.</i><br>• Sin artículo: <i>Tel père, tel fils. Bonne renommée vaut mieux que ceinture dorée.</i><br>• <i>Il ne faut pas</i> + infinitivo (consejo): <i>Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.</i><br>• Comparativo sin artículo: <i><b>Mieux vaut</b> tard que jamais. <b>Mieux vaut</b> prévenir que guérir.</i><br><br><b>Otros muy usados:</b><br><i>Pierre qui roule n'amasse pas mousse. · Quand le chat n'est pas là, les souris dansent. · Les murs ont des oreilles. · Chacun son métier, les vaches seront bien gardées. · L'appétit vient en mangeant. · Il n'y a pas de fumée sans feu.</i><br><br><b>En el C2:</b> reconoces los refranes, incluso cuando se <b>deforman</b> en la prensa y la publicidad (ej.: <i>Qui ne risque rien n'a rien… sauf des économies !</i>)."
  },
  ex: [
    ["Qui ne risque ___ n'a rien.", "rien", ["rien", "pas", "jamais"]],
    ["Mieux vaut ___ que jamais.", "tard", ["tard", "tôt", "souvent"]],
    ["Petit à petit, l'oiseau fait son ___.", "nid", ["nid", "chant", "vol"]],
    ["L'habit ne fait pas le ___.", "moine", ["moine", "roi", "prêtre"]]
  ]
},
{
  id: 104, fr: "A priori, a fortiori…", pt: "Latinismos e locuções", es: "Latinismos y locuciones",
  dlg: [
    ["Avocat", "A priori, votre dossier est solide. Mais il faudra le prouver.", "A princípio, seu processo é sólido. Mas será preciso provar.", "A priori, su expediente es sólido. Pero habrá que demostrarlo."],
    ["Cliente", "Et si la partie adverse conteste ?", "E se a parte contrária contestar?", "¿Y si la parte contraria lo impugna?"],
    ["Avocat", "Si un simple employé avait accès aux documents, a fortiori le directeur les connaissait.", "Se um simples funcionário tinha acesso aos documentos, com mais razão o diretor os conhecia.", "Si un simple empleado tenía acceso a los documentos, con mayor razón el director los conocía."],
    ["Cliente", "Mais officiellement, il n'en était pas responsable.", "Mas oficialmente, ele não era responsável por isso.", "Pero oficialmente no era responsable de ello."],
    ["Avocat", "Peut-être, mais de facto, c'est lui qui prenait les décisions.", "Talvez, mas de fato era ele quem tomava as decisões.", "Quizá, pero de facto era él quien tomaba las decisiones."],
    ["Cliente", "Et le délai ? On est presque à la fin du mois.", "E o prazo? Estamos quase no fim do mês.", "¿Y el plazo? Estamos casi a fin de mes."],
    ["Avocat", "Nous avons déposé la plainte in extremis, la veille de la date limite. C'était la condition sine qua non.", "Registramos a queixa in extremis, na véspera do prazo final. Era a condição sine qua non.", "Presentamos la denuncia in extremis, la víspera de la fecha límite. Era la condición sine qua non."],
    ["Cliente", "Merci, maître. Je vous fais confiance, grosso modo !", "Obrigada, doutor. Confio no senhor, grosso modo!", "Gracias, letrado. ¡Confío en usted, grosso modo!"]
  ],
  voc: [
    ["a priori", "a princípio / à primeira vista", "a priori / en principio"],
    ["a posteriori", "a posteriori / depois", "a posteriori"],
    ["a fortiori", "com mais razão ainda", "con mayor razón"],
    ["de facto", "de fato (na prática)", "de facto / de hecho"],
    ["in extremis", "no último instante", "in extremis / en el último momento"],
    ["sine qua non", "indispensável (condição)", "sine qua non"],
    ["grosso modo", "aproximadamente / em linhas gerais", "grosso modo / a grandes rasgos"],
    ["vice versa", "vice-versa", "viceversa"],
    ["la partie adverse", "a parte contrária", "la parte contraria"],
    ["contester", "contestar / impugnar", "impugnar / contestar"],
    ["déposer plainte", "registrar queixa", "presentar una denuncia"],
    ["la date limite", "a data-limite / o prazo final", "la fecha límite"]
  ],
  gram: {
    pt: "<b>Latinismos no francês culto</b><br>São muito usados no direito, na imprensa e na universidade. Escrevem-se <b>sem acento</b> (grafia tradicional) e frequentemente em itálico.<br><br>• <b>a priori</b> — à primeira vista, antes de verificar<br>• <b>a posteriori</b> — depois de verificar, com o recuo<br>• <b>a fortiori</b> — com mais razão ainda<br>• <b>de facto</b> — na prática (× <i>de jure</i> = pelo direito)<br>• <b>in extremis</b> — no último momento<br>• <b>sine qua non</b> — indispensável<br>• <b>grosso modo</b> — em linhas gerais<br>• <b>ad hoc</b> — feito especialmente para isso (<i>une commission ad hoc</i>)<br>• <b>stricto sensu / lato sensu</b> — sentido estrito / amplo<br>• <b>mea culpa</b> — reconhecimento de culpa (<i>faire son mea culpa</i>)<br>• <b>statu quo</b> — situação atual<br>• <b>ex aequo</b> — empatados<br><br><b>Armadilha:</b> <i>a priori</i> em francês também é usado no dia a dia como “em princípio”: <i>A priori, je serai là demain.</i>",
    es: "<b>Latinismos en el francés culto</b><br>Se usan mucho en el derecho, la prensa y la universidad. Se escriben <b>sin tilde</b> (grafía tradicional) y a menudo en cursiva.<br><br>• <b>a priori</b> — a primera vista, antes de comprobar<br>• <b>a posteriori</b> — tras comprobar, con perspectiva<br>• <b>a fortiori</b> — con mayor razón<br>• <b>de facto</b> — en la práctica (vs <i>de jure</i> = de derecho)<br>• <b>in extremis</b> — en el último momento<br>• <b>sine qua non</b> — indispensable<br>• <b>grosso modo</b> — a grandes rasgos<br>• <b>ad hoc</b> — hecho especialmente para ello (<i>une commission ad hoc</i>)<br>• <b>stricto sensu / lato sensu</b> — sentido estricto / amplio<br>• <b>mea culpa</b> — reconocimiento de culpa (<i>faire son mea culpa</i>)<br>• <b>statu quo</b> — situación actual<br>• <b>ex aequo</b> — empatados<br><br><b>Trampa:</b> <i>a priori</i> en francés también se usa en el día a día como “en principio”: <i>A priori, je serai là demain.</i>"
  },
  ex: [
    ["Il est arrivé ___ : une minute avant la fermeture.", "in extremis", ["in extremis", "a priori", "grosso modo"]],
    ["Le diplôme est une condition ___ pour ce poste.", "sine qua non", ["sine qua non", "de facto", "ex aequo"]],
    ["S'il refuse de payer 10 €, ___ il refusera de payer 100 €.", "a fortiori", ["a fortiori", "a priori", "vice versa"]],
    ["Les deux coureurs sont arrivés ___ : même temps.", "ex aequo", ["ex aequo", "in extremis", "statu quo"]]
  ]
},
{
  id: 105, fr: "Le style indirect libre", pt: "Discurso indireto livre", es: "Estilo indirecto libre",
  dlg: [
    ["Professeur", "Lisez ce passage : « Emma regardait par la fenêtre. Elle ne supporterait pas cette vie un jour de plus ! Pourquoi avait-elle accepté ce mariage ? »", "Leiam este trecho: “Emma olhava pela janela. Ela não suportaria aquela vida nem mais um dia! Por que tinha aceitado aquele casamento?”", "Lean este fragmento: «Emma miraba por la ventana. ¡No soportaría esa vida ni un día más! ¿Por qué había aceptado ese matrimonio?»"],
    ["Étudiante", "Qui pose la question ? Le narrateur ou Emma ?", "Quem faz a pergunta? O narrador ou Emma?", "¿Quién hace la pregunta? ¿El narrador o Emma?"],
    ["Professeur", "C'est toute l'ambiguïté ! On entend les pensées d'Emma, mais sans guillemets ni verbe introducteur.", "Aí está toda a ambiguidade! Ouvimos os pensamentos de Emma, mas sem aspas nem verbo introdutor.", "¡Ahí está toda la ambigüedad! Oímos los pensamientos de Emma, pero sin comillas ni verbo introductor."],
    ["Étudiant", "Mais les verbes sont au passé, comme dans le discours indirect.", "Mas os verbos estão no passado, como no discurso indireto.", "Pero los verbos están en pasado, como en el estilo indirecto."],
    ["Professeur", "Exactement. Le style indirect libre mélange les deux : les temps du discours indirect et l'émotion du discours direct.", "Exatamente. O discurso indireto livre mistura os dois: os tempos do indireto e a emoção do direto.", "Exacto. El estilo indirecto libre mezcla ambos: los tiempos del indirecto y la emoción del directo."],
    ["Étudiante", "C'est pour ça qu'il y a un point d'exclamation ?", "É por isso que tem um ponto de exclamação?", "¿Por eso hay un signo de exclamación?"],
    ["Professeur", "Oui. Flaubert l'utilisait beaucoup pour nous faire entrer dans la tête de ses personnages.", "Sim. Flaubert usava muito para nos fazer entrar na cabeça das personagens.", "Sí. Flaubert lo usaba mucho para hacernos entrar en la cabeza de sus personajes."],
    ["Étudiant", "Donc, c'est la voix du personnage, mais filtrée par le narrateur. C'est subtil !", "Então é a voz da personagem, mas filtrada pelo narrador. É sutil!", "Entonces es la voz del personaje, pero filtrada por el narrador. ¡Es sutil!"]
  ],
  voc: [
    ["le passage", "o trecho / a passagem", "el fragmento / el pasaje"],
    ["le narrateur / la narratrice", "o(a) narrador(a)", "el / la narrador(a)"],
    ["le personnage", "a personagem", "el personaje"],
    ["l'ambiguïté", "a ambiguidade", "la ambigüedad"],
    ["les guillemets", "as aspas", "las comillas"],
    ["le point d'exclamation", "o ponto de exclamação", "el signo de exclamación"],
    ["le style indirect libre", "o discurso indireto livre", "el estilo indirecto libre"],
    ["mélanger", "misturar", "mezclar"],
    ["filtrer", "filtrar", "filtrar"],
    ["subtil(e)", "sutil", "sutil"],
    ["supporter", "suportar / aguentar", "soportar / aguantar"],
    ["la pensée", "o pensamento", "el pensamiento"]
  ],
  gram: {
    pt: "<b>As três formas de relatar a fala e o pensamento</b><br><br>1. <b>Discurso direto</b> — aspas, tempos do presente:<br><i>Elle pensa : « Je ne supporterai pas cette vie ! »</i><br><br>2. <b>Discurso indireto</b> — verbo introdutor + <i>que</i>, tempos recuados:<br><i>Elle pensa qu'elle ne supporterait pas cette vie.</i><br><br>3. <b>Discurso indireto livre</b> — sem verbo introdutor, sem <i>que</i>, sem aspas, mas com os <b>tempos e pessoas do indireto</b> e a <b>expressividade do direto</b> (exclamações, perguntas, interjeições):<br><i>Elle regardait par la fenêtre. Elle ne supporterait pas cette vie un jour de plus ! Pourquoi avait-elle accepté ?</i><br><br><b>Como reconhecer:</b> 3ª pessoa + imparfait/condicional/plus-que-parfait + pontuação emotiva + vocabulário da personagem.<br><br>Técnica típica de Flaubert, Zola, Proust — e muito presente na compreensão escrita do DALF C2.",
    es: "<b>Las tres formas de relatar el habla y el pensamiento</b><br><br>1. <b>Estilo directo</b> — comillas, tiempos del presente:<br><i>Elle pensa : « Je ne supporterai pas cette vie ! »</i><br><br>2. <b>Estilo indirecto</b> — verbo introductor + <i>que</i>, tiempos retrasados:<br><i>Elle pensa qu'elle ne supporterait pas cette vie.</i><br><br>3. <b>Estilo indirecto libre</b> — sin verbo introductor, sin <i>que</i>, sin comillas, pero con los <b>tiempos y personas del indirecto</b> y la <b>expresividad del directo</b> (exclamaciones, preguntas, interjecciones):<br><i>Elle regardait par la fenêtre. Elle ne supporterait pas cette vie un jour de plus ! Pourquoi avait-elle accepté ?</i><br><br><b>Cómo reconocerlo:</b> 3ª persona + imparfait/condicional/pluscuamperfecto + puntuación emotiva + vocabulario del personaje.<br><br>Técnica típica de Flaubert, Zola, Proust — y muy presente en la comprensión escrita del DALF C2."
  },
  ex: [
    ["« Il dit : “Je pars.” » est du discours ___.", "direct", ["direct", "indirect", "indirect libre"]],
    ["« Il dit qu'il partait. » est du discours ___.", "indirect", ["indirect", "direct", "indirect libre"]],
    ["« Il regarda sa valise. Il partirait demain, enfin ! » est du style indirect ___.", "libre", ["libre", "direct", "rapporté"]],
    ["Le style indirect libre n'utilise pas de ___.", "guillemets", ["guillemets", "verbes", "pronoms"]]
  ]
},
{
  id: 106, fr: "Jeux de mots", pt: "Humor e trocadilhos", es: "Humor y juegos de palabras",
  dlg: [
    ["Léon", "Tu connais la blague ? Qu'est-ce qu'un crocodile qui surveille la pharmacie ?", "Conhece a piada? O que é um crocodilo que vigia a farmácia?", "¿Te sabes el chiste? ¿Qué es un cocodrilo que vigila la farmacia?"],
    ["Inès", "Non… je donne ma langue au chat.", "Não… desisto.", "No… me rindo."],
    ["Léon", "Un Lacoste-garde ! Comme « garde-côte », tu vois ?", "Um Lacoste-garde! Como “garde-côte” (guarda costeira), entendeu?", "¡Un Lacoste-garde! Como «garde-côte» (guardacostas), ¿lo pillas?"],
    ["Inès", "Ha ha, elle est tirée par les cheveux ! Moi, j'adore les calembours de Raymond Devos.", "Ha ha, essa é forçada! Eu adoro os trocadilhos de Raymond Devos.", "¡Ja, ja, está cogido por los pelos! A mí me encantan los juegos de palabras de Raymond Devos."],
    ["Léon", "Lui, c'était un maître du double sens. Il jouait avec les homophones.", "Ele era um mestre do duplo sentido. Brincava com os homófonos.", "Él era un maestro del doble sentido. Jugaba con los homófonos."],
    ["Inès", "Et les titres des journaux satiriques sont pleins de jeux de mots aussi.", "E as manchetes dos jornais satíricos também estão cheias de trocadilhos.", "Y los titulares de los periódicos satíricos también están llenos de juegos de palabras."],
    ["Léon", "Oui, pour comprendre l'humour français, il faut vraiment maîtriser la langue.", "Sim, para entender o humor francês, é preciso realmente dominar a língua.", "Sí, para entender el humor francés hay que dominar de verdad el idioma."],
    ["Inès", "C'est le test ultime du C2 : rire au bon moment !", "É o teste final do C2: rir na hora certa!", "Es la prueba definitiva del C2: ¡reírse en el momento justo!"]
  ],
  voc: [
    ["la blague", "a piada", "el chiste"],
    ["le jeu de mots / le calembour", "o trocadilho", "el juego de palabras"],
    ["donner sa langue au chat", "desistir de adivinhar", "rendirse / darse por vencido"],
    ["tiré(e) par les cheveux", "forçado(a) / sem lógica", "cogido(a) por los pelos"],
    ["le double sens", "o duplo sentido", "el doble sentido"],
    ["les homophones", "os homófonos", "los homófonos"],
    ["satirique", "satírico(a)", "satírico(a)"],
    ["maîtriser", "dominar", "dominar"],
    ["le garde-côte", "a guarda costeira / o guarda-costas (navio)", "el guardacostas"],
    ["surveiller", "vigiar", "vigilar"],
    ["rire au bon moment", "rir na hora certa", "reírse en el momento justo"],
    ["l'humour", "o humor", "el humor"]
  ],
  gram: {
    pt: "<b>Os mecanismos do humor francês</b><br><br>• <b>Calembour (trocadilho)</b> com homófonos: palavras de sons iguais e sentidos diferentes.<br><i>« Lacoste-garde » ↔ « garde-côte »</i> · <i>verre / vert / vers / ver</i> · <i>mer / mère / maire</i><br>• <b>Duplo sentido</b> (polissemia): <i>« Il a fait un tabac »</i> = fez sucesso (e não “fez tabaco”).<br>• <b>Expressões tomadas ao pé da letra:</b> <i>« Il pleut des cordes… j'ai pris mon escalade ! »</i><br>• <b>Contrepèterie</b> (trocar sons entre palavras), típica do jornal satírico <i>Le Canard enchaîné</i>.<br>• <b>Ironia e understatement</b> (litote): muito presentes na conversa cotidiana.<br>• <b>Humor de situação e de registro:</b> usar uma linguagem muito formal para algo banal.<br><br><b>Por que é difícil?</b> O humor exige conhecer: os sons (homofonia), os vários sentidos das palavras, as expressões fixas e a cultura (personalidades, política, publicidade).",
    es: "<b>Los mecanismos del humor francés</b><br><br>• <b>Calembour (juego de palabras)</b> con homófonos: palabras de sonido igual y sentido distinto.<br><i>« Lacoste-garde » ↔ « garde-côte »</i> · <i>verre / vert / vers / ver</i> · <i>mer / mère / maire</i><br>• <b>Doble sentido</b> (polisemia): <i>« Il a fait un tabac »</i> = tuvo mucho éxito (y no “hizo tabaco”).<br>• <b>Expresiones tomadas al pie de la letra:</b> <i>« Il pleut des cordes… j'ai pris mon escalade ! »</i><br>• <b>Contrepèterie</b> (intercambiar sonidos entre palabras), típica del periódico satírico <i>Le Canard enchaîné</i>.<br>• <b>Ironía y understatement</b> (lítote): muy presentes en la conversación cotidiana.<br>• <b>Humor de situación y de registro:</b> usar un lenguaje muy formal para algo banal.<br><br><b>¿Por qué es difícil?</b> El humor exige conocer: los sonidos (homofonía), los distintos sentidos de las palabras, las expresiones fijas y la cultura (personajes, política, publicidad)."
  },
  ex: [
    ["Je ne sais pas, je donne ma langue au ___.", "chat", ["chat", "chien", "loup"]],
    ["Cette blague est tirée par les ___.", "cheveux", ["cheveux", "oreilles", "pieds"]],
    ["« Vert », « verre » et « ver » sont des ___.", "homophones", ["homophones", "synonymes", "antonymes"]],
    ["« Il a fait un ___ » = il a eu un grand succès.", "tabac", ["tabac", "café", "fromage"]]
  ]
},
{
  id: 107, fr: "Je me vois contraint de…", pt: "Registros extremos", es: "Registros extremos",
  dlg: [
    ["Narratrice", "Même situation, trois registres. Paul veut quitter une soirée ennuyeuse.", "Mesma situação, três registros. Paul quer sair de uma festa chata.", "Misma situación, tres registros. Paul quiere irse de una fiesta aburrida."],
    ["Paul (familier)", "Bon, j'me casse, c'est trop la loose ici. Salut !", "Bom, tô vazando, isso aqui tá muito mala. Falou!", "Bueno, me piro, esto es un muermo. ¡Chao!"],
    ["Paul (courant)", "Bon, je vais y aller, je suis un peu fatigué. Bonne soirée !", "Bom, vou indo, estou um pouco cansado. Boa noite!", "Bueno, me voy a ir, estoy un poco cansado. ¡Buenas noches!"],
    ["Paul (soutenu)", "Je me vois contraint de prendre congé. Je vous prie de bien vouloir m'excuser.", "Vejo-me obrigado a me retirar. Peço que tenham a bondade de me desculpar.", "Me veo obligado a despedirme. Les ruego tengan a bien disculparme."],
    ["Étudiante", "Et le registre soutenu, on l'utilise vraiment à l'oral ?", "E o registro culto é usado mesmo na fala?", "¿Y el registro culto se usa de verdad al hablar?"],
    ["Narratrice", "Rarement, sauf dans des situations très officielles, ou par humour !", "Raramente, a não ser em situações muito oficiais, ou por humor!", "Rara vez, salvo en situaciones muy oficiales, ¡o por humor!"],
    ["Étudiante", "Donc, le niveau C2, c'est savoir passer d'un registre à l'autre ?", "Então, o nível C2 é saber passar de um registro para outro?", "Entonces, ¿el nivel C2 es saber pasar de un registro a otro?"],
    ["Narratrice", "Exactement : comprendre les trois et choisir le bon selon l'interlocuteur.", "Exatamente: entender os três e escolher o certo conforme o interlocutor.", "Exacto: entender los tres y elegir el adecuado según el interlocutor."]
  ],
  voc: [
    ["le registre familier", "o registro familiar / informal", "el registro coloquial"],
    ["le registre courant", "o registro padrão", "el registro estándar"],
    ["le registre soutenu", "o registro culto / formal", "el registro culto"],
    ["se casser (fam.)", "vazar / ir embora", "pirarse / largarse"],
    ["c'est la loose (fam.)", "é um fracasso / um saco", "es un desastre / un muermo"],
    ["prendre congé (sout.)", "despedir-se / retirar-se", "despedirse / retirarse"],
    ["se voir contraint(e) de", "ver-se obrigado(a) a", "verse obligado(a) a"],
    ["je vous prie de bien vouloir", "peço que tenha a bondade de", "le ruego tenga a bien"],
    ["la bagnole / la voiture / le véhicule", "a caranga / o carro / o veículo", "el buga / el coche / el vehículo"],
    ["bouffer / manger / se restaurer", "rangar / comer / alimentar-se", "zampar / comer / alimentarse"],
    ["l'interlocuteur / l'interlocutrice", "o(a) interlocutor(a)", "el / la interlocutor(a)"],
    ["rarement", "raramente", "rara vez"]
  ],
  gram: {
    pt: "<b>A escala dos registros</b><br><br>| Familiar | Padrão | Culto |<br>• <i>bosser</i> | <i>travailler</i> | <i>œuvrer</i><br>• <i>la bouffe</i> | <i>la nourriture</i> | <i>les mets</i><br>• <i>le fric</i> | <i>l'argent</i> | <i>les fonds / les deniers</i><br>• <i>se barrer</i> | <i>partir</i> | <i>prendre congé / s'en aller</i><br>• <i>piger</i> | <i>comprendre</i> | <i>saisir / appréhender</i><br>• <i>la flotte</i> | <i>l'eau</i> | <i>l'onde</i> (poético)<br>• <i>T'inquiète !</i> | <i>Ne t'inquiète pas.</i> | <i>Soyez sans crainte.</i><br><br><b>Marcas gramaticais do culto:</b> inversão, <i>ne</i> sem <i>pas</i> (<i>je n'ose</i>), passé simple e subjuntivo imperfeito na escrita, vocabulário raro, períodos longos.<br><b>Marcas do familiar:</b> queda do <i>ne</i>, <i>on</i> = nous, elisões (<i>j'sais</i>), gírias, verlan, <i>ça</i>, frases curtas.<br><br><b>Nível C2:</b> <b>compreender</b> todos os registros e <b>escolher</b> o adequado — usar o culto com amigos soa tão estranho quanto o familiar com um juiz.",
    es: "<b>La escala de registros</b><br><br>| Coloquial | Estándar | Culto |<br>• <i>bosser</i> | <i>travailler</i> | <i>œuvrer</i><br>• <i>la bouffe</i> | <i>la nourriture</i> | <i>les mets</i><br>• <i>le fric</i> | <i>l'argent</i> | <i>les fonds / les deniers</i><br>• <i>se barrer</i> | <i>partir</i> | <i>prendre congé / s'en aller</i><br>• <i>piger</i> | <i>comprendre</i> | <i>saisir / appréhender</i><br>• <i>la flotte</i> | <i>l'eau</i> | <i>l'onde</i> (poético)<br>• <i>T'inquiète !</i> | <i>Ne t'inquiète pas.</i> | <i>Soyez sans crainte.</i><br><br><b>Marcas gramaticales del culto:</b> inversión, <i>ne</i> sin <i>pas</i> (<i>je n'ose</i>), passé simple y subjuntivo imperfecto en la escritura, vocabulario raro, períodos largos.<br><b>Marcas del coloquial:</b> caída del <i>ne</i>, <i>on</i> = nous, elisiones (<i>j'sais</i>), argot, verlan, <i>ça</i>, frases cortas.<br><br><b>Nivel C2:</b> <b>entender</b> todos los registros y <b>elegir</b> el adecuado — usar el culto con amigos suena tan raro como el coloquial con un juez."
  },
  ex: [
    ["« Bosser » (familier) = « ___ » (courant).", "travailler", ["travailler", "bouger", "boire"]],
    ["« Je me vois contraint de prendre ___. » (partir, soutenu)", "congé", ["congé", "la porte", "l'air"]],
    ["« Le fric » est le registre familier de « l'___ ».", "argent", ["argent", "or", "eau"]],
    ["« Piger » (familier) = « ___ » (courant).", "comprendre", ["comprendre", "piquer", "partir"]]
  ]
},
{
  id: 108, fr: "Il a arrêté de fumer", pt: "O implícito: pressupostos e subentendidos", es: "Lo implícito: presupuestos y sobreentendidos",
  dlg: [
    ["Professeure", "Analysons cette phrase : « Marc a arrêté de fumer. » Qu'est-ce qu'elle nous apprend ?", "Vamos analisar esta frase: “Marc parou de fumar.” O que ela nos diz?", "Analicemos esta frase: «Marc ha dejado de fumar». ¿Qué nos dice?"],
    ["Étudiant", "Que Marc ne fume plus.", "Que Marc não fuma mais.", "Que Marc ya no fuma."],
    ["Professeure", "Oui, c'est le posé. Mais elle nous dit aussi autre chose, sans le dire…", "Sim, isso é o posto. Mas ela também nos diz outra coisa, sem dizer…", "Sí, eso es lo dicho. Pero también nos dice otra cosa, sin decirla…"],
    ["Étudiante", "Qu'il fumait avant !", "Que ele fumava antes!", "¡Que antes fumaba!"],
    ["Professeure", "Bravo, c'est le présupposé : même si on nie la phrase, il reste vrai.", "Muito bem, é o pressuposto: mesmo se negarmos a frase, ele continua verdadeiro.", "Muy bien, es el presupuesto: aunque neguemos la frase, sigue siendo verdad."],
    ["Étudiant", "Et si je dis « Il fait froid ici » en regardant la fenêtre ouverte ?", "E se eu disser “Está frio aqui” olhando para a janela aberta?", "¿Y si digo «Hace frío aquí» mirando la ventana abierta?"],
    ["Professeure", "Ça, c'est un sous-entendu : vous demandez qu'on la ferme, sans le dire. Il dépend du contexte.", "Isso é um subentendido: você pede que a fechem, sem dizer. Depende do contexto.", "Eso es un sobreentendido: pide que la cierren, sin decirlo. Depende del contexto."],
    ["Étudiante", "Donc, lire entre les lignes, c'est comprendre l'implicite !", "Então, ler nas entrelinhas é entender o implícito!", "¡Entonces, leer entre líneas es entender lo implícito!"]
  ],
  voc: [
    ["l'implicite", "o implícito", "lo implícito"],
    ["l'explicite", "o explícito", "lo explícito"],
    ["le posé", "o posto (o que é dito)", "lo dicho / lo planteado"],
    ["le présupposé", "o pressuposto", "el presupuesto"],
    ["le sous-entendu", "o subentendido", "el sobreentendido"],
    ["lire entre les lignes", "ler nas entrelinhas", "leer entre líneas"],
    ["sous-entendre", "subentender / insinuar", "dar a entender / insinuar"],
    ["le contexte", "o contexto", "el contexto"],
    ["nier une phrase", "negar uma frase", "negar una frase"],
    ["recommencer à", "recomeçar a / voltar a", "volver a / recomenzar"],
    ["apprendre (qqch à qqn)", "informar / ensinar (algo a alguém)", "enseñar / informar"],
    ["sans le dire", "sem dizer", "sin decirlo"]
  ],
  gram: {
    pt: "<b>O implícito: dizer sem dizer</b><br><br><b>1. O posto</b> — o que é afirmado diretamente.<br><i>Marc a arrêté de fumer.</i> → posto: Marc não fuma agora.<br><br><b>2. O pressuposto</b> — informação que a frase dá como certa, que <b>resiste à negação</b>:<br><i>Marc <b>n'a pas</b> arrêté de fumer.</i> → ainda pressupõe que ele fumava.<br>Gatilhos de pressuposto: <i>arrêter de, recommencer, encore, ne… plus, regretter que, le fait que, quand</i> (+ evento), artigos definidos (<i>le roi de France</i> pressupõe que existe).<br><br><b>3. O subentendido</b> — sentido que depende do <b>contexto</b> e da interpretação do ouvinte; quem fala pode negá-lo:<br><i>Il fait froid ici.</i> → “feche a janela” (ou não!)<br><i>Tu as vu l'heure ?</i> → “você está atrasado”<br><br><b>No DALF C2:</b> as perguntas de compreensão testam muito o implícito — a posição do autor raramente é dita de forma explícita.",
    es: "<b>Lo implícito: decir sin decir</b><br><br><b>1. Lo dicho (el posé)</b> — lo que se afirma directamente.<br><i>Marc a arrêté de fumer.</i> → dicho: Marc no fuma ahora.<br><br><b>2. El presupuesto</b> — información que la frase da por cierta, que <b>resiste a la negación</b>:<br><i>Marc <b>n'a pas</b> arrêté de fumer.</i> → sigue presuponiendo que fumaba.<br>Activadores de presupuesto: <i>arrêter de, recommencer, encore, ne… plus, regretter que, le fait que, quand</i> (+ suceso), artículos definidos (<i>le roi de France</i> presupone que existe).<br><br><b>3. El sobreentendido</b> — sentido que depende del <b>contexto</b> y de la interpretación del oyente; quien habla puede negarlo:<br><i>Il fait froid ici.</i> → “cierra la ventana” (¡o no!)<br><i>Tu as vu l'heure ?</i> → “llegas tarde”<br><br><b>En el DALF C2:</b> las preguntas de comprensión evalúan mucho lo implícito — la postura del autor rara vez se dice de forma explícita."
  },
  ex: [
    ["« Il a recommencé à jouer » présuppose qu'il jouait ___.", "avant", ["avant", "jamais", "maintenant"]],
    ["« Tu as vu l'heure ? » est souvent un ___ : tu es en retard.", "sous-entendu", ["sous-entendu", "présupposé", "posé"]],
    ["Le présupposé reste vrai même si on ___ la phrase.", "nie", ["nie", "répète", "écrit"]],
    ["Comprendre l'implicite, c'est lire entre les ___.", "lignes", ["lignes", "mots", "pages"]]
  ]
},
{
  id: 109, fr: "Ils se sont parlé", pt: "Concordâncias difíceis", es: "Concordancias difíciles",
  dlg: [
    ["Correctrice", "Dans votre texte, vous avez écrit « ils se sont parlés ». Il y a une faute.", "No seu texto, você escreveu “ils se sont parlés”. Há um erro.", "En su texto ha escrito «ils se sont parlés». Hay una falta."],
    ["Auteur", "Pourtant, avec être, le participe s'accorde avec le sujet, non ?", "Mas com être o particípio concorda com o sujeito, não?", "Pero con être el participio concuerda con el sujeto, ¿no?"],
    ["Correctrice", "Pas avec les verbes pronominaux ! On parle à quelqu'un : « se » est complément indirect. Donc : « ils se sont parlé ».", "Não com os pronominais! Fala-se a alguém: “se” é objeto indireto. Então: “ils se sont parlé”.", "¡No con los pronominales! Se habla a alguien: «se» es complemento indirecto. Por tanto: «ils se sont parlé»."],
    ["Auteur", "Et « elle s'est lavée » ?", "E “elle s'est lavée”?", "¿Y «elle s'est lavée»?"],
    ["Correctrice", "Correct : elle a lavé qui ? Elle-même, COD placé avant. Mais « elle s'est lavé les mains » : le COD, ce sont les mains, placé après.", "Correto: ela lavou quem? A si mesma, objeto direto antes. Mas “elle s'est lavé les mains”: o objeto direto são as mãos, depois.", "Correcto: ¿a quién lavó? A sí misma, COD antes. Pero «elle s'est lavé les mains»: el COD son las manos, colocado después."],
    ["Auteur", "Quelle subtilité ! Et pour « les années qu'il a vécu » ?", "Que sutileza! E “les années qu'il a vécu”?", "¡Qué sutileza! ¿Y «les années qu'il a vécu»?"],
    ["Correctrice", "Bonne question ! Il a vécu pendant ces années : complément de temps, pas de COD, donc pas d'accord. Mais « les aventures qu'il a vécues » : là, on accorde.", "Boa pergunta! Ele viveu durante esses anos: complemento de tempo, não é objeto direto, então não concorda. Mas “les aventures qu'il a vécues”: aí concorda.", "¡Buena pregunta! Vivió durante esos años: complemento de tiempo, no es COD, así que no concuerda. Pero «les aventures qu'il a vécues»: ahí sí."],
    ["Auteur", "Même les Français se trompent, j'imagine !", "Até os franceses erram, imagino!", "¡Hasta los franceses se equivocan, me imagino!"]
  ],
  voc: [
    ["le correcteur / la correctrice", "o(a) revisor(a)", "el / la corrector(a)"],
    ["le verbe pronominal", "o verbo pronominal", "el verbo pronominal"],
    ["s'accorder avec", "concordar com", "concordar con"],
    ["le complément d'objet direct (COD)", "o objeto direto", "el complemento directo"],
    ["le complément d'objet indirect (COI)", "o objeto indireto", "el complemento indirecto"],
    ["le complément de temps", "o adjunto de tempo", "el complemento de tiempo"],
    ["se parler", "falar-se / conversar", "hablarse"],
    ["se laver les mains", "lavar as mãos", "lavarse las manos"],
    ["la subtilité", "a sutileza", "la sutileza"],
    ["l'aventure", "a aventura", "la aventura"],
    ["se tromper", "enganar-se / errar", "equivocarse"],
    ["placé(e) avant / après", "colocado(a) antes / depois", "colocado(a) antes / después"]
  ],
  gram: {
    pt: "<b>Concordância do particípio com verbos pronominais</b><br>Regra de ouro: comporte-se como se o auxiliar fosse <b>avoir</b> e pergunte: o pronome <i>se</i> é <b>objeto direto</b>?<br><br>• <b>Sim</b> (se = COD) → concorda: <i>Elle s'est <b>lavée</b>.</i> (lavou a si mesma) · <i>Ils se sont <b>vus</b>.</i> (viram-se)<br>• <b>Não</b> (se = COI, verbo com <i>à</i>) → não concorda: <i>Ils se sont <b>parlé</b>.</i> (parler <b>à</b>) · <i>Elles se sont <b>téléphoné</b>, <b>souri</b>, <b>plu</b>, <b>succédé</b>.</i><br>• <b>COD depois do verbo</b> → não concorda: <i>Elle s'est <b>lavé</b> les mains.</i> · Mas: <i>Les mains qu'elle s'est <b>lavées</b>.</i><br>• <b>Verbos essencialmente pronominais</b> (só existem com se) → concordam com o sujeito: <i>Elle s'est <b>souvenue</b>, <b>évanouie</b>, <b>enfuie</b>.</i><br><br><b>Particípios com complemento de medida/tempo:</b><br><i>les vingt ans qu'il a <b>vécu</b></i> (durante) × <i>les aventures qu'il a <b>vécues</b></i> (COD)<br><i>les 10 euros que ça a <b>coûté</b></i> (sem concordância)",
    es: "<b>Concordancia del participio con verbos pronominales</b><br>Regla de oro: actúa como si el auxiliar fuera <b>avoir</b> y pregúntate: ¿el pronombre <i>se</i> es <b>complemento directo</b>?<br><br>• <b>Sí</b> (se = COD) → concuerda: <i>Elle s'est <b>lavée</b>.</i> (se lavó a sí misma) · <i>Ils se sont <b>vus</b>.</i> (se vieron)<br>• <b>No</b> (se = COI, verbo con <i>à</i>) → no concuerda: <i>Ils se sont <b>parlé</b>.</i> (parler <b>à</b>) · <i>Elles se sont <b>téléphoné</b>, <b>souri</b>, <b>plu</b>, <b>succédé</b>.</i><br>• <b>COD después del verbo</b> → no concuerda: <i>Elle s'est <b>lavé</b> les mains.</i> · Pero: <i>Les mains qu'elle s'est <b>lavées</b>.</i><br>• <b>Verbos esencialmente pronominales</b> (solo existen con se) → concuerdan con el sujeto: <i>Elle s'est <b>souvenue</b>, <b>évanouie</b>, <b>enfuie</b>.</i><br><br><b>Participios con complemento de medida/tiempo:</b><br><i>les vingt ans qu'il a <b>vécu</b></i> (durante) vs <i>les aventures qu'il a <b>vécues</b></i> (COD)<br><i>les 10 euros que ça a <b>coûté</b></i> (sin concordancia)"
  },
  ex: [
    ["Elles se sont ___ au téléphone hier.", "parlé", ["parlé", "parlées", "parlés"]],
    ["Marie s'est ___ ce matin.", "lavée", ["lavée", "lavé", "lavés"]],
    ["Elle s'est ___ les mains avant de manger.", "lavé", ["lavé", "lavée", "lavées"]],
    ["Ils se sont ___ dans la rue. (voir)", "vus", ["vus", "vu", "vues"]]
  ]
},
{
  id: 110, fr: "Conjecture ou conjoncture ?", pt: "Parônimos e homófonos", es: "Parónimos y homófonos",
  dlg: [
    ["Rédacteur", "J'ai écrit : « Dans la conjecture économique actuelle… » Ça va ?", "Escrevi: “Na conjectura econômica atual…” Está certo?", "He escrito: «En la conjetura económica actual…» ¿Está bien?"],
    ["Rédactrice", "Non ! Une conjecture, c'est une hypothèse. Tu veux dire « la conjoncture » : la situation.", "Não! Uma conjectura é uma hipótese. Você quer dizer “la conjoncture”: a conjuntura, a situação.", "¡No! Una conjetura es una hipótesis. Quieres decir «la conjoncture»: la coyuntura, la situación."],
    ["Rédacteur", "Oups ! Et plus loin : « Une crise éminente menace l'Europe. »", "Ops! E mais adiante: “Uma crise eminente ameaça a Europa.”", "¡Uy! Y más adelante: «Una crisis eminente amenaza Europa»."],
    ["Rédactrice", "Encore un piège ! « Éminent » veut dire remarquable. Pour une menace proche, c'est « imminente ».", "Outra armadilha! “Éminent” quer dizer notável. Para uma ameaça próxima, é “imminente”.", "¡Otra trampa! «Éminent» significa destacado. Para una amenaza cercana es «imminente»."],
    ["Rédacteur", "Je suis infecté par les erreurs aujourd'hui…", "Estou infectado de erros hoje…", "Hoy estoy infectado de errores…"],
    ["Rédactrice", "Ou plutôt infesté ! On infeste un lieu, on infecte une plaie.", "Ou melhor, infestado! Infesta-se um lugar, infecta-se uma ferida.", "¡O más bien infestado! Se infesta un lugar, se infecta una herida."],
    ["Rédacteur", "D'accord. J'avoue que la différence n'est pas toujours évidente.", "Tá bom. Confesso que a diferença nem sempre é evidente.", "Vale. Confieso que la diferencia no siempre es evidente."],
    ["Rédactrice", "C'est le quotidien d'un journaliste : chaque mot compte. Bon, je relis la suite !", "É o dia a dia de um jornalista: cada palavra conta. Bom, vou reler o resto!", "Es el día a día de un periodista: cada palabra cuenta. ¡Bueno, releo lo que sigue!"]
  ],
  voc: [
    ["la conjecture", "a conjectura / hipótese", "la conjetura / hipótesis"],
    ["la conjoncture", "a conjuntura / situação", "la coyuntura / situación"],
    ["éminent(e)", "eminente / notável", "eminente / destacado(a)"],
    ["imminent(e)", "iminente / prestes a acontecer", "inminente"],
    ["infecter", "infectar (uma ferida)", "infectar (una herida)"],
    ["infester", "infestar (um lugar)", "infestar (un lugar)"],
    ["le paronyme", "o parônimo", "el parónimo"],
    ["l'homophone", "o homófono", "el homófono"],
    ["la plaie", "a ferida", "la herida / la llaga"],
    ["évident(e)", "evidente / óbvio(a)", "evidente / obvio(a)"],
    ["chaque mot compte", "cada palavra conta", "cada palabra cuenta"],
    ["relire", "reler", "releer"]
  ],
  gram: {
    pt: "<b>Parônimos: palavras parecidas, sentidos diferentes</b><br><br>• <b>conjecture</b> (hipótese) × <b>conjoncture</b> (situação, conjuntura)<br>• <b>éminent</b> (notável) × <b>imminent</b> (prestes a acontecer)<br>• <b>infecter</b> (contaminar) × <b>infester</b> (invadir, infestar)<br>• <b>effraction</b> (arrombamento) × <b>infraction</b> (infração)<br>• <b>prolongation</b> (no tempo) × <b>prolongement</b> (no espaço)<br>• <b>perpétrer</b> (cometer um crime) × <b>perpétuer</b> (fazer durar)<br>• <b>acceptation</b> (sentido de uma palavra) × <b>acception</b><br>• <b>affliger</b> (entristecer) × <b>infliger</b> (impor um castigo)<br><br><b>Homófonos (mesmo som):</b><br><i>cou / coût / coup · sain / saint / sein / seing · vers / verre / vert / ver / vair · tant / temps / tend / taon</i><br><br><b>No C2:</b> a precisão lexical é avaliada; um parônimo errado pode mudar totalmente o sentido de uma frase.",
    es: "<b>Parónimos: palabras parecidas, sentidos distintos</b><br><br>• <b>conjecture</b> (hipótesis) vs <b>conjoncture</b> (coyuntura)<br>• <b>éminent</b> (destacado) vs <b>imminent</b> (a punto de ocurrir)<br>• <b>infecter</b> (contaminar) vs <b>infester</b> (invadir, infestar)<br>• <b>effraction</b> (allanamiento) vs <b>infraction</b> (infracción)<br>• <b>prolongation</b> (en el tiempo) vs <b>prolongement</b> (en el espacio)<br>• <b>perpétrer</b> (cometer un crimen) vs <b>perpétuer</b> (perpetuar)<br>• <b>affliger</b> (entristecer) vs <b>infliger</b> (imponer un castigo)<br><br><b>Homófonos (mismo sonido):</b><br><i>cou / coût / coup · sain / saint / sein / seing · vers / verre / vert / ver / vair · tant / temps / tend / taon</i><br><br><b>En el C2:</b> se evalúa la precisión léxica; un parónimo equivocado puede cambiar totalmente el sentido de una frase."
  },
  ex: [
    ["La ___ économique est difficile cette année. (situation)", "conjoncture", ["conjoncture", "conjecture", "conjonction"]],
    ["Un orage est ___ : il arrive dans cinq minutes.", "imminent", ["imminent", "éminent", "immanent"]],
    ["C'est un ___ professeur, connu dans le monde entier.", "éminent", ["éminent", "imminent", "émanent"]],
    ["La maison est ___ de souris.", "infestée", ["infestée", "infectée", "infusée"]]
  ]
}
);
