// Evans Languages — RAQUEL: tutora de francês, inglês e espanhol com IA dentro do celular (Gemma 3n E2B int4), só para A1 e A2.
// O modelo é baixado uma vez e depois funciona sem internet. Nada sai do aparelho.
// A IA só ocupa a RAM enquanto o chat está aberto: Raquel.carregar() ao abrir, Raquel.descarregar() ao fechar.
// Made by Evangelista PS
(() => {
"use strict";
const cap = window.Capacitor;
const P = cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins && cap.Plugins.Raquel;
const CFG = (window.EF_CONFIG && window.EF_CONFIG.raquel) || {};
const MAX_LICAO = CFG.ateLicao || 40;          // A1 = 1–20, A2 = 21–40
const ARQ = CFG.arquivo || "gemma3-1b-it-int4.task";
const URLS = CFG.partes || (CFG.modeloUrl ? [CFG.modeloUrl] : []);
const TOTAL = CFG.bytes || 0;
const TAM_MB = TOTAL ? Math.round(TOTAL / 1048576) : (CFG.tamanhoMB || 530);
// "6 GB" no anúncio do celular aparece como ~5,5 GB para o app
const CURSO = window.EVANS_CURSO || "fr";   // francês, inglês ou espanhol (idioma.js)
const RAM_OK = (CFG.ramMinGB || 3.3) * 1024 ** 3, RAM_BLOQ = (CFG.ramBloqGB || 2.8) * 1024 ** 3;
// RAM LIVRE mínima na hora de abrir o modelo (o app avisa em vez de travar)
const RAM_LIVRE_MB = CFG.ramLivreMinMB || 1800;

// ---------- erros clássicos de quem fala português/espanhol ----------
// Conferidos à mão: quando a frase do aluno tem um destes padrões, a correção vai pronta
// para a RAQUEL, e ela só explica. Assim o modelo pequeno não inventa a regra.
const ERROS = [
  [/\b(suis|es|est|sommes|êtes|sont) (\d+|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|vingt|trente|quarante|cinquante) ans?\b/i,
    "Idade usa o verbo avoir (ter): « J'ai 20 ans », nunca « je suis 20 ans ».", "La edad usa el verbo avoir (tener): « J'ai 20 ans », nunca « je suis 20 ans »."],
  [/\b(suis|es|est|sommes|êtes|sont) (faim|soif|froid|chaud|peur|sommeil|raison|tort)\b/i,
    "Fome, sede, frio, calor, medo, sono: em francês se usa avoir. « J'ai faim », « J'ai froid ».", "Hambre, sed, frío, calor, miedo, sueño: en francés se usa avoir. « J'ai faim », « J'ai froid »."],
  [/\bje (a|e|é|è|i|o|u|y|habite|habille|h[aeiou]\w*)\w*/i,
    "Antes de vogal ou h mudo, « je » vira « j' »: « j'aime », « j'habite », « j'ai ».", "Delante de vocal o h muda, « je » se vuelve « j' »: « j'aime », « j'habite », « j'ai »."],
  [/\b(le|la) (a|e|é|è|ê|i|o|u)\w*/i,
    "Antes de vogal, « le » e « la » viram « l' »: « l'ami », « l'école ».", "Delante de vocal, « le » y « la » se vuelven « l' »: « l'ami », « l'école »."],
  [/\bde le\b/i, "« de + le » vira « du »: « le livre du professeur ».", "« de + le » se vuelve « du »: « le livre du professeur »."],
  [/\bde les\b/i, "« de + les » vira « des ».", "« de + les » se vuelve « des »."],
  [/\bà le\b/i, "« à + le » vira « au »: « Je vais au cinéma ».", "« à + le » se vuelve « au »: « Je vais au cinéma »."],
  [/\bà les\b/i, "« à + les » vira « aux »: « aux États-Unis ».", "« à + les » se vuelve « aux »: « aux États-Unis »."],
  [/\b(à|a) (la )?(france|espagne|italie|allemagne|angleterre|belgique|suisse|argentine|colombie|chine)\b/i,
    "País feminino (termina em -e) usa « en »: « en France », « en Espagne ».", "País femenino (termina en -e) usa « en »: « en France », « en Espagne »."],
  [/\ben (brésil|portugal|canada|japon|mexique|chili|pérou|maroc|sénégal)\b/i,
    "País masculino usa « au »: « au Brésil », « au Portugal ».", "País masculino usa « au »: « au Brésil », « au Portugal »."],
  [/\bma (a|e|é|è|i|o|u)\w*/i,
    "Antes de vogal se usa « mon », mesmo com palavra feminina: « mon amie », « mon école ».", "Delante de vocal se usa « mon », aunque la palabra sea femenina: « mon amie », « mon école »."],
  [/\bta (a|e|é|è|i|o|u)\w*/i, "Antes de vogal se usa « ton »: « ton amie ».", "Delante de vocal se usa « ton »: « ton amie »."],
  [/\bsa (a|e|é|è|i|o|u)\w*/i, "Antes de vogal se usa « son »: « son amie ».", "Delante de vocal se usa « son »: « son amie »."],
  [/\bj'ai (allé|venu|arrivé|parti|sorti|entré|né|mort|resté|tombé|monté|descendu|rentré|retourné|devenu)e?s?\b/i,
    "Verbos de movimento (aller, venir, partir, arriver…) usam être no passé composé: « je suis allé(e) ».", "Los verbos de movimiento (aller, venir, partir, arriver…) usan être en el passé composé: « je suis allé(e) »."],
  [/\b(je suis|tu es|il est|elle est|nous sommes|vous êtes) (eu|fait|mangé|vu|parlé|bu|pris|lu|écrit|dit|acheté|regardé|fini|dormi)\b/i,
    "Este verbo usa avoir no passé composé: « j'ai mangé », « j'ai vu ».", "Este verbo usa avoir en el passé composé: « j'ai mangé », « j'ai vu »."],
  [/\bun (personne|table|maison|voiture|chose|famille|semaine|fois|ville|rue|chambre|pomme|fleur)\b/i,
    "Esta palavra é feminina em francês: use « une » (« une maison », « une personne »).", "Esta palabra es femenina en francés: usa « une » (« une maison », « une personne »)."],
  [/\bune (jour|livre|problème|travail|pays|lait|nez|lit|mois|voyage|fromage|sourire)\b/i,
    "Esta palavra é masculina em francês: use « un » (« un jour », « un problème »).", "Esta palabra es masculina en francés: usa « un » (« un jour », « un problème »)."],
  [/\btrès beaucoup\b/i, "« Beaucoup » já quer dizer « muito »: diga só « merci beaucoup », nunca « très beaucoup ».", "« Beaucoup » ya significa « mucho »: di solo « merci beaucoup », nunca « très beaucoup »."],
  [/\bplus bon(ne)?s?\b/i, "O comparativo de « bon » é « meilleur »: « C'est meilleur ».", "El comparativo de « bon » es « meilleur »: « C'est meilleur »."],
  [/\bje (ne )?(\w+) pas pas\b/i, "A negação usa « ne … pas » uma vez só: « Je ne parle pas ».", "La negación usa « ne … pas » una sola vez: « Je ne parle pas »."],
  [/\bje m'appelle est\b/i, "Diga só « Je m'appelle Ana ». « Est » sobra.", "Di solo « Je m'appelle Ana ». « Est » sobra."],
  [/\bil y a (\w+ )?(ans|jours|mois) que je (suis|habite)\b/i, "Para « faz X anos que », o mais natural é « J'habite ici depuis 3 ans ».", "Para « hace X años que », lo más natural es « J'habite ici depuis 3 ans »."]
];
// \b do JavaScript não entende letras acentuadas (à, é…): troca por uma fronteira que entende
const B = "(?:(?<![\\p{L}\\d])(?=[\\p{L}\\d])|(?<=[\\p{L}\\d])(?![\\p{L}\\d]))";
// erros clássicos de quem fala português/espanhol aprendendo inglês
const ERROS_EN = [
  [/\b(i|you|he|she|we|they|my \w+) (have|has) (\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)( \w+)? years\b/i,
    "Idade usa o verbo to be: « I am 20 years old » (ou só « I'm 20 »), nunca « I have 20 years ».", "La edad usa el verbo to be: « I am 20 years old » (o solo « I'm 20 »), nunca « I have 20 years »."],
  [/\b(i|you|we|they|he|she) (have|has) (hungry|thirsty|cold|hot|sleepy|afraid|fear|hunger|thirst)\b/i,
    "Fome, sede, frio, calor, sono e medo usam to be: « I am hungry », « I'm cold », « I'm afraid ».", "Hambre, sed, frío, calor, sueño y miedo usan to be: « I am hungry », « I'm cold », « I'm afraid »."],
  [/\b(i|you|we|they) (am |is |are )?agree\b/i, "« Agree » já é verbo: diga « I agree », nunca « I am agree ».", "« Agree » ya es verbo: di « I agree », nunca « I am agree »."],
  [/\b(i is|i are|you is|we is|they is|he are|she are|it are|he am|she am)\b/i,
    "Verbo to be: « I am », « you/we/they are », « he/she/it is ».", "Verbo to be: « I am », « you/we/they are », « he/she/it is »."],
  [/^\s*(he|she|it|my (mother|father|friend|brother|sister)) (have|do|go|like|want|work|live|need|speak|play|study|watch)\b/i,
    "Com he/she/it, o verbo do presente ganha -s: « she likes », « he works », « it goes », « she has ».", "Con he/she/it, el verbo en presente lleva -s: « she likes », « he works », « it goes », « she has »."],
  [/\b(he|she|it) don't\b|\b(i|you|we|they) doesn't\b/i,
    "« He/she/it » usam « doesn't »; « I/you/we/they » usam « don't ».", "« He/she/it » usan « doesn't »; « I/you/we/they » usan « don't »."],
  [/\b(doesn't|didn't|does not|did not|does \w+|did \w+) (likes|wants|goes|has|works|lives|needs|went|wanted|liked|worked|lived|needed|saw|ate|came|bought|took|made|was|did)\b/i,
    "Depois de do/does/did (e don't/doesn't/didn't), o verbo fica na forma básica: « Did you go? », « She doesn't like ».", "Después de do/does/did (y don't/doesn't/didn't), el verbo va en la forma básica: « Did you go? », « She doesn't like »."],
  [/\bpeople (is|was|has)\b/i, "« People » é plural: « people are », « people have ».", "« People » es plural: « people are », « people have »."],
  [/\bthere (have|has|had)\b/i, "Para dizer que algo existe (“tem”), use « there is / there are », nunca « there have ».", "Para decir que algo existe (“hay”), usa « there is / there are », nunca « there have »."],
  [/\bmore (good|bad|big|small|easy|fast|cheap|old|young|tall|short|long|happy|hot|cold)\b|\bmost (good|bad|big|small|easy|fast|cheap)\b/i,
    "Adjetivos curtos ganham -er/-est: « bigger », « the cheapest ». E « good » vira « better / the best ».", "Los adjetivos cortos llevan -er/-est: « bigger », « the cheapest ». Y « good » pasa a « better / the best »."],
  [/\bexplain me\b/i, "Diga « explain it to me » ou « can you explain this? », não « explain me ».", "Di « explain it to me » o « can you explain this? », no « explain me »."],
  [/\bdepends? of\b/i, "O certo é « depend on »: « It depends on the weather ».", "Lo correcto es « depend on »: « It depends on the weather »."],
  [/\bmake (a |an |some )?questions?\b/i, "Pergunta se “faz” com ask: « ask a question », não « make a question ».", "Una pregunta se “hace” con ask: « ask a question », no « make a question »."],
  [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday|the weekend)s?\b/i,
    "Dias da semana usam « on »: « on Monday ». E fim de semana: « on/at the weekend ».", "Los días de la semana usan « on »: « on Monday ». Y fin de semana: « on/at the weekend »."],
  [/\bin (the )?night\b/i, "Para “à noite” se diz « at night ».", "Para “por la noche” se dice « at night »."],
  [/\b(informations|advices|furnitures|homeworks|an information|an advice|a furniture|a homework)\b/i,
    "« Information », « advice », « furniture » e « homework » não têm plural nem « a/an »: « some information », « a piece of advice ».", "« Information », « advice », « furniture » y « homework » no tienen plural ni « a/an »: « some information », « a piece of advice »."],
  [/\ba (apple|orange|hour|honest|egg|idea|umbrella|elephant|english|interesting|old|uncle|answer|email|island|actor|engineer)\b/i,
    "Antes de som de vogal se usa « an »: « an apple », « an hour », « an idea ».", "Delante de sonido vocálico se usa « an »: « an apple », « an hour », « an idea »."],
  [/\ban (university|uniform|european|house|book|car|dog|cat|one|useful|year|user)\b/i,
    "« An » só vai antes de SOM de vogal: « a university », « a house », « a year ».", "« An » solo va delante de SONIDO vocálico: « a university », « a house », « a year »."],
  [/\bsince (\d+|two|three|four|five|six|ten|many|a few) (years|months|days|weeks|hours)\b/i,
    "Para duração use « for »: « for 3 years ». « Since » é para o ponto de início: « since 2020 ».", "Para la duración usa « for »: « for 3 years ». « Since » es para el punto de inicio: « since 2020 »."],
  [/\b(i|you|we|they|he|she) (have|has) (seen|been|done|gone|eaten|bought|met|visited)\b.*\b(yesterday|last (week|year|month|night)|ago)\b/i,
    "Com tempo já terminado (yesterday, last week, ago) use o passado simples: « I saw him yesterday ».", "Con un tiempo ya terminado (yesterday, last week, ago) usa el pasado simple: « I saw him yesterday »."],
  [/\b(i|he|she) (am|is) born\b|\b(i'm|he's|she's) born\b/i, "Nascer vai no passado: « I was born in 2000 ».", "Nacer va en pasado: « I was born in 2000 »."],
  [/\bit's (\d+|ten|twenty) (years|months|days) that\b/i, "Para “faz X anos que”, use: « I have lived here for 10 years ».", "Para “hace X años que”, usa: « I have lived here for 10 years »."]
];
// erros clássicos de quem fala português aprendendo espanhol
const ERROS_ES = [
  [/\b(estoy|está|estás|estamos|están) (embarazado|embarazada)\b/i,
    "Falso amigo! « Embarazada » significa grávida. Para vergonha, diga « estoy avergonzado/a » ou « me da vergüenza ».", "¡Falso amigo! « Embarazada » significa grávida. Para vergüenza, di « estoy avergonzado/a »."],
  [/\bme gusta(n)? de\b/i,
    "Com gustar não se usa “de”: « Me gusta el fútbol », « Me gusta bailar ».", "Con gustar no se usa “de”: « Me gusta el fútbol »."],
  [/\bme gusta (los|las|unos|unas) \w+s\b/i,
    "Com coisas no plural, o verbo vai no plural: « Me gustan los deportes ».", "Con cosas en plural, el verbo va en plural: « Me gustan los deportes »."],
  [/\b(voy|vas|va|vamos|vais|van) (estudiar|trabajar|comer|hacer|ver|viajar|salir|ir|comprar|hablar|llamar|visitar|vivir|jugar|leer|escribir)\b/i,
    "Futuro com ir precisa de “a”: « Voy a estudiar » (nunca « voy estudiar »).", "El futuro con ir necesita “a”: « Voy a estudiar »."],
  [/\b(habían|hubieron|habrán) (muchos|muchas|dos|tres|problemas|personas|gente)\b/i,
    "Haver (existir) fica sempre no singular: « Había muchas personas », « Hubo problemas ».", "Haber (existir) va siempre en singular: « Había muchas personas »."],
  [/\b(la|una) (viaje|mensaje|paisaje|lenguaje|garaje)\b/i,
    "Palavras em -aje são masculinas em espanhol: « el viaje », « el mensaje ».", "Las palabras en -aje son masculinas: « el viaje », « el mensaje »."],
  [/\b(el|un) (leche|sal|nariz|sangre)\b/i,
    "Gênero diferente do português: « la leche », « la sal », « la nariz », « la sangre ».", "Género distinto del portugués: « la leche », « la sal »."],
  [/\b(la|una) (árbol|arbol|color|dolor|puente)\b/i,
    "Gênero diferente do português: « el árbol », « el color », « el dolor », « el puente ».", "Género distinto del portugués: « el árbol », « el color »."],
  [/\b(cuando|si) (llegaré|tendré|podré|haré|iré|estaré|seré|vendré|llegarás|tendrás|podrás)\b/i,
    "Depois de « cuando » use o subjuntivo e depois de « si », o presente: « cuando llegue », « si puedo ». O futuro do subjuntivo do português não existe no espanhol atual.", "Tras « cuando » usa subjuntivo y tras « si », presente: « cuando llegue », « si puedo »."],
  [/\bmuy (calor|frío|frio|hambre|sed|sueño|miedo|dinero|gente|trabajo)\b/i,
    "Antes de substantivo use « mucho/mucha »: « hace mucho calor », « tengo mucha hambre ».", "Delante de sustantivo usa « mucho/mucha »: « hace mucho calor »."],
  [/\b(me|te|se|nos) fiqu\w*|\bfic(o|ou|ar|amos)\b/i,
    "“Ficar” não existe em espanhol: use « quedarse » (permanecer: « me quedo en casa ») ou « ponerse » (emoção: « me puse contento »).", "“Ficar” no existe en español: usa « quedarse » o « ponerse »."],
  [/\b(lo|el) (mio|mía|mia|tuyo|suyo)\b.*\b(casa|familia)\b|\bla mi\b|\bel mi\b|\blos mis\b/i,
    "Antes do substantivo, o possessivo não leva artigo: « mi casa », « mis padres » (nunca « la mi casa »).", "Delante del sustantivo, el posesivo va sin artículo: « mi casa »."]
];
const LISTA_ERROS = CURSO === "en" ? ERROS_EN : CURSO === "es" ? ERROS_ES : ERROS;
LISTA_ERROS.forEach(e => { e[0] = new RegExp(e[0].source.replace(/\\b/g, B), "iu"); });
const conferir = (frase, lang) => LISTA_ERROS.filter(
e => e[0].test(frase)).map(e => lang === "es" ? e[2] : e[1]).slice(0, 2);

const limpar = h => String(h || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\n{2,}/g, "\n").trim();

// ---------- o texto que vai para o modelo ----------
// Modelo pequeno: instruções curtas, idioma pedido no começo e no fim, e um exemplo do formato.
const MODOS = {
  explicar: {
    pt: ["Explique a regra desta lição de outro jeito, com palavras simples, e dê 2 exemplos novos em francês.",
      "Em francês, « tu » é para amigos e família, e « vous » é para pessoas que você não conhece. Exemplos: « Salut, tu vas bien ? » (Oi, você está bem?) e « Bonjour, vous allez bien ? » (Bom dia, o senhor está bem?)."],
    es: ["Explica la regla de esta lección de otra forma, con palabras simples, y da 2 ejemplos nuevos en francés.",
      "En francés, « tu » es para amigos y familia, y « vous » es para personas que no conoces. Ejemplos: « Salut, tu vas bien ? » (Hola, ¿estás bien?) y « Bonjour, vous allez bien ? » (Buenos días, ¿está usted bien?)."]
  },
  corrigir: {
    pt: ["Corrija a frase em francês do aluno. Se estiver certa, elogie. Se estiver errada, escreva « Correto: » com a frase certa e explique o erro em 1 frase.",
      "Quase! Correto: « J'ai faim » (Eu tenho fome). Em francês, para fome se usa o verbo avoir (ter), e não être (ser)."],
    es: ["Corrige la frase en francés del alumno. Si está bien, felicítalo. Si está mal, escribe « Correcto: » con la frase correcta y explica el error en 1 frase.",
      "¡Casi! Correcto: « J'ai faim » (Tengo hambre). En francés, para el hambre se usa el verbo avoir (tener), no être (ser)."]
  },
  conversar: {
    pt: ["Converse com o aluno em francês bem simples sobre o tema da lição. Faça só UMA pergunta curta, com a tradução em português entre parênteses. Se ele errar, corrija com gentileza.",
      "Très bien ! (Muito bem!) Et toi, tu as des frères ? (E você, tem irmãos?)"],
    es: ["Conversa con el alumno en francés muy sencillo sobre el tema de la lección. Haz solo UNA pregunta corta, con la traducción al español entre paréntesis. Si se equivoca, corrígelo con amabilidad.",
      "Très bien ! (¡Muy bien!) Et toi, tu as des frères ? (Y tú, ¿tienes hermanos?)"]
  },
  livre: {
    pt: ["Responda à pergunta do aluno sobre francês.",
      "« Merci » quer dizer « obrigado ». Para agradecer muito, diga « Merci beaucoup ! » (Muito obrigado!)."],
    es: ["Responde a la pregunta del alumno sobre francés.",
      "« Merci » significa « gracias ». Para agradecer mucho, di « Merci beaucoup ! » (¡Muchas gracias!)."]
  }
};
const MODOS_EN = {
  explicar: {
    pt: ["Explique a regra desta lição de outro jeito, com palavras simples, e dê 2 exemplos novos em inglês.",
      "Em inglês, o verbo to be muda com a pessoa: « I am », « you are », « he is ». Exemplos: « I am a student » (Eu sou estudante) e « She is happy » (Ela está feliz)."],
    es: ["Explica la regla de esta lección de otra forma, con palabras simples, y da 2 ejemplos nuevos en inglés.",
      "En inglés, el verbo to be cambia con la persona: « I am », « you are », « he is ». Ejemplos: « I am a student » (Soy estudiante) y « She is happy » (Ella está feliz)."]
  },
  corrigir: {
    pt: ["Corrija a frase em inglês do aluno. Se estiver certa, elogie. Se estiver errada, escreva « Correto: » com a frase certa e explique o erro em 1 frase.",
      "Quase! Correto: « I am 20 years old » (Eu tenho 20 anos). Em inglês, para a idade se usa o verbo to be, e não have (ter)."],
    es: ["Corrige la frase en inglés del alumno. Si está bien, felicítalo. Si está mal, escribe « Correcto: » con la frase correcta y explica el error en 1 frase.",
      "¡Casi! Correcto: « I am 20 years old » (Tengo 20 años). En inglés, para la edad se usa el verbo to be, no have (tener)."]
  },
  conversar: {
    pt: ["Converse com o aluno em inglês bem simples sobre o tema da lição. Faça só UMA pergunta curta, com a tradução em português entre parênteses. Se ele errar, corrija com gentileza.",
      "Very good! (Muito bem!) And you, do you have any brothers or sisters? (E você, tem irmãos?)"],
    es: ["Conversa con el alumno en inglés muy sencillo sobre el tema de la lección. Haz solo UNA pregunta corta, con la traducción al español entre paréntesis. Si se equivoca, corrígelo con amabilidad.",
      "Very good! (¡Muy bien!) And you, do you have any brothers or sisters? (Y tú, ¿tienes hermanos?)"]
  },
  livre: {
    pt: ["Responda à pergunta do aluno sobre inglês.",
      "« Thank you » quer dizer « obrigado ». Para agradecer muito, diga « Thank you very much! » (Muito obrigado!)."],
    es: ["Responde a la pregunta del alumno sobre inglés.",
      "« Thank you » significa « gracias ». Para agradecer mucho, di « Thank you very much! » (¡Muchas gracias!)."]
  }
};
const MODOS_ES = {
  explicar: {
    pt: ["Explique a regra desta lição de outro jeito, com palavras simples, e dê 2 exemplos novos em espanhol.",
      "Em espanhol, « ser » é para características e « estar » para estados e lugares. Exemplos: « Soy brasileño » (Sou brasileiro) e « Estoy cansado » (Estou cansado)."],
    es: ["Explique a regra desta lição de outro jeito, com palavras simples, e dê 2 exemplos novos em espanhol.",
      "Em espanhol, « ser » é para características e « estar » para estados e lugares. Exemplos: « Soy brasileño » (Sou brasileiro) e « Estoy cansado » (Estou cansado)."]
  },
  corrigir: {
    pt: ["Corrija a frase em espanhol do aluno. Se estiver certa, elogie. Se estiver errada, escreva « Correto: » com a frase certa e explique o erro em 1 frase.",
      "Quase! Correto: « Me gusta el fútbol » (Eu gosto de futebol). Em espanhol, com gustar não se usa « de »."],
    es: ["Corrija a frase em espanhol do aluno. Se estiver certa, elogie. Se estiver errada, escreva « Correto: » com a frase certa e explique o erro em 1 frase.",
      "Quase! Correto: « Me gusta el fútbol » (Eu gosto de futebol). Em espanhol, com gustar não se usa « de »."]
  },
  conversar: {
    pt: ["Converse com o aluno em espanhol bem simples sobre o tema da lição. Faça só UMA pergunta curta, com a tradução em português entre parênteses. Se ele errar, corrija com gentileza.",
      "¡Muy bien! (Muito bem!) Y tú, ¿tienes hermanos? (E você, tem irmãos?)"],
    es: ["Converse com o aluno em espanhol bem simples sobre o tema da lição. Faça só UMA pergunta curta, com a tradução em português entre parênteses. Se ele errar, corrija com gentileza.",
      "¡Muy bien! (Muito bem!) Y tú, ¿tienes hermanos? (E você, tem irmãos?)"]
  },
  livre: {
    pt: ["Responda à pergunta do aluno sobre espanhol.",
      "« Gracias » quer dizer « obrigado ». Para agradecer muito, diga « ¡Muchas gracias! » (Muito obrigado!)."],
    es: ["Responda à pergunta do aluno sobre espanhol.",
      "« Gracias » quer dizer « obrigado ». Para agradecer muito, diga « ¡Muchas gracias! » (Muito obrigado!)."]
  }
};
const MODOS_CURSO = CURSO === "en" ? MODOS_EN : CURSO === "es" ? MODOS_ES : MODOS;
const NOME_IDIOMA = CURSO === "en" ? { pt: "inglês", es: "inglés" } : CURSO === "es" ? { pt: "espanhol", es: "español" } : { pt: "francês", es: "francés" };


function montarPrompt({ licao: l, nivel, modo, historico, pergunta, lang, insistir }) {
  const es = lang === "es";
  const idioma = es ? "español" : "português do Brasil";
  const [tarefa, exemplo] = (MODOS_CURSO[modo] || MODOS_CURSO.livre)[es ? "es" : "pt"];
  const lingua = NOME_IDIOMA[es ? "es" : "pt"];
  const voc = l.voc.slice(0, 12).map(v => `${v[0]} = ${es ? v[2] : v[1]}`).join("; ");
  const gram = limpar(es ? l.gram.es : l.gram.pt).split("\n").filter(x => x && !/^(cultura|cultura:)/i.test(x)).slice(0, 4).join(" ").slice(0, 350);
  const avisos = conferir(pergunta, lang);
  const conversa = historico.slice(-4).map(m => `${m.eu ? (es ? "Alumno" : "Aluno") : "RAQUEL"}: ${m.t.slice(0, 200)}`).join("\n");
  const L = [];
  if (insistir) L.push(es ? "ATENCIÓN: tu respuesta anterior salió en inglés y está mal. Escribe en ESPAÑOL." : "ATENÇÃO: sua resposta anterior saiu em inglês e está errada. Escreva em PORTUGUÊS.");
  L.push(es ? "Responde SOLO en español. Nunca respondas en inglés." : "Responda SOMENTE em português do Brasil. Nunca responda em inglês.",
    es ? `Eres RAQUEL, profesora de ${lingua} para principiantes (nivel ${nivel}).` : `Você é a RAQUEL, professora de ${lingua} para brasileiros iniciantes (nível ${nivel}).`,
    `${es ? "Lección" : "Lição"} ${l.id}: ${l.fr} (${es ? l.es : l.pt}).`,
    `${es ? "Palabras de la lección" : "Palavras da lição"}: ${voc}.`,
    `${es ? "Regla de la lección" : "Regra da lição"}: ${gram}`);
  if (avisos.length) L.push((es ? "Corrección verificada (úsala): " : "Correção conferida (use esta): ") + avisos.join(" "));
  L.push(`${es ? "Tarea" : "Tarefa"}: ${tarefa}`,
    `${es ? "Ejemplo del formato de respuesta" : "Exemplo do formato de resposta"}: ${exemplo}`);
  if (conversa) L.push(`${es ? "Conversación anterior" : "Conversa anterior"}:\n${conversa}`);
  L.push(`${es ? "Mensaje del alumno" : "Mensagem do aluno"}: "${pergunta}"`,
    es ? `Ahora responde en ${idioma}, en 4 frases cortas como máximo. El ${lingua} va entre « » con la traducción entre paréntesis.`
       : `Agora responda em ${idioma}, em no máximo 4 frases curtas. O ${lingua} vai entre « » com a tradução entre parênteses.`);
  return L.join("\n");
}

// a resposta saiu em inglês? (palavras em francês entre « » e parênteses não contam)
const EN = new Set("the and you is are it's let's lets can which means mean like very now start here also this that with for your okay ok what when how will would should there they their it of to in on".split(" "));
const PT = new Set("que você voce é não nao uma um para com em os as do da dos das isso muito quer dizer usa se mas ou também tambem está esta são sao frase verbo palavra exemplo aqui ela ele eu ou el la los las es por y en tu usted".split(" "));
function pareceIngles(txt) {
  const p = String(txt).replace(/«[^»]*»|\([^)]*\)|"[^"]*"/g, " ").toLowerCase().match(/[a-zà-ÿ']+/g) || [];
  let en = 0, pt = 0; p.forEach(w => { if (EN.has(w)) en++; else if (PT.has(w)) pt++; });
  // no curso de inglês os exemplos são em inglês: só barra quando a explicação inteira saiu em inglês
  return CURSO === "en" ? en >= 8 && en > pt * 3 : en >= 3 && en > pt * 1.5;
}

// tira restos que o modelo às vezes repete
const arrumar = (txt) => String(txt || "").replace(/^\s*RAQUEL:\s*/i, "").split(/\n(?:Aluno|Alumno|Mensagem do aluno|Mensaje del alumno)\s*:/i)[0].replace(/<\/?(start_of_turn|end_of_turn)>|<eos>/g, "").trim();

// ---------- motor ----------
let ouvintes = null, atual = null, idSeq = 0;
async function ligarOuvintes() {
  if (ouvintes || !P) return;
  ouvintes = [
    await P.addListener("parcial", e => { if (atual && e.id === atual.id && atual.cb) atual.cb(e.t); }),
    await P.addListener("progresso", e => { if (prog) prog(e); })
  ];
}
let prog = null;

const Raquel = {
  disponivel: !!P,
  serve: l => !!l && l.id <= MAX_LICAO,
  tamanhoMB: TAM_MB,
  nomeModelo: CFG.nome || "Gemma 3 1B",
  conferir,
  async estado() {
    if (!P) return { ok: false };
    const e = await P.estado({ arquivo: ARQ, ramMinLivreMB: RAM_LIVRE_MB });
    return Object.assign(e, { ramOk: e.ram >= RAM_OK, ramBloq: e.ram < RAM_BLOQ, ramGB: (e.ram / 1024 ** 3).toFixed(1), ramLivreOk: e.ramLivre >= RAM_LIVRE_MB * 1048576, ramLivreMB: Math.round(e.ramLivre / 1048576), espacoOk: e.livre + e.parcial > TAM_MB * 1.1 * 1048576 });
  },
  async baixar(onProg) {
    await ligarOuvintes();
    prog = onProg;
    try { return await P.baixar({ arquivo: ARQ, urls: URLS, parte: CFG.parteBytes || 0, total: TOTAL }); } finally { prog = null; }
  },
  cancelar: () => P && P.cancelarDownload(),
  apagar: () => P && P.apagar({ arquivo: ARQ }),
  carregar: () => P.carregar({ arquivo: ARQ, ramMinLivreMB: RAM_LIVRE_MB }),
  descarregar: () => P && P.descarregar(),
  async perguntar(dados, onPedaco) {
    await ligarOuvintes();
    const temp = dados.modo === "conversar" ? 0.5 : 0.2;
    const uma = async (insistir) => {
      const id = "q" + (++idSeq);
      let texto = "", bloqueado = false;
      atual = { id, cb: p => {
        texto += p;
        if (!bloqueado && texto.length > 50 && pareceIngles(texto)) bloqueado = true; // não mostra resposta em inglês
        if (!bloqueado && onPedaco) onPedaco(arrumar(texto));
      } };
      try {
        const r = await P.gerar({ arquivo: ARQ, ramMinLivreMB: RAM_LIVRE_MB, id, prompt: montarPrompt(Object.assign({}, dados, { insistir })), temperatura: insistir ? 0.1 : temp });
        return arrumar(r.texto || texto);
      } finally { atual = null; }
    };
    let r = await uma(false);
    if (pareceIngles(r)) { if (onPedaco) onPedaco("…"); r = await uma(true); }
    if (pareceIngles(r)) throw new Error("ingles");
    return r;
  },
  pareceIngles,
  _montarPrompt: montarPrompt
};
window.Raquel = Raquel;
})();
