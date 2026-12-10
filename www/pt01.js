// Evans Languages — Português do Brasil, conteúdo original, lições 1–10 (A1)
// Curso para quem fala espanhol: explicações em espanhol.
// Formato: tit = título em português · es = tema em espanhol
//          dlg = [personagem, português, espanhol]
//          voc = [português, espanhol]
//          gram.es = explicação em espanhol
//          ex  = [frase com ___, resposta, [opções]]
// Made by Evangelista PS
window.LICOES_PT = window.LICOES_PT || [];
window.LICOES_PT.push(
{
  id: 1, tit: "Oi!", es: "Saludos",
  dlg: [
    ["Ana", "Bom dia, seu Carlos!", "¡Buenos días, don Carlos!"],
    ["Seu Carlos", "Bom dia, Ana. Como vai a senhora?", "Buenos días, Ana. ¿Cómo está usted?"],
    ["Ana", "Muito bem, obrigada. E o senhor?", "Muy bien, gracias. ¿Y usted?"],
    ["Seu Carlos", "Tudo bem, graças a Deus. Tenha um bom dia!", "Todo bien, gracias a Dios. ¡Que tenga un buen día!"],
    ["Ana", "Obrigada, igualmente. Até logo!", "Gracias, igualmente. ¡Hasta luego!"],
    ["Pedro", "Oi, Ana! Tudo bem?", "¡Hola, Ana! ¿Qué tal?"],
    ["Ana", "Oi, Pedro! Tudo, e você?", "¡Hola, Pedro! Bien, ¿y tú?"],
    ["Pedro", "Mais ou menos… estou um pouco cansado.", "Más o menos… estoy un poco cansado."],
    ["Ana", "Nossa! Então descansa hoje à noite.", "¡Vaya! Entonces descansa esta noche."],
    ["Pedro", "Pode deixar. Boa noite e até amanhã!", "Descuida. ¡Buenas noches y hasta mañana!"],
    ["Ana", "Tchau, Pedro! Até amanhã.", "¡Chao, Pedro! Hasta mañana."]
  ],
  voc: [
    ["oi / olá", "hola"],
    ["bom dia", "buenos días"],
    ["boa tarde", "buenas tardes"],
    ["boa noite", "buenas noches"],
    ["Tudo bem?", "¿Qué tal? / ¿Todo bien?"],
    ["Como vai?", "¿Cómo te va?"],
    ["bem", "bien"],
    ["muito bem", "muy bien"],
    ["mais ou menos", "más o menos"],
    ["obrigado / obrigada", "gracias (dicho por hombre / mujer)"],
    ["por favor", "por favor"],
    ["de nada", "de nada"],
    ["tchau", "chao / adiós"],
    ["até logo", "hasta luego"],
    ["até amanhã", "hasta mañana"],
    ["igualmente", "igualmente"],
    ["cansado / cansada", "cansado / cansada"],
    ["o senhor / a senhora", "usted (hombre / mujer)"]
  ],
  gram: {
    es: "<b>«Obrigado» cambia según quien habla</b><br>En portugués, «gracias» es un adjetivo: un hombre dice <i><b>obrigado</b></i> y una mujer dice <i><b>obrigada</b></i> (literalmente «obligado/a»).<br><br><b>Você, tu, o senhor</b><br>En Brasil, <i><b>você</b></i> es el «tú» más común, pero el verbo va en 3.ª persona: <i>Você <b>está</b> bem?</i> Para «usted» se usa <i><b>o senhor / a senhora</b></i>: <i>Como vai <b>a senhora</b>?</i> En el sur y el nordeste también se oye <i>tu</i>.<hr class='gram-sep'><b>Pronunciación:</b> el portugués tiene <b>vocales nasales</b>: <i>bom</i>, <i>manhã</i>, <i>são</i> — el aire sale también por la nariz. La <b>o</b> final suena casi como «u»: <i>obrigado</i> ≈ «obrigadu». La <b>e</b> final suena casi como «i»: <i>noite</i> ≈ «noichi» (en Río y gran parte de Brasil, <b>t</b> y <b>d</b> antes de este sonido se pronuncian «ch» y «y»: <i>noite</i>, <i>tarde</i> ≈ «tárdyi»).<br><br><b>Cultura:</b> el brasileño saluda con calidez: un beso en la mejilla (uno en São Paulo, dos en Río) es normal entre conocidos. <i>Tudo bem?</i> se responde simplemente <i>Tudo!</i> o <i>Tudo bom!</i>"
  },
  ex: [
    ["Bom ___, seu Carlos! (buenos días)", "dia", ["dia", "tarde", "noite"]],
    ["Muito obrigad___! (dice Ana)", "a", ["a", "o", "e"]],
    ["Muito obrigad___! (dice Pedro)", "o", ["o", "a", "os"]],
    ["Tudo ___? (¿todo bien?)", "bem", ["bem", "bom dia", "mal"]],
    ["Como vai a ___? (usted, mujer)", "senhora", ["senhora", "senhor", "você"]],
    ["Até ___! (hasta mañana)", "amanhã", ["amanhã", "manhã", "logo amanhã"]],
    ["— Obrigado! — De ___.", "nada", ["nada", "nado", "obrigado"]],
    ["Estou um pouco ___. (cansado)", "cansado", ["cansado", "casado", "cansando"]],
    ["Boa ___! (buenas noches)", "noite", ["noite", "noche", "note"]],
    ["Oi, Pedro! Tudo, e ___? (¿y tú?)", "você", ["você", "tú", "o senhor tu"]]
  ]
},
{
  id: 2, tit: "Eu me chamo…", es: "Presentarse",
  dlg: [
    ["Professora", "Olá, pessoal! Eu me chamo Márcia. Sou a professora.", "¡Hola a todos! Me llamo Márcia. Soy la profesora."],
    ["Professora", "Qual é o seu nome?", "¿Cómo te llamas?"],
    ["Javier", "Meu nome é Javier. Sou da Espanha.", "Me llamo Javier. Soy de España."],
    ["Professora", "Muito prazer, Javier. E você?", "Mucho gusto, Javier. ¿Y tú?"],
    ["Lucía", "Eu sou a Lucía. Sou estudante de medicina.", "Yo soy Lucía. Soy estudiante de medicina."],
    ["Javier", "Prazer, Lucía.", "Encantado, Lucía."],
    ["Lucía", "O prazer é meu. Qual é o seu sobrenome?", "El gusto es mío. ¿Cuál es tu apellido?"],
    ["Javier", "Meu sobrenome é García. E o seu?", "Mi apellido es García. ¿Y el tuyo?"],
    ["Lucía", "Fernández. Como se escreve García?", "Fernández. ¿Cómo se escribe García?"],
    ["Javier", "Gê, a, erre, cê, i, a.", "G, A, R, C, I, A."],
    ["Professora", "Muito bem! Bem-vindos à aula de português!", "¡Muy bien! ¡Bienvenidos a la clase de portugués!"]
  ],
  voc: [
    ["eu me chamo", "me llamo"],
    ["Qual é o seu nome?", "¿Cómo te llamas? / ¿Cuál es tu nombre?"],
    ["o nome", "el nombre"],
    ["o sobrenome", "el apellido"],
    ["Muito prazer.", "Mucho gusto."],
    ["O prazer é meu.", "El gusto es mío."],
    ["eu sou", "yo soy"],
    ["você é", "tú eres"],
    ["ele / ela é", "él / ella es"],
    ["o / a estudante", "el / la estudiante"],
    ["o professor / a professora", "el profesor / la profesora"],
    ["bem-vindo / bem-vinda", "bienvenido / bienvenida"],
    ["a aula", "la clase"],
    ["Como se escreve?", "¿Cómo se escribe?"],
    ["eu / você / ele / ela", "yo / tú / él / ella"],
    ["nós / vocês / eles / elas", "nosotros / ustedes / ellos / ellas"]
  ],
  gram: {
    es: "<b>Verbo ser</b><br><i>eu <b>sou</b> · você/ele/ela <b>é</b> · nós <b>somos</b> · vocês/eles/elas <b>são</b></i><br>(<i>tu és</i> existe, pero en Brasil se usa poco).<br><br><b>¡El pronombre sujeto casi siempre aparece!</b> A diferencia del español, el brasileño suele decir el sujeto: <i><b>Eu</b> sou estudante.</i> (no solo «Sou estudante»), porque <i>você, ele, ela</i> comparten la misma forma verbal.<br><br><b>Artículo ante nombres:</b> en portugués es muy común: <i><b>a</b> Lucía, <b>o</b> Javier</i>. <i>Eu sou <b>a</b> Lucía.</i><br><br><b>Contracción a + a = à:</b> <i>Bem-vindos <b>à</b> aula</i> (a la clase).<hr class='gram-sep'><b>Pronunciación:</b> <b>ch</b> suena «sh» (como en inglés <i>show</i>): <i>chamo</i>. <b>lh</b> suena como la «ll» tradicional: <i>trabalho</i>. <b>nh</b> = ñ: <i>senhora</i>. El <b>j</b> y la <b>g</b> antes de e/i suenan como la «j» francesa (zumbido suave), nunca como la «j» española: <i>Javier</i> ≈ «zhaviér»."
  },
  ex: [
    ["Eu ___ estudante. (soy)", "sou", ["sou", "é", "estou"]],
    ["Você ___ professor? (eres)", "é", ["é", "és", "sou"]],
    ["Nós ___ do Brasil. (somos)", "somos", ["somos", "são", "estamos"]],
    ["Eles ___ espanhóis. (son)", "são", ["são", "sou", "som"]],
    ["Eu me ___ Javier. (llamo)", "chamo", ["chamo", "llamo", "chama"]],
    ["Qual é o seu ___? (apellido)", "sobrenome", ["sobrenome", "apelido", "nome sobre"]],
    ["Muito ___! (mucho gusto)", "prazer", ["prazer", "gosto", "prazeres"]],
    ["O prazer é ___. (mío)", "meu", ["meu", "mío", "minha"]],
    ["Bem-vindos ___ aula! (a la)", "à", ["à", "a", "na"]],
    ["Como se ___ García? (escribe)", "escreve", ["escreve", "escribe", "escrevo"]]
  ]
},
{
  id: 3, tit: "Eu tenho vinte anos", es: "Números y edad",
  dlg: [
    ["Pedro", "Quantos anos você tem, Lucía?", "¿Cuántos años tienes, Lucía?"],
    ["Lucía", "Tenho vinte e dois. E você?", "Tengo veintidós. ¿Y tú?"],
    ["Pedro", "Tenho dezenove. Meu irmão tem trinta!", "Tengo diecinueve. ¡Mi hermano tiene treinta!"],
    ["Lucía", "Qual é o seu telefone?", "¿Cuál es tu teléfono?"],
    ["Pedro", "É onze, nove, oito, sete, seis, meia, quatro, três, dois, um.", "Es once, nueve, ocho, siete, seis, seis, cuatro, tres, dos, uno."],
    ["Lucía", "Meia? O que é meia?", "¿«Meia»? ¿Qué es «meia»?"],
    ["Pedro", "É o número seis! No telefone, a gente fala meia.", "¡Es el número seis! Por teléfono decimos «meia»."],
    ["Lucía", "Que interessante! E qual é o seu endereço?", "¡Qué interesante! ¿Y cuál es tu dirección?"],
    ["Pedro", "Rua das Flores, número quarenta e cinco, em Curitiba.", "Calle de las Flores, número cuarenta y cinco, en Curitiba."],
    ["Lucía", "Legal! Eu moro no número cinquenta e quatro!", "¡Genial! ¡Yo vivo en el número cincuenta y cuatro!"]
  ],
  voc: [
    ["zero, um, dois, três", "cero, uno, dos, tres"],
    ["quatro, cinco, seis, sete", "cuatro, cinco, seis, siete"],
    ["oito, nove, dez", "ocho, nueve, diez"],
    ["onze, doze, treze", "once, doce, trece"],
    ["catorze / quatorze, quinze", "catorce, quince"],
    ["dezesseis, dezessete", "dieciséis, diecisiete"],
    ["vinte, trinta, quarenta", "veinte, treinta, cuarenta"],
    ["cinquenta, sessenta", "cincuenta, sesenta"],
    ["cem / cento", "cien / ciento"],
    ["meia (= seis)", "seis (en números de teléfono)"],
    ["Quantos anos você tem?", "¿Cuántos años tienes?"],
    ["o telefone", "el teléfono"],
    ["o endereço", "la dirección"],
    ["a rua", "la calle"],
    ["morar", "vivir (residir)"],
    ["legal", "genial / chévere"]
  ],
  gram: {
    es: "<b>Verbo ter (tener)</b><br><i>eu <b>tenho</b> · você/ele/ela <b>tem</b> · nós <b>temos</b> · vocês/eles/elas <b>têm</b></i> (con acento circunflejo en plural).<br>La edad se dice con <b>ter</b>, como en español: <i>Eu tenho 20 anos.</i><br><br><b>Números</b><br>Las decenas se unen con <b>e</b>: <i>vinte <b>e</b> dois, quarenta <b>e</b> cinco</i> (nunca «veintidós» en una palabra). Además: <i>dezesseis, dezessete, dezoito, dezenove</i> (16–19).<br><b>um/uma, dois/duas</b> tienen femenino: <i>duas casas</i>.<br><br><b>Morar × viver:</b> para decir dónde vives, el brasileño usa <i><b>morar</b></i>: <i>Eu moro em Curitiba.</i><br><b>Em + o = no:</b> <i>Eu moro <b>no</b> número 54.</i><hr class='gram-sep'><b>Cultura:</b> al dictar números, el brasileño dice <i><b>meia</b></i> (de «meia dúzia», media docena) en lugar de <i>seis</i>, para no confundirlo con <i>três</i>."
  },
  ex: [
    ["Eu ___ vinte anos. (tengo)", "tenho", ["tenho", "tem", "sou"]],
    ["Meu irmão ___ trinta anos. (tiene)", "tem", ["tem", "têm", "tenho"]],
    ["Eles ___ dois filhos. (tienen)", "têm", ["têm", "tem", "temos"]],
    ["22 = vinte ___ dois", "e", ["e", "y", "—"]],
    ["16 = ___", "dezesseis", ["dezesseis", "dieciséis", "dezeseis"]],
    ["No telefone, seis é ___.", "meia", ["meia", "meio", "seis"]],
    ["Eu ___ em Curitiba. (vivo)", "moro", ["moro", "vivo em", "mora"]],
    ["Eu moro ___ número 54. (en el)", "no", ["no", "em o", "na"]],
    ["Qual é o seu ___? (dirección)", "endereço", ["endereço", "direção", "endereçe"]],
    ["___ anos você tem?", "Quantos", ["Quantos", "Quanto", "Cuántos"]]
  ]
},
{
  id: 4, tit: "De onde você é?", es: "Países y nacionalidades",
  dlg: [
    ["Rafael", "De onde você é, Javier?", "¿De dónde eres, Javier?"],
    ["Javier", "Sou espanhol, de Sevilha.", "Soy español, de Sevilla."],
    ["Rafael", "Legal! E onde você mora agora?", "¡Genial! ¿Y dónde vives ahora?"],
    ["Javier", "Agora moro em São Paulo. E você?", "Ahora vivo en São Paulo. ¿Y tú?"],
    ["Rafael", "Sou brasileiro, de Salvador, na Bahia.", "Soy brasileño, de Salvador, en Bahía."],
    ["Javier", "Que línguas você fala?", "¿Qué idiomas hablas?"],
    ["Rafael", "Falo português, inglês e um pouco de espanhol.", "Hablo portugués, inglés y un poco de español."],
    ["Javier", "Eu falo espanhol, catalão e agora português!", "¡Yo hablo español, catalán y ahora portugués!"],
    ["Rafael", "Seu português já está muito bom.", "Tu portugués ya está muy bien."],
    ["Javier", "Valeu! Eu estudo todo dia.", "¡Gracias! Estudio todos los días."]
  ],
  voc: [
    ["De onde você é?", "¿De dónde eres?"],
    ["Eu sou de …", "Soy de …"],
    ["Onde você mora?", "¿Dónde vives?"],
    ["o Brasil / brasileiro(a)", "Brasil / brasileño(a)"],
    ["a Espanha / espanhol(a)", "España / español(a)"],
    ["Portugal / português(a)", "Portugal / portugués(a)"],
    ["a Argentina / argentino(a)", "Argentina / argentino(a)"],
    ["o México / mexicano(a)", "México / mexicano(a)"],
    ["a língua", "el idioma / la lengua"],
    ["falar", "hablar"],
    ["estudar", "estudiar"],
    ["agora", "ahora"],
    ["um pouco de", "un poco de"],
    ["todo dia", "todos los días"],
    ["Valeu!", "¡Gracias! (informal)"]
  ],
  gram: {
    es: "<b>Verbos regulares en -ar (presente)</b><br><i>falar → eu fal<b>o</b> · você/ele fal<b>a</b> · nós fal<b>amos</b> · vocês/eles fal<b>am</b></i><br>Muy parecido al español, ¡pero sin la forma «tú» en el uso brasileño!<br><br><b>Países con artículo:</b> muchos llevan artículo en portugués: <i><b>o</b> Brasil, <b>a</b> Espanha, <b>a</b> Argentina, <b>o</b> México</i>. Pero <i>Portugal</i> no.<br>Por eso: <i>Eu moro <b>no</b> Brasil</i> (em + o) · <i>Ele mora <b>na</b> Espanha</i> (em + a) · <i>Sou <b>do</b> Brasil</i> (de + o).<br><br><b>Ciudades sin artículo:</b> <i>em São Paulo, de Sevilha</i>.<br><br><b>Atención:</b> <i>todo dia</i> = todos los días · <i>o dia todo</i> = todo el día.<hr class='gram-sep'><b>Cultura:</b> Brasil es el mayor país de lengua portuguesa: más de 200 millones de hablantes, casi el 80 % de los lusófonos del mundo."
  },
  ex: [
    ["Eu ___ português. (hablo)", "falo", ["falo", "fala", "hablo"]],
    ["Nós ___ todo dia. (estudiamos)", "estudamos", ["estudamos", "estudiamos", "estudam"]],
    ["Eles ___ em Lisboa. (viven)", "moram", ["moram", "mora", "moramos"]],
    ["Eu moro ___ Brasil.", "no", ["no", "em", "na"]],
    ["Ela mora ___ Espanha.", "na", ["na", "no", "em a"]],
    ["Eu sou ___ Brasil.", "do", ["do", "de", "da"]],
    ["Javier é ___. (español)", "espanhol", ["espanhol", "español", "espanhó"]],
    ["Falo um pouco ___ espanhol.", "de", ["de", "do", "—"]],
    ["Eu estudo todo ___. (todos los días)", "dia", ["dia", "o dia", "días"]],
    ["___ você mora? (dónde)", "Onde", ["Onde", "Donde", "Aonde de"]]
  ]
},
{
  id: 5, tit: "Minha família", es: "La familia",
  dlg: [
    ["Lucía", "Essa foto é da sua família?", "¿Esa foto es de tu familia?"],
    ["Rafael", "É! Essa é a minha mãe, e esse é o meu pai.", "¡Sí! Esta es mi madre, y este es mi padre."],
    ["Lucía", "E quem é esse menino?", "¿Y quién es ese chico?"],
    ["Rafael", "É o meu irmão caçula, o Davi. Ele tem quinze anos.", "Es mi hermano menor, Davi. Tiene quince años."],
    ["Lucía", "Você tem irmãs também?", "¿Tienes hermanas también?"],
    ["Rafael", "Tenho uma irmã. Ela se chama Bia e é casada.", "Tengo una hermana. Se llama Bia y está casada."],
    ["Lucía", "Ela tem filhos?", "¿Tiene hijos?"],
    ["Rafael", "Tem um filho e uma filha. Eu sou tio!", "Tiene un hijo y una hija. ¡Soy tío!"],
    ["Lucía", "Que fofo! Eu sou filha única.", "¡Qué tierno! Yo soy hija única."],
    ["Rafael", "Mas você tem um cachorro, né?", "Pero tienes un perro, ¿no?"],
    ["Lucía", "Tenho! O nome dele é Toby. Ele também é da família.", "¡Sí! Se llama Toby. Él también es de la familia."]
  ],
  voc: [
    ["a família", "la familia"],
    ["a mãe / o pai", "la madre / el padre"],
    ["os pais", "los padres"],
    ["o irmão / a irmã", "el hermano / la hermana"],
    ["o filho / a filha", "el hijo / la hija"],
    ["o tio / a tia", "el tío / la tía"],
    ["o avô / a avó", "el abuelo / la abuela"],
    ["o primo / a prima", "el primo / la prima"],
    ["o caçula", "el hermano menor (el benjamín)"],
    ["filho único / filha única", "hijo único / hija única"],
    ["casado / solteiro", "casado / soltero"],
    ["o cachorro", "el perro"],
    ["o menino / a menina", "el niño, chico / la niña, chica"],
    ["fofo / fofa", "tierno / mono (adorable)"],
    ["né?", "¿no? / ¿verdad?"],
    ["quem", "quién"]
  ],
  gram: {
    es: "<b>Posesivos: con artículo</b><br>En Brasil, el posesivo suele ir con artículo: <i><b>a minha</b> mãe, <b>o meu</b> pai, <b>os meus</b> irmãos</i>. (En la lengua hablada a veces se omite.)<br><i>meu / minha / meus / minhas</i> — concuerdan con la cosa poseída, no con el dueño.<br><br><b>«Su» de él/ella: dele / dela</b><br>Para evitar ambigüedad, el brasileño usa <i><b>dele</b></i> (de él) y <i><b>dela</b></i> (de ella) <b>después</b> del sustantivo: <i>O nome <b>dele</b> é Toby.</i> · <i>A casa <b>dela</b>.</i> Y <i>seu/sua</i> se usa sobre todo para «tu» (de <i>você</i>).<br><br><b>Demostrativos:</b> <i>esse/essa</i> (ese/esa) se usa muchísimo en la lengua hablada, incluso para cosas cercanas; <i>este/esta</i> es más formal.<br><br><b>¡Falso amigo!</b> <i><b>Avô</b></i> (ô cerrada) = abuelo · <i><b>Avó</b></i> (ó abierta) = abuela."
  },
  ex: [
    ["Essa é a ___ mãe. (mi)", "minha", ["minha", "meu", "mía"]],
    ["Esse é o ___ pai. (mi)", "meu", ["meu", "minha", "mi"]],
    ["O nome ___ é Toby. (de él)", "dele", ["dele", "dela", "seu"]],
    ["A casa ___ é grande. (de ella)", "dela", ["dela", "dele", "sua dela"]],
    ["Eu sou filha ___. (única)", "única", ["única", "único", "unica s"]],
    ["O meu irmão ___ é o Davi. (menor)", "caçula", ["caçula", "menor de", "pequeno"]],
    ["A mãe da minha mãe é a minha ___.", "avó", ["avó", "avô", "abuela"]],
    ["Ela ___ dois filhos. (tiene)", "tem", ["tem", "têm", "é"]],
    ["Você tem um cachorro, ___? (¿no?)", "né", ["né", "no", "nê"]],
    ["___ é esse menino? (quién)", "Quem", ["Quem", "Quién", "Que"]]
  ]
},
{
  id: 6, tit: "O que é isso?", es: "Objetos, artículos y plural",
  dlg: [
    ["Professora", "O que é isso?", "¿Qué es eso?"],
    ["Javier", "É uma caneta.", "Es un bolígrafo."],
    ["Professora", "Certo. E isso aqui?", "Correcto. ¿Y esto de aquí?"],
    ["Lucía", "É um caderno. E esses são os meus óculos.", "Es un cuaderno. Y estas son mis gafas."],
    ["Professora", "Muito bem. E aquilo ali, na mesa?", "Muy bien. ¿Y aquello de allí, en la mesa?"],
    ["Javier", "São as chaves do carro… e uma borracha.", "Son las llaves del coche… y una goma de borrar."],
    ["Lucía", "Borracha? Em espanhol borracha é outra coisa!", "¿«Borracha»? ¡En español «borracha» es otra cosa!"],
    ["Professora", "É verdade! Em português, borracha é goma de borrar. Cuidado com os falsos amigos!", "¡Es verdad! En portugués, «borracha» es goma de borrar. ¡Cuidado con los falsos amigos!"],
    ["Javier", "E como se diz móvil em português?", "¿Y cómo se dice «móvil» en portugués?"],
    ["Professora", "No Brasil, a gente fala celular.", "En Brasil decimos «celular»."]
  ],
  voc: [
    ["a caneta", "el bolígrafo"],
    ["o lápis", "el lápiz"],
    ["o caderno", "el cuaderno"],
    ["o livro", "el libro"],
    ["a borracha", "la goma de borrar"],
    ["a mesa", "la mesa"],
    ["a cadeira", "la silla"],
    ["os óculos", "las gafas / los lentes"],
    ["a chave", "la llave"],
    ["o celular", "el móvil / el celular"],
    ["a janela", "la ventana"],
    ["a bolsa", "el bolso"],
    ["O que é isso?", "¿Qué es eso?"],
    ["isso / isto / aquilo", "eso / esto / aquello"],
    ["Como se diz … em português?", "¿Cómo se dice … en portugués?"],
    ["o falso amigo", "el falso amigo"]
  ],
  gram: {
    es: "<b>Artículos</b><br>Definidos: <i><b>o</b> livro, <b>a</b> mesa, <b>os</b> livros, <b>as</b> mesas</i>. Indefinidos: <i><b>um</b> livro, <b>uma</b> mesa, <b>uns</b>, <b>umas</b></i>.<br>Atención: el artículo <b>o</b> equivale a «el», no al neutro «lo».<br><br><b>Plural</b><br>Normalmente <b>+s</b>: <i>livro → livros</i>. Pero:<br>• <i>-m → -ns</i>: <i>homem → homens</i><br>• <i>-ão → -ões / -ães / -ãos</i>: <i>cartão → cartões, pão → pães, mão → mãos</i><br>• <i>-l → -is</i>: <i>papel → papéis, animal → animais</i><br>• <i>-r, -z → -es</i>: <i>flor → flores</i><br><br><b>Género diferente del español:</b> <i><b>o</b> leite</i> (la leche), <i><b>a</b> árvore</i> (el árbol), <i><b>o</b> sangue</i>, <i><b>a</b> dor</i> (el dolor), <i><b>o</b> nariz</i>.<hr class='gram-sep'><b>Falsos amigos:</b> <i>borracha</i> = goma · <i>escritório</i> = oficina · <i>oficina</i> = taller · <i>polvo</i> = pulpo · <i>apelido</i> = apodo (¡apellido es <i>sobrenome</i>!)."
  },
  ex: [
    ["É ___ caneta. (un/una)", "uma", ["uma", "um", "una"]],
    ["É ___ caderno.", "um", ["um", "uma", "un"]],
    ["___ chaves estão na mesa. (las)", "As", ["As", "Os", "Las"]],
    ["um homem → dois ___", "homens", ["homens", "homems", "homes"]],
    ["um cartão → dois ___", "cartões", ["cartões", "cartãos", "cartães"]],
    ["um papel → dois ___", "papéis", ["papéis", "papels", "papeles"]],
    ["___ leite está quente. (artículo)", "O", ["O", "A", "La"]],
    ["Em português, goma de borrar é ___.", "borracha", ["borracha", "goma", "apagador"]],
    ["O que é ___? (eso)", "isso", ["isso", "eso", "esso"]],
    ["No Brasil, móvil é ___.", "celular", ["celular", "móvel", "telemóvel"]]
  ]
},
{
  id: 7, tit: "As cores", es: "Colores y adjetivos",
  dlg: [
    ["Ana", "O que você acha do meu vestido?", "¿Qué te parece mi vestido?"],
    ["Bia", "Lindo! O vermelho fica muito bem em você.", "¡Precioso! El rojo te queda muy bien."],
    ["Ana", "Obrigada! Vermelho é a minha cor favorita. E a sua?", "¡Gracias! El rojo es mi color favorito. ¿Y el tuyo?"],
    ["Bia", "Verde, como as florestas do Brasil.", "Verde, como los bosques de Brasil."],
    ["Ana", "O seu carro também é verde?", "¿Tu coche también es verde?"],
    ["Bia", "Não, o meu carro é velho e cinza. E bem pequeno.", "No, mi coche es viejo y gris. Y bien pequeño."],
    ["Ana", "A minha bicicleta é amarela. É prática e barata.", "Mi bicicleta es amarilla. Es práctica y barata."],
    ["Bia", "E o seu quarto? Qual é a cor das paredes?", "¿Y tu habitación? ¿De qué color son las paredes?"],
    ["Ana", "As paredes são brancas e o sofá é azul.", "Las paredes son blancas y el sofá es azul."],
    ["Bia", "Parece claro e aconchegante!", "¡Parece luminoso y acogedor!"]
  ],
  voc: [
    ["vermelho", "rojo"],
    ["azul", "azul"],
    ["verde", "verde"],
    ["amarelo", "amarillo"],
    ["preto", "negro"],
    ["branco", "blanco"],
    ["cinza", "gris"],
    ["marrom", "marrón"],
    ["rosa / roxo", "rosa / morado"],
    ["a cor", "el color"],
    ["lindo / bonito", "precioso / bonito"],
    ["grande / pequeno", "grande / pequeño"],
    ["novo / velho", "nuevo / viejo"],
    ["barato / caro", "barato / caro"],
    ["claro / escuro", "claro, luminoso / oscuro"],
    ["aconchegante", "acogedor"],
    ["O que você acha de …?", "¿Qué te parece …?"]
  ],
  gram: {
    es: "<b>Concordancia de adjetivos</b><br>Como en español, el adjetivo concuerda en género y número: <i>o carro velh<b>o</b>, a bicicleta amarel<b>a</b>, as paredes branc<b>as</b></i>.<br>Los terminados en <i>-e</i> o consonante no cambian de género: <i>verde, azul, grande</i> (plural: <i>verdes, azuis</i>).<br>Algunos colores son invariables: <i>cinza, rosa, laranja</i>: <i>os carros <b>cinza</b></i>.<br><br><b>¡Atención! «A cor» es femenino</b>: <i><b>a</b> minha cor favorita</i> (en español «el color»).<br><br><b>Ficar bem:</b> «quedar bien» (ropa): <i>O vermelho <b>fica</b> bem em você.</i><br><br><b>Bem + adjetivo</b> = muy: <i><b>bem</b> pequeno</i> (bien pequeño).<hr class='gram-sep'><b>Falso amigo:</b> <i>roxo</i> = morado (no rojo). Y <i>preto</i> es «negro» para cosas; <i>negro</i> se usa sobre todo para personas."
  },
  ex: [
    ["O vestido é ___. (rojo)", "vermelho", ["vermelho", "rojo", "vermelha"]],
    ["A bicicleta é ___. (amarilla)", "amarela", ["amarela", "amarelo", "amarilla"]],
    ["As paredes são ___. (blancas)", "brancas", ["brancas", "brancos", "blancas"]],
    ["Os carros ___. (grises — invariable)", "cinza", ["cinza", "cinzas", "cinzentos s"]],
    ["___ minha cor favorita. (artículo)", "A", ["A", "O", "El"]],
    ["O azul fica bem ___ você.", "em", ["em", "a", "com"]],
    ["O carro é ___ pequeno. (muy)", "bem", ["bem", "bom", "mui"]],
    ["Roxo em espanhol é ___.", "morado", ["morado", "rojo", "rosa"]],
    ["O quarto é ___. (acogedor)", "aconchegante", ["aconchegante", "acolhente", "acogedor"]],
    ["O que você ___ do meu vestido? (opinas)", "acha", ["acha", "parece", "acho"]]
  ]
},
{
  id: 8, tit: "Que horas são?", es: "La hora",
  dlg: [
    ["Javier", "Com licença, que horas são?", "Disculpe, ¿qué hora es?"],
    ["Senhora", "São dez e quinze.", "Son las diez y cuarto."],
    ["Javier", "Ai, não! A minha aula começa às dez e meia.", "¡Ay, no! Mi clase empieza a las diez y media."],
    ["Senhora", "Calma, você ainda tem quinze minutos.", "Tranquilo, todavía tienes quince minutos."],
    ["Javier", "E a que horas passa o ônibus?", "¿Y a qué hora pasa el autobús?"],
    ["Senhora", "Às dez e vinte. O ponto é ali.", "A las diez y veinte. La parada está allí."],
    ["Javier", "Obrigado! Quanto tempo leva a viagem?", "¡Gracias! ¿Cuánto tarda el viaje?"],
    ["Senhora", "Uns dez minutos, se não tiver trânsito.", "Unos diez minutos, si no hay tráfico."],
    ["Javier", "Perfeito. Então chego às vinte e cinco para as onze.", "Perfecto. Entonces llego a las once menos veinticinco."],
    ["Senhora", "Boa sorte!", "¡Buena suerte!"]
  ],
  voc: [
    ["Que horas são?", "¿Qué hora es?"],
    ["É uma hora.", "Es la una."],
    ["São duas horas.", "Son las dos."],
    ["e quinze", "y cuarto"],
    ["e meia", "y media"],
    ["meio-dia / meia-noite", "mediodía / medianoche"],
    ["às … horas", "a las …"],
    ["a hora", "la hora"],
    ["o minuto", "el minuto"],
    ["começar", "empezar"],
    ["o ônibus", "el autobús"],
    ["o ponto (de ônibus)", "la parada"],
    ["levar (tempo)", "tardar"],
    ["o trânsito", "el tráfico"],
    ["Com licença.", "Disculpe / Con permiso."],
    ["Boa sorte!", "¡Buena suerte!"]
  ],
  gram: {
    es: "<b>Decir la hora</b><br><i><b>É</b> uma hora</i> (singular) · <i><b>São</b> duas / três horas</i> (plural) · <i>É meio-dia · É meia-noite</i><br>Minutos: <i>dez <b>e</b> quinze</i> (10:15) · <i>dez <b>e meia</b></i> (10:30) · <i>vinte <b>para as</b> onze</i> (10:40, «once menos veinte»).<br>¡Sin artículo! <i>São dez</i> (no «son las diez»).<br><br><b>A qué hora: às</b><br><i>A aula começa <b>às</b> dez.</i> (a + as = às) · <i><b>à</b> uma hora</i>.<br><br><b>Formal (horarios):</b> <i>22h15 = vinte e duas horas e quinze minutos</i>.<br><br><b>Levar tempo:</b> «tardar» se dice <i>levar</i>: <i>A viagem <b>leva</b> dez minutos.</i> (¡<i>tardar</i> en portugués es «demorar»!)<hr class='gram-sep'><b>Pronunciación:</b> <b>-ão</b> es un diptongo nasal, como «aun» por la nariz: <i>são, não</i>. Practica: <i>«São dez e meia»</i>.<br><b>Cultura:</b> la puntualidad brasileña es flexible en lo social: llegar 15–30 minutos tarde a una fiesta es normal, pero no al trabajo."
  },
  ex: [
    ["___ duas horas.", "São", ["São", "É", "Son las"]],
    ["___ uma hora.", "É", ["É", "São", "Es la"]],
    ["10:30 = dez e ___", "meia", ["meia", "meio", "media"]],
    ["10:40 = vinte ___ as onze", "para", ["para", "menos", "de"]],
    ["A aula começa ___ dez. (a las)", "às", ["às", "as", "a las"]],
    ["A viagem ___ dez minutos. (tarda)", "leva", ["leva", "tarda", "dura de"]],
    ["O ___ passa às dez. (autobús)", "ônibus", ["ônibus", "autobus", "ómnibus"]],
    ["O ___ de ônibus é ali. (parada)", "ponto", ["ponto", "parada", "posto"]],
    ["Com ___, que horas são?", "licença", ["licença", "permiso", "licencia"]],
    ["12:00 = ___", "meio-dia", ["meio-dia", "meia-dia", "médio dia"]]
  ]
},
{
  id: 9, tit: "Meu dia", es: "La rutina diaria",
  dlg: [
    ["Bia", "Javier, como é o seu dia?", "Javier, ¿cómo es tu día?"],
    ["Javier", "Eu acordo às sete e me levanto logo.", "Me despierto a las siete y me levanto enseguida."],
    ["Bia", "Que cedo! E depois?", "¡Qué temprano! ¿Y después?"],
    ["Javier", "Tomo banho, tomo café e saio de casa às oito.", "Me ducho, desayuno y salgo de casa a las ocho."],
    ["Bia", "Você almoça no trabalho?", "¿Almuerzas en el trabajo?"],
    ["Javier", "Sim, ao meio-dia. Como arroz, feijão e salada.", "Sí, al mediodía. Como arroz, frijoles y ensalada."],
    ["Bia", "E à noite?", "¿Y por la noche?"],
    ["Javier", "Faço compras, janto e ligo para a minha família.", "Hago la compra, ceno y llamo a mi familia."],
    ["Bia", "Você vê televisão?", "¿Ves la tele?"],
    ["Javier", "Raramente. Prefiro estudar português. Durmo às onze.", "Rara vez. Prefiero estudiar portugués. Me duermo a las once."]
  ],
  voc: [
    ["acordar", "despertarse"],
    ["levantar-se", "levantarse"],
    ["tomar banho", "ducharse / bañarse"],
    ["tomar café (da manhã)", "desayunar"],
    ["sair (de casa)", "salir (de casa)"],
    ["almoçar", "almorzar"],
    ["jantar", "cenar"],
    ["fazer compras", "hacer la compra / ir de compras"],
    ["ligar para", "llamar (por teléfono) a"],
    ["ver televisão", "ver la tele"],
    ["dormir", "dormir"],
    ["o arroz e o feijão", "el arroz y los frijoles"],
    ["cedo / tarde", "temprano / tarde"],
    ["depois", "después"],
    ["sempre / às vezes / raramente / nunca", "siempre / a veces / rara vez / nunca"]
  ],
  gram: {
    es: "<b>Verbos en -er e -ir</b><br><i>comer: como, come, comemos, comem</i> · <i>dormir: <b>durmo</b>, dorme, dormimos, dormem</i><br>Irregulares de rutina: <i>fazer → <b>faço</b>, faz</i> · <i>sair → <b>saio</b>, sai</i> · <i>ver → <b>vejo</b>, vê</i>.<br><br><b>Reflexivos: menos que en español</b><br>Muchos verbos reflexivos en español <b>no</b> lo son en portugués: <i>acordar</i> (despertarse), <i>tomar banho</i> (ducharse), <i>deitar</i> (acostarse, en el habla). Y el pronombre suele ir <b>antes</b> del verbo en Brasil: <i>Eu <b>me</b> levanto.</i><br><br><b>Ligar para</b> = llamar por teléfono: <i>Ligo <b>para</b> a minha mãe.</i> (¡no «chamar»!)<br><br><b>Tomar café</b> = desayunar (y también tomar un café).<hr class='gram-sep'><b>Cultura:</b> el <i>arroz com feijão</i> es la base del almuerzo brasileño — tanto que la expresión significa «lo básico, lo de siempre»."
  },
  ex: [
    ["Eu ___ às sete. (me despierto)", "acordo", ["acordo", "me desperto", "acordo-me de"]],
    ["Eu ___ banho de manhã. (me ducho)", "tomo", ["tomo", "faço", "me tomo"]],
    ["Eu ___ de casa às oito. (salgo)", "saio", ["saio", "salgo", "sai"]],
    ["Eu ___ compras. (hago)", "faço", ["faço", "fazo", "hago"]],
    ["Eu ___ às onze. (duermo)", "durmo", ["durmo", "dormo", "duermo"]],
    ["Eu ligo ___ a minha família.", "para", ["para", "a", "—"]],
    ["Ao meio-dia eu ___. (almuerzo)", "almoço", ["almoço", "almorzo", "almoça"]],
    ["À noite eu ___. (ceno)", "janto", ["janto", "ceno", "janta"]],
    ["Eu ___ televisão raramente. (veo)", "vejo", ["vejo", "veo", "vê"]],
    ["Que ___! (¡qué temprano!)", "cedo", ["cedo", "temprano", "tarde"]]
  ]
},
{
  id: 10, tit: "Eu gosto de música", es: "Gustos y preferencias",
  dlg: [
    ["Rafael", "O que você gosta de fazer no tempo livre?", "¿Qué te gusta hacer en tu tiempo libre?"],
    ["Lucía", "Eu gosto de ler e de ouvir música.", "Me gusta leer y escuchar música."],
    ["Rafael", "Que tipo de música você curte?", "¿Qué tipo de música te gusta?"],
    ["Lucía", "Gosto muito de bossa nova. Rock eu não gosto tanto.", "Me gusta mucho la bossa nova. El rock no me gusta tanto."],
    ["Rafael", "Você toca algum instrumento?", "¿Tocas algún instrumento?"],
    ["Lucía", "Toco violão. E você?", "Toco la guitarra. ¿Y tú?"],
    ["Rafael", "Eu prefiro jogar futebol! Adoro ir ao estádio.", "¡Yo prefiero jugar al fútbol! Me encanta ir al estadio."],
    ["Lucía", "Você gosta de cozinhar?", "¿Te gusta cocinar?"],
    ["Rafael", "Não, detesto. Mas adoro comer!", "No, lo odio. ¡Pero me encanta comer!"],
    ["Lucía", "Haha! Então eu cozinho e você lava a louça.", "¡Jaja! Entonces yo cocino y tú lavas los platos."]
  ],
  voc: [
    ["gostar de", "gustar (a alguien)"],
    ["adorar", "encantar"],
    ["preferir", "preferir"],
    ["detestar / odiar", "odiar"],
    ["curtir", "disfrutar / gustar (informal)"],
    ["o tempo livre", "el tiempo libre"],
    ["ler", "leer"],
    ["ouvir música", "escuchar música"],
    ["tocar violão", "tocar la guitarra"],
    ["jogar futebol", "jugar al fútbol"],
    ["o estádio", "el estadio"],
    ["cozinhar", "cocinar"],
    ["lavar a louça", "lavar los platos"],
    ["nadar", "nadar"],
    ["dançar", "bailar"],
    ["viajar", "viajar"]
  ],
  gram: {
    es: "<b>¡Gostar funciona al revés que «gustar»!</b><br>En portugués, el sujeto es <b>la persona</b> y se usa <b>de</b>:<br><i><b>Eu gosto de</b> música.</i> = Me gusta la música.<br><i><b>Ela gosta de</b> ler.</i> = A ella le gusta leer.<br><i><b>Nós gostamos de</b> futebol.</i><br>Con artículo: <i>Gosto <b>do</b> Brasil</i> (de + o), <i>gosto <b>da</b> praia</i> (de + a).<br><br><b>Errores típicos de hispanohablantes:</b> ❌ <i>Me gosta música</i> ❌ <i>Eu gosto música</i> → ✅ <i>Eu gosto de música</i>.<br><br><b>Adorar</b> (encantar) es transitivo directo: <i>Eu adoro comer.</i> · <i>Adoro a praia.</i><br><br><b>Tocar × jogar:</b> <i>tocar</i> = tocar un instrumento; <i>jogar</i> = jugar un deporte/juego. ¡Y <i>brincar</i> = jugar (niños)!<hr class='gram-sep'><b>Falso amigo:</b> <i>violão</i> = guitarra (acústica); <i>violino</i> = violín. <i>Guitarra</i> en Brasil es la guitarra eléctrica."
  },
  ex: [
    ["Eu ___ de música. (me gusta)", "gosto", ["gosto", "me gusta", "gosta"]],
    ["Ela gosta ___ ler.", "de", ["de", "—", "a"]],
    ["Eu gosto ___ Brasil. (de + o)", "do", ["do", "de", "da"]],
    ["Nós gostamos ___ praia. (de + a)", "da", ["da", "de", "do"]],
    ["Eu ___ comer! (me encanta)", "adoro", ["adoro", "encanto", "me adoro"]],
    ["Eu toco ___. (guitarra)", "violão", ["violão", "violino", "guitarra s"]],
    ["Eu ___ futebol. (juego)", "jogo", ["jogo", "toco", "brinco"]],
    ["Eu ___ ouvir rock. (prefiero)", "prefiro", ["prefiro", "prefero", "prefiero"]],
    ["Você lava a ___. (los platos)", "louça", ["louça", "loza", "pratos s"]],
    ["Que tipo de música você ___? (informal)", "curte", ["curte", "gosta", "curta"]]
  ]
}
);
