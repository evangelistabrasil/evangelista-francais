// Evans Languages — Inglês, conteúdo original, lições 1–10 (A1)
// Formato: dlg = [personagem, inglês, português, espanhol]
//          voc = [inglês, português, espanhol]
//          ex  = [frase com ___, resposta, [opções]]
window.LICOES_EN = window.LICOES_EN || [];
window.LICOES_EN.push(
{
  id: 1, en: "Hello!", pt: "Cumprimentos", es: "Saludos",
  dlg: [
    ["Emma", "Good morning, Mr. Brown!", "Bom dia, Sr. Brown!", "¡Buenos días, Sr. Brown!"],
    ["Mr. Brown", "Good morning, Emma. How are you?", "Bom dia, Emma. Como você está?", "Buenos días, Emma. ¿Cómo estás?"],
    ["Emma", "I'm fine, thank you. And you?", "Estou bem, obrigada. E o senhor?", "Estoy bien, gracias. ¿Y usted?"],
    ["Mr. Brown", "Very well, thanks.", "Muito bem, obrigado.", "Muy bien, gracias."],
    ["Emma", "Goodbye, Mr. Brown. Have a nice day!", "Tchau, Sr. Brown. Tenha um bom dia!", "Adiós, Sr. Brown. ¡Que tenga un buen día!"],
    ["Mr. Brown", "Thank you, see you soon!", "Obrigado, até breve!", "¡Gracias, hasta pronto!"],
    ["Jack", "Hi, Emma! How's it going?", "Oi, Emma! Tudo bem?", "¡Hola, Emma! ¿Qué tal?"],
    ["Emma", "Hi, Jack! Not bad. And you?", "Oi, Jack! Nada mal. E você?", "¡Hola, Jack! No está mal. ¿Y tú?"],
    ["Jack", "I'm OK, but I'm a little tired.", "Estou bem, mas estou um pouco cansado.", "Estoy bien, pero estoy un poco cansado."],
    ["Emma", "Oh, I'm sorry. Have a good evening, then.", "Ah, sinto muito. Tenha uma boa noite, então.", "Oh, lo siento. Que pases buena tarde, entonces."],
    ["Jack", "Thanks, you too. Bye!", "Obrigado, você também. Tchau!", "Gracias, tú también. ¡Chao!"],
    ["Emma", "See you tomorrow, Jack!", "Até amanhã, Jack!", "¡Hasta mañana, Jack!"]
  ],
  voc: [
    ["hello", "olá", "hola"],
    ["hi", "oi (informal)", "hola (informal)"],
    ["good morning", "bom dia", "buenos días"],
    ["good afternoon", "boa tarde", "buenas tardes"],
    ["good evening", "boa noite (ao chegar)", "buenas noches (al llegar)"],
    ["good night", "boa noite (ao dormir)", "buenas noches (al dormir)"],
    ["thank you", "obrigado(a)", "gracias"],
    ["please", "por favor", "por favor"],
    ["goodbye", "tchau / adeus", "adiós"],
    ["see you soon", "até breve", "hasta pronto"],
    ["see you tomorrow", "até amanhã", "hasta mañana"],
    ["How are you?", "Como você está?", "¿Cómo estás?"],
    ["fine", "bem", "bien"],
    ["very well", "muito bem", "muy bien"],
    ["not bad", "nada mal", "no está mal"],
    ["tired", "cansado(a)", "cansado(a)"],
    ["I'm sorry", "sinto muito / desculpe", "lo siento"],
    ["excuse me", "com licença", "disculpe"]
  ],
  gram: {
    pt: "<b>Cumprimentos ao longo do dia</b><br><i>Good morning</i> (até o meio-dia) → <i>good afternoon</i> (à tarde) → <i>good evening</i> (à noite, ao chegar) → <i>good night</i> (só para se despedir à noite ou ir dormir).<br><br><b>Formal e informal</b><br>Formal: <i>Hello, how are you?</i> → <i>I'm fine, thank you.</i><br>Informal: <i>Hi! How's it going?</i> → <i>Not bad!</i><br><br><b>Dica:</b> em inglês, <i>you</i> serve para tudo: você, o senhor, a senhora e vocês. Não existe “tu/vous” como em outras línguas. A formalidade aparece no tom: <i>Mr.</i> (senhor), <i>Mrs.</i> (senhora casada), <i>Ms.</i> (senhora, neutro).<hr class=\"gram-sep\"><b>I'm = I am</b> (eu estou / eu sou). Os ingleses usam muito as formas curtas: <i>I'm</i>, <i>you're</i>, <i>it's</i>.<br><br><b>Cultura:</b> no Reino Unido e nos EUA, as pessoas perguntam <i>How are you?</i> quase como um “oi”. A resposta esperada é curta e positiva: <i>Fine, thanks!</i>",
    es: "<b>Saludos a lo largo del día</b><br><i>Good morning</i> (hasta el mediodía) → <i>good afternoon</i> (por la tarde) → <i>good evening</i> (por la noche, al llegar) → <i>good night</i> (solo para despedirse por la noche o al ir a dormir).<br><br><b>Formal e informal</b><br>Formal: <i>Hello, how are you?</i> → <i>I'm fine, thank you.</i><br>Informal: <i>Hi! How's it going?</i> → <i>Not bad!</i><br><br><b>Consejo:</b> en inglés, <i>you</i> sirve para todo: tú, usted, ustedes y vosotros. La formalidad aparece en el tono: <i>Mr.</i> (señor), <i>Mrs.</i> (señora casada), <i>Ms.</i> (señora, neutro).<hr class=\"gram-sep\"><b>I'm = I am</b> (yo estoy / yo soy). En inglés se usan mucho las formas cortas: <i>I'm</i>, <i>you're</i>, <i>it's</i>.<br><br><b>Cultura:</b> en el Reino Unido y en EE. UU. se pregunta <i>How are you?</i> casi como un “hola”. La respuesta esperada es corta y positiva: <i>Fine, thanks!</i>"
  },
  ex: [
    ["Good ___, Mr. Brown! (bom dia / buenos días)", "morning", ["morning", "night", "evening"]],
    ["How ___ you?", "are", ["are", "is", "am"]],
    ["I'm fine, ___ you.", "thank", ["thank", "please", "sorry"]],
    ["It's 11 p.m. and I'm going to bed. Good ___!", "night", ["night", "morning", "afternoon"]],
    ["See you ___! (até amanhã / hasta mañana)", "tomorrow", ["tomorrow", "soon", "today"]],
    ["___ me, where is the station?", "Excuse", ["Excuse", "Thank", "Hello"]],
    ["How's it going? — Not ___, thanks.", "bad", ["bad", "good", "fine"]],
    ["I'm a little ___. I need to sleep.", "tired", ["tired", "sorry", "fine"]],
    ["Have a nice ___!", "day", ["day", "night", "morning"]],
    ["It's 3 p.m. Good ___, everyone!", "afternoon", ["afternoon", "morning", "night"]]
  ]
},
{
  id: 2, en: "My name is…", pt: "Apresentar-se", es: "Presentarse",
  dlg: [
    ["Olivia", "Hello! What's your name?", "Olá! Qual é o seu nome?", "¡Hola! ¿Cómo te llamas?"],
    ["Lucas", "My name is Lucas. And you?", "Meu nome é Lucas. E você?", "Me llamo Lucas. ¿Y tú?"],
    ["Olivia", "I'm Olivia. Nice to meet you!", "Eu sou a Olivia. Prazer em conhecer você!", "Soy Olivia. ¡Encantada de conocerte!"],
    ["Lucas", "Nice to meet you too.", "O prazer é meu.", "Igualmente."],
    ["Olivia", "Are you a student?", "Você é estudante?", "¿Eres estudiante?"],
    ["Lucas", "Yes, I am. I'm a student at the university. And you?", "Sim, sou. Sou estudante na universidade. E você?", "Sí. Soy estudiante en la universidad. ¿Y tú?"],
    ["Olivia", "No, I'm not a student. I'm a nurse.", "Não, não sou estudante. Sou enfermeira.", "No, no soy estudiante. Soy enfermera."],
    ["Lucas", "Oh, interesting! This is my friend Ben.", "Ah, interessante! Este é o meu amigo Ben.", "¡Oh, interesante! Este es mi amigo Ben."],
    ["Ben", "Hi, Olivia. How do you spell your name?", "Oi, Olivia. Como se soletra o seu nome?", "Hola, Olivia. ¿Cómo se deletrea tu nombre?"],
    ["Olivia", "O-L-I-V-I-A.", "O-L-I-V-I-A.", "O-L-I-V-I-A."],
    ["Ben", "Great. Welcome to the group!", "Ótimo. Bem-vinda ao grupo!", "Genial. ¡Bienvenida al grupo!"]
  ],
  voc: [
    ["name", "nome", "nombre"],
    ["What's your name?", "Qual é o seu nome?", "¿Cómo te llamas?"],
    ["My name is…", "Meu nome é…", "Me llamo…"],
    ["Nice to meet you", "Prazer em conhecer você", "Encantado(a) de conocerte"],
    ["student", "estudante", "estudiante"],
    ["teacher", "professor(a)", "profesor(a)"],
    ["nurse", "enfermeiro(a)", "enfermero(a)"],
    ["doctor", "médico(a)", "médico(a)"],
    ["engineer", "engenheiro(a)", "ingeniero(a)"],
    ["friend", "amigo(a)", "amigo(a)"],
    ["yes", "sim", "sí"],
    ["no", "não", "no"],
    ["welcome", "bem-vindo(a)", "bienvenido(a)"],
    ["first name", "nome", "nombre de pila"],
    ["surname", "sobrenome", "apellido"],
    ["to spell", "soletrar", "deletrear"],
    ["this is…", "este(a) é…", "este(a) es…"]
  ],
  gram: {
    pt: "<b>O verbo to be (ser / estar) no presente</b><br>I <b>am</b> (I'm) · you <b>are</b> (you're) · he / she / it <b>is</b> (he's, she's, it's) · we <b>are</b> (we're) · they <b>are</b> (they're)<br><br><b>Negativa:</b> coloque <i>not</i> depois do verbo: <i>I'm not a teacher.</i> · <i>She isn't (is not) here.</i> · <i>They aren't students.</i><br><b>Pergunta:</b> inverta o sujeito e o verbo: <i>Are you a student?</i> → <i>Yes, I am. / No, I'm not.</i><hr class=\"gram-sep\"><b>Profissões com a/an:</b> em inglês, a profissão leva artigo: <i>I'm <b>a</b> nurse</i> (Sou enfermeira), <i>She's <b>an</b> engineer</i>. Use <i>an</i> antes de som de vogal.<br><br><b>Alfabeto:</b> A (ei), E (í), I (ai), O (ou), U (iú), R (ar), Y (uai). Saber soletrar o nome é muito útil em telefonemas e hotéis!",
    es: "<b>El verbo to be (ser / estar) en presente</b><br>I <b>am</b> (I'm) · you <b>are</b> (you're) · he / she / it <b>is</b> (he's, she's, it's) · we <b>are</b> (we're) · they <b>are</b> (they're)<br><br><b>Negativa:</b> pon <i>not</i> después del verbo: <i>I'm not a teacher.</i> · <i>She isn't (is not) here.</i> · <i>They aren't students.</i><br><b>Pregunta:</b> invierte sujeto y verbo: <i>Are you a student?</i> → <i>Yes, I am. / No, I'm not.</i><hr class=\"gram-sep\"><b>Profesiones con a/an:</b> en inglés la profesión lleva artículo: <i>I'm <b>a</b> nurse</i> (Soy enfermera), <i>She's <b>an</b> engineer</i>. Usa <i>an</i> delante de sonido vocálico.<br><br><b>Alfabeto:</b> A (ei), E (i), I (ai), O (ou), U (iu), R (ar), Y (uai). ¡Saber deletrear tu nombre es muy útil por teléfono y en hoteles!"
  },
  ex: [
    ["What's your ___?", "name", ["name", "friend", "student"]],
    ["My name ___ Lucas.", "is", ["is", "are", "am"]],
    ["I ___ a student.", "am", ["am", "is", "are"]],
    ["Nice to ___ you!", "meet", ["meet", "spell", "name"]],
    ["___ you a teacher? — No, I'm not.", "Are", ["Are", "Is", "Am"]],
    ["She's ___ engineer.", "an", ["an", "a", "the"]],
    ["They ___ students. They're doctors.", "aren't", ["aren't", "isn't", "not"]],
    ["This ___ my friend Ben.", "is", ["is", "are", "am"]],
    ["How do you ___ your name?", "spell", ["spell", "meet", "welcome"]],
    ["___ to the group, Olivia!", "Welcome", ["Welcome", "Hello", "Thanks"]]
  ]
},
{
  id: 3, en: "I'm twenty years old", pt: "Números e idade", es: "Números y edad",
  dlg: [
    ["Sophie", "How old are you, Daniel?", "Quantos anos você tem, Daniel?", "¿Cuántos años tienes, Daniel?"],
    ["Daniel", "I'm twenty years old. And you?", "Tenho vinte anos. E você?", "Tengo veinte años. ¿Y tú?"],
    ["Sophie", "I'm nineteen. My birthday is in May.", "Tenho dezenove. Meu aniversário é em maio.", "Tengo diecinueve. Mi cumpleaños es en mayo."],
    ["Daniel", "What's your phone number?", "Qual é o seu número de telefone?", "¿Cuál es tu número de teléfono?"],
    ["Sophie", "It's 0-7-9-1, 3-4-5, 6-8-2.", "É 0-7-9-1, 3-4-5, 6-8-2.", "Es 0-7-9-1, 3-4-5, 6-8-2."],
    ["Daniel", "Thanks. How many brothers and sisters do you have?", "Obrigado. Quantos irmãos você tem?", "Gracias. ¿Cuántos hermanos tienes?"],
    ["Sophie", "I have two brothers. They're twelve and fifteen.", "Tenho dois irmãos. Eles têm doze e quinze anos.", "Tengo dos hermanos. Tienen doce y quince años."],
    ["Daniel", "And how old is your grandmother?", "E quantos anos tem a sua avó?", "¿Y cuántos años tiene tu abuela?"],
    ["Sophie", "She's eighty-one! She's very active.", "Ela tem oitenta e um! Ela é muito ativa.", "¡Tiene ochenta y uno! Es muy activa."],
    ["Daniel", "Wow, that's great!", "Nossa, que legal!", "¡Vaya, qué bien!"]
  ],
  voc: [
    ["one, two, three", "um, dois, três", "uno, dos, tres"],
    ["four, five, six", "quatro, cinco, seis", "cuatro, cinco, seis"],
    ["seven, eight, nine, ten", "sete, oito, nove, dez", "siete, ocho, nueve, diez"],
    ["eleven", "onze", "once"],
    ["twelve", "doze", "doce"],
    ["thirteen", "treze", "trece"],
    ["fifteen", "quinze", "quince"],
    ["twenty", "vinte", "veinte"],
    ["thirty", "trinta", "treinta"],
    ["fifty", "cinquenta", "cincuenta"],
    ["one hundred", "cem", "cien"],
    ["How old are you?", "Quantos anos você tem?", "¿Cuántos años tienes?"],
    ["years old", "anos (de idade)", "años (de edad)"],
    ["birthday", "aniversário", "cumpleaños"],
    ["phone number", "número de telefone", "número de teléfono"],
    ["How many…?", "Quantos(as)…?", "¿Cuántos(as)…?"],
    ["zero", "zero", "cero"]
  ],
  gram: {
    pt: "<b>Idade: use o verbo to be!</b><br>Em português “tenho 20 anos”, mas em inglês é <i>I <b>am</b> twenty (years old)</i>. Nunca diga <i>“I have 20 years”</i>.<br><i>How old are you?</i> → <i>I'm 20.</i> · <i>How old is she?</i> → <i>She's 35.</i><br><br><b>Números de 13 a 19</b> terminam em <i>-teen</i>: thir<b>teen</b>, four<b>teen</b>, fif<b>teen</b>…<br><b>Dezenas</b> terminam em <i>-ty</i>: twen<b>ty</b>, thir<b>ty</b>, for<b>ty</b>, fif<b>ty</b>…<br>Cuidado com a pronúncia: <i>thir<b>TEEN</b></i> (13) × <i><b>THIR</b>ty</i> (30).<hr class=\"gram-sep\"><b>Números compostos:</b> use hífen: <i>twenty-one</i>, <i>eighty-five</i>. Cem = <i>one hundred</i>; 105 = <i>one hundred and five</i>.<br><b>Telefone:</b> diga um algarismo por vez; o zero muitas vezes vira “oh”: 0-7-9 = <i>oh-seven-nine</i>.",
    es: "<b>Edad: ¡usa el verbo to be!</b><br>En español “tengo 20 años”, pero en inglés es <i>I <b>am</b> twenty (years old)</i>. Nunca digas <i>“I have 20 years”</i>.<br><i>How old are you?</i> → <i>I'm 20.</i> · <i>How old is she?</i> → <i>She's 35.</i><br><br><b>Números del 13 al 19</b> terminan en <i>-teen</i>: thir<b>teen</b>, four<b>teen</b>, fif<b>teen</b>…<br><b>Decenas</b> terminan en <i>-ty</i>: twen<b>ty</b>, thir<b>ty</b>, for<b>ty</b>, fif<b>ty</b>…<br>Cuidado con la pronunciación: <i>thir<b>TEEN</b></i> (13) × <i><b>THIR</b>ty</i> (30).<hr class=\"gram-sep\"><b>Números compuestos:</b> llevan guion: <i>twenty-one</i>, <i>eighty-five</i>. Cien = <i>one hundred</i>; 105 = <i>one hundred and five</i>.<br><b>Teléfono:</b> di una cifra cada vez; el cero suele decirse “oh”: 0-7-9 = <i>oh-seven-nine</i>."
  },
  ex: [
    ["How old ___ you?", "are", ["are", "have", "do"]],
    ["I ___ twenty years old.", "am", ["am", "have", "is"]],
    ["She's thirty-five years ___.", "old", ["old", "age", "years"]],
    ["10 + 2 = ___", "twelve", ["twelve", "twenty", "eleven"]],
    ["15 = ___", "fifteen", ["fifteen", "fifty", "five"]],
    ["What's your phone ___?", "number", ["number", "name", "birthday"]],
    ["My ___ is in May. 🎂", "birthday", ["birthday", "number", "year"]],
    ["How ___ brothers do you have?", "many", ["many", "old", "much"]],
    ["30 = ___", "thirty", ["thirty", "thirteen", "three"]],
    ["100 = one ___", "hundred", ["hundred", "thousand", "ten"]]
  ]
},
{
  id: 4, en: "Where are you from?", pt: "Países e nacionalidades", es: "Países y nacionalidades",
  dlg: [
    ["Mia", "Hi! Where are you from?", "Oi! De onde você é?", "¡Hola! ¿De dónde eres?"],
    ["Pedro", "I'm from Brazil. I'm Brazilian. And you?", "Sou do Brasil. Sou brasileiro. E você?", "Soy de Brasil. Soy brasileño. ¿Y tú?"],
    ["Mia", "I'm from Canada, from Toronto.", "Sou do Canadá, de Toronto.", "Soy de Canadá, de Toronto."],
    ["Pedro", "Do you speak French?", "Você fala francês?", "¿Hablas francés?"],
    ["Mia", "Yes, a little. I speak English and some French.", "Sim, um pouco. Falo inglês e um pouco de francês.", "Sí, un poco. Hablo inglés y algo de francés."],
    ["Pedro", "Is your friend Canadian too?", "A sua amiga também é canadense?", "¿Tu amiga también es canadiense?"],
    ["Mia", "No, she isn't. Yuki is Japanese. She lives in London now.", "Não. A Yuki é japonesa. Ela mora em Londres agora.", "No. Yuki es japonesa. Ahora vive en Londres."],
    ["Pedro", "Cool! Where do you live?", "Legal! Onde você mora?", "¡Genial! ¿Dónde vives?"],
    ["Mia", "I live in New York. I work for an American company.", "Moro em Nova York. Trabalho para uma empresa americana.", "Vivo en Nueva York. Trabajo para una empresa estadounidense."],
    ["Pedro", "That's amazing. I want to visit the United States!", "Que incrível. Quero visitar os Estados Unidos!", "Increíble. ¡Quiero visitar Estados Unidos!"]
  ],
  voc: [
    ["Where are you from?", "De onde você é?", "¿De dónde eres?"],
    ["I'm from…", "Sou de…", "Soy de…"],
    ["Brazil / Brazilian", "Brasil / brasileiro(a)", "Brasil / brasileño(a)"],
    ["Spain / Spanish", "Espanha / espanhol(a)", "España / español(a)"],
    ["Mexico / Mexican", "México / mexicano(a)", "México / mexicano(a)"],
    ["Portugal / Portuguese", "Portugal / português(a)", "Portugal / portugués(a)"],
    ["the United States / American", "Estados Unidos / americano(a)", "Estados Unidos / estadounidense"],
    ["England / English", "Inglaterra / inglês(a)", "Inglaterra / inglés(a)"],
    ["Canada / Canadian", "Canadá / canadense", "Canadá / canadiense"],
    ["Japan / Japanese", "Japão / japonês(a)", "Japón / japonés(a)"],
    ["Germany / German", "Alemanha / alemão(ã)", "Alemania / alemán(a)"],
    ["country", "país", "país"],
    ["city", "cidade", "ciudad"],
    ["to live", "morar / viver", "vivir"],
    ["to speak", "falar", "hablar"],
    ["language", "idioma / língua", "idioma / lengua"],
    ["a little", "um pouco", "un poco"]
  ],
  gram: {
    pt: "<b>Nacionalidades e idiomas com letra maiúscula!</b><br>Em inglês, países, nacionalidades e idiomas sempre começam com maiúscula: <i>Brazil, Brazilian, Portuguese, English</i>.<br>Muitas vezes o idioma e a nacionalidade são a mesma palavra: <i>He's <b>Spanish</b>. He speaks <b>Spanish</b>.</i><br><br><b>Preposições:</b><br><i>from</i> = de (origem): <i>I'm from Mexico.</i><br><i>in</i> = em (cidades e países): <i>I live in London.</i><hr class=\"gram-sep\"><b>O presente simples (1):</b> com <i>I / you / we / they</i>, o verbo fica igual: <i>I live, you speak, they work</i>.<br>Pergunta com <i>do</i>: <i>Do you speak English?</i> → <i>Yes, I do. / No, I don't.</i><br>Onde: <i>Where do you live?</i><br><br><b>Atenção:</b> <i>the United States</i>, <i>the UK</i> e <i>the Netherlands</i> levam <i>the</i>; a maioria dos países não: <i>Brazil, Spain, Japan</i>.",
    es: "<b>¡Nacionalidades e idiomas con mayúscula!</b><br>En inglés, países, nacionalidades e idiomas siempre empiezan con mayúscula: <i>Brazil, Brazilian, Spanish, English</i>.<br>Muchas veces el idioma y la nacionalidad son la misma palabra: <i>He's <b>Spanish</b>. He speaks <b>Spanish</b>.</i><br><br><b>Preposiciones:</b><br><i>from</i> = de (origen): <i>I'm from Mexico.</i><br><i>in</i> = en (ciudades y países): <i>I live in London.</i><hr class=\"gram-sep\"><b>El presente simple (1):</b> con <i>I / you / we / they</i>, el verbo no cambia: <i>I live, you speak, they work</i>.<br>Pregunta con <i>do</i>: <i>Do you speak English?</i> → <i>Yes, I do. / No, I don't.</i><br>Dónde: <i>Where do you live?</i><br><br><b>Atención:</b> <i>the United States</i>, <i>the UK</i> y <i>the Netherlands</i> llevan <i>the</i>; la mayoría de los países no: <i>Brazil, Spain, Japan</i>."
  },
  ex: [
    ["Where are you ___?", "from", ["from", "in", "at"]],
    ["I'm from Brazil. I'm ___.", "Brazilian", ["Brazilian", "Brazil", "Portuguese"]],
    ["I live ___ London.", "in", ["in", "from", "on"]],
    ["___ you speak French? — Yes, a little.", "Do", ["Do", "Are", "Is"]],
    ["Yuki is from Japan. She's ___.", "Japanese", ["Japanese", "Japan", "Chinese"]],
    ["Where ___ you live?", "do", ["do", "are", "is"]],
    ["People in Mexico speak ___.", "Spanish", ["Spanish", "Mexican", "Portuguese"]],
    ["I want to visit ___ United States.", "the", ["the", "a", "in"]],
    ["Do you speak German? — No, I ___.", "don't", ["don't", "am not", "not"]],
    ["Toronto is a ___ in Canada.", "city", ["city", "country", "language"]]
  ]
},
{
  id: 5, en: "My family", pt: "A família", es: "La familia",
  dlg: [
    ["Grace", "Look, this is a photo of my family.", "Olha, esta é uma foto da minha família.", "Mira, esta es una foto de mi familia."],
    ["Noah", "Who is this?", "Quem é este?", "¿Quién es este?"],
    ["Grace", "That's my father, and that's my mother. And these are my grandparents.", "Aquele é meu pai, e aquela é minha mãe. E estes são meus avós.", "Ese es mi padre y esa es mi madre. Y estos son mis abuelos."],
    ["Noah", "Do you have any brothers or sisters?", "Você tem irmãos?", "¿Tienes hermanos?"],
    ["Grace", "I have one sister. Her name is Lily. Her husband is Italian.", "Tenho uma irmã. O nome dela é Lily. O marido dela é italiano.", "Tengo una hermana. Se llama Lily. Su marido es italiano."],
    ["Noah", "And who are these children?", "E quem são estas crianças?", "¿Y quiénes son estos niños?"],
    ["Grace", "They're my sister's children: my nephew Sam and my niece Ruby.", "São os filhos da minha irmã: meu sobrinho Sam e minha sobrinha Ruby.", "Son los hijos de mi hermana: mi sobrino Sam y mi sobrina Ruby."],
    ["Noah", "Your family is really nice!", "A sua família é muito simpática!", "¡Tu familia es muy simpática!"],
    ["Grace", "Thanks! And your family? Is it big?", "Obrigada! E a sua família? É grande?", "¡Gracias! ¿Y tu familia? ¿Es grande?"],
    ["Noah", "No, it's small. It's just my parents, my brother and me.", "Não, é pequena. Somos só meus pais, meu irmão e eu.", "No, es pequeña. Solo mis padres, mi hermano y yo."]
  ],
  voc: [
    ["father / dad", "pai", "padre / papá"],
    ["mother / mom", "mãe", "madre / mamá"],
    ["parents", "pais", "padres"],
    ["brother", "irmão", "hermano"],
    ["sister", "irmã", "hermana"],
    ["son / daughter", "filho / filha", "hijo / hija"],
    ["children", "filhos / crianças", "hijos / niños"],
    ["grandparents", "avós", "abuelos"],
    ["grandmother", "avó", "abuela"],
    ["husband / wife", "marido / esposa", "marido / esposa"],
    ["uncle / aunt", "tio / tia", "tío / tía"],
    ["cousin", "primo(a)", "primo(a)"],
    ["nephew / niece", "sobrinho / sobrinha", "sobrino / sobrina"],
    ["family", "família", "familia"],
    ["big", "grande", "grande"],
    ["small", "pequeno(a)", "pequeño(a)"]
  ],
  gram: {
    pt: "<b>Possessivos</b> (vêm antes do substantivo e não mudam no plural!)<br>my (meu/minha/meus) · your (seu/sua/teu) · his (dele) · her (dela) · its (dele/dela, coisas e animais) · our (nosso) · their (deles/delas)<br><i>my brother, my sisters</i> — o possessivo não vai para o plural.<br><br><b>His ou her?</b> Depende do DONO, não da coisa: <i>Lily and <b>her</b> husband</i> (o marido dela) · <i>Sam and <b>his</b> mother</i> (a mãe dele).<hr class=\"gram-sep\"><b>O genitivo ’s</b> (posse): <i>my sister<b>'s</b> children</i> = os filhos da minha irmã. <i>Grace<b>'s</b> father</i> = o pai da Grace.<br>No plural terminado em -s, só o apóstrofo: <i>my parents<b>'</b> house</i>.<br><br><b>This/these e that/those:</b> <i>this</i> (este, perto) → plural <i>these</i>; <i>that</i> (aquele, longe) → plural <i>those</i>.",
    es: "<b>Posesivos</b> (van antes del sustantivo y ¡no cambian en plural!)<br>my (mi/mis) · your (tu/tus/su) · his (su, de él) · her (su, de ella) · its (su, cosas y animales) · our (nuestro) · their (su, de ellos)<br><i>my brother, my sisters</i> — el posesivo no va en plural.<br><br><b>¿His o her?</b> Depende del DUEÑO, no de la cosa: <i>Lily and <b>her</b> husband</i> (el marido de ella) · <i>Sam and <b>his</b> mother</i> (la madre de él).<hr class=\"gram-sep\"><b>El genitivo ’s</b> (posesión): <i>my sister<b>'s</b> children</i> = los hijos de mi hermana. <i>Grace<b>'s</b> father</i> = el padre de Grace.<br>En plural terminado en -s, solo el apóstrofo: <i>my parents<b>'</b> house</i>.<br><br><b>This/these y that/those:</b> <i>this</i> (este, cerca) → plural <i>these</i>; <i>that</i> (ese/aquel, lejos) → plural <i>those</i>."
  },
  ex: [
    ["This is ___ mother. (minha / mi)", "my", ["my", "me", "I"]],
    ["Lily and ___ husband live in Rome.", "her", ["her", "his", "their"]],
    ["Sam and ___ sister are at school.", "his", ["his", "her", "its"]],
    ["My ___ children are Sam and Ruby. (da minha irmã / de mi hermana)", "sister's", ["sister's", "sisters", "sister"]],
    ["My father's mother is my ___.", "grandmother", ["grandmother", "aunt", "niece"]],
    ["My aunt's son is my ___.", "cousin", ["cousin", "nephew", "uncle"]],
    ["___ are my grandparents. (estes / estos)", "These", ["These", "This", "That"]],
    ["We love ___ parents. (nossos / nuestros)", "our", ["our", "their", "your"]],
    ["My brother's daughter is my ___.", "niece", ["niece", "nephew", "cousin"]],
    ["My family isn't big. It's ___.", "small", ["small", "big", "nice"]]
  ]
},
{
  id: 6, en: "What is this?", pt: "Objetos e artigos", es: "Objetos y artículos",
  dlg: [
    ["Teacher", "OK, class. What is this?", "Muito bem, turma. O que é isto?", "Bien, clase. ¿Qué es esto?"],
    ["Ana", "It's a book.", "É um livro.", "Es un libro."],
    ["Teacher", "Good! And what are these?", "Muito bem! E o que são estes?", "¡Muy bien! ¿Y qué son estos?"],
    ["Ana", "They're pens. Two blue pens.", "São canetas. Duas canetas azuis.", "Son bolígrafos. Dos bolígrafos azules."],
    ["Teacher", "Excellent. Is that an umbrella?", "Excelente. Aquilo é um guarda-chuva?", "Excelente. ¿Eso es un paraguas?"],
    ["Ana", "No, it isn't. It's a bag.", "Não, não é. É uma bolsa.", "No. Es un bolso."],
    ["Max", "Excuse me, is this your phone?", "Com licença, este é o seu celular?", "Disculpe, ¿este es su teléfono?"],
    ["Teacher", "Yes, it is! Thank you, Max. And where are the keys?", "Sim, é! Obrigada, Max. E onde estão as chaves?", "¡Sí! Gracias, Max. ¿Y dónde están las llaves?"],
    ["Max", "The keys are on the table, next to the laptop.", "As chaves estão na mesa, ao lado do notebook.", "Las llaves están en la mesa, al lado del portátil."],
    ["Teacher", "Perfect. Now open your books on page ten, please.", "Perfeito. Agora abram os livros na página dez, por favor.", "Perfecto. Ahora abran los libros en la página diez, por favor."]
  ],
  voc: [
    ["book", "livro", "libro"],
    ["pen", "caneta", "bolígrafo"],
    ["pencil", "lápis", "lápiz"],
    ["notebook", "caderno", "cuaderno"],
    ["bag", "bolsa / mochila", "bolso / mochila"],
    ["umbrella", "guarda-chuva", "paraguas"],
    ["phone", "celular / telefone", "teléfono / móvil"],
    ["key", "chave", "llave"],
    ["table", "mesa", "mesa"],
    ["chair", "cadeira", "silla"],
    ["laptop", "notebook (computador)", "portátil"],
    ["watch", "relógio (de pulso)", "reloj (de pulsera)"],
    ["glasses", "óculos", "gafas"],
    ["wallet", "carteira", "cartera"],
    ["window", "janela", "ventana"],
    ["door", "porta", "puerta"]
  ],
  gram: {
    pt: "<b>Artigos: a, an, the</b><br><i>a</i> = um/uma, antes de som de consoante: <i>a book, a university</i> (som “iu”).<br><i>an</i> = um/uma, antes de som de vogal: <i>an umbrella, an hour</i> (o h não soa).<br><i>the</i> = o, a, os, as (para tudo, singular e plural): <i>the key, the keys</i>.<br><br><b>Plural:</b> em geral + <i>s</i>: <i>pen → pens</i>. Depois de s, sh, ch, x: + <i>es</i>: <i>watch → watches</i>, <i>glass → glasses</i>. Irregulares: <i>child → children, man → men, woman → women, person → people</i>.<hr class=\"gram-sep\"><b>What is this? / What are these?</b><br><i>It's a book.</i> · <i>They're pens.</i><br>No plural, não use <i>a/an</i>: <i>They're keys</i> (nunca “a keys”).<br><br><b>Dica:</b> em inglês, o adjetivo nunca vai para o plural: <i>two <b>blue</b> pens</i> (e não “blues”).",
    es: "<b>Artículos: a, an, the</b><br><i>a</i> = un/una, delante de sonido consonántico: <i>a book, a university</i> (suena “iu”).<br><i>an</i> = un/una, delante de sonido vocálico: <i>an umbrella, an hour</i> (la h no suena).<br><i>the</i> = el, la, los, las (para todo, singular y plural): <i>the key, the keys</i>.<br><br><b>Plural:</b> en general + <i>s</i>: <i>pen → pens</i>. Después de s, sh, ch, x: + <i>es</i>: <i>watch → watches</i>, <i>glass → glasses</i>. Irregulares: <i>child → children, man → men, woman → women, person → people</i>.<hr class=\"gram-sep\"><b>What is this? / What are these?</b><br><i>It's a book.</i> · <i>They're pens.</i><br>En plural no uses <i>a/an</i>: <i>They're keys</i> (nunca “a keys”).<br><br><b>Consejo:</b> en inglés, el adjetivo nunca va en plural: <i>two <b>blue</b> pens</i> (y no “blues”)."
  },
  ex: [
    ["It's ___ book.", "a", ["a", "an", "the"]],
    ["Is that ___ umbrella?", "an", ["an", "a", "two"]],
    ["What ___ these? — They're pens.", "are", ["are", "is", "am"]],
    ["What is ___? — It's a phone. (isto / esto)", "this", ["this", "these", "those"]],
    ["One child, two ___.", "children", ["children", "childs", "childes"]],
    ["One watch, two ___.", "watches", ["watches", "watchs", "watch"]],
    ["___ keys are on the table. (as / las)", "The", ["The", "A", "An"]],
    ["I need ___ hour to finish.", "an", ["an", "a", "the"]],
    ["They're two ___ pens.", "blue", ["blue", "blues", "a blue"]],
    ["Open the ___, please. It's hot in here! 🪟", "window", ["window", "door", "table"]]
  ]
},
{
  id: 7, en: "Colors", pt: "Cores e adjetivos", es: "Colores y adjetivos",
  dlg: [
    ["Chloe", "I love your car! Is it new?", "Adoro o seu carro! É novo?", "¡Me encanta tu coche! ¿Es nuevo?"],
    ["Ryan", "Yes, it is. It's a small red car.", "Sim, é. É um carro pequeno e vermelho.", "Sí. Es un coche pequeño y rojo."],
    ["Chloe", "My car is old and gray. It's very ugly!", "Meu carro é velho e cinza. É muito feio!", "Mi coche es viejo y gris. ¡Es muy feo!"],
    ["Ryan", "What's your favorite color?", "Qual é a sua cor favorita?", "¿Cuál es tu color favorito?"],
    ["Chloe", "Green. And yours?", "Verde. E a sua?", "El verde. ¿Y el tuyo?"],
    ["Ryan", "Blue. My house has a big blue door.", "Azul. Minha casa tem uma porta azul grande.", "El azul. Mi casa tiene una puerta azul grande."],
    ["Chloe", "Nice! And what color is your cat?", "Que legal! E de que cor é o seu gato?", "¡Qué bonito! ¿Y de qué color es tu gato?"],
    ["Ryan", "She's black and white. She's very beautiful and very lazy!", "Ela é preta e branca. É muito bonita e muito preguiçosa!", "Es negra y blanca. ¡Es muy bonita y muy perezosa!"],
    ["Chloe", "Ha ha! My dog is brown, young and very fast.", "Ha ha! Meu cachorro é marrom, jovem e muito rápido.", "¡Ja, ja! Mi perro es marrón, joven y muy rápido."]
  ],
  voc: [
    ["red", "vermelho", "rojo"],
    ["blue", "azul", "azul"],
    ["green", "verde", "verde"],
    ["yellow", "amarelo", "amarillo"],
    ["black", "preto", "negro"],
    ["white", "branco", "blanco"],
    ["gray", "cinza", "gris"],
    ["brown", "marrom", "marrón"],
    ["pink", "rosa", "rosa"],
    ["orange", "laranja", "naranja"],
    ["new / old", "novo / velho", "nuevo / viejo"],
    ["big / small", "grande / pequeno", "grande / pequeño"],
    ["beautiful", "bonito(a) / lindo(a)", "bonito(a) / hermoso(a)"],
    ["ugly", "feio(a)", "feo(a)"],
    ["fast / slow", "rápido / lento", "rápido / lento"],
    ["favorite", "favorito(a)", "favorito(a)"],
    ["young", "jovem", "joven"]
  ],
  gram: {
    pt: "<b>O adjetivo vem ANTES do substantivo</b><br>Em português: “um carro vermelho”. Em inglês: <i>a <b>red</b> car</i>.<br><i>a big house</i> (uma casa grande) · <i>an old car</i> (um carro velho).<br><br><b>O adjetivo não muda</b> com gênero nem número: <i>a beautiful woman, beautiful flowers, a beautiful day</i>.<br><br><b>Ordem de vários adjetivos:</b> opinião → tamanho → idade → cor: <i>a <b>beautiful small old red</b> car</i>. No dia a dia usamos 1 ou 2.<hr class=\"gram-sep\"><b>Com o verbo to be</b>, o adjetivo vem depois: <i>My car <b>is red</b>.</i> · <i>The cat <b>is lazy</b>.</i><br><b>Perguntar a cor:</b> <i>What color is it?</i> → <i>It's green.</i><br><b>Very</b> = muito: <i>very fast, very beautiful</i>.<br><br><b>Ortografia:</b> nos EUA <i>color, favorite, gray</i>; no Reino Unido <i>colour, favourite, grey</i>. As duas estão certas!",
    es: "<b>El adjetivo va ANTES del sustantivo</b><br>En español: “un coche rojo”. En inglés: <i>a <b>red</b> car</i>.<br><i>a big house</i> (una casa grande) · <i>an old car</i> (un coche viejo).<br><br><b>El adjetivo no cambia</b> con género ni número: <i>a beautiful woman, beautiful flowers, a beautiful day</i>.<br><br><b>Orden de varios adjetivos:</b> opinión → tamaño → edad → color: <i>a <b>beautiful small old red</b> car</i>. En el día a día usamos 1 o 2.<hr class=\"gram-sep\"><b>Con el verbo to be</b>, el adjetivo va después: <i>My car <b>is red</b>.</i> · <i>The cat <b>is lazy</b>.</i><br><b>Preguntar el color:</b> <i>What color is it?</i> → <i>It's green.</i><br><b>Very</b> = muy: <i>very fast, very beautiful</i>.<br><br><b>Ortografía:</b> en EE. UU. <i>color, favorite, gray</i>; en el Reino Unido <i>colour, favourite, grey</i>. ¡Las dos son correctas!"
  },
  ex: [
    ["It's a ___ car. (carro vermelho / coche rojo)", "red", ["red", "reds", "a red"]],
    ["The sky is ___. ☁️ (azul / azul)", "blue", ["blue", "green", "brown"]],
    ["Bananas are ___.", "yellow", ["yellow", "black", "blue"]],
    ["What ___ is your cat? — She's black.", "color", ["color", "old", "big"]],
    ["My car isn't new. It's ___.", "old", ["old", "young", "fast"]],
    ["She has two ___ dogs.", "beautiful", ["beautiful", "beautifuls", "a beautiful"]],
    ["It's a ___ house.", "big", ["big", "bigs", "very"]],
    ["My cat is ___ lazy!", "very", ["very", "much", "many"]],
    ["Snow is ___. ❄️", "white", ["white", "black", "gray"]],
    ["What's your ___ color? — Green!", "favorite", ["favorite", "fast", "new"]]
  ]
},
{
  id: 8, en: "What time is it?", pt: "As horas", es: "La hora",
  dlg: [
    ["Liam", "Excuse me, what time is it?", "Com licença, que horas são?", "Disculpe, ¿qué hora es?"],
    ["Woman", "It's ten past nine.", "São nove e dez.", "Son las nueve y diez."],
    ["Liam", "Oh no! My class starts at nine!", "Ah, não! Minha aula começa às nove!", "¡Oh, no! ¡Mi clase empieza a las nueve!"],
    ["Woman", "Don't worry. Run!", "Não se preocupe. Corra!", "No te preocupes. ¡Corre!"],
    ["Liam", "Sorry I'm late, Ms. Clark.", "Desculpe o atraso, Sra. Clark.", "Perdón por llegar tarde, Sra. Clark."],
    ["Ms. Clark", "That's OK, Liam. What time do you get up?", "Tudo bem, Liam. A que horas você se levanta?", "No pasa nada, Liam. ¿A qué hora te levantas?"],
    ["Liam", "I usually get up at half past seven, but today I got up at quarter to nine.", "Normalmente me levanto às sete e meia, mas hoje acordei às quinze para as nove.", "Normalmente me levanto a las siete y media, pero hoy me levanté a las nueve menos cuarto."],
    ["Ms. Clark", "Well, the class ends at eleven o'clock. And tomorrow, be on time!", "Bem, a aula termina às onze em ponto. E amanhã, chegue na hora!", "Bueno, la clase termina a las once en punto. ¡Y mañana, llega puntual!"],
    ["Liam", "Yes, I promise!", "Sim, prometo!", "¡Sí, lo prometo!"]
  ],
  voc: [
    ["What time is it?", "Que horas são?", "¿Qué hora es?"],
    ["o'clock", "em ponto", "en punto"],
    ["half past", "e meia", "y media"],
    ["quarter past", "e quinze", "y cuarto"],
    ["quarter to", "quinze para", "menos cuarto"],
    ["noon / midday", "meio-dia", "mediodía"],
    ["midnight", "meia-noite", "medianoche"],
    ["a.m. / p.m.", "da manhã / da tarde-noite", "de la mañana / de la tarde-noche"],
    ["early", "cedo", "temprano"],
    ["late", "tarde / atrasado", "tarde / con retraso"],
    ["on time", "na hora", "puntual / a tiempo"],
    ["to start", "começar", "empezar"],
    ["to end / to finish", "terminar", "terminar"],
    ["to get up", "levantar-se", "levantarse"],
    ["minute", "minuto", "minuto"],
    ["hour", "hora", "hora"]
  ],
  gram: {
    pt: "<b>Dizer as horas</b><br><i>It's nine o'clock</i> (9h00) · <i>It's ten <b>past</b> nine</i> (9h10) · <i>It's <b>quarter past</b> nine</i> (9h15) · <i>It's <b>half past</b> nine</i> (9h30) · <i>It's <b>quarter to</b> ten</i> (9h45) · <i>It's five <b>to</b> ten</i> (9h55)<br><b>past</b> = depois de · <b>to</b> = para (faltando).<br><br><b>Jeito digital</b> (muito comum, mais fácil): <i>It's nine ten</i> (9:10), <i>nine thirty</i> (9:30), <i>nine forty-five</i> (9:45).<hr class=\"gram-sep\"><b>a.m. e p.m.</b>: em inglês se usa o relógio de 12 horas. <i>7 a.m.</i> = 7h da manhã; <i>7 p.m.</i> = 19h.<br><br><b>Preposições de tempo:</b><br><i><b>at</b> nine o'clock, at noon, at night</i><br><i><b>in</b> the morning, in the afternoon, in the evening</i><br><i><b>on</b> Monday</i><br><br><b>Perguntar quando:</b> <i>What time does the class start?</i> → <i>At nine.</i>",
    es: "<b>Decir la hora</b><br><i>It's nine o'clock</i> (9:00) · <i>It's ten <b>past</b> nine</i> (9:10) · <i>It's <b>quarter past</b> nine</i> (9:15) · <i>It's <b>half past</b> nine</i> (9:30) · <i>It's <b>quarter to</b> ten</i> (9:45) · <i>It's five <b>to</b> ten</i> (9:55)<br><b>past</b> = y (después de) · <b>to</b> = menos (falta).<br><br><b>Forma digital</b> (muy común y más fácil): <i>It's nine ten</i> (9:10), <i>nine thirty</i> (9:30), <i>nine forty-five</i> (9:45).<hr class=\"gram-sep\"><b>a.m. y p.m.</b>: en inglés se usa el reloj de 12 horas. <i>7 a.m.</i> = 7 de la mañana; <i>7 p.m.</i> = 7 de la tarde (19:00).<br><br><b>Preposiciones de tiempo:</b><br><i><b>at</b> nine o'clock, at noon, at night</i><br><i><b>in</b> the morning, in the afternoon, in the evening</i><br><i><b>on</b> Monday</i><br><br><b>Preguntar cuándo:</b> <i>What time does the class start?</i> → <i>At nine.</i>"
  },
  ex: [
    ["What ___ is it?", "time", ["time", "hour", "clock"]],
    ["9:00 → It's nine ___.", "o'clock", ["o'clock", "hours", "past"]],
    ["9:30 → It's half ___ nine.", "past", ["past", "to", "at"]],
    ["9:45 → It's quarter ___ ten.", "to", ["to", "past", "at"]],
    ["My class starts ___ nine o'clock.", "at", ["at", "in", "on"]],
    ["I study ___ the evening.", "in", ["in", "at", "on"]],
    ["12:00 at night is ___.", "midnight", ["midnight", "noon", "midday"]],
    ["Sorry, I'm ___! The bus didn't come.", "late", ["late", "early", "on time"]],
    ["What time do you get ___? — At seven.", "up", ["up", "on", "in"]],
    ["7 p.m. → seven in the ___.", "evening", ["evening", "morning", "noon"]]
  ]
},
{
  id: 9, en: "My day", pt: "A rotina", es: "La rutina",
  dlg: [
    ["Interviewer", "Can you describe your typical day, Mrs. Davis?", "Pode descrever um dia típico seu, Sra. Davis?", "¿Puede describir su día típico, Sra. Davis?"],
    ["Mrs. Davis", "Sure. I wake up at six and I take a shower.", "Claro. Acordo às seis e tomo banho.", "Claro. Me despierto a las seis y me ducho."],
    ["Mrs. Davis", "Then I have breakfast with my husband. He makes coffee every morning.", "Depois tomo café da manhã com meu marido. Ele faz café todas as manhãs.", "Luego desayuno con mi marido. Él hace café todas las mañanas."],
    ["Interviewer", "What time do you go to work?", "A que horas você vai para o trabalho?", "¿A qué hora va al trabajo?"],
    ["Mrs. Davis", "I leave home at half past seven. I work in a hospital.", "Saio de casa às sete e meia. Trabalho num hospital.", "Salgo de casa a las siete y media. Trabajo en un hospital."],
    ["Interviewer", "Does your husband work too?", "O seu marido também trabalha?", "¿Su marido también trabaja?"],
    ["Mrs. Davis", "Yes, he does. He teaches math at a school.", "Sim. Ele dá aula de matemática numa escola.", "Sí. Enseña matemáticas en un colegio."],
    ["Interviewer", "And in the evening?", "E à noite?", "¿Y por la noche?"],
    ["Mrs. Davis", "We have dinner at seven, we watch TV, and I go to bed at ten.", "Jantamos às sete, assistimos TV e vou dormir às dez.", "Cenamos a las siete, vemos la tele y me acuesto a las diez."],
    ["Interviewer", "A busy day! Thank you, Mrs. Davis.", "Um dia cheio! Obrigado, Sra. Davis.", "¡Un día ocupado! Gracias, Sra. Davis."]
  ],
  voc: [
    ["to wake up", "acordar", "despertarse"],
    ["to take a shower", "tomar banho", "ducharse"],
    ["to have breakfast", "tomar café da manhã", "desayunar"],
    ["to have lunch", "almoçar", "almorzar"],
    ["to have dinner", "jantar", "cenar"],
    ["to go to work", "ir para o trabalho", "ir al trabajo"],
    ["to leave home", "sair de casa", "salir de casa"],
    ["to work", "trabalhar", "trabajar"],
    ["to teach", "ensinar / dar aula", "enseñar"],
    ["to watch TV", "assistir TV", "ver la tele"],
    ["to go to bed", "ir dormir", "acostarse"],
    ["every day", "todos os dias", "todos los días"],
    ["then", "depois / então", "luego / después"],
    ["busy", "ocupado(a) / cheio(a)", "ocupado(a)"],
    ["to brush your teeth", "escovar os dentes", "cepillarse los dientes"],
    ["to cook", "cozinhar", "cocinar"]
  ],
  gram: {
    pt: "<b>Presente simples: hábitos e rotina</b><br>I / you / we / they <b>work</b> · he / she / it <b>works</b> (+s!)<br><br><b>Regras do -s:</b> verbo + s: <i>works, makes</i> · terminado em -o, -sh, -ch, -x: + es: <i>goes, does, watches, teaches</i> · consoante + y → ies: <i>study → studies</i> · irregular: <i>have → <b>has</b></i>.<br><br><b>Negativa:</b> <i>I <b>don't</b> work.</i> · <i>She <b>doesn't</b> work.</i> (com doesn't o verbo perde o -s!)<br><b>Pergunta:</b> <i><b>Do</b> you work?</i> · <i><b>Does</b> he work?</i> → <i>Yes, he does. / No, he doesn't.</i><hr class=\"gram-sep\"><b>Ordem do dia:</b> <i>first</i> (primeiro) → <i>then</i> (depois) → <i>after that</i> (depois disso) → <i>finally</i> (por fim).<br><br><b>Have</b> no sentido de comer: <i>have breakfast / lunch / dinner</i> (sem artigo!).",
    es: "<b>Presente simple: hábitos y rutina</b><br>I / you / we / they <b>work</b> · he / she / it <b>works</b> (¡+s!)<br><br><b>Reglas de la -s:</b> verbo + s: <i>works, makes</i> · terminado en -o, -sh, -ch, -x: + es: <i>goes, does, watches, teaches</i> · consonante + y → ies: <i>study → studies</i> · irregular: <i>have → <b>has</b></i>.<br><br><b>Negativa:</b> <i>I <b>don't</b> work.</i> · <i>She <b>doesn't</b> work.</i> (¡con doesn't el verbo pierde la -s!)<br><b>Pregunta:</b> <i><b>Do</b> you work?</i> · <i><b>Does</b> he work?</i> → <i>Yes, he does. / No, he doesn't.</i><hr class=\"gram-sep\"><b>Orden del día:</b> <i>first</i> (primero) → <i>then</i> (luego) → <i>after that</i> (después de eso) → <i>finally</i> (por último).<br><br><b>Have</b> en el sentido de comer: <i>have breakfast / lunch / dinner</i> (¡sin artículo!)."
  },
  ex: [
    ["I ___ up at six every day.", "wake", ["wake", "wakes", "waking"]],
    ["She ___ in a hospital.", "works", ["works", "work", "working"]],
    ["He ___ math at a school.", "teaches", ["teaches", "teachs", "teach"]],
    ["We ___ dinner at seven.", "have", ["have", "has", "take"]],
    ["___ your husband work? — Yes, he does.", "Does", ["Does", "Do", "Is"]],
    ["My brother ___ watch TV. He prefers books.", "doesn't", ["doesn't", "don't", "isn't"]],
    ["She ___ to bed at ten.", "goes", ["goes", "go", "gos"]],
    ["I take a ___ in the morning. 🚿", "shower", ["shower", "breakfast", "work"]],
    ["What time ___ you leave home?", "do", ["do", "does", "are"]],
    ["He ___ coffee every morning.", "makes", ["makes", "make", "do"]]
  ]
},
{
  id: 10, en: "I like music", pt: "Gostos e preferências", es: "Gustos y preferencias",
  dlg: [
    ["Zoe", "What do you like doing in your free time?", "O que você gosta de fazer no tempo livre?", "¿Qué te gusta hacer en tu tiempo libre?"],
    ["Ethan", "I love music! I listen to music every day.", "Adoro música! Ouço música todos os dias.", "¡Me encanta la música! Escucho música todos los días."],
    ["Zoe", "What kind of music do you like?", "Que tipo de música você gosta?", "¿Qué tipo de música te gusta?"],
    ["Ethan", "I like rock and jazz, but I don't like pop very much.", "Gosto de rock e jazz, mas não gosto muito de pop.", "Me gusta el rock y el jazz, pero no me gusta mucho el pop."],
    ["Zoe", "Really? I love pop! And do you play an instrument?", "Sério? Eu adoro pop! E você toca algum instrumento?", "¿En serio? ¡A mí me encanta el pop! ¿Y tocas algún instrumento?"],
    ["Ethan", "Yes, I play the guitar. What about you?", "Sim, toco violão. E você?", "Sí, toco la guitarra. ¿Y tú?"],
    ["Zoe", "I don't play anything, but I like dancing and singing.", "Não toco nada, mas gosto de dançar e cantar.", "No toco nada, pero me gusta bailar y cantar."],
    ["Ethan", "Does your brother like music too?", "O seu irmão também gosta de música?", "¿A tu hermano también le gusta la música?"],
    ["Zoe", "No, he doesn't. He hates noise! He prefers reading.", "Não. Ele odeia barulho! Ele prefere ler.", "No. ¡Odia el ruido! Prefiere leer."],
    ["Ethan", "Ha! Maybe he likes classical music.", "Ha! Talvez ele goste de música clássica.", "¡Ja! Quizás le guste la música clásica."]
  ],
  voc: [
    ["to like", "gostar de", "gustar"],
    ["to love", "amar / adorar", "encantar / amar"],
    ["to hate", "odiar", "odiar"],
    ["to prefer", "preferir", "preferir"],
    ["music", "música", "música"],
    ["to listen to", "ouvir / escutar", "escuchar"],
    ["to play the guitar", "tocar violão / guitarra", "tocar la guitarra"],
    ["to dance", "dançar", "bailar"],
    ["to sing", "cantar", "cantar"],
    ["to read", "ler", "leer"],
    ["free time", "tempo livre", "tiempo libre"],
    ["kind of", "tipo de", "tipo de"],
    ["really?", "sério? / mesmo?", "¿en serio?"],
    ["maybe", "talvez", "quizás"],
    ["noise", "barulho", "ruido"],
    ["sport", "esporte", "deporte"]
  ],
  gram: {
    pt: "<b>Gostar: like, love, hate, prefer</b><br>Atenção: em inglês NÃO se usa preposição depois de <i>like</i>: <i>I like music</i> (gosto <b>de</b> música).<br><br><b>Gostar de fazer algo:</b> <i>like / love / hate + verbo-ing</i>: <i>I like danc<b>ing</b>. She loves read<b>ing</b>.</i><br>(Também se ouve <i>I like to dance</i>, principalmente nos EUA.)<br><br><b>Com he/she:</b> <i>He like<b>s</b> jazz. She love<b>s</b> pop.</i><br><b>Negativa:</b> <i>I don't like pop.</i> · <i>He doesn't like noise.</i><br><b>Pergunta:</b> <i>Do you like rock?</i> · <i>What kind of music do you like?</i><hr class=\"gram-sep\"><b>Graus de gosto:</b> 😍 <i>I love</i> → 🙂 <i>I like</i> → 😐 <i>I don't mind</i> (tanto faz) → 🙁 <i>I don't like</i> → 😠 <i>I hate</i>.<br><br><b>Instrumentos levam “the”:</b> <i>play <b>the</b> piano, play <b>the</b> guitar</i>. Esportes não: <i>play football, play tennis</i>.",
    es: "<b>Gustos: like, love, hate, prefer</b><br>Atención: en inglés la persona que siente el gusto es el SUJETO: <i><b>I</b> like music</i> (<b>me</b> gusta la música).<br><br><b>Gustar hacer algo:</b> <i>like / love / hate + verbo-ing</i>: <i>I like danc<b>ing</b>. She loves read<b>ing</b>.</i><br>(También se oye <i>I like to dance</i>, sobre todo en EE. UU.)<br><br><b>Con he/she:</b> <i>He like<b>s</b> jazz. She love<b>s</b> pop.</i><br><b>Negativa:</b> <i>I don't like pop.</i> · <i>He doesn't like noise.</i><br><b>Pregunta:</b> <i>Do you like rock?</i> · <i>What kind of music do you like?</i><hr class=\"gram-sep\"><b>Grados de gusto:</b> 😍 <i>I love</i> → 🙂 <i>I like</i> → 😐 <i>I don't mind</i> (me da igual) → 🙁 <i>I don't like</i> → 😠 <i>I hate</i>.<br><br><b>Los instrumentos llevan “the”:</b> <i>play <b>the</b> piano, play <b>the</b> guitar</i>. Los deportes no: <i>play football, play tennis</i>."
  },
  ex: [
    ["I ___ music. (gosto de / me gusta)", "like", ["like", "like of", "likes"]],
    ["She loves ___. 💃", "dancing", ["dancing", "dance", "dances"]],
    ["He ___ jazz.", "likes", ["likes", "like", "liking"]],
    ["I ___ like pop very much.", "don't", ["don't", "doesn't", "not"]],
    ["What ___ of music do you like?", "kind", ["kind", "time", "color"]],
    ["I play ___ guitar.", "the", ["the", "a", "—"]],
    ["___ your brother like music? — No, he doesn't.", "Does", ["Does", "Do", "Is"]],
    ["He hates ___. He prefers silence.", "noise", ["noise", "music", "sport"]],
    ["I listen ___ music every day.", "to", ["to", "at", "—"]],
    ["They love ___ books.", "reading", ["reading", "read", "reads"]]
  ]
}
);
