// Evangelista Français — conteúdo original, nível B2, lições 61–70
// Formato: dlg = [personagem, francês, português, espanhol]
//          voc = [francês, português, espanhol]
//          ex  = [frase com ___, resposta, [opções]]
window.LICOES = window.LICOES || [];
window.LICOES.push(
{
  id: 61, fr: "Félicitations !", pt: "Subjuntivo passado", es: "Subjuntivo pasado",
  dlg: [
    ["Directrice", "Entrez, Madame Ferreira. Je suis ravie que vous ayez accepté notre proposition.", "Entre, senhora Ferreira. Estou encantada que a senhora tenha aceitado nossa proposta.", "Pase, señora Ferreira. Estoy encantada de que haya aceptado nuestra propuesta."],
    ["Beatriz", "Merci. Je suis surtout heureuse que vous m'ayez fait confiance.", "Obrigada. Estou sobretudo feliz que a senhora tenha confiado em mim.", "Gracias. Sobre todo me alegra que haya confiado en mí."],
    ["Directrice", "Votre dossier était excellent. Bien que vous n'ayez jamais dirigé d'équipe, votre expérience a convaincu le jury.", "Seu currículo era excelente. Embora a senhora nunca tenha dirigido uma equipe, sua experiência convenceu a banca.", "Su expediente era excelente. Aunque nunca haya dirigido un equipo, su experiencia convenció al jurado."],
    ["Beatriz", "Je regrette seulement que mon ancien chef l'ait mal pris.", "Só lamento que meu antigo chefe tenha levado a mal.", "Solo lamento que mi antiguo jefe se lo haya tomado mal."],
    ["Directrice", "C'est dommage qu'il ne soit pas venu vous féliciter, mais c'est humain.", "É uma pena que ele não tenha vindo te parabenizar, mas é humano.", "Es una pena que no haya venido a felicitarla, pero es humano."],
    ["Beatriz", "Vous avez raison. Il faut que j'aie terminé mes dossiers en cours avant de commencer ici ?", "A senhora tem razão. Preciso ter terminado meus processos em andamento antes de começar aqui?", "Tiene razón. ¿Hace falta que haya terminado mis expedientes pendientes antes de empezar aquí?"],
    ["Directrice", "Idéalement, oui. Il est préférable que tout soit réglé d'ici le premier mars.", "Idealmente, sim. É preferível que tudo esteja resolvido até primeiro de março.", "Idealmente, sí. Es preferible que todo esté resuelto antes del uno de marzo."],
    ["Beatriz", "Ce sera fait. Je suis impatiente de rejoindre l'équipe !", "Será feito. Estou ansiosa para fazer parte da equipe!", "Así será. ¡Estoy deseando unirme al equipo!"]
  ],
  voc: [
    ["être ravi(e) que", "estar encantado(a) que", "estar encantado(a) de que"],
    ["faire confiance à", "confiar em", "confiar en"],
    ["le dossier", "o currículo / o processo / o arquivo", "el expediente"],
    ["diriger", "dirigir / chefiar", "dirigir"],
    ["convaincre", "convencer", "convencer"],
    ["le jury", "a banca / o júri", "el jurado / el tribunal"],
    ["mal prendre quelque chose", "levar a mal", "tomarse algo a mal"],
    ["féliciter", "parabenizar", "felicitar"],
    ["en cours", "em andamento", "en curso / pendiente"],
    ["régler", "resolver / acertar", "resolver / arreglar"],
    ["être impatient(e) de", "estar ansioso(a) para", "estar deseando"],
    ["la proposition", "a proposta", "la propuesta"]
  ],
  gram: {
    pt: "<b>Subjuntivo passado (subjonctif passé)</b><br>Usado nas mesmas situações do subjuntivo presente, quando a ação já está <b>concluída</b>.<br><br><b>Formação:</b> <i>avoir</i> ou <i>être</i> no <b>subjuntivo presente</b> + particípio:<br>que j'<b>aie</b> accepté · que tu <b>aies</b> · qu'il <b>ait</b> · que nous <b>ayons</b> · que vous <b>ayez</b> · qu'ils <b>aient</b><br>que je <b>sois</b> venu(e) · qu'elle <b>soit</b> partie · qu'ils <b>soient</b> arrivés<br><br><b>Presente x passado:</b><br><i>Je suis content que tu <b>viennes</b>.</i> (você vem agora/depois)<br><i>Je suis content que tu <b>sois venu</b>.</i> (você já veio)<br><br>Em português: “que você <b>tenha</b> aceitado”; em espanhol: “que <b>haya</b> aceptado”.",
    es: "<b>Subjuntivo pasado (subjonctif passé)</b><br>Se usa en las mismas situaciones que el subjuntivo presente, cuando la acción ya está <b>terminada</b>.<br><br><b>Formación:</b> <i>avoir</i> o <i>être</i> en <b>subjuntivo presente</b> + participio:<br>que j'<b>aie</b> accepté · que tu <b>aies</b> · qu'il <b>ait</b> · que nous <b>ayons</b> · que vous <b>ayez</b> · qu'ils <b>aient</b><br>que je <b>sois</b> venu(e) · qu'elle <b>soit</b> partie · qu'ils <b>soient</b> arrivés<br><br><b>Presente vs pasado:</b><br><i>Je suis content que tu <b>viennes</b>.</i> (vienes ahora/después)<br><i>Je suis content que tu <b>sois venu</b>.</i> (ya has venido)<br><br>En español: “que <b>haya</b> aceptado” — ¡igual estructura!"
  },
  ex: [
    ["Je suis heureux que tu ___ réussi ton examen.", "aies", ["aies", "as", "auras"]],
    ["C'est dommage qu'elle ne ___ pas venue.", "soit", ["soit", "ait", "est"]],
    ["Bien qu'ils ___ travaillé dur, ils ont perdu.", "aient", ["aient", "ont", "soient"]],
    ["Je regrette que nous ___ partis si tôt.", "soyons", ["soyons", "sommes", "ayons"]]
  ]
},
{
  id: 62, fr: "Je doute que…", pt: "Subjuntivo ou indicativo?", es: "¿Subjuntivo o indicativo?",
  dlg: [
    ["Journaliste", "Professeur, pensez-vous que les voitures électriques soient la solution ?", "Professor, o senhor acha que os carros elétricos sejam a solução?", "Profesor, ¿cree que los coches eléctricos sean la solución?"],
    ["Professeur", "Je ne pense pas qu'elles suffisent. Il est certain qu'elles polluent moins en ville.", "Não acho que eles bastem. É certo que poluem menos na cidade.", "No creo que basten. Es seguro que contaminan menos en la ciudad."],
    ["Journaliste", "Mais leur production pose problème, non ?", "Mas a produção deles é um problema, não?", "Pero su producción plantea problemas, ¿no?"],
    ["Professeur", "Exactement. Il est probable que les batteries deviendront plus propres, mais je doute que cela arrive rapidement.", "Exatamente. É provável que as baterias fiquem mais limpas, mas duvido que isso aconteça rápido.", "Exacto. Es probable que las baterías se vuelvan más limpias, pero dudo que eso ocurra rápido."],
    ["Journaliste", "Alors, quelle est la vraie solution ?", "Então, qual é a verdadeira solução?", "Entonces, ¿cuál es la verdadera solución?"],
    ["Professeur", "Il est possible que nous devions simplement moins utiliser la voiture.", "É possível que simplesmente tenhamos que usar menos o carro.", "Es posible que simplemente tengamos que usar menos el coche."],
    ["Journaliste", "Croyez-vous que les gens soient prêts à changer ?", "O senhor acredita que as pessoas estejam prontas para mudar?", "¿Cree que la gente esté dispuesta a cambiar?"],
    ["Professeur", "Je suis convaincu qu'ils changeront s'ils ont de bonnes alternatives.", "Estou convencido de que mudarão se tiverem boas alternativas.", "Estoy convencido de que cambiarán si tienen buenas alternativas."]
  ],
  voc: [
    ["douter que", "duvidar que", "dudar que"],
    ["il est certain que", "é certo que", "es seguro que"],
    ["il est probable que", "é provável que", "es probable que"],
    ["il est possible que", "é possível que", "es posible que"],
    ["être convaincu(e) que", "estar convencido(a) de que", "estar convencido(a) de que"],
    ["suffire", "bastar / ser suficiente", "bastar"],
    ["poser problème", "ser um problema", "plantear problemas"],
    ["propre", "limpo(a)", "limpio(a)"],
    ["la voiture électrique", "o carro elétrico", "el coche eléctrico"],
    ["être prêt(e) à", "estar pronto(a) para", "estar dispuesto(a) a"],
    ["l'alternative", "a alternativa", "la alternativa"],
    ["rapidement", "rapidamente", "rápidamente"]
  ],
  gram: {
    pt: "<b>Subjuntivo ou indicativo? A questão da certeza</b><br><br><b>Indicativo</b> = certeza ou forte probabilidade:<br><i>je pense que, je crois que, je suis sûr que, il est certain que, il est probable que, il me semble que</i><br>→ <i>Il est <b>probable</b> que les batteries <b>deviendront</b> plus propres.</i><br><br><b>Subjuntivo</b> = dúvida, possibilidade, negação da opinião:<br><i>je doute que, il est possible que, il se peut que, il semble que</i><br>→ <i>Il est <b>possible</b> que nous <b>devions</b>…</i><br><br><b>A armadilha:</b> verbos de opinião na <b>negativa</b> ou <b>pergunta com inversão</b> pedem subjuntivo:<br><i>Je pense qu'elles <b>suffisent</b>.</i> → <i>Je <b>ne</b> pense <b>pas</b> qu'elles <b>suffisent</b>.</i> (suffisent = mesma forma; com être: <i>qu'elles <b>soient</b></i>)<br><i><b>Pensez-vous</b> qu'elles <b>soient</b> la solution ?</i>",
    es: "<b>¿Subjuntivo o indicativo? La cuestión de la certeza</b><br><br><b>Indicativo</b> = certeza o fuerte probabilidad:<br><i>je pense que, je crois que, je suis sûr que, il est certain que, il est probable que, il me semble que</i><br>→ <i>Il est <b>probable</b> que les batteries <b>deviendront</b> plus propres.</i> (¡en español: “es probable que <b>se vuelvan</b>”, con subjuntivo!)<br><br><b>Subjuntivo</b> = duda, posibilidad, negación de la opinión:<br><i>je doute que, il est possible que, il se peut que, il semble que</i><br>→ <i>Il est <b>possible</b> que nous <b>devions</b>…</i><br><br><b>La trampa:</b> verbos de opinión en <b>negativa</b> o <b>pregunta con inversión</b> piden subjuntivo:<br><i>Je <b>ne</b> pense <b>pas</b> qu'elles <b>soient</b> la solution.</i><br><i><b>Pensez-vous</b> qu'elles <b>soient</b> la solution ?</i>"
  },
  ex: [
    ["Je pense qu'il ___ raison.", "a", ["a", "ait", "aura eu"]],
    ["Je ne pense pas qu'il ___ raison.", "ait", ["ait", "a", "aurait"]],
    ["Je doute qu'elle ___ à l'heure.", "vienne", ["vienne", "viendra", "vient"]],
    ["Il est probable qu'il ___ demain.", "pleuvra", ["pleuvra", "pleuve", "pleuvait"]]
  ]
},
{
  id: 63, fr: "Offre d'emploi", pt: "Particípio presente e infinitivo passado", es: "Participio presente e infinitivo pasado",
  dlg: [
    ["Recruteur", "Nous avons reçu votre candidature. Vous avez vu notre annonce sur Internet ?", "Recebemos sua candidatura. O senhor viu nosso anúncio na internet?", "Hemos recibido su candidatura. ¿Vio nuestro anuncio en Internet?"],
    ["Felipe", "Oui : « Entreprise recherche ingénieur parlant trois langues et ayant une expérience à l'international. »", "Sim: “Empresa procura engenheiro que fale três línguas e tenha experiência internacional.”", "Sí: «Empresa busca ingeniero que hable tres idiomas y tenga experiencia internacional»."],
    ["Recruteur", "C'est bien ça. Ayant vécu au Brésil et en Espagne, vous correspondez au profil.", "Exatamente. Tendo morado no Brasil e na Espanha, o senhor corresponde ao perfil.", "Exacto. Habiendo vivido en Brasil y en España, usted encaja en el perfil."],
    ["Felipe", "Merci. Après avoir terminé mes études, j'ai travaillé deux ans à Madrid.", "Obrigado. Depois de ter terminado meus estudos, trabalhei dois anos em Madri.", "Gracias. Después de haber terminado mis estudios, trabajé dos años en Madrid."],
    ["Recruteur", "Et pourquoi avez-vous quitté ce poste ?", "E por que o senhor deixou esse cargo?", "¿Y por qué dejó ese puesto?"],
    ["Felipe", "Le projet étant terminé, j'ai souhaité relever un nouveau défi.", "Com o projeto concluído, quis enfrentar um novo desafio.", "Al terminar el proyecto, quise afrontar un nuevo reto."],
    ["Recruteur", "Je comprends. Les candidats retenus seront contactés la semaine prochaine.", "Entendo. Os candidatos selecionados serão contatados na semana que vem.", "Entiendo. Los candidatos seleccionados serán contactados la semana que viene."],
    ["Felipe", "Je vous remercie de m'avoir reçu. J'espère avoir de vos nouvelles bientôt.", "Agradeço por ter me recebido. Espero ter notícias suas em breve.", "Le agradezco que me haya recibido. Espero tener noticias suyas pronto."]
  ],
  voc: [
    ["la candidature", "a candidatura", "la candidatura"],
    ["l'annonce", "o anúncio", "el anuncio"],
    ["l'ingénieur(e)", "o(a) engenheiro(a)", "el / la ingeniero(a)"],
    ["à l'international", "no exterior / internacional", "a nivel internacional"],
    ["correspondre au profil", "corresponder ao perfil", "encajar en el perfil"],
    ["relever un défi", "enfrentar um desafio", "afrontar un reto"],
    ["le / la candidat(e) retenu(e)", "o(a) candidato(a) selecionado(a)", "el / la candidato(a) seleccionado(a)"],
    ["avoir des nouvelles de", "ter notícias de", "tener noticias de"],
    ["remercier de + infinitivo", "agradecer por", "agradecer"],
    ["ayant", "tendo", "teniendo / habiendo"],
    ["étant", "sendo / estando", "siendo / estando"],
    ["le profil", "o perfil", "el perfil"]
  ],
  gram: {
    pt: "<b>Particípio presente</b> (escrita formal, anúncios, notícias)<br>Mesma forma do gerúndio, mas <b>sem “en”</b>: <i>parlant, ayant, étant</i>. Não varia.<br>• Substitui <i>qui</i> + verbo: <i>un ingénieur <b>parlant</b> trois langues</i> = qui parle<br>• Expressa causa: <i><b>Ayant vécu</b> au Brésil, vous correspondez au profil.</i> (como você morou…)<br>• Forma composta para ação anterior: <b>ayant / étant</b> + particípio: <i>ayant vécu, étant parti</i><br><br><b>Oração participial</b> (sujeito próprio): <i>Le projet <b>étant terminé</b>, j'ai changé de poste.</i><br><br><b>Infinitivo passado:</b> <i>avoir / être</i> + particípio<br>• <i>Après <b>avoir terminé</b> mes études…</i><br>• <i>Je vous remercie de <b>m'avoir reçu</b>.</i><br>• <i>J'espère <b>être arrivé</b> à temps.</i>",
    es: "<b>Participio presente</b> (escritura formal, anuncios, noticias)<br>Misma forma que el gerundio, pero <b>sin “en”</b>: <i>parlant, ayant, étant</i>. Es invariable.<br>• Sustituye <i>qui</i> + verbo: <i>un ingénieur <b>parlant</b> trois langues</i> = qui parle (que hable)<br>• Expresa causa: <i><b>Ayant vécu</b> au Brésil, vous correspondez au profil.</i> (habiendo vivido…)<br>• Forma compuesta para acción anterior: <b>ayant / étant</b> + participio: <i>ayant vécu, étant parti</i><br><br><b>Oración de participio</b> (con sujeto propio): <i>Le projet <b>étant terminé</b>, j'ai changé de poste.</i><br><br><b>Infinitivo pasado:</b> <i>avoir / être</i> + participio<br>• <i>Après <b>avoir terminé</b> mes études…</i><br>• <i>Je vous remercie de <b>m'avoir reçu</b>.</i><br>• <i>J'espère <b>être arrivé</b> à temps.</i>"
  },
  ex: [
    ["Nous cherchons une personne ___ l'anglais.", "parlant", ["parlant", "parlante", "en parlant"]],
    ["___ fini son travail, il est rentré.", "Ayant", ["Ayant", "Étant", "Avoir"]],
    ["Merci de m'___ aidé.", "avoir", ["avoir", "être", "ayant"]],
    ["La réunion ___ terminée, tout le monde est parti.", "étant", ["étant", "ayant", "été"]]
  ]
},
{
  id: 64, fr: "C'est lui qui l'a fait !", pt: "Destacar uma informação", es: "Destacar una información",
  dlg: [
    ["Policier", "Madame, vous avez été témoin de l'accident ?", "Senhora, a senhora testemunhou o acidente?", "Señora, ¿fue testigo del accidente?"],
    ["Témoin", "Oui. C'est la voiture rouge qui a grillé le feu, pas le camion.", "Sim. Foi o carro vermelho que avançou o sinal, não o caminhão.", "Sí. Fue el coche rojo el que se saltó el semáforo, no el camión."],
    ["Policier", "Vous en êtes sûre ? Le conducteur dit le contraire.", "A senhora tem certeza? O motorista diz o contrário.", "¿Está segura? El conductor dice lo contrario."],
    ["Témoin", "Absolument. Ce qui m'a choqué, c'est qu'il roulait très vite.", "Absolutamente. O que me chocou foi que ele estava muito rápido.", "Absolutamente. Lo que me impactó fue que iba muy rápido."],
    ["Policier", "Et le cycliste ? C'est lui que vous avez aidé ?", "E o ciclista? Foi ele que a senhora ajudou?", "¿Y el ciclista? ¿Fue a él a quien ayudó?"],
    ["Témoin", "Oui, c'est moi qui ai appelé les secours. Ce dont il avait besoin, c'était d'être rassuré.", "Sim, fui eu que chamei o socorro. O que ele precisava era ser tranquilizado.", "Sí, fui yo quien llamó a emergencias. Lo que necesitaba era que lo tranquilizaran."],
    ["Policier", "Merci. Ce que vous avez fait est très courageux.", "Obrigado. O que a senhora fez foi muito corajoso.", "Gracias. Lo que hizo es muy valiente."],
    ["Témoin", "C'est normal. Ce qui compte, c'est qu'il aille bien.", "É normal. O que importa é que ele esteja bem.", "Es lo normal. Lo que importa es que esté bien."]
  ],
  voc: [
    ["le témoin", "a testemunha", "el / la testigo"],
    ["griller un feu rouge", "avançar o sinal vermelho", "saltarse un semáforo"],
    ["le conducteur / la conductrice", "o(a) motorista", "el / la conductor(a)"],
    ["le camion", "o caminhão", "el camión"],
    ["rouler vite", "andar rápido (de carro)", "ir rápido (en coche)"],
    ["choquer", "chocar / impressionar", "impactar / escandalizar"],
    ["les secours", "o socorro / os serviços de emergência", "los servicios de emergencia"],
    ["rassurer", "tranquilizar", "tranquilizar"],
    ["courageux / courageuse", "corajoso(a)", "valiente"],
    ["ce qui compte", "o que importa", "lo que importa"],
    ["dire le contraire", "dizer o contrário", "decir lo contrario"],
    ["en être sûr(e)", "ter certeza disso", "estar seguro(a) de ello"]
  ],
  gram: {
    pt: "<b>Destacar (mise en relief)</b><br><br><b>1. C'est… qui / C'est… que</b><br>• Destacar o sujeito: <i><b>C'est</b> la voiture rouge <b>qui</b> a grillé le feu.</i><br>• Destacar o objeto ou complemento: <i><b>C'est</b> lui <b>que</b> j'ai aidé. <b>C'est</b> à Paris <b>que</b> je l'ai vu.</i><br>• Com pronome, o verbo concorda: <i>C'est <b>moi</b> qui <b>ai</b> appelé. C'est <b>nous</b> qui <b>sommes</b> partis.</i><br><br><b>2. Ce qui / Ce que / Ce dont…, c'est…</b><br>• <i><b>Ce qui</b> m'a choqué, <b>c'est</b> sa vitesse.</i> (sujeito)<br>• <i><b>Ce que</b> j'aime, <b>c'est</b> la mer.</i> (objeto)<br>• <i><b>Ce dont</b> il avait besoin, <b>c'était</b> d'être rassuré.</i> (avoir besoin <b>de</b>)<br>• <i><b>Ce à quoi</b> je pense, <b>c'est</b> à mes vacances.</i> (penser <b>à</b>)",
    es: "<b>Destacar (mise en relief)</b><br><br><b>1. C'est… qui / C'est… que</b><br>• Destacar el sujeto: <i><b>C'est</b> la voiture rouge <b>qui</b> a grillé le feu.</i> (fue el coche rojo el que…)<br>• Destacar el objeto o complemento: <i><b>C'est</b> lui <b>que</b> j'ai aidé. <b>C'est</b> à Paris <b>que</b> je l'ai vu.</i><br>• Con pronombre, el verbo concuerda: <i>C'est <b>moi</b> qui <b>ai</b> appelé. C'est <b>nous</b> qui <b>sommes</b> partis.</i><br><br><b>2. Ce qui / Ce que / Ce dont…, c'est…</b><br>• <i><b>Ce qui</b> m'a choqué, <b>c'est</b> sa vitesse.</i> (lo que… — sujeto)<br>• <i><b>Ce que</b> j'aime, <b>c'est</b> la mer.</i> (lo que… — objeto)<br>• <i><b>Ce dont</b> il avait besoin, <b>c'était</b> d'être rassuré.</i> (avoir besoin <b>de</b>)<br>• <i><b>Ce à quoi</b> je pense, <b>c'est</b> à mes vacances.</i> (penser <b>à</b>)"
  },
  ex: [
    ["C'est moi qui ___ raison.", "ai", ["ai", "a", "as"]],
    ["___ me plaît, c'est sa gentillesse.", "Ce qui", ["Ce qui", "Ce que", "Ce dont"]],
    ["___ j'ai besoin, c'est de repos.", "Ce dont", ["Ce dont", "Ce que", "Ce qui"]],
    ["C'est à Lyon ___ nous nous sommes rencontrés.", "que", ["que", "qui", "où"]]
  ]
},
{
  id: 65, fr: "Au cas où…", pt: "Hipóteses e condições avançadas", es: "Hipótesis y condiciones avanzadas",
  dlg: [
    ["Agathe", "On part en randonnée demain ? Prends ton imperméable au cas où il pleuvrait.", "Vamos fazer trilha amanhã? Leve sua capa de chuva caso chova.", "¿Nos vamos de senderismo mañana? Coge tu chubasquero por si llueve."],
    ["Nicolas", "D'accord. Mais je viens à condition qu'on ne parte pas trop tôt !", "Tá bom. Mas eu vou com a condição de que a gente não saia cedo demais!", "Vale. ¡Pero voy con la condición de que no salgamos demasiado temprano!"],
    ["Agathe", "Il faudra partir à sept heures, à moins que tu préfères marcher sous la chaleur.", "Vamos ter que sair às sete, a menos que você prefira andar no calor.", "Habrá que salir a las siete, a menos que prefieras caminar con calor."],
    ["Nicolas", "Bon, d'accord… Pourvu qu'il fasse beau !", "Bom, tá… Tomara que faça sol!", "Bueno, vale… ¡Ojalá haga buen tiempo!"],
    ["Agathe", "À supposer qu'il pleuve, on pourrait visiter les grottes à la place.", "Supondo que chova, a gente poderia visitar as grutas no lugar.", "Suponiendo que llueva, podríamos visitar las cuevas en su lugar."],
    ["Nicolas", "Bonne idée. Et en cas de problème, on a le numéro du refuge ?", "Boa ideia. E em caso de problema, temos o número do abrigo?", "Buena idea. ¿Y en caso de problema, tenemos el número del refugio?"],
    ["Agathe", "Oui. Sinon, on appellera le 112. Avec un bon équipement, on ne risque rien.", "Sim. Senão, ligamos para o 112. Com um bom equipamento, não corremos risco.", "Sí. Si no, llamaremos al 112. Con un buen equipo, no corremos ningún riesgo."],
    ["Nicolas", "Parfait. Même s'il fait mauvais, ce sera une belle journée !", "Perfeito. Mesmo que o tempo esteja ruim, vai ser um ótimo dia!", "Perfecto. ¡Aunque haga mal tiempo, será un día estupendo!"]
  ],
  voc: [
    ["la randonnée", "a trilha / caminhada", "el senderismo / la excursión"],
    ["l'imperméable", "a capa de chuva", "el chubasquero / el impermeable"],
    ["au cas où + condicional", "caso / no caso de que", "por si / en caso de que"],
    ["à condition que + subj.", "com a condição de que", "con la condición de que"],
    ["à moins que + subj.", "a menos que", "a menos que"],
    ["pourvu que + subj.", "tomara que / contanto que", "ojalá / con tal de que"],
    ["à supposer que + subj.", "supondo que", "suponiendo que"],
    ["en cas de + nome", "em caso de", "en caso de"],
    ["sinon", "senão / caso contrário", "si no / de lo contrario"],
    ["la grotte", "a gruta / a caverna", "la cueva / la gruta"],
    ["le refuge", "o abrigo (de montanha)", "el refugio"],
    ["ne rien risquer", "não correr risco", "no correr ningún riesgo"]
  ],
  gram: {
    pt: "<b>Condição e hipótese além do “si”</b><br><br>• <b>au cas où</b> + <b>condicional</b>: <i>Prends ton parapluie au cas où il <b>pleuvrait</b>.</i><br>• <b>en cas de</b> + nome: <i>en cas de problème, en cas d'urgence</i><br><br>Com <b>subjuntivo</b>:<br>• <b>à condition que</b>: <i>Je viens à condition qu'on ne <b>parte</b> pas tôt.</i><br>• <b>à moins que</b> (+ “ne” opcional formal): <i>à moins que tu <b>préfères</b>…</i><br>• <b>pourvu que</b>: 1) desejo: <i>Pourvu qu'il <b>fasse</b> beau !</i> (tomara!) 2) condição: contanto que<br>• <b>à supposer que / en admettant que</b>: <i>À supposer qu'il <b>pleuve</b>…</i><br><br>Com <b>infinitivo</b> (mesmo sujeito): <i>à condition de, à moins de</i>: <i>Je viendrai à condition de finir tôt.</i>",
    es: "<b>Condición e hipótesis más allá del “si”</b><br><br>• <b>au cas où</b> + <b>condicional</b>: <i>Prends ton parapluie au cas où il <b>pleuvrait</b>.</i> (¡en español: “por si llueve”!)<br>• <b>en cas de</b> + sustantivo: <i>en cas de problème, en cas d'urgence</i><br><br>Con <b>subjuntivo</b>:<br>• <b>à condition que</b>: <i>Je viens à condition qu'on ne <b>parte</b> pas tôt.</i><br>• <b>à moins que</b> (+ “ne” opcional formal): <i>à moins que tu <b>préfères</b>…</i><br>• <b>pourvu que</b>: 1) deseo: <i>Pourvu qu'il <b>fasse</b> beau !</i> (¡ojalá!) 2) condición: con tal de que<br>• <b>à supposer que / en admettant que</b>: <i>À supposer qu'il <b>pleuve</b>…</i><br><br>Con <b>infinitivo</b> (mismo sujeto): <i>à condition de, à moins de</i>: <i>Je viendrai à condition de finir tôt.</i>"
  },
  ex: [
    ["Prends de l'argent au cas où tu en ___ besoin.", "aurais", ["aurais", "aies", "as"]],
    ["Je t'aide à condition que tu ___ attention.", "fasses", ["fasses", "fais", "ferais"]],
    ["___ qu'il ne pleuve pas demain !", "Pourvu", ["Pourvu", "Au cas", "Sinon"]],
    ["En cas ___ urgence, appelez le 112.", "d'", ["d'", "où", "que"]]
  ]
},
{
  id: 66, fr: "Il a beau essayer…", pt: "Concessão avançada", es: "Concesión avanzada",
  dlg: [
    ["Rose", "Mon fils a beau étudier tous les soirs, il n'arrive pas à progresser en maths.", "Meu filho, por mais que estude todas as noites, não consegue progredir em matemática.", "Por mucho que mi hijo estudie todas las noches, no consigue progresar en mates."],
    ["Daniel", "Quelle que soit la matière, chaque enfant a son rythme.", "Seja qual for a matéria, cada criança tem seu ritmo.", "Sea cual sea la asignatura, cada niño tiene su ritmo."],
    ["Rose", "Je sais, mais quoi que je fasse, il se décourage.", "Eu sei, mas não importa o que eu faça, ele desanima.", "Lo sé, pero haga lo que haga, se desanima."],
    ["Daniel", "Tu devrais peut-être prendre un professeur particulier, aussi cher que ce soit.", "Talvez você devesse pegar um professor particular, por mais caro que seja.", "Quizá deberías contratar a un profesor particular, por caro que sea."],
    ["Rose", "Même si c'est cher, tu as raison. Où que nous habitions, il y en aura un.", "Mesmo sendo caro, você tem razão. Onde quer que moremos, vai haver um.", "Aunque sea caro, tienes razón. Vivamos donde vivamos, habrá alguno."],
    ["Daniel", "Et quand bien même il aurait de mauvaises notes, l'important, c'est qu'il garde confiance.", "E mesmo que ele tirasse notas ruins, o importante é que ele mantenha a confiança.", "Y aun cuando sacara malas notas, lo importante es que no pierda la confianza."],
    ["Rose", "Tu as raison. Il est doué en dessin, après tout.", "Você tem razão. Ele tem talento para desenho, afinal.", "Tienes razón. Al fin y al cabo, se le da bien el dibujo."],
    ["Daniel", "Voilà ! Encourage-le dans ce qu'il aime, tout en l'aidant pour le reste.", "Isso! Incentive-o no que ele gosta, ao mesmo tempo que o ajuda no resto.", "¡Eso es! Anímalo en lo que le gusta, a la vez que lo ayudas con lo demás."]
  ],
  voc: [
    ["avoir beau + infinitivo", "por mais que…", "por mucho que…"],
    ["quel(le) que soit", "seja qual for", "sea cual sea"],
    ["quoi que + subj.", "não importa o que / o que quer que", "haga lo que haga / lo que sea que"],
    ["où que + subj.", "onde quer que", "dondequiera que"],
    ["aussi + adj. + que + subj.", "por mais… que", "por más… que"],
    ["quand bien même + condicional", "mesmo que / ainda que", "aun cuando"],
    ["tout en + -ant", "ao mesmo tempo que / embora", "a la vez que / aun"],
    ["se décourager", "desanimar", "desanimarse"],
    ["le professeur particulier", "o professor particular", "el profesor particular"],
    ["la matière", "a matéria (escolar)", "la asignatura"],
    ["être doué(e) en / pour", "ter talento para", "tener talento para / dársele bien"],
    ["après tout", "afinal / no fim das contas", "al fin y al cabo"]
  ],
  gram: {
    pt: "<b>Concessão avançada</b> (registro culto, muito valorizado no DELF B2)<br><br>• <b>avoir beau</b> + infinitivo: <i>Il <b>a beau</b> étudier, il ne progresse pas.</i> = Por mais que estude…<br>• <b>quel / quelle / quels / quelles que soit/soient</b> + nome (concorda!): <i><b>Quelle que soit</b> la matière… · <b>Quels que soient</b> les problèmes…</i><br>• <b>quoi que</b> + subjuntivo: <i><b>Quoi que</b> je <b>fasse</b>…</i> (≠ <i>quoique</i> = bien que)<br>• <b>où que</b> + subjuntivo: <i><b>Où que</b> nous <b>habitions</b>…</i><br>• <b>aussi / si</b> + adjetivo + <b>que</b> + subjuntivo: <i><b>Aussi cher que</b> ce <b>soit</b>…</i><br>• <b>quand bien même</b> + condicional: <i><b>Quand bien même</b> il <b>aurait</b> de mauvaises notes…</i><br>• <b>tout en</b> + gerúndio: <i>Il sourit <b>tout en</b> étant triste.</i>",
    es: "<b>Concesión avanzada</b> (registro culto, muy valorado en el DELF B2)<br><br>• <b>avoir beau</b> + infinitivo: <i>Il <b>a beau</b> étudier, il ne progresse pas.</i> = Por mucho que estudie…<br>• <b>quel / quelle / quels / quelles que soit/soient</b> + sustantivo (¡concuerda!): <i><b>Quelle que soit</b> la matière… · <b>Quels que soient</b> les problèmes…</i><br>• <b>quoi que</b> + subjuntivo: <i><b>Quoi que</b> je <b>fasse</b>…</i> (haga lo que haga) (≠ <i>quoique</i> = bien que)<br>• <b>où que</b> + subjuntivo: <i><b>Où que</b> nous <b>habitions</b>…</i><br>• <b>aussi / si</b> + adjetivo + <b>que</b> + subjuntivo: <i><b>Aussi cher que</b> ce <b>soit</b>…</i><br>• <b>quand bien même</b> + condicional: <i><b>Quand bien même</b> il <b>aurait</b> de mauvaises notes…</i><br>• <b>tout en</b> + gerundio: <i>Il sourit <b>tout en</b> étant triste.</i>"
  },
  ex: [
    ["J'ai ___ chercher, je ne trouve pas mes clés.", "beau", ["beau", "bien", "fait"]],
    ["___ que soit ta décision, je te soutiendrai.", "Quelle", ["Quelle", "Quel", "Quoi"]],
    ["Quoi qu'il ___, il sera critiqué.", "fasse", ["fasse", "fait", "fera"]],
    ["Quand bien même il ___ raison, il devrait s'excuser.", "aurait", ["aurait", "ait", "a"]]
  ]
},
{
  id: 67, fr: "Il était une fois…", pt: "O passé simple (literatura)", es: "El passé simple (literatura)",
  dlg: [
    ["Grand-mère", "Viens, je vais te lire une histoire. « Il était une fois un jeune pêcheur qui vivait près de la mer. »", "Vem, vou ler uma história para você. “Era uma vez um jovem pescador que morava perto do mar.”", "Ven, te voy a leer un cuento. «Érase una vez un joven pescador que vivía cerca del mar»."],
    ["Grand-mère", "« Un matin, il partit en bateau et jeta son filet. »", "“Uma manhã, ele partiu de barco e jogou sua rede.”", "«Una mañana, partió en barco y echó su red»."],
    ["Petit-fils", "Et il attrapa un poisson ?", "E ele pegou um peixe?", "¿Y pescó un pez?"],
    ["Grand-mère", "« Il attrapa un poisson d'or qui lui parla : “Libère-moi, et je réaliserai ton vœu.” »", "“Pegou um peixe dourado que lhe falou: ‘Me liberte e eu realizarei seu desejo.’”", "«Pescó un pez de oro que le habló: “Libérame y cumpliré tu deseo”»."],
    ["Petit-fils", "Qu'est-ce qu'il fit ?", "E o que ele fez?", "¿Qué hizo?"],
    ["Grand-mère", "« Le pêcheur fut très surpris. Il réfléchit longtemps, puis il demanda une maison pour sa mère. »", "“O pescador ficou muito surpreso. Pensou bastante, depois pediu uma casa para sua mãe.”", "«El pescador se quedó muy sorprendido. Reflexionó mucho tiempo y luego pidió una casa para su madre»."],
    ["Petit-fils", "Et ils eurent une belle maison ?", "E eles tiveram uma casa bonita?", "¿Y tuvieron una casa bonita?"],
    ["Grand-mère", "« Ils vécurent heureux dans une belle maison au bord de la mer. » Fin ! Allez, au lit !", "“Viveram felizes numa linda casa à beira-mar.” Fim! Vamos, para a cama!", "«Vivieron felices en una casa bonita a la orilla del mar». ¡Fin! ¡Venga, a la cama!"]
  ],
  voc: [
    ["il était une fois", "era uma vez", "érase una vez / había una vez"],
    ["le conte", "o conto (de fadas)", "el cuento"],
    ["le pêcheur", "o pescador", "el pescador"],
    ["le filet", "a rede (de pesca)", "la red"],
    ["attraper", "pegar / capturar", "atrapar / pescar"],
    ["libérer", "libertar / soltar", "liberar"],
    ["le vœu", "o desejo (pedido)", "el deseo"],
    ["réaliser un vœu", "realizar um desejo", "cumplir un deseo"],
    ["réfléchir", "refletir / pensar", "reflexionar / pensar"],
    ["il fut / il eut", "ele foi / ele teve (passé simple)", "fue / tuvo (passé simple)"],
    ["ils vécurent heureux", "viveram felizes", "vivieron felices"],
    ["au lit !", "para a cama!", "¡a la cama!"]
  ],
  gram: {
    pt: "<b>Passé simple — o passado dos livros</b><br>Quase não se usa na fala, mas aparece em <b>romances, contos, biografias e jornais</b>. No B2 você precisa <b>reconhecê-lo</b>. Equivale ao pretérito perfeito (“ele partiu, ele pegou”).<br><br><b>Verbos em -er:</b> -ai, -as, <b>-a</b>, -âmes, -âtes, <b>-èrent</b><br>il parl<b>a</b> · ils parl<b>èrent</b> · il attrap<b>a</b> · il demand<b>a</b><br><b>Verbos em -ir / -re:</b> -is, -is, <b>-it</b>, -îmes, -îtes, <b>-irent</b><br>il part<b>it</b> · il réfléch<b>it</b> · ils part<b>irent</b><br><br><b>Irregulares mais comuns (3ª pessoa):</b><br>être → il <b>fut</b>, ils <b>furent</b> · avoir → il <b>eut</b>, ils <b>eurent</b> · faire → il <b>fit</b> · venir → il <b>vint</b> · vivre → ils <b>vécurent</b> · voir → il <b>vit</b> · prendre → il <b>prit</b> · dire → il <b>dit</b><br><br>Numa narração: <b>passé simple</b> (ações) + <b>imparfait</b> (descrição).",
    es: "<b>Passé simple — el pasado de los libros</b><br>Casi no se usa al hablar, pero aparece en <b>novelas, cuentos, biografías y periódicos</b>. En el B2 tienes que <b>reconocerlo</b>. Equivale al pretérito indefinido (“partió, pescó”).<br><br><b>Verbos en -er:</b> -ai, -as, <b>-a</b>, -âmes, -âtes, <b>-èrent</b><br>il parl<b>a</b> · ils parl<b>èrent</b> · il attrap<b>a</b> · il demand<b>a</b><br><b>Verbos en -ir / -re:</b> -is, -is, <b>-it</b>, -îmes, -îtes, <b>-irent</b><br>il part<b>it</b> · il réfléch<b>it</b> · ils part<b>irent</b><br><br><b>Irregulares más comunes (3ª persona):</b><br>être → il <b>fut</b>, ils <b>furent</b> · avoir → il <b>eut</b>, ils <b>eurent</b> · faire → il <b>fit</b> · venir → il <b>vint</b> · vivre → ils <b>vécurent</b> · voir → il <b>vit</b> · prendre → il <b>prit</b> · dire → il <b>dit</b><br><br>En una narración: <b>passé simple</b> (acciones) + <b>imparfait</b> (descripción)."
  },
  ex: [
    ["Un jour, le roi ___ malade. (être)", "fut", ["fut", "était", "a été"]],
    ["Ils ___ heureux pendant longtemps. (vivre)", "vécurent", ["vécurent", "vivèrent", "vivaient"]],
    ["Elle ___ la porte et entra. (ouvrir)", "ouvrit", ["ouvrit", "ouvra", "ouvrait"]],
    ["Le pêcheur ___ un poisson d'or. (attraper)", "attrapa", ["attrapa", "attrapit", "attrapé"]]
  ]
},
{
  id: 68, fr: "Selon nos sources…", pt: "Condicional jornalístico", es: "Condicional periodístico",
  dlg: [
    ["Présentateur", "Information de dernière minute : le ministre de l'Économie aurait démissionné ce matin.", "Notícia de última hora: o ministro da Economia teria se demitido esta manhã.", "Noticia de última hora: el ministro de Economía habría dimitido esta mañana."],
    ["Correspondante", "Oui, selon plusieurs sources proches du gouvernement, il serait en désaccord avec le Premier ministre.", "Sim, segundo várias fontes próximas ao governo, ele estaria em desacordo com o primeiro-ministro.", "Sí, según varias fuentes cercanas al Gobierno, estaría en desacuerdo con el primer ministro."],
    ["Présentateur", "Cette information est-elle confirmée ?", "Essa informação está confirmada?", "¿Está confirmada esta información?"],
    ["Correspondante", "Pas encore. D'après un journal économique, sa lettre de démission aurait été remise hier soir.", "Ainda não. Segundo um jornal de economia, sua carta de demissão teria sido entregue ontem à noite.", "Todavía no. Según un periódico económico, su carta de dimisión se habría entregado anoche."],
    ["Présentateur", "Et qui pourrait le remplacer ?", "E quem poderia substituí-lo?", "¿Y quién podría sustituirlo?"],
    ["Correspondante", "Plusieurs noms circulent. La secrétaire d'État au Budget serait favorite.", "Vários nomes circulam. A secretária de Estado do Orçamento seria a favorita.", "Circulan varios nombres. La secretaria de Estado de Presupuestos sería la favorita."],
    ["Présentateur", "Il faut rester prudent tant que rien n'est officiel.", "É preciso ter cautela enquanto nada for oficial.", "Hay que ser prudentes mientras no haya nada oficial."],
    ["Correspondante", "Tout à fait. Une conférence de presse est prévue à 18 heures.", "Exatamente. Uma coletiva de imprensa está prevista para as 18h.", "Efectivamente. Hay una rueda de prensa prevista a las 18:00."]
  ],
  voc: [
    ["de dernière minute", "de última hora", "de última hora"],
    ["démissionner / la démission", "demitir-se / a demissão", "dimitir / la dimisión"],
    ["selon / d'après", "segundo / de acordo com", "según"],
    ["la source", "a fonte (de informação)", "la fuente"],
    ["le gouvernement", "o governo", "el Gobierno"],
    ["le Premier ministre", "o primeiro-ministro", "el primer ministro"],
    ["le désaccord", "o desacordo / a divergência", "el desacuerdo"],
    ["confirmer", "confirmar", "confirmar"],
    ["remplacer", "substituir", "sustituir / reemplazar"],
    ["circuler (une rumeur)", "circular (um boato)", "circular (un rumor)"],
    ["rester prudent(e)", "ter cautela", "ser prudente"],
    ["la conférence de presse", "a coletiva de imprensa", "la rueda de prensa"]
  ],
  gram: {
    pt: "<b>Condicional para informação não confirmada</b><br>Os jornalistas usam o condicional para dizer que uma informação <b>ainda não foi confirmada</b> (“supostamente”, “teria”).<br><br>• <b>Condicional presente</b> = fato atual não confirmado:<br><i>Il <b>serait</b> en désaccord avec le Premier ministre.</i> (estaria, supostamente está)<br>• <b>Condicional passado</b> = fato passado não confirmado:<br><i>Le ministre <b>aurait démissionné</b>.</i> (teria se demitido)<br><i>La lettre <b>aurait été remise</b> hier.</i> (passiva: teria sido entregue)<br><br>Costuma vir com <b>selon, d'après, de source sûre, il semblerait que</b>.<br><br><b>Ao ler notícias:</b> condicional = boato/suposição; indicativo = fato confirmado.",
    es: "<b>Condicional para información no confirmada</b><br>Los periodistas usan el condicional para decir que una información <b>aún no está confirmada</b> (“supuestamente”, “habría”).<br><br>• <b>Condicional presente</b> = hecho actual no confirmado:<br><i>Il <b>serait</b> en désaccord avec le Premier ministre.</i> (estaría, supuestamente está)<br>• <b>Condicional compuesto</b> = hecho pasado no confirmado:<br><i>Le ministre <b>aurait démissionné</b>.</i> (habría dimitido)<br><i>La lettre <b>aurait été remise</b> hier.</i> (pasiva: habría sido entregada)<br><br>Suele ir con <b>selon, d'après, de source sûre, il semblerait que</b>.<br><br><b>Al leer noticias:</b> condicional = rumor/suposición; indicativo = hecho confirmado. ¡El español periodístico usa lo mismo!"
  },
  ex: [
    ["Selon la police, le voleur ___ 30 ans. (information non confirmée)", "aurait", ["aurait", "a", "aura"]],
    ["L'actrice se ___ mariée en secret. (rumeur)", "serait", ["serait", "est", "sera"]],
    ["___ les experts, la crise va durer.", "Selon", ["Selon", "Pendant", "Malgré"]],
    ["Il y ___ eu dix blessés. (information non confirmée)", "aurait", ["aurait", "a", "avait"]]
  ]
},
{
  id: 69, fr: "La hausse des prix", pt: "Nominalização", es: "Nominalización",
  dlg: [
    ["Économiste", "Ce mois-ci, nous observons une forte hausse des prix de l'énergie.", "Este mês, observamos uma forte alta dos preços da energia.", "Este mes observamos una fuerte subida de los precios de la energía."],
    ["Journaliste", "Quelles sont les causes de cette augmentation ?", "Quais são as causas desse aumento?", "¿Cuáles son las causas de este aumento?"],
    ["Économiste", "D'abord, la baisse de la production de gaz. Ensuite, la fermeture de deux centrales.", "Primeiro, a queda da produção de gás. Depois, o fechamento de duas usinas.", "Primero, la bajada de la producción de gas. Después, el cierre de dos centrales."],
    ["Journaliste", "Et quelles sont les conséquences pour les ménages ?", "E quais são as consequências para as famílias?", "¿Y cuáles son las consecuencias para los hogares?"],
    ["Économiste", "Une diminution du pouvoir d'achat, surtout pour les familles modestes.", "Uma diminuição do poder de compra, sobretudo para as famílias de baixa renda.", "Una disminución del poder adquisitivo, sobre todo para las familias modestas."],
    ["Journaliste", "Le gouvernement prévoit-il des mesures ?", "O governo prevê medidas?", "¿Prevé el Gobierno medidas?"],
    ["Économiste", "Oui : le gel des tarifs et le versement d'une aide exceptionnelle sont à l'étude.", "Sim: o congelamento das tarifas e o pagamento de uma ajuda excepcional estão em estudo.", "Sí: se estudian la congelación de las tarifas y el pago de una ayuda excepcional."],
    ["Journaliste", "Merci. Nous suivrons l'évolution de la situation de près.", "Obrigado. Vamos acompanhar de perto a evolução da situação.", "Gracias. Seguiremos de cerca la evolución de la situación."]
  ],
  voc: [
    ["la hausse / l'augmentation", "a alta / o aumento", "la subida / el aumento"],
    ["la baisse / la diminution", "a queda / a diminuição", "la bajada / la disminución"],
    ["la fermeture", "o fechamento", "el cierre"],
    ["l'ouverture", "a abertura", "la apertura"],
    ["la centrale (nucléaire)", "a usina (nuclear)", "la central (nuclear)"],
    ["le ménage (economia)", "a família / o domicílio", "el hogar"],
    ["le pouvoir d'achat", "o poder de compra", "el poder adquisitivo"],
    ["modeste", "de baixa renda / modesto(a)", "modesto(a) / humilde"],
    ["le gel des tarifs", "o congelamento das tarifas", "la congelación de las tarifas"],
    ["le versement", "o pagamento / depósito", "el pago / el ingreso"],
    ["être à l'étude", "estar em estudo", "estar en estudio"],
    ["suivre de près", "acompanhar de perto", "seguir de cerca"]
  ],
  gram: {
    pt: "<b>Nominalização — transformar verbos em nomes</b><br>Muito usada em <b>manchetes, relatórios e textos formais</b>: deixa a frase mais curta e objetiva.<br><br><i>Les prix augmentent.</i> → <b>L'augmentation</b> des prix<br><i>On ferme deux centrales.</i> → <b>La fermeture</b> de deux centrales<br><br><b>Sufixos mais comuns:</b><br>• <b>-tion / -sion</b> (f.): augmenter → l'augmenta<b>tion</b>, décider → la déci<b>sion</b><br>• <b>-ment</b> (m.): changer → le change<b>ment</b>, développer → le développe<b>ment</b><br>• <b>-ure</b> (f.): fermer → la ferme<b>ture</b>, ouvrir → l'ouver<b>ture</b><br>• <b>-age</b> (m.): nettoyer → le nettoy<b>age</b>, gaspiller → le gaspill<b>age</b><br>• <b>-ée</b> (f.): arriver → l'arriv<b>ée</b>, entrer → l'entr<b>ée</b><br>• Sem sufixo: hausser → la <b>hausse</b>, baisser → la <b>baisse</b>, geler → le <b>gel</b>",
    es: "<b>Nominalización — convertir verbos en sustantivos</b><br>Muy usada en <b>titulares, informes y textos formales</b>: hace la frase más corta y objetiva.<br><br><i>Les prix augmentent.</i> → <b>L'augmentation</b> des prix<br><i>On ferme deux centrales.</i> → <b>La fermeture</b> de deux centrales<br><br><b>Sufijos más comunes:</b><br>• <b>-tion / -sion</b> (f.): augmenter → l'augmenta<b>tion</b>, décider → la déci<b>sion</b><br>• <b>-ment</b> (m.): changer → le change<b>ment</b>, développer → le développe<b>ment</b><br>• <b>-ure</b> (f.): fermer → la ferme<b>ture</b>, ouvrir → l'ouver<b>ture</b><br>• <b>-age</b> (m.): nettoyer → le nettoy<b>age</b>, gaspiller → le gaspill<b>age</b><br>• <b>-ée</b> (f.): arriver → l'arriv<b>ée</b>, entrer → l'entr<b>ée</b><br>• Sin sufijo: hausser → la <b>hausse</b>, baisser → la <b>baisse</b>, geler → le <b>gel</b>"
  },
  ex: [
    ["Le musée ferme. → La ___ du musée.", "fermeture", ["fermeture", "fermement", "fermage"]],
    ["Les prix baissent. → La ___ des prix.", "baisse", ["baisse", "baissement", "baissure"]],
    ["Le train arrive. → L'___ du train.", "arrivée", ["arrivée", "arrivement", "arrivage"]],
    ["On développe la ville. → Le ___ de la ville.", "développement", ["développement", "développation", "développage"]]
  ]
},
{
  id: 70, fr: "Jusqu'à ce que…", pt: "Expressões de tempo avançadas", es: "Expresiones de tiempo avanzadas",
  dlg: [
    ["Pauline", "Tu as l'air épuisé. Depuis que tu as ce nouveau poste, tu ne dors plus !", "Você parece exausto. Desde que pegou esse novo cargo, você não dorme mais!", "Pareces agotado. ¡Desde que tienes ese nuevo puesto, ya no duermes!"],
    ["Victor", "À peine j'arrive au bureau que les problèmes commencent.", "Mal chego ao escritório e os problemas começam.", "Apenas llego a la oficina, empiezan los problemas."],
    ["Pauline", "Tu devrais en parler à ta cheffe avant que la situation empire.", "Você deveria falar com a sua chefe antes que a situação piore.", "Deberías hablarlo con tu jefa antes de que la situación empeore."],
    ["Victor", "J'attends qu'elle revienne de vacances. En attendant, je fais de mon mieux.", "Estou esperando ela voltar das férias. Enquanto isso, faço o meu melhor.", "Espero a que vuelva de vacaciones. Mientras tanto, hago lo que puedo."],
    ["Pauline", "Et elle rentre quand ?", "E ela volta quando?", "¿Y cuándo vuelve?"],
    ["Victor", "Lundi. Je resterai tard tous les soirs jusqu'à ce que le projet soit livré.", "Segunda. Vou ficar até tarde todas as noites até que o projeto seja entregue.", "El lunes. Me quedaré hasta tarde todas las noches hasta que se entregue el proyecto."],
    ["Pauline", "Promets-moi de prendre un week-end de repos une fois le projet terminé.", "Me promete tirar um fim de semana de descanso assim que o projeto terminar.", "Prométeme que te tomarás un fin de semana de descanso una vez terminado el proyecto."],
    ["Victor", "Promis. Au fur et à mesure que je m'habitue, ça ira mieux.", "Prometo. À medida que eu me acostumar, vai melhorar.", "Prometido. A medida que me acostumbre, irá mejor."]
  ],
  voc: [
    ["épuisé(e)", "exausto(a)", "agotado(a)"],
    ["depuis que + indicativo", "desde que", "desde que"],
    ["à peine… que", "mal… e já", "apenas… cuando"],
    ["avant que + subj.", "antes que", "antes de que"],
    ["jusqu'à ce que + subj.", "até que", "hasta que"],
    ["en attendant que + subj.", "enquanto não / até que", "hasta que / mientras"],
    ["en attendant", "enquanto isso", "mientras tanto"],
    ["une fois + particípio", "uma vez + particípio / assim que", "una vez + participio"],
    ["au fur et à mesure que", "à medida que", "a medida que"],
    ["empirer", "piorar", "empeorar"],
    ["livrer un projet", "entregar um projeto", "entregar un proyecto"],
    ["faire de son mieux", "fazer o melhor possível", "hacer lo mejor posible"]
  ],
  gram: {
    pt: "<b>Expressões de tempo avançadas</b><br><br><b>Com indicativo:</b><br>• <b>depuis que</b>: <i>Depuis que tu as ce poste…</i><br>• <b>au fur et à mesure que</b>: <i>Au fur et à mesure que je m'habitue…</i> (progressão)<br>• <b>à peine… que</b> (formal: inversão): <i>À peine <b>suis-je</b> arrivé que…</i> / falado: <i>À peine j'arrive que…</i><br><br><b>Com subjuntivo</b> (ação ainda não realizada):<br>• <b>avant que</b>: <i>avant que la situation <b>empire</b></i><br>• <b>jusqu'à ce que</b>: <i>jusqu'à ce que le projet <b>soit</b> livré</i><br>• <b>en attendant que</b>: <i>en attendant qu'elle <b>revienne</b></i><br>• <b>attendre que</b>: <i>J'attends qu'elle <b>revienne</b>.</i><br><br><b>Oração participial:</b> <i><b>Une fois</b> le projet <b>terminé</b>…</i> = quando o projeto estiver terminado",
    es: "<b>Expresiones de tiempo avanzadas</b><br><br><b>Con indicativo:</b><br>• <b>depuis que</b>: <i>Depuis que tu as ce poste…</i><br>• <b>au fur et à mesure que</b>: <i>Au fur et à mesure que je m'habitue…</i> (progresión — ¡en español va en subjuntivo!)<br>• <b>à peine… que</b> (formal: inversión): <i>À peine <b>suis-je</b> arrivé que…</i> / hablado: <i>À peine j'arrive que…</i><br><br><b>Con subjuntivo</b> (acción aún no realizada):<br>• <b>avant que</b>: <i>avant que la situation <b>empire</b></i><br>• <b>jusqu'à ce que</b>: <i>jusqu'à ce que le projet <b>soit</b> livré</i><br>• <b>en attendant que</b>: <i>en attendant qu'elle <b>revienne</b></i><br>• <b>attendre que</b>: <i>J'attends qu'elle <b>revienne</b>.</i><br><br><b>Oración de participio:</b> <i><b>Une fois</b> le projet <b>terminé</b>…</i> = una vez terminado el proyecto"
  },
  ex: [
    ["Reste ici jusqu'à ce que je ___.", "revienne", ["revienne", "reviens", "reviendrai"]],
    ["Depuis qu'il ___ ici, il est heureux.", "habite", ["habite", "habiterait", "habitera"]],
    ["Partons avant qu'il ne ___ trop tard.", "soit", ["soit", "est", "sera"]],
    ["Une fois le repas ___, nous sortirons.", "terminé", ["terminé", "terminer", "terminant"]]
  ]
}
);
