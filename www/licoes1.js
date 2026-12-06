// Evangelista Français — conteúdo original, lições 1–10
// Formato: dlg = [personagem, francês, português, espanhol]
//          voc = [francês, português, espanhol]
//          ex  = [frase com ___, resposta, [opções]]
window.LICOES = window.LICOES || [];
window.LICOES.push(
{
  id: 1, fr: "Bonjour !", pt: "Cumprimentos", es: "Saludos",
  dlg: [
    ["Léa", "Bonjour, monsieur !", "Bom dia, senhor!", "¡Buenos días, señor!"],
    ["M. Martin", "Bonjour, mademoiselle. Comment allez-vous ?", "Bom dia, senhorita. Como vai a senhora?", "Buenos días, señorita. ¿Cómo está usted?"],
    ["Léa", "Très bien, merci. Et vous ?", "Muito bem, obrigada. E o senhor?", "Muy bien, gracias. ¿Y usted?"],
    ["M. Martin", "Ça va bien, merci.", "Vou bem, obrigado.", "Bien, gracias."],
    ["Léa", "Au revoir, monsieur. Bonne journée !", "Até logo, senhor. Bom dia!", "Adiós, señor. ¡Que tenga un buen día!"],
    ["M. Martin", "Merci, à bientôt !", "Obrigado, até breve!", "¡Gracias, hasta pronto!"]
  ],
  voc: [
    ["bonjour", "bom dia / olá", "buenos días / hola"],
    ["bonsoir", "boa noite (ao chegar)", "buenas noches (al llegar)"],
    ["salut", "oi / tchau (informal)", "hola / chao (informal)"],
    ["merci", "obrigado(a)", "gracias"],
    ["s'il vous plaît", "por favor (formal)", "por favor (formal)"],
    ["au revoir", "até logo / adeus", "adiós"],
    ["à bientôt", "até breve", "hasta pronto"],
    ["ça va ?", "tudo bem?", "¿qué tal?"],
    ["très bien", "muito bem", "muy bien"],
    ["bonne nuit", "boa noite (ao dormir)", "buenas noches (al dormir)"]
  ],
  gram: {
    pt: "<b>Tu ou vous?</b> Use <i>tu</i> com amigos, família e crianças. Use <i>vous</i> com desconhecidos, pessoas mais velhas e no trabalho (e também para falar com várias pessoas).<br><br><b>Formal:</b> Comment allez-vous ? → Je vais bien.<br><b>Informal:</b> Ça va ? → Ça va bien !<br><br><b>Dica de pronúncia:</b> em geral, a consoante final não se pronuncia: <i>salut</i> = “salü”, <i>bientôt</i> = “biẽtô”.",
    es: "<b>¿Tu o vous?</b> Usa <i>tu</i> con amigos, familia y niños. Usa <i>vous</i> con desconocidos, personas mayores y en el trabajo (y también para hablar con varias personas).<br><br><b>Formal:</b> Comment allez-vous ? → Je vais bien.<br><b>Informal:</b> Ça va ? → Ça va bien !<br><br><b>Pronunciación:</b> en general, la consonante final no se pronuncia: <i>salut</i> = “salü”, <i>bientôt</i> = “biantó”."
  },
  ex: [
    ["Comment ___-vous ?", "allez", ["allez", "va", "vais"]],
    ["Très bien, ___. Et vous ?", "merci", ["merci", "bonjour", "salut"]],
    ["Au ___, à bientôt !", "revoir", ["revoir", "soir", "voir"]],
    ["Salut Paul, ça ___ ?", "va", ["va", "allez", "vas"]]
  ]
},
{
  id: 2, fr: "Je m'appelle…", pt: "Apresentar-se", es: "Presentarse",
  dlg: [
    ["Hugo", "Salut ! Je m'appelle Hugo. Et toi ?", "Oi! Eu me chamo Hugo. E você?", "¡Hola! Me llamo Hugo. ¿Y tú?"],
    ["Ana", "Moi, je m'appelle Ana. Je suis brésilienne.", "Eu me chamo Ana. Sou brasileira.", "Yo me llamo Ana. Soy brasileña."],
    ["Hugo", "Enchanté, Ana ! Tu es étudiante ?", "Prazer, Ana! Você é estudante?", "¡Encantado, Ana! ¿Eres estudiante?"],
    ["Ana", "Oui, je suis étudiante en informatique. Et toi ?", "Sim, sou estudante de informática. E você?", "Sí, soy estudiante de informática. ¿Y tú?"],
    ["Hugo", "Moi, je suis professeur de musique.", "Eu sou professor de música.", "Yo soy profesor de música."],
    ["Ana", "C'est super ! Enchantée, Hugo.", "Que legal! Prazer, Hugo.", "¡Qué bien! Encantada, Hugo."]
  ],
  voc: [
    ["je m'appelle", "eu me chamo", "me llamo"],
    ["tu t'appelles comment ?", "como você se chama?", "¿cómo te llamas?"],
    ["enchanté(e)", "prazer (em conhecer)", "encantado(a)"],
    ["être", "ser / estar", "ser / estar"],
    ["étudiant(e)", "estudante", "estudiante"],
    ["professeur", "professor(a)", "profesor(a)"],
    ["oui", "sim", "sí"],
    ["non", "não", "no"],
    ["moi", "eu (tônico)", "yo (tónico)"],
    ["et toi ?", "e você?", "¿y tú?"]
  ],
  gram: {
    pt: "<b>Verbo être (ser/estar)</b><br>je suis · tu es · il/elle est<br>nous sommes · vous êtes · ils/elles sont<br><br>Em francês o sujeito é <b>obrigatório</b>: “sou estudante” = <i>je suis étudiante</i>.<br><br><b>Feminino:</b> muitas palavras recebem <i>-e</i>: étudiant → étudiant<b>e</b>, enchanté → enchanté<b>e</b>.",
    es: "<b>Verbo être (ser/estar)</b><br>je suis · tu es · il/elle est<br>nous sommes · vous êtes · ils/elles sont<br><br>En francés el sujeto es <b>obligatorio</b>: “soy estudiante” = <i>je suis étudiante</i>.<br><br><b>Femenino:</b> muchas palabras añaden <i>-e</i>: étudiant → étudiant<b>e</b>, enchanté → enchanté<b>e</b>."
  },
  ex: [
    ["Je ___ étudiant.", "suis", ["suis", "es", "est"]],
    ["Tu ___ brésilienne ?", "es", ["es", "est", "êtes"]],
    ["Nous ___ professeurs.", "sommes", ["sommes", "sont", "êtes"]],
    ["Je m'___ Hugo.", "appelle", ["appelle", "appelles", "appelez"]]
  ]
},
{
  id: 3, fr: "J'ai vingt ans", pt: "Números e idade", es: "Números y edad",
  dlg: [
    ["Inès", "Tu as quel âge, Tom ?", "Quantos anos você tem, Tom?", "¿Cuántos años tienes, Tom?"],
    ["Tom", "J'ai dix-neuf ans. Et toi ?", "Tenho dezenove anos. E você?", "Tengo diecinueve años. ¿Y tú?"],
    ["Inès", "Moi, j'ai vingt ans. Tu as un frère ?", "Eu tenho vinte anos. Você tem um irmão?", "Yo tengo veinte años. ¿Tienes un hermano?"],
    ["Tom", "Oui, il a douze ans.", "Sim, ele tem doze anos.", "Sí, tiene doce años."],
    ["Inès", "Et ton numéro de téléphone ?", "E o seu número de telefone?", "¿Y tu número de teléfono?"],
    ["Tom", "C'est le zéro six, quinze, dix-huit, onze, vingt.", "É zero seis, quinze, dezoito, onze, vinte.", "Es el cero seis, quince, dieciocho, once, veinte."]
  ],
  voc: [
    ["un, deux, trois", "um, dois, três", "uno, dos, tres"],
    ["quatre, cinq, six", "quatro, cinco, seis", "cuatro, cinco, seis"],
    ["sept, huit, neuf", "sete, oito, nove", "siete, ocho, nueve"],
    ["dix, onze, douze", "dez, onze, doze", "diez, once, doce"],
    ["treize, quatorze, quinze", "treze, catorze, quinze", "trece, catorce, quince"],
    ["seize, dix-sept", "dezesseis, dezessete", "dieciséis, diecisiete"],
    ["dix-huit, dix-neuf", "dezoito, dezenove", "dieciocho, diecinueve"],
    ["vingt", "vinte", "veinte"],
    ["avoir", "ter", "tener"],
    ["quel âge ?", "que idade?", "¿qué edad?"]
  ],
  gram: {
    pt: "<b>Verbo avoir (ter)</b><br>j'ai · tu as · il/elle a<br>nous avons · vous avez · ils/elles ont<br><br>A idade se diz com <b>avoir</b>, como em português: <i>J'ai vingt ans</i> = Tenho vinte anos. Nunca use <i>être</i> para idade.<br><br><b>Elisão:</b> <i>je</i> + vogal vira <b>j'</b>: j'ai, j'habite.",
    es: "<b>Verbo avoir (tener)</b><br>j'ai · tu as · il/elle a<br>nous avons · vous avez · ils/elles ont<br><br>La edad se dice con <b>avoir</b>, como en español: <i>J'ai vingt ans</i> = Tengo veinte años. Nunca uses <i>être</i> para la edad.<br><br><b>Elisión:</b> <i>je</i> + vocal se convierte en <b>j'</b>: j'ai, j'habite."
  },
  ex: [
    ["J'___ vingt ans.", "ai", ["ai", "suis", "as"]],
    ["Tu ___ quel âge ?", "as", ["as", "es", "a"]],
    ["Vous ___ un frère ?", "avez", ["avez", "êtes", "avons"]],
    ["10 + 5 = ___", "quinze", ["quinze", "quatorze", "seize"]]
  ]
},
{
  id: 4, fr: "D'où viens-tu ?", pt: "Países e nacionalidades", es: "Países y nacionalidades",
  dlg: [
    ["Lucas", "Tu viens d'où ?", "De onde você é?", "¿De dónde eres?"],
    ["Sofia", "Je viens d'Espagne, mais j'habite en France.", "Sou da Espanha, mas moro na França.", "Soy de España, pero vivo en Francia."],
    ["Lucas", "Tu parles bien français !", "Você fala bem francês!", "¡Hablas bien francés!"],
    ["Sofia", "Merci ! Et toi, tu es français ?", "Obrigada! E você, é francês?", "¡Gracias! Y tú, ¿eres francés?"],
    ["Lucas", "Non, je suis canadien. J'habite à Montréal.", "Não, sou canadense. Moro em Montreal.", "No, soy canadiense. Vivo en Montreal."],
    ["Sofia", "Ah, le Québec ! J'adore.", "Ah, o Quebec! Adoro.", "¡Ah, Quebec! Me encanta."]
  ],
  voc: [
    ["la France / français(e)", "França / francês(a)", "Francia / francés(a)"],
    ["l'Espagne / espagnol(e)", "Espanha / espanhol(a)", "España / español(a)"],
    ["le Brésil / brésilien(ne)", "Brasil / brasileiro(a)", "Brasil / brasileño(a)"],
    ["le Portugal / portugais(e)", "Portugal / português(a)", "Portugal / portugués(a)"],
    ["le Canada / canadien(ne)", "Canadá / canadense", "Canadá / canadiense"],
    ["l'Italie / italien(ne)", "Itália / italiano(a)", "Italia / italiano(a)"],
    ["habiter", "morar", "vivir"],
    ["parler", "falar", "hablar"],
    ["venir de", "vir de / ser de", "venir de / ser de"],
    ["mais", "mas", "pero"]
  ],
  gram: {
    pt: "<b>Preposições com lugares</b><br><i>à</i> + cidade: à Paris, à Lisbonne<br><i>en</i> + país feminino: en France, en Espagne, en Italie<br><i>au</i> + país masculino: au Brésil, au Canada, au Portugal<br><i>aux</i> + plural: aux États-Unis<br><br>Países terminados em <i>-e</i> geralmente são femininos.<br><br><b>Nacionalidade no feminino:</b> français → français<b>e</b>, brésilien → brésilie<b>nne</b>.",
    es: "<b>Preposiciones con lugares</b><br><i>à</i> + ciudad: à Paris, à Madrid<br><i>en</i> + país femenino: en France, en Espagne, en Italie<br><i>au</i> + país masculino: au Brésil, au Canada, au Portugal<br><i>aux</i> + plural: aux États-Unis<br><br>Los países que terminan en <i>-e</i> suelen ser femeninos.<br><br><b>Nacionalidad en femenino:</b> français → français<b>e</b>, brésilien → brésilie<b>nne</b>."
  },
  ex: [
    ["J'habite ___ Brésil.", "au", ["au", "en", "à"]],
    ["Elle habite ___ Espagne.", "en", ["en", "au", "à"]],
    ["Nous sommes ___ Paris.", "à", ["à", "en", "au"]],
    ["Maria est ___. (Brésil)", "brésilienne", ["brésilienne", "brésilien", "brésiliens"]]
  ]
},
{
  id: 5, fr: "Ma famille", pt: "A família", es: "La familia",
  dlg: [
    ["Chloé", "Regarde, c'est une photo de ma famille.", "Olha, é uma foto da minha família.", "Mira, es una foto de mi familia."],
    ["Nathan", "Qui est-ce ?", "Quem é?", "¿Quién es?"],
    ["Chloé", "C'est mon père et ma mère. Et là, ce sont mes grands-parents.", "É meu pai e minha mãe. E ali são meus avós.", "Es mi padre y mi madre. Y ahí están mis abuelos."],
    ["Nathan", "Tu as des frères et sœurs ?", "Você tem irmãos?", "¿Tienes hermanos?"],
    ["Chloé", "J'ai une sœur. Elle s'appelle Emma. Son mari est italien.", "Tenho uma irmã. Ela se chama Emma. O marido dela é italiano.", "Tengo una hermana. Se llama Emma. Su marido es italiano."],
    ["Nathan", "Votre famille est très sympa !", "A sua família é muito simpática!", "¡Tu familia es muy simpática!"]
  ],
  voc: [
    ["le père", "o pai", "el padre"],
    ["la mère", "a mãe", "la madre"],
    ["les parents", "os pais", "los padres"],
    ["le frère", "o irmão", "el hermano"],
    ["la sœur", "a irmã", "la hermana"],
    ["le fils / la fille", "o filho / a filha", "el hijo / la hija"],
    ["les grands-parents", "os avós", "los abuelos"],
    ["le mari / la femme", "o marido / a esposa", "el marido / la esposa"],
    ["l'oncle / la tante", "o tio / a tia", "el tío / la tía"],
    ["le cousin / la cousine", "o primo / a prima", "el primo / la prima"]
  ],
  gram: {
    pt: "<b>Possessivos</b> (concordam com a coisa possuída, não com o dono!)<br>meu/minha/meus: <i>mon · ma · mes</i><br>teu/tua: <i>ton · ta · tes</i><br>dele/dela: <i>son · sa · ses</i><br>nosso: <i>notre · nos</i> — vosso/seu (formal): <i>votre · vos</i> — deles: <i>leur · leurs</i><br><br><i>Son mari</i> = o marido dela. <i>Sa mère</i> = a mãe dele <b>ou</b> dela.<br>Antes de vogal usa-se <i>mon</i>: mon amie.",
    es: "<b>Posesivos</b> (concuerdan con lo poseído, ¡no con el dueño!)<br>mi/mis: <i>mon · ma · mes</i><br>tu/tus: <i>ton · ta · tes</i><br>su/sus (de él/ella): <i>son · sa · ses</i><br>nuestro: <i>notre · nos</i> — vuestro/su (usted): <i>votre · vos</i> — su (de ellos): <i>leur · leurs</i><br><br><i>Son mari</i> = su marido (de ella). <i>Sa mère</i> = su madre (de él <b>o</b> de ella).<br>Delante de vocal se usa <i>mon</i>: mon amie."
  },
  ex: [
    ["C'est ___ mère. (minha / mi)", "ma", ["ma", "mon", "mes"]],
    ["Ce sont ___ parents.", "mes", ["mes", "ma", "mon"]],
    ["C'est ___ amie Julie.", "mon", ["mon", "ma", "mes"]],
    ["Paul et ___ sœur. (dele / de él)", "sa", ["sa", "son", "ses"]]
  ]
},
{
  id: 6, fr: "Qu'est-ce que c'est ?", pt: "Objetos e artigos", es: "Objetos y artículos",
  dlg: [
    ["Malik", "Qu'est-ce que c'est ?", "O que é isso?", "¿Qué es esto?"],
    ["Julie", "C'est un ordinateur portable. C'est l'ordinateur de mon frère.", "É um notebook. É o notebook do meu irmão.", "Es un portátil. Es el portátil de mi hermano."],
    ["Malik", "Et ça, c'est une tablette ?", "E isso, é um tablet?", "¿Y eso es una tableta?"],
    ["Julie", "Oui, c'est la tablette de ma sœur.", "Sim, é o tablet da minha irmã.", "Sí, es la tableta de mi hermana."],
    ["Malik", "Il y a des livres sur la table.", "Há uns livros na mesa.", "Hay unos libros en la mesa."],
    ["Julie", "Ce sont les livres de français !", "São os livros de francês!", "¡Son los libros de francés!"]
  ],
  voc: [
    ["un livre", "um livro", "un libro"],
    ["un stylo", "uma caneta", "un bolígrafo"],
    ["un cahier", "um caderno", "un cuaderno"],
    ["un ordinateur", "um computador", "un ordenador"],
    ["un téléphone", "um telefone", "un teléfono"],
    ["une table", "uma mesa", "una mesa"],
    ["une chaise", "uma cadeira", "una silla"],
    ["une clé", "uma chave", "una llave"],
    ["un sac", "uma bolsa / mochila", "un bolso / mochila"],
    ["qu'est-ce que c'est ?", "o que é isso?", "¿qué es esto?"]
  ],
  gram: {
    pt: "<b>Artigos</b><br>Indefinidos: <i>un</i> (masc.) · <i>une</i> (fem.) · <i>des</i> (plural)<br>Definidos: <i>le</i> (masc.) · <i>la</i> (fem.) · <i>l'</i> (antes de vogal) · <i>les</i> (plural)<br><br>Atenção: o gênero nem sempre é igual ao do português: <i>le stylo</i> (a caneta), <i>la voiture</i> (o carro).<br><br><b>C'est</b> + singular, <b>ce sont</b> + plural.",
    es: "<b>Artículos</b><br>Indefinidos: <i>un</i> (masc.) · <i>une</i> (fem.) · <i>des</i> (plural)<br>Definidos: <i>le</i> (masc.) · <i>la</i> (fem.) · <i>l'</i> (delante de vocal) · <i>les</i> (plural)<br><br>Ojo: el género no siempre coincide con el español: <i>la voiture</i> (el coche), <i>le lait</i> (la leche).<br><br><b>C'est</b> + singular, <b>ce sont</b> + plural.<br>Atención: <i>des</i> casi nunca se omite, aunque en español no se diga “unos”."
  },
  ex: [
    ["C'est ___ table.", "une", ["une", "un", "des"]],
    ["C'est ___ ordinateur de Paul.", "l'", ["l'", "le", "la"]],
    ["Ce sont ___ livres.", "des", ["des", "un", "une"]],
    ["___ sont les clés de Julie.", "Ce", ["Ce", "C'", "Il"]]
  ]
},
{
  id: 7, fr: "Les couleurs", pt: "Cores e adjetivos", es: "Colores y adjetivos",
  dlg: [
    ["Vendeuse", "Bonjour ! Vous cherchez quelque chose ?", "Bom dia! Procura alguma coisa?", "¡Buenos días! ¿Busca algo?"],
    ["Paul", "Oui, un sac pour ma femme. Un sac rouge.", "Sim, uma bolsa para minha esposa. Uma bolsa vermelha.", "Sí, un bolso para mi mujer. Un bolso rojo."],
    ["Vendeuse", "Ce petit sac rouge est très joli.", "Esta bolsinha vermelha é muito bonita.", "Este bolso rojo pequeño es muy bonito."],
    ["Paul", "Il est un peu petit. Vous avez un grand sac noir ?", "É um pouco pequena. Tem uma bolsa preta grande?", "Es un poco pequeño. ¿Tiene un bolso negro grande?"],
    ["Vendeuse", "Oui, voilà. Et il y a aussi une grande valise bleue.", "Sim, aqui está. E há também uma mala azul grande.", "Sí, aquí tiene. Y también hay una maleta azul grande."],
    ["Paul", "Parfait, je prends le sac noir.", "Perfeito, vou levar a bolsa preta.", "Perfecto, me llevo el bolso negro."]
  ],
  voc: [
    ["rouge", "vermelho(a)", "rojo(a)"],
    ["bleu / bleue", "azul", "azul"],
    ["vert / verte", "verde", "verde"],
    ["jaune", "amarelo(a)", "amarillo(a)"],
    ["noir / noire", "preto(a)", "negro(a)"],
    ["blanc / blanche", "branco(a)", "blanco(a)"],
    ["grand / grande", "grande", "grande"],
    ["petit / petite", "pequeno(a)", "pequeño(a)"],
    ["joli / jolie", "bonito(a)", "bonito(a)"],
    ["nouveau / nouvelle", "novo(a)", "nuevo(a)"]
  ],
  gram: {
    pt: "<b>Concordância do adjetivo</b><br>Feminino: + <i>e</i> (vert → verte). Se já termina em <i>e</i>, não muda (rouge, jaune).<br>Plural: + <i>s</i> (des sacs noirs).<br><br><b>Posição:</b> a maioria vem <b>depois</b> do nome (un sac <i>noir</i>). Alguns adjetivos curtos e comuns vêm <b>antes</b>: <i>petit, grand, joli, beau, bon, nouveau, jeune, vieux</i> → un <i>petit</i> sac.",
    es: "<b>Concordancia del adjetivo</b><br>Femenino: + <i>e</i> (vert → verte). Si ya termina en <i>e</i>, no cambia (rouge, jaune).<br>Plural: + <i>s</i> (des sacs noirs).<br><br><b>Posición:</b> la mayoría va <b>después</b> del sustantivo (un sac <i>noir</i>). Algunos adjetivos cortos y frecuentes van <b>delante</b>: <i>petit, grand, joli, beau, bon, nouveau, jeune, vieux</i> → un <i>petit</i> sac."
  },
  ex: [
    ["Une voiture ___. (verde)", "verte", ["verte", "vert", "verts"]],
    ["Des chaises ___.", "noires", ["noires", "noire", "noirs"]],
    ["Une ___ maison.", "petite", ["petite", "petit", "petits"]],
    ["La robe est ___. (branca / blanca)", "blanche", ["blanche", "blanc", "blanches"]]
  ]
},
{
  id: 8, fr: "Quelle heure est-il ?", pt: "As horas", es: "La hora",
  dlg: [
    ["Léo", "Pardon, quelle heure est-il ?", "Com licença, que horas são?", "Perdón, ¿qué hora es?"],
    ["Camille", "Il est huit heures et quart.", "São oito e quinze.", "Son las ocho y cuarto."],
    ["Léo", "Oh non ! Mon train part à huit heures et demie.", "Ah, não! Meu trem sai às oito e meia.", "¡Oh, no! Mi tren sale a las ocho y media."],
    ["Camille", "La gare est à dix minutes. Tu as le temps.", "A estação fica a dez minutos. Você tem tempo.", "La estación está a diez minutos. Tienes tiempo."],
    ["Léo", "Et le cours de français, c'est à quelle heure ?", "E a aula de francês, é a que horas?", "¿Y la clase de francés a qué hora es?"],
    ["Camille", "À midi. À tout à l'heure !", "Ao meio-dia. Até daqui a pouco!", "A mediodía. ¡Hasta luego!"]
  ],
  voc: [
    ["quelle heure est-il ?", "que horas são?", "¿qué hora es?"],
    ["il est une heure", "é uma hora", "es la una"],
    ["et quart", "e quinze", "y cuarto"],
    ["et demie", "e meia", "y media"],
    ["moins le quart", "quinze para", "menos cuarto"],
    ["midi", "meio-dia", "mediodía"],
    ["minuit", "meia-noite", "medianoche"],
    ["le matin", "a manhã", "la mañana"],
    ["l'après-midi", "a tarde", "la tarde"],
    ["le soir", "a noite", "la noche"]
  ],
  gram: {
    pt: "<b>Dizer as horas:</b> sempre <i>Il est…</i> + <i>heure(s)</i>.<br>8h00 → Il est huit heures.<br>8h15 → huit heures et quart · 8h30 → huit heures et demie<br>8h45 → neuf heures moins le quart · 8h50 → neuf heures moins dix<br><br><b>“A que horas?”</b> = <i>À quelle heure ?</i> → <i>à</i> huit heures.<br>Em horários oficiais (trem, TV) usa-se 24h: <i>Il est vingt heures quinze</i>.",
    es: "<b>Decir la hora:</b> siempre <i>Il est…</i> + <i>heure(s)</i>.<br>8h00 → Il est huit heures.<br>8h15 → huit heures et quart · 8h30 → huit heures et demie<br>8h45 → neuf heures moins le quart · 8h50 → neuf heures moins dix<br><br><b>“¿A qué hora?”</b> = <i>À quelle heure ?</i> → <i>à</i> huit heures.<br>En horarios oficiales (tren, TV) se usa 24h: <i>Il est vingt heures quinze</i>."
  },
  ex: [
    ["7h30 → Il est sept heures et ___.", "demie", ["demie", "quart", "moins"]],
    ["12h00 → Il est ___.", "midi", ["midi", "minuit", "douze"]],
    ["Le cours est ___ dix heures.", "à", ["à", "en", "il"]],
    ["9h45 → Il est dix heures moins le ___.", "quart", ["quart", "demie", "dix"]]
  ]
},
{
  id: 9, fr: "Ma journée", pt: "A rotina", es: "La rutina",
  dlg: [
    ["Journaliste", "Comment se passe votre journée ?", "Como é o seu dia?", "¿Cómo es su día?"],
    ["Marc", "Je me réveille à six heures et je me lève tout de suite.", "Acordo às seis e me levanto logo.", "Me despierto a las seis y me levanto enseguida."],
    ["Marc", "Je me douche, je m'habille et je prends un café.", "Tomo banho, me visto e tomo um café.", "Me ducho, me visto y tomo un café."],
    ["Journaliste", "Vous travaillez jusqu'à quelle heure ?", "Até que horas o senhor trabalha?", "¿Hasta qué hora trabaja?"],
    ["Marc", "Jusqu'à cinq heures. Le soir, je me repose.", "Até as cinco. À noite, descanso.", "Hasta las cinco. Por la noche, descanso."],
    ["Marc", "Et je me couche vers dix heures et demie.", "E me deito por volta das dez e meia.", "Y me acuesto hacia las diez y media."]
  ],
  voc: [
    ["se réveiller", "acordar", "despertarse"],
    ["se lever", "levantar-se", "levantarse"],
    ["se doucher", "tomar banho", "ducharse"],
    ["s'habiller", "vestir-se", "vestirse"],
    ["prendre le petit-déjeuner", "tomar café da manhã", "desayunar"],
    ["travailler", "trabalhar", "trabajar"],
    ["déjeuner", "almoçar", "almorzar"],
    ["dîner", "jantar", "cenar"],
    ["se reposer", "descansar", "descansar"],
    ["se coucher", "deitar-se", "acostarse"]
  ],
  gram: {
    pt: "<b>Verbos pronominais</b> (como “levantar-se”)<br>je <b>me</b> lève · tu <b>te</b> lèves · il/elle <b>se</b> lève<br>nous <b>nous</b> levons · vous <b>vous</b> levez · ils <b>se</b> lèvent<br><br>O pronome vem <b>antes</b> do verbo. Antes de vogal: <i>je m'habille</i>.<br><br>Atenção: “tomar banho” = <i>se doucher</i> (chuveiro) ou <i>prendre un bain</i> (banheira).",
    es: "<b>Verbos pronominales</b> (como “levantarse”)<br>je <b>me</b> lève · tu <b>te</b> lèves · il/elle <b>se</b> lève<br>nous <b>nous</b> levons · vous <b>vous</b> levez · ils <b>se</b> lèvent<br><br>El pronombre va siempre <b>delante</b> del verbo. Delante de vocal: <i>je m'habille</i>."
  },
  ex: [
    ["Je ___ lève à sept heures.", "me", ["me", "se", "te"]],
    ["Tu ___ couches tard.", "te", ["te", "se", "me"]],
    ["Nous ___ reposons le soir.", "nous", ["nous", "se", "vous"]],
    ["Elle ___ habille vite.", "s'", ["s'", "se", "m'"]]
  ]
},
{
  id: 10, fr: "J'aime la musique", pt: "Verbos em -er e gostos", es: "Verbos en -er y gustos",
  dlg: [
    ["Zoé", "Tu aimes la musique ?", "Você gosta de música?", "¿Te gusta la música?"],
    ["Karim", "Oui, j'adore ! J'écoute du rock et du jazz.", "Sim, adoro! Escuto rock e jazz.", "¡Sí, me encanta! Escucho rock y jazz."],
    ["Zoé", "Moi, je préfère la musique classique. Tu chantes ?", "Eu prefiro música clássica. Você canta?", "Yo prefiero la música clásica. ¿Cantas?"],
    ["Karim", "Non, mais je joue de la guitare. Et toi ?", "Não, mas toco violão. E você?", "No, pero toco la guitarra. ¿Y tú?"],
    ["Zoé", "Je danse ! Mais je n'aime pas le sport.", "Eu danço! Mas não gosto de esporte.", "¡Bailo! Pero no me gusta el deporte."],
    ["Karim", "Nous aimons tous les deux la musique, alors !", "Então nós dois gostamos de música!", "¡Entonces a los dos nos gusta la música!"]
  ],
  voc: [
    ["aimer", "gostar / amar", "gustar / amar"],
    ["adorer", "adorar", "encantar / adorar"],
    ["détester", "detestar", "odiar"],
    ["préférer", "preferir", "preferir"],
    ["écouter", "escutar", "escuchar"],
    ["chanter", "cantar", "cantar"],
    ["danser", "dançar", "bailar"],
    ["regarder", "olhar / assistir", "mirar / ver"],
    ["manger", "comer", "comer"],
    ["étudier", "estudar", "estudiar"]
  ],
  gram: {
    pt: "<b>Verbos regulares em -er</b> (90% dos verbos!) — parler:<br>je parl<b>e</b> · tu parl<b>es</b> · il parl<b>e</b><br>nous parl<b>ons</b> · vous parl<b>ez</b> · ils parl<b>ent</b><br>As terminações -e, -es, -ent <b>não se pronunciam</b>.<br><br><b>Negação:</b> <i>ne … pas</i> em volta do verbo: je <i>n'</i>aime <i>pas</i>.<br><b>Gostos:</b> <i>aimer</i> + artigo definido: j'aime <i>la</i> musique (sem “de”).",
    es: "<b>Verbos regulares en -er</b> (¡el 90% de los verbos!) — parler:<br>je parl<b>e</b> · tu parl<b>es</b> · il parl<b>e</b><br>nous parl<b>ons</b> · vous parl<b>ez</b> · ils parl<b>ent</b><br>Las terminaciones -e, -es, -ent <b>no se pronuncian</b>.<br><br><b>Negación:</b> <i>ne … pas</i> alrededor del verbo: je <i>n'</i>aime <i>pas</i>.<br><b>Gustos:</b> “me gusta la música” = <i>j'aime la musique</i> (el sujeto es la persona)."
  },
  ex: [
    ["Nous ___ français. (parler)", "parlons", ["parlons", "parlez", "parlent"]],
    ["Ils ___ la télé. (regarder)", "regardent", ["regardent", "regardez", "regarde"]],
    ["Je n'aime ___ le sport.", "pas", ["pas", "ne", "non"]],
    ["Vous ___ la radio ? (écouter)", "écoutez", ["écoutez", "écoutons", "écoutes"]]
  ]
}
);
