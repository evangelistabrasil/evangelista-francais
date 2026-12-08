// EVANS — RAQUEL: tutora de francês com IA dentro do celular (Gemma 3n E2B int4), só para A1 e A2.
// O modelo é baixado uma vez e depois funciona sem internet. Nada sai do aparelho.
// A IA só ocupa a RAM enquanto o chat está aberto: Raquel.carregar() ao abrir, Raquel.descarregar() ao fechar.
// Made by Evangelista P. Silva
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
ERROS.forEach(e => { e[0] = new RegExp(e[0].source.replace(/\\b/g, B), "iu"); });
const conferir = (frase, lang) => ERROS.filter(e => e[0].test(frase)).map(e => lang === "es" ? e[2] : e[1]).slice(0, 2);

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

function montarPrompt({ licao: l, nivel, modo, historico, pergunta, lang, insistir }) {
  const es = lang === "es";
  const idioma = es ? "español" : "português do Brasil";
  const [tarefa, exemplo] = (MODOS[modo] || MODOS.livre)[es ? "es" : "pt"];
  const voc = l.voc.slice(0, 12).map(v => `${v[0]} = ${es ? v[2] : v[1]}`).join("; ");
  const gram = limpar(es ? l.gram.es : l.gram.pt).split("\n").filter(x => x && !/^(cultura|cultura:)/i.test(x)).slice(0, 4).join(" ").slice(0, 350);
  const avisos = conferir(pergunta, lang);
  const conversa = historico.slice(-4).map(m => `${m.eu ? (es ? "Alumno" : "Aluno") : "RAQUEL"}: ${m.t.slice(0, 200)}`).join("\n");
  const L = [];
  if (insistir) L.push(es ? "ATENCIÓN: tu respuesta anterior salió en inglés y está mal. Escribe en ESPAÑOL." : "ATENÇÃO: sua resposta anterior saiu em inglês e está errada. Escreva em PORTUGUÊS.");
  L.push(es ? "Responde SOLO en español. Nunca respondas en inglés." : "Responda SOMENTE em português do Brasil. Nunca responda em inglês.",
    es ? `Eres RAQUEL, profesora de francés para principiantes (nivel ${nivel}).` : `Você é a RAQUEL, professora de francês para brasileiros iniciantes (nível ${nivel}).`,
    `${es ? "Lección" : "Lição"} ${l.id}: ${l.fr} (${es ? l.es : l.pt}).`,
    `${es ? "Palabras de la lección" : "Palavras da lição"}: ${voc}.`,
    `${es ? "Regla de la lección" : "Regra da lição"}: ${gram}`);
  if (avisos.length) L.push((es ? "Corrección verificada (úsala): " : "Correção conferida (use esta): ") + avisos.join(" "));
  L.push(`${es ? "Tarea" : "Tarefa"}: ${tarefa}`,
    `${es ? "Ejemplo del formato de respuesta" : "Exemplo do formato de resposta"}: ${exemplo}`);
  if (conversa) L.push(`${es ? "Conversación anterior" : "Conversa anterior"}:\n${conversa}`);
  L.push(`${es ? "Mensaje del alumno" : "Mensagem do aluno"}: "${pergunta}"`,
    es ? `Ahora responde en ${idioma}, en 4 frases cortas como máximo. El francés va entre « » con la traducción entre paréntesis.`
       : `Agora responda em ${idioma}, em no máximo 4 frases curtas. O francês vai entre « » com a tradução entre parênteses.`);
  return L.join("\n");
}

// a resposta saiu em inglês? (palavras em francês entre « » e parênteses não contam)
const EN = new Set("the and you is are it's let's lets can which means mean like very now start here also this that with for your okay ok what when how will would should there they their it of to in on".split(" "));
const PT = new Set("que você voce é não nao uma um para com em os as do da dos das isso muito quer dizer usa se mas ou também tambem está esta são sao frase verbo palavra exemplo aqui ela ele eu ou el la los las es por y en tu usted".split(" "));
function pareceIngles(txt) {
  const p = String(txt).replace(/«[^»]*»|\([^)]*\)|"[^"]*"/g, " ").toLowerCase().match(/[a-zà-ÿ']+/g) || [];
  let en = 0, pt = 0; p.forEach(w => { if (EN.has(w)) en++; else if (PT.has(w)) pt++; });
  return en >= 3 && en > pt * 1.5;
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
