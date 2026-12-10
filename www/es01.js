// Evans Languages — Espanhol, conteúdo original, lições 1–10 (A1)
// Formato: tit = título em espanhol · pt = tema em português
//          dlg = [personagem, espanhol, português]
//          voc = [espanhol, português]
//          ex  = [frase com ___, resposta, [opções]]
// Made by Evangelista PS
window.LICOES_ES = window.LICOES_ES || [];
window.LICOES_ES.push(
{
  id: 1, tit: "¡Hola!", pt: "Cumprimentos",
  dlg: [
    ["Lucía", "¡Buenos días, señor Gómez!", "Bom dia, senhor Gómez!"],
    ["Sr. Gómez", "Buenos días, Lucía. ¿Cómo está usted?", "Bom dia, Lucía. Como a senhora está?"],
    ["Lucía", "Muy bien, gracias. ¿Y usted?", "Muito bem, obrigada. E o senhor?"],
    ["Sr. Gómez", "Bien, bien. ¡Que tenga un buen día!", "Bem, bem. Tenha um bom dia!"],
    ["Lucía", "Gracias, igualmente. ¡Hasta luego!", "Obrigada, igualmente. Até logo!"],
    ["Pablo", "¡Hola, Lucía! ¿Qué tal?", "Oi, Lucía! Tudo bem?"],
    ["Lucía", "¡Hola, Pablo! Bien, ¿y tú?", "Oi, Pablo! Bem, e você?"],
    ["Pablo", "Regular… estoy un poco cansado.", "Mais ou menos… estou um pouco cansado."],
    ["Lucía", "¡Vaya! Pues descansa esta noche.", "Puxa! Então descanse esta noite."],
    ["Pablo", "Sí, sí. ¡Buenas noches y hasta mañana!", "Sim, sim. Boa noite e até amanhã!"],
    ["Lucía", "¡Chao, Pablo! Hasta mañana.", "Tchau, Pablo! Até amanhã."]
  ],
  voc: [
    ["hola", "oi / olá"],
    ["buenos días", "bom dia"],
    ["buenas tardes", "boa tarde"],
    ["buenas noches", "boa noite (ao chegar e ao sair)"],
    ["¿Qué tal?", "Tudo bem? / Como vai?"],
    ["¿Cómo estás?", "Como você está? (informal)"],
    ["¿Cómo está usted?", "Como o(a) senhor(a) está? (formal)"],
    ["bien", "bem"],
    ["muy bien", "muito bem"],
    ["regular", "mais ou menos"],
    ["gracias", "obrigado(a)"],
    ["por favor", "por favor"],
    ["de nada", "de nada"],
    ["adiós", "tchau / adeus"],
    ["hasta luego", "até logo"],
    ["hasta mañana", "até amanhã"],
    ["igualmente", "igualmente"],
    ["cansado / cansada", "cansado / cansada"]
  ],
  gram: {
    pt: "<b>Cumprimentos ao longo do dia</b><br><i>Buenos días</i> (até a hora do almoço, por volta das 14h na Espanha) → <i>buenas tardes</i> (até escurecer) → <i>buenas noches</i> (à noite, tanto para chegar quanto para ir embora).<br><br><b>Tú e usted</b><br><i>Tú</i> = você (amigos, família, colegas). <i>Usted</i> = o senhor / a senhora (pessoas mais velhas, situações formais). Com <i>usted</i>, o verbo vai na 3ª pessoa: <i>¿Cómo <b>está</b> usted?</i> × <i>¿Cómo <b>estás</b> (tú)?</i><hr class='gram-sep'><b>Pronúncia:</b> o <b>h</b> é sempre mudo: <i>hola</i> = “ola”. O <b>ll</b> soa como “lh” suave ou “j” (depende da região): <i>llamo</i>. O <b>j</b> é um “rr” forte, raspado na garganta: <i>Juan</i>.<br><br><b>Pontuação:</b> em espanhol, perguntas e exclamações abrem com sinal invertido: <i>¿Qué tal?</i> <i>¡Hola!</i><br><br><b>Cultura:</b> na Espanha, entre amigos, é comum dar dois beijos no rosto (primeiro na bochecha direita)."
  },
  ex: [
    ["Buenos ___, señor Gómez. (bom dia)", "días", ["días", "tardes", "noches"]],
    ["¿Cómo ___ usted? (formal)", "está", ["está", "estás", "eres"]],
    ["¿Cómo ___ tú? (informal)", "estás", ["estás", "está", "estoy"]],
    ["Muy bien, ___. (obrigado)", "gracias", ["gracias", "de nada", "por favor"]],
    ["¡Hasta ___! (até amanhã)", "mañana", ["mañana", "luego", "noche"]],
    ["Buenas ___. (à noite)", "noches", ["noches", "días", "tardes"]],
    ["— Gracias. — De ___.", "nada", ["nada", "gracias", "bien"]],
    ["Hola, ¿qué ___?", "tal", ["tal", "bien", "como"]],
    ["Estoy un poco ___. (cansado)", "cansado", ["cansado", "casado", "cansando"]],
    ["Gracias, ___. (igualmente)", "igualmente", ["igualmente", "también", "mucho"]]
  ]
},
{
  id: 2, tit: "Me llamo…", pt: "Apresentar-se",
  dlg: [
    ["Profesora", "Hola a todos. Me llamo Carmen. Soy la profesora.", "Olá a todos. Meu nome é Carmen. Sou a professora."],
    ["Profesora", "¿Cómo te llamas?", "Como você se chama?"],
    ["Diego", "Me llamo Diego. Soy de Brasil.", "Meu nome é Diego. Sou do Brasil."],
    ["Profesora", "Encantada, Diego. ¿Y tú?", "Muito prazer, Diego. E você?"],
    ["Ana", "Yo me llamo Ana. Soy estudiante de medicina.", "Eu me chamo Ana. Sou estudante de medicina."],
    ["Diego", "Mucho gusto, Ana.", "Muito prazer, Ana."],
    ["Ana", "Igualmente. ¿Cuál es tu apellido?", "Igualmente. Qual é o seu sobrenome?"],
    ["Diego", "Mi apellido es Santos. ¿Y el tuyo?", "Meu sobrenome é Santos. E o seu?"],
    ["Ana", "Ruiz. Ana Ruiz. ¿Cómo se escribe Santos?", "Ruiz. Ana Ruiz. Como se escreve Santos?"],
    ["Diego", "Ese, a, ene, te, o, ese.", "S, A, N, T, O, S."],
    ["Profesora", "¡Muy bien! Bienvenidos a la clase de español.", "Muito bem! Bem-vindos à aula de espanhol."]
  ],
  voc: [
    ["me llamo", "eu me chamo / meu nome é"],
    ["¿Cómo te llamas?", "Como você se chama?"],
    ["¿Cómo se llama usted?", "Como o(a) senhor(a) se chama?"],
    ["el nombre", "o nome"],
    ["el apellido", "o sobrenome"],
    ["encantado / encantada", "muito prazer"],
    ["mucho gusto", "muito prazer"],
    ["soy", "eu sou"],
    ["eres", "você é"],
    ["es", "ele / ela é; o(a) senhor(a) é"],
    ["el / la estudiante", "o / a estudante"],
    ["el profesor / la profesora", "o professor / a professora"],
    ["bienvenido / bienvenida", "bem-vindo / bem-vinda"],
    ["la clase", "a aula / a turma"],
    ["¿Cómo se escribe?", "Como se escreve?"],
    ["yo / tú / él / ella", "eu / você / ele / ela"],
    ["usted", "o senhor / a senhora"]
  ],
  gram: {
    pt: "<b>Verbo llamarse (chamar-se)</b><br><i>yo <b>me llamo</b> · tú <b>te llamas</b> · él/ella/usted <b>se llama</b> · nosotros <b>nos llamamos</b> · vosotros <b>os llamáis</b> · ellos/ustedes <b>se llaman</b></i><br>O pronome vem <b>antes</b> do verbo: <i>Me llamo Ana</i> (nunca “llamo-me”).<br><br><b>Verbo ser (presente)</b><br><i>yo <b>soy</b> · tú <b>eres</b> · él/ella/usted <b>es</b> · nosotros <b>somos</b> · vosotros <b>sois</b> · ellos/ustedes <b>son</b></i><hr class='gram-sep'><b>Vosotros × ustedes:</b> na Espanha, <i>vosotros</i> = vocês (informal) e <i>ustedes</i> = os senhores (formal). Na América Latina, usa-se só <i>ustedes</i> para tudo.<br><br><b>Alfabeto:</b> a, be, ce, de, e, efe, ge, hache, i, jota, ka, ele, eme, ene, <b>eñe</b>, o, pe, cu, erre, ese, te, u, uve, uve doble, equis, i griega (ye), zeta.<br><br><b>Dica:</b> <i>encantado</i> (se quem fala é homem) e <i>encantada</i> (se é mulher)."
  },
  ex: [
    ["Yo me ___ Diego.", "llamo", ["llamo", "llama", "llamas"]],
    ["¿Cómo te ___?", "llamas", ["llamas", "llamo", "llaman"]],
    ["Ella ___ llama Carmen.", "se", ["se", "te", "me"]],
    ["Yo ___ estudiante.", "soy", ["soy", "es", "eres"]],
    ["Tú ___ de Brasil.", "eres", ["eres", "es", "soy"]],
    ["Nosotros ___ estudiantes.", "somos", ["somos", "sois", "son"]],
    ["Mi ___ es Santos. (sobrenome)", "apellido", ["apellido", "nombre", "apelido"]],
    ["Ana dice: “___.” (muito prazer)", "Encantada", ["Encantada", "Encantado", "Bienvenida"]],
    ["¿Cómo se ___ usted?", "llama", ["llama", "llamas", "llamo"]],
    ["Vosotros ___ de Madrid.", "sois", ["sois", "son", "somos"]]
  ]
},
{
  id: 3, tit: "Tengo veinte años", pt: "Números e idade",
  dlg: [
    ["Marta", "Diego, ¿cuántos años tienes?", "Diego, quantos anos você tem?"],
    ["Diego", "Tengo veintidós años. ¿Y tú?", "Tenho vinte e dois anos. E você?"],
    ["Marta", "Yo tengo diecinueve. Mi hermano tiene quince.", "Eu tenho dezenove. Meu irmão tem quinze."],
    ["Diego", "¿Cuál es tu número de teléfono?", "Qual é o seu número de telefone?"],
    ["Marta", "Es el seis, cuarenta y dos, treinta y uno, ochenta, cero siete.", "É 6-42-31-80-07."],
    ["Diego", "Perdón, ¿más despacio, por favor?", "Desculpe, mais devagar, por favor?"],
    ["Marta", "Seis, cuarenta y dos, treinta y uno, ochenta, cero siete.", "6-42-31-80-07."],
    ["Diego", "Vale, gracias. ¿Y tu correo electrónico?", "Certo, obrigado. E o seu e-mail?"],
    ["Marta", "marta punto ruiz arroba correo punto es.", "marta ponto ruiz arroba correo ponto es."],
    ["Diego", "¡Perfecto! Te escribo esta tarde.", "Perfeito! Te escrevo esta tarde."]
  ],
  voc: [
    ["cero, uno, dos, tres", "zero, um, dois, três"],
    ["cuatro, cinco, seis, siete", "quatro, cinco, seis, sete"],
    ["ocho, nueve, diez", "oito, nove, dez"],
    ["once, doce, trece, catorce, quince", "onze, doze, treze, catorze, quinze"],
    ["dieciséis… diecinueve", "dezesseis… dezenove"],
    ["veinte, veintiuno, veintidós", "vinte, vinte e um, vinte e dois"],
    ["treinta, cuarenta, cincuenta", "trinta, quarenta, cinquenta"],
    ["sesenta, setenta, ochenta, noventa", "sessenta, setenta, oitenta, noventa"],
    ["cien", "cem"],
    ["¿Cuántos años tienes?", "Quantos anos você tem?"],
    ["tener", "ter"],
    ["el número de teléfono", "o número de telefone"],
    ["el correo electrónico", "o e-mail"],
    ["arroba / punto", "arroba / ponto"],
    ["más despacio", "mais devagar"],
    ["vale", "certo / ok (Espanha)"],
    ["perdón", "desculpe / perdão"]
  ],
  gram: {
    pt: "<b>A idade usa o verbo tener</b><br><i>Tengo 20 años</i> (tenho 20 anos) — igual ao português!<br><br><b>Verbo tener (presente)</b><br><i>yo <b>tengo</b> · tú <b>tienes</b> · él/ella/usted <b>tiene</b> · nosotros <b>tenemos</b> · vosotros <b>tenéis</b> · ellos <b>tienen</b></i><hr class='gram-sep'><b>Números</b><br>De 16 a 29 escreve-se tudo junto: <i>dieciséis, veintiuno, veintidós, veintitrés</i>.<br>A partir de 31 usa-se <b>y</b> separado: <i>treinta <b>y</b> uno, cuarenta <b>y</b> cinco</i>.<br><i>Cien</i> = 100 exato; <i>ciento uno</i> = 101.<br><br><b>Atenção, brasileiro:</b> <i>cincuenta</i> (com <b>n</b>, não “cinquenta”) e <i>catorce</i> (sem “z”). O <b>ce/ci</b> e o <b>z</b> na Espanha soam como o “th” do inglês; na América, como “s”.<br><br><b>Dica:</b> <i>vale</i> é a palavra mais usada na Espanha para dizer “ok, combinado”."
  },
  ex: [
    ["Yo ___ veintidós años.", "tengo", ["tengo", "soy", "estoy"]],
    ["¿Cuántos años ___ tú?", "tienes", ["tienes", "tiene", "tengo"]],
    ["Mi hermano ___ quince años.", "tiene", ["tiene", "tienes", "es"]],
    ["50 = ___", "cincuenta", ["cincuenta", "cinquenta", "cinco"]],
    ["14 = ___", "catorce", ["catorce", "cuatorce", "catorze"]],
    ["21 = ___", "veintiuno", ["veintiuno", "veinte y uno", "vintiuno"]],
    ["35 = treinta ___ cinco", "y", ["y", "e", "-"]],
    ["100 = ___", "cien", ["cien", "ciento", "cento"]],
    ["Nosotros ___ treinta años.", "tenemos", ["tenemos", "tenéis", "tienen"]],
    ["Más ___, por favor. (devagar)", "despacio", ["despacio", "rápido", "deprisa"]]
  ]
},
{
  id: 4, tit: "¿De dónde eres?", pt: "Países e nacionalidades",
  dlg: [
    ["Javier", "Hola, soy Javier. ¿De dónde eres?", "Oi, sou Javier. De onde você é?"],
    ["Camila", "Soy brasileña, de São Paulo. ¿Y tú?", "Sou brasileira, de São Paulo. E você?"],
    ["Javier", "Soy español, de Sevilla, pero vivo en Madrid.", "Sou espanhol, de Sevilha, mas moro em Madri."],
    ["Camila", "¡Qué bien! ¿Hablas portugués?", "Que legal! Você fala português?"],
    ["Javier", "Un poco. Mi madre es portuguesa.", "Um pouco. Minha mãe é portuguesa."],
    ["Camila", "Mi compañera de piso es mexicana.", "Minha colega de apartamento é mexicana."],
    ["Javier", "¿Y qué idiomas hablas tú?", "E que idiomas você fala?"],
    ["Camila", "Hablo portugués, inglés y ahora un poco de español.", "Falo português, inglês e agora um pouco de espanhol."],
    ["Javier", "¡Pues hablas muy bien!", "Pois você fala muito bem!"],
    ["Camila", "¡Gracias! Eres muy amable.", "Obrigada! Você é muito gentil."]
  ],
  voc: [
    ["¿De dónde eres?", "De onde você é?"],
    ["Brasil — brasileño / brasileña", "Brasil — brasileiro / brasileira"],
    ["España — español / española", "Espanha — espanhol / espanhola"],
    ["Portugal — portugués / portuguesa", "Portugal — português / portuguesa"],
    ["México — mexicano / mexicana", "México — mexicano / mexicana"],
    ["Argentina — argentino / argentina", "Argentina — argentino / argentina"],
    ["Estados Unidos — estadounidense", "Estados Unidos — americano(a)"],
    ["Francia — francés / francesa", "França — francês / francesa"],
    ["Inglaterra — inglés / inglesa", "Inglaterra — inglês / inglesa"],
    ["vivir", "morar / viver"],
    ["hablar", "falar"],
    ["el idioma / la lengua", "o idioma / a língua"],
    ["un poco", "um pouco"],
    ["el compañero de piso", "o colega de apartamento"],
    ["pero", "mas"],
    ["amable", "gentil / simpático"]
  ],
  gram: {
    pt: "<b>Verbos regulares em -ar (presente)</b><br><i>hablar:</i> habl<b>o</b>, habl<b>as</b>, habl<b>a</b>, habl<b>amos</b>, habl<b>áis</b>, habl<b>an</b><br><b>Em -ir</b> — <i>vivir:</i> viv<b>o</b>, viv<b>es</b>, viv<b>e</b>, viv<b>imos</b>, viv<b>ís</b>, viv<b>en</b><br><br><b>Nacionalidades: masculino e feminino</b><br>Terminadas em <b>-o</b> → <b>-a</b>: <i>brasileño → brasileña</i>.<br>Terminadas em consoante → acrescenta <b>-a</b>: <i>español → española, francés → francesa</i> (perde o acento).<br>Terminadas em <b>-e</b> ou <b>-a</b> não mudam: <i>estadounidense, belga</i>.<hr class='gram-sep'><b>Atenção:</b> nacionalidades e idiomas se escrevem com <b>minúscula</b>: <i>soy brasileño, hablo español</i>.<br><br><b>Ser de:</b> <i>Soy de Brasil</i> (origem). <b>Vivir en:</b> <i>Vivo en Madrid</i> (onde mora).<br><br><b>Brasileiro diz “brasileño”</b> (com ñ), e não “brasilero”."
  },
  ex: [
    ["Camila es ___. (brasileira)", "brasileña", ["brasileña", "brasilera", "brasileiña"]],
    ["Javier es ___. (espanhol)", "español", ["español", "espanhol", "española"]],
    ["Su madre es ___. (portuguesa)", "portuguesa", ["portuguesa", "portugués", "portuguésa"]],
    ["Yo ___ portugués e inglés. (falar)", "hablo", ["hablo", "habla", "hablas"]],
    ["¿Tú ___ en Madrid? (morar)", "vives", ["vives", "vivo", "vive"]],
    ["Nosotros ___ en Brasil.", "vivimos", ["vivimos", "vivemos", "viven"]],
    ["Soy ___ Sevilla.", "de", ["de", "en", "a"]],
    ["Vivo ___ Madrid.", "en", ["en", "de", "a"]],
    ["Ella es ___. (francesa)", "francesa", ["francesa", "francés", "franceza"]],
    ["Ellos ___ español muy bien.", "hablan", ["hablan", "hablamos", "habláis"]]
  ]
},
{
  id: 5, tit: "Mi familia", pt: "A família",
  dlg: [
    ["Elena", "Mira, esta es una foto de mi familia.", "Olha, esta é uma foto da minha família."],
    ["Diego", "¡Qué bonita! ¿Quién es este señor?", "Que bonita! Quem é este senhor?"],
    ["Elena", "Es mi padre, Antonio. Y ella es mi madre, Rosa.", "É meu pai, Antonio. E ela é minha mãe, Rosa."],
    ["Diego", "¿Tienes hermanos?", "Você tem irmãos?"],
    ["Elena", "Sí, tengo un hermano y una hermana. Mis hermanos son mayores.", "Sim, tenho um irmão e uma irmã. Meus irmãos são mais velhos."],
    ["Diego", "¿Y estos niños?", "E estas crianças?"],
    ["Elena", "Son mis sobrinos, los hijos de mi hermana.", "São meus sobrinhos, os filhos da minha irmã."],
    ["Diego", "Yo soy hijo único, pero tengo muchos primos.", "Eu sou filho único, mas tenho muitos primos."],
    ["Elena", "¿Y tus abuelos viven en Brasil?", "E seus avós moram no Brasil?"],
    ["Diego", "Sí, en Salvador, con mis tíos.", "Sim, em Salvador, com meus tios."]
  ],
  voc: [
    ["la familia", "a família"],
    ["el padre / la madre", "o pai / a mãe"],
    ["los padres", "os pais (pai e mãe)"],
    ["el hermano / la hermana", "o irmão / a irmã"],
    ["el hijo / la hija", "o filho / a filha"],
    ["el abuelo / la abuela", "o avô / a avó"],
    ["el tío / la tía", "o tio / a tia"],
    ["el primo / la prima", "o primo / a prima"],
    ["el sobrino / la sobrina", "o sobrinho / a sobrinha"],
    ["el marido / la mujer", "o marido / a esposa"],
    ["el novio / la novia", "o namorado / a namorada"],
    ["hijo único", "filho único"],
    ["mayor / menor", "mais velho / mais novo"],
    ["¿Quién?", "Quem?"],
    ["mira", "olha"],
    ["el niño / la niña", "o menino / a menina; a criança"]
  ],
  gram: {
    pt: "<b>Possessivos (antes do substantivo)</b><br><i><b>mi</b> padre / <b>mis</b> padres</i> — meu(s), minha(s)<br><i><b>tu</b> hermano / <b>tus</b> hermanos</i> — teu(s), seu(s) (de você)<br><i><b>su</b> madre / <b>sus</b> hijos</i> — dele, dela, deles, do(a) senhor(a)<br><i><b>nuestro/a(s)</b></i> — nosso(a)(s) · <i><b>vuestro/a(s)</b></i> — de vocês (Espanha)<br><br>Diferente do português, <b>não se usa artigo</b> antes do possessivo: <i>mi familia</i> (e não “la mi familia”).<hr class='gram-sep'><b>Plural masculino inclui os dois sexos:</b> <i>los padres</i> = pai e mãe; <i>los hermanos</i> = irmãos e irmãs.<br><br><b>Falsos amigos:</b><br><i>novio/novia</i> = namorado(a) (ou noivo/noiva no casamento).<br><i>la mujer</i> = a mulher ou a esposa.<br><br><b>Este / esta / estos / estas</b> = este, esta, estes, estas."
  },
  ex: [
    ["Antonio es ___ padre. (meu)", "mi", ["mi", "mí", "mio"]],
    ["___ hermanos son mayores. (meus)", "Mis", ["Mis", "Mi", "Los mis"]],
    ["¿Cómo se llama ___ madre? (sua, de você)", "tu", ["tu", "tú", "su"]],
    ["Los hijos de mi hermana son mis ___.", "sobrinos", ["sobrinos", "primos", "tíos"]],
    ["La madre de mi padre es mi ___.", "abuela", ["abuela", "tía", "prima"]],
    ["___ casa es grande. (nossa)", "Nuestra", ["Nuestra", "Nuestro", "Nosotra"]],
    ["Tengo un hermano y ___ hermana.", "una", ["una", "un", "la"]],
    ["¿___ es este señor? (quem)", "Quién", ["Quién", "Qué", "Cuál"]],
    ["Elena y su ___ van al cine. (namorado)", "novio", ["novio", "namorado", "marido"]],
    ["___ niños son mis sobrinos. (estas crianças)", "Estos", ["Estos", "Estas", "Esto"]]
  ]
},
{
  id: 6, tit: "¿Qué es esto?", pt: "Objetos e artigos",
  dlg: [
    ["Pablo", "Lucía, ¿qué es esto?", "Lucía, o que é isto?"],
    ["Lucía", "Es un bolígrafo. Y eso es una goma.", "É uma caneta. E isso é uma borracha."],
    ["Pablo", "¿Y las llaves? No encuentro mis llaves.", "E as chaves? Não encontro minhas chaves."],
    ["Lucía", "Están en la mesa, al lado del ordenador.", "Estão na mesa, ao lado do computador."],
    ["Pablo", "¡Ah, sí! ¿Tienes un cuaderno para mí?", "Ah, sim! Você tem um caderno para mim?"],
    ["Lucía", "Sí, toma. Hay dos cuadernos en la mochila.", "Sim, tome. Há dois cadernos na mochila."],
    ["Pablo", "Gracias. ¿Y el móvil? ¿Es tuyo?", "Obrigado. E o celular? É seu?"],
    ["Lucía", "No, es de Marta. El mío es rojo.", "Não, é da Marta. O meu é vermelho."],
    ["Pablo", "Vale. ¡Ya tengo todo para la clase!", "Certo. Já tenho tudo para a aula!"]
  ],
  voc: [
    ["¿Qué es esto?", "O que é isto?"],
    ["el bolígrafo / el boli", "a caneta"],
    ["el lápiz (los lápices)", "o lápis"],
    ["la goma", "a borracha"],
    ["el cuaderno", "o caderno"],
    ["el libro", "o livro"],
    ["la mochila", "a mochila"],
    ["la llave", "a chave"],
    ["el móvil", "o celular (Espanha)"],
    ["el celular", "o celular (América Latina)"],
    ["el ordenador", "o computador (Espanha)"],
    ["la computadora", "o computador (América Latina)"],
    ["la mesa", "a mesa"],
    ["la silla", "a cadeira"],
    ["hay", "há / tem (existe)"],
    ["toma", "tome / pega"]
  ],
  gram: {
    pt: "<b>Artigos</b><br>Definidos: <i><b>el</b> libro · <b>la</b> mesa · <b>los</b> libros · <b>las</b> mesas</i><br>Indefinidos: <i><b>un</b> libro · <b>una</b> mesa · <b>unos</b> libros · <b>unas</b> mesas</i><br><br><b>Plural</b><br>Vogal → <b>+s</b>: <i>libro → libros</i>.<br>Consoante → <b>+es</b>: <i>ordenador → ordenadores, lápiz → lápices</i> (z vira c).<hr class='gram-sep'><b>Gêneros diferentes do português:</b><br><i>el viaje</i> (a viagem), <i>la leche</i> (o leite), <i>el árbol</i> (a árvore), <i>la sal</i> (o sal), <i>el color</i> (a cor), <i>la nariz</i> (o nariz).<br><br><b>Hay</b> (de <i>haber</i>) = existe, há, tem: <i>Hay dos cuadernos</i>. Não varia no plural.<br><br><b>Esto / eso / aquello</b> são neutros: usados quando não sabemos o que é a coisa."
  },
  ex: [
    ["Es ___ bolígrafo.", "un", ["un", "una", "uno"]],
    ["Las llaves están en ___ mesa.", "la", ["la", "el", "los"]],
    ["Tengo dos ___. (lápis)", "lápices", ["lápices", "lápizes", "lápiz"]],
    ["___ dos cuadernos en la mochila. (há)", "Hay", ["Hay", "Están", "Tiene"]],
    ["Me gusta ___ leche fría. (o leite)", "la", ["la", "el", "lo"]],
    ["Es un ___ largo. (viagem)", "viaje", ["viaje", "viaja", "viagem"]],
    ["En España se dice “el ___” para computador.", "ordenador", ["ordenador", "computador", "celular"]],
    ["¿Qué es ___? (isto)", "esto", ["esto", "este", "esta"]],
    ["Hay ___ sillas en la clase. (umas)", "unas", ["unas", "unos", "una"]],
    ["Los ___ son nuevos. (computadores)", "ordenadores", ["ordenadores", "ordenadors", "ordenadoris"]]
  ]
},
{
  id: 7, tit: "Los colores", pt: "Cores e adjetivos",
  dlg: [
    ["Dependienta", "Hola, ¿qué buscas?", "Olá, o que você procura?"],
    ["Ana", "Busco una camiseta. ¿La tienen en azul?", "Procuro uma camiseta. Vocês têm em azul?"],
    ["Dependienta", "Sí, en azul, en blanco y en rojo.", "Sim, em azul, em branco e em vermelho."],
    ["Ana", "Me gusta la azul. Es muy bonita.", "Gosto da azul. É muito bonita."],
    ["Dependienta", "¿Y unos pantalones negros?", "E uma calça preta?"],
    ["Ana", "No, gracias. Los negros son muy serios.", "Não, obrigada. As pretas são muito sérias."],
    ["Dependienta", "Tenemos unos amarillos muy alegres.", "Temos umas amarelas muito alegres."],
    ["Ana", "¡Ay, no! Son demasiado llamativos.", "Ai, não! São chamativas demais."],
    ["Dependienta", "Entonces, solo la camiseta azul, ¿no?", "Então, só a camiseta azul, certo?"],
    ["Ana", "Sí, perfecto. Es para mi hermano, que es alto y delgado.", "Sim, perfeito. É para o meu irmão, que é alto e magro."]
  ],
  voc: [
    ["rojo / roja", "vermelho(a)"],
    ["azul", "azul"],
    ["verde", "verde"],
    ["amarillo / amarilla", "amarelo(a)"],
    ["blanco / blanca", "branco(a)"],
    ["negro / negra", "preto(a)"],
    ["gris", "cinza"],
    ["marrón", "marrom"],
    ["naranja", "laranja"],
    ["rosa", "rosa"],
    ["bonito / bonita", "bonito(a)"],
    ["feo / fea", "feio(a)"],
    ["alto / bajo", "alto / baixo"],
    ["delgado / gordo", "magro / gordo"],
    ["grande / pequeño", "grande / pequeno"],
    ["demasiado", "demais / muito"],
    ["buscar", "procurar"]
  ],
  gram: {
    pt: "<b>Concordância dos adjetivos</b><br>O adjetivo concorda em gênero e número com o substantivo e normalmente vem <b>depois</b> dele:<br><i>el coche roj<b>o</b> · la casa roj<b>a</b> · los coches roj<b>os</b> · las casas roj<b>as</b></i><br><br>Adjetivos terminados em <b>-e</b> ou consoante não mudam no feminino: <i>un chico alegre / una chica alegre</i>; <i>un coche azul / una casa azul</i>.<br>Plural: <i>azul → azul<b>es</b>, gris → gris<b>es</b>, marrón → marron<b>es</b></i>.<hr class='gram-sep'><b>Cores de frutas e flores</b> (<i>naranja, rosa, violeta</i>) costumam não variar: <i>camisetas naranja</i>.<br><br><b>Falso amigo:</b> <i>pantalones</i> (plural) = calça. <i>Unos pantalones</i> = uma calça.<br><br><b>Ser + adjetivo</b> descreve características: <i>Mi hermano es alto</i>."
  },
  ex: [
    ["Una camiseta ___. (vermelha)", "roja", ["roja", "rojo", "vermella"]],
    ["Unos pantalones ___. (pretos)", "negros", ["negros", "pretos", "negras"]],
    ["Dos coches ___. (azuis)", "azules", ["azules", "azuls", "azul"]],
    ["Una casa ___. (branca)", "blanca", ["blanca", "branca", "blanco"]],
    ["Mi hermano es alto y ___. (magro)", "delgado", ["delgado", "magro", "delgada"]],
    ["Las flores son ___. (amarelas)", "amarillas", ["amarillas", "amarillos", "amarelas"]],
    ["Un gato ___. (cinza)", "gris", ["gris", "cinza", "grisa"]],
    ["Son ___ llamativos. (demais)", "demasiado", ["demasiado", "demás", "mucho"]],
    ["___ una camiseta. (procuro)", "Busco", ["Busco", "Procuro", "Buscan"]],
    ["Una chica ___. (alegre)", "alegre", ["alegre", "alegra", "alegrita"]]
  ]
},
{
  id: 8, tit: "¿Qué hora es?", pt: "As horas",
  dlg: [
    ["Diego", "Perdona, ¿qué hora es?", "Com licença, que horas são?"],
    ["Señora", "Son las diez y cuarto.", "São dez e quinze."],
    ["Diego", "¡Uf! Mi clase empieza a las diez y media.", "Ufa! Minha aula começa às dez e meia."],
    ["Señora", "Tienes tiempo. ¿A qué hora termina?", "Você tem tempo. A que horas termina?"],
    ["Diego", "A la una menos cuarto.", "Quinze para uma."],
    ["Señora", "¿Y después comes en casa?", "E depois você almoça em casa?"],
    ["Diego", "Sí, en España se come tarde, a las dos o las tres.", "Sim, na Espanha se almoça tarde, às duas ou três."],
    ["Señora", "Y se cena a las nueve o a las diez de la noche.", "E se janta às nove ou dez da noite."],
    ["Diego", "¡Es muy diferente de Brasil! Gracias y adiós.", "É muito diferente do Brasil! Obrigado e tchau."]
  ],
  voc: [
    ["¿Qué hora es?", "Que horas são?"],
    ["Es la una.", "É uma hora."],
    ["Son las dos.", "São duas horas."],
    ["y cuarto", "e quinze"],
    ["y media", "e meia"],
    ["menos cuarto", "quinze para…"],
    ["en punto", "em ponto"],
    ["¿A qué hora…?", "A que horas…?"],
    ["de la mañana", "da manhã"],
    ["de la tarde", "da tarde"],
    ["de la noche", "da noite"],
    ["el mediodía / la medianoche", "o meio-dia / a meia-noite"],
    ["empezar", "começar"],
    ["terminar", "terminar"],
    ["comer", "almoçar / comer"],
    ["cenar", "jantar"],
    ["perdona", "desculpa / com licença (informal)"]
  ],
  gram: {
    pt: "<b>Dizer as horas</b><br><i><b>Es</b> la una</i> (singular só para 1h) · <i><b>Son</b> las dos, las tres…</i><br>Minutos depois da hora: <b>y</b>: <i>las tres y diez</i> (3h10), <i>y cuarto</i> (3h15), <i>y media</i> (3h30).<br>Minutos antes da hora: <b>menos</b>: <i>las cuatro menos veinte</i> (3h40), <i>menos cuarto</i> (3h45).<br><br><b>A que horas?</b> → <i><b>A las</b> diez</i> / <i><b>A la</b> una</i>.<hr class='gram-sep'><b>Verbo empezar (e → ie)</b><br><i>empiezo, empiezas, empieza, empezamos, empezáis, empiezan</i>. O <b>ie</b> aparece nas formas tônicas (não em nosotros/vosotros).<br><br><b>Cultura:</b> na Espanha, <i>comer</i> é o almoço (14h–15h) e <i>cenar</i> é o jantar (21h–22h). A “mañana” vai até a hora do almoço."
  },
  ex: [
    ["3h00 → Son ___ tres.", "las", ["las", "la", "a las"]],
    ["1h00 → ___ la una.", "Es", ["Es", "Son", "Está"]],
    ["4h15 → Son las cuatro y ___.", "cuarto", ["cuarto", "quince", "media"]],
    ["7h30 → Son las siete y ___.", "media", ["media", "meia", "medio"]],
    ["5h45 → Son las seis ___ cuarto.", "menos", ["menos", "y", "para"]],
    ["La clase empieza ___ diez.", "a las", ["a las", "las", "en las"]],
    ["La película ___ a las nueve. (começa)", "empieza", ["empieza", "empeza", "empiezan"]],
    ["Nosotros ___ a las ocho. (começamos)", "empezamos", ["empezamos", "empiezamos", "empezáis"]],
    ["En España se ___ a las diez de la noche. (janta)", "cena", ["cena", "come", "janta"]],
    ["Son las doce en ___. (em ponto)", "punto", ["punto", "ponto", "hora"]]
  ]
},
{
  id: 9, tit: "Mi día", pt: "A rotina",
  dlg: [
    ["Marta", "Pablo, ¿cómo es un día normal para ti?", "Pablo, como é um dia normal para você?"],
    ["Pablo", "Me levanto a las siete y me ducho.", "Eu me levanto às sete e tomo banho."],
    ["Marta", "¿Desayunas en casa?", "Você toma café da manhã em casa?"],
    ["Pablo", "No, desayuno un café con tostadas en el bar.", "Não, tomo um café com torradas no bar."],
    ["Marta", "¿Y a qué hora sales de casa?", "E a que horas você sai de casa?"],
    ["Pablo", "A las ocho. Trabajo de nueve a seis.", "Às oito. Trabalho das nove às seis."],
    ["Marta", "¿Y por la tarde?", "E à tarde?"],
    ["Pablo", "Vuelvo a casa, hago deporte y ceno con mi novia.", "Volto para casa, faço esporte e janto com minha namorada."],
    ["Marta", "¿A qué hora te acuestas?", "A que horas você vai dormir?"],
    ["Pablo", "Normalmente me acuesto a las doce. ¡Soy muy nocturno!", "Normalmente me deito à meia-noite. Sou muito noturno!"]
  ],
  voc: [
    ["levantarse", "levantar-se"],
    ["ducharse", "tomar banho (de chuveiro)"],
    ["vestirse", "vestir-se"],
    ["desayunar", "tomar café da manhã"],
    ["el desayuno", "o café da manhã"],
    ["salir de casa", "sair de casa"],
    ["trabajar", "trabalhar"],
    ["volver", "voltar"],
    ["hacer deporte", "fazer esporte / exercício"],
    ["acostarse", "deitar-se / ir para a cama"],
    ["despertarse", "acordar"],
    ["las tostadas", "as torradas"],
    ["normalmente", "normalmente"],
    ["por la mañana / por la tarde", "de manhã / à tarde"],
    ["de… a…", "das… às…"],
    ["después", "depois"]
  ],
  gram: {
    pt: "<b>Verbos reflexivos</b><br>O pronome vem antes do verbo conjugado:<br><i>yo <b>me</b> levanto · tú <b>te</b> levantas · él <b>se</b> levanta · nosotros <b>nos</b> levantamos · vosotros <b>os</b> levantáis · ellos <b>se</b> levantan</i><br>No infinitivo, ele vai colado no final: <i>levantar<b>se</b>, ducharse</i>.<br><br><b>Mudança na raiz (o → ue)</b><br><i>volver:</i> v<b>ue</b>lvo, v<b>ue</b>lves, v<b>ue</b>lve, volvemos, volvéis, v<b>ue</b>lven<br><i>acostarse:</i> me ac<b>ue</b>sto, te ac<b>ue</b>stas…<br><b>(e → ie):</b> <i>despertarse → me desp<b>ie</b>rto</i> · <b>(e → i):</b> <i>vestirse → me v<b>i</b>sto</i><hr class='gram-sep'><b>Irregulares na 1ª pessoa:</b> <i>hacer → <b>hago</b></i>, <i>salir → <b>salgo</b></i>.<br><br><b>Atenção:</b> “tomar banho” no chuveiro é <i>ducharse</i>; <i>bañarse</i> é na banheira, no mar ou na piscina."
  },
  ex: [
    ["Yo ___ levanto a las siete.", "me", ["me", "te", "se"]],
    ["¿A qué hora ___ duchas tú?", "te", ["te", "me", "se"]],
    ["Ella se ___ a las doce. (deita-se)", "acuesta", ["acuesta", "acosta", "acuestas"]],
    ["Yo ___ a casa a las seis. (volto)", "vuelvo", ["vuelvo", "volvo", "vuelve"]],
    ["Nosotros ___ a casa tarde. (voltamos)", "volvemos", ["volvemos", "vuelvemos", "volvimos"]],
    ["Yo ___ deporte por la tarde.", "hago", ["hago", "hazo", "hace"]],
    ["Yo ___ de casa a las ocho.", "salgo", ["salgo", "salo", "sale"]],
    ["Me ___ a las siete. (acordo)", "despierto", ["despierto", "desperto", "despertó"]],
    ["Pablo ___ en el bar. (toma café da manhã)", "desayuna", ["desayuna", "almuerza", "cena"]],
    ["Trabajo ___ nueve a seis.", "de", ["de", "das", "desde la"]]
  ]
},
{
  id: 10, tit: "Me gusta la música", pt: "Gostos e preferências",
  dlg: [
    ["Elena", "Diego, ¿qué te gusta hacer los fines de semana?", "Diego, o que você gosta de fazer nos fins de semana?"],
    ["Diego", "Me gusta mucho la música. Toco la guitarra.", "Gosto muito de música. Toco violão."],
    ["Elena", "¡Qué guay! ¿Te gusta el flamenco?", "Que legal! Você gosta de flamenco?"],
    ["Diego", "Sí, me encanta. ¿Y a ti?", "Sim, adoro. E você?"],
    ["Elena", "A mí no me gusta mucho. Prefiero el pop.", "Eu não gosto muito. Prefiro pop."],
    ["Diego", "¿Te gustan los deportes?", "Você gosta de esportes?"],
    ["Elena", "Sí, me gustan el tenis y la natación.", "Sim, gosto de tênis e natação."],
    ["Diego", "A mí también. Pero odio correr.", "Eu também. Mas odeio correr."],
    ["Elena", "¡A mí tampoco me gusta correr!", "Eu também não gosto de correr!"],
    ["Diego", "Entonces, ¿jugamos al tenis el sábado?", "Então, jogamos tênis no sábado?"]
  ],
  voc: [
    ["me gusta", "eu gosto (de algo singular)"],
    ["me gustan", "eu gosto (de coisas no plural)"],
    ["me encanta", "eu adoro / amo"],
    ["preferir", "preferir"],
    ["odiar", "odiar"],
    ["a mí también", "eu também"],
    ["a mí tampoco", "eu também não"],
    ["a mí sí / a mí no", "eu sim / eu não"],
    ["tocar la guitarra", "tocar violão"],
    ["jugar al tenis / al fútbol", "jogar tênis / futebol"],
    ["la natación", "a natação"],
    ["correr", "correr"],
    ["leer", "ler"],
    ["bailar", "dançar"],
    ["el fin de semana", "o fim de semana"],
    ["¡Qué guay!", "Que legal! (Espanha)"]
  ],
  gram: {
    pt: "<b>O verbo gustar funciona “ao contrário”</b><br>A coisa de que gostamos é o sujeito; a pessoa vem com pronome:<br><i><b>Me</b> gusta la música</i> (a música me agrada).<br>Coisa no singular ou verbo → <b>gusta</b>: <i>Me gusta bailar.</i><br>Coisa no plural → <b>gustan</b>: <i>Me gustan los deportes.</i><br><br><b>Pronomes:</b> <i>(a mí) me · (a ti) te · (a él/ella/usted) le · (a nosotros) nos · (a vosotros) os · (a ellos) les</i><br>Não se usa “de”: <i>Me gusta el tenis</i> (nunca “me gusta de tenis”).<hr class='gram-sep'><b>Concordar e discordar</b><br>Frase afirmativa: <i>A mí también</i> (concordo) / <i>A mí no</i> (discordo).<br>Frase negativa: <i>A mí tampoco</i> (concordo) / <i>A mí sí</i> (discordo).<br><br><b>Jugar × tocar:</b> <i>jugar</i> = jogar (esporte, jogo); <i>tocar</i> = tocar (instrumento). <i>Jugar <b>al</b> fútbol</i>."
  },
  ex: [
    ["Me ___ la música.", "gusta", ["gusta", "gustan", "gusto"]],
    ["Me ___ los deportes.", "gustan", ["gustan", "gusta", "gustas"]],
    ["¿___ gusta el flamenco? (a você)", "Te", ["Te", "Tú", "Le"]],
    ["A ella ___ gusta bailar.", "le", ["le", "se", "la"]],
    ["— No me gusta correr. — A mí ___.", "tampoco", ["tampoco", "también", "sí"]],
    ["— Me gusta el pop. — A mí ___.", "también", ["también", "tampoco", "no también"]],
    ["Diego ___ la guitarra.", "toca", ["toca", "juega", "hace"]],
    ["Jugamos ___ tenis el sábado.", "al", ["al", "el", "de"]],
    ["Me gusta ___ música. (sem “de”)", "la", ["la", "de la", "de"]],
    ["A nosotros ___ encanta viajar.", "nos", ["nos", "les", "os"]]
  ]
}
);
