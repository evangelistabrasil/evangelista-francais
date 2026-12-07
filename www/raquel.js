// EVANS — RAQUEL: tutora de francês com IA dentro do celular (Gemma 3 1B), só para A1 e A2.
// O modelo é baixado uma vez (~530 MB) e depois funciona sem internet. Nada sai do aparelho.
// Made by Evangelista P. Silva
(() => {
"use strict";
const cap = window.Capacitor;
const P = cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins && cap.Plugins.Raquel;
const CFG = (window.EF_CONFIG && window.EF_CONFIG.raquel) || {};
const MAX_LICAO = CFG.ateLicao || 40;          // A1 = 1–20, A2 = 21–40
const RAM_MIN = 3.3 * 1024 ** 3;                // celulares de "4 GB" mostram ~3,6 GB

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
const MODOS = {
  explicar: {
    pt: "O aluno pediu para você explicar a gramática desta lição de outro jeito. Explique com palavras simples e dê 2 exemplos NOVOS em francês, cada um com a tradução entre parênteses.",
    es: "El alumno pidió que expliques la gramática de esta lección de otra forma. Explica con palabras simples y da 2 ejemplos NUEVOS en francés, cada uno con la traducción entre paréntesis."
  },
  corrigir: {
    pt: "O aluno escreveu uma frase em francês para você corrigir. Se estiver certa, elogie em 1 frase. Se estiver errada, escreva « Correto: » com a frase certa e explique o erro em 1 frase.",
    es: "El alumno escribió una frase en francés para que la corrijas. Si está bien, felicítalo en 1 frase. Si está mal, escribe « Correcto: » con la frase correcta y explica el error en 1 frase."
  },
  conversar: {
    pt: "Vocês estão conversando em francês sobre o tema desta lição. Faça UMA pergunta curta por vez, em francês simples, com a tradução entre parênteses. Se o aluno errar, corrija com gentileza antes da pergunta.",
    es: "Están conversando en francés sobre el tema de esta lección. Haz UNA pregunta corta por vez, en francés sencillo, con la traducción entre paréntesis. Si el alumno se equivoca, corrígelo con amabilidad antes de la pregunta."
  },
  livre: {
    pt: "Responda à pergunta do aluno sobre francês.",
    es: "Responde a la pregunta del alumno sobre francés."
  }
};

function montarPrompt({ licao: l, nivel, modo, historico, pergunta, lang }) {
  const es = lang === "es";
  const voc = l.voc.slice(0, 18).map(v => `${v[0]} = ${es ? v[2] : v[1]}`).join("; ");
  const gram = limpar(es ? l.gram.es : l.gram.pt).slice(0, 700);
  const avisos = conferir(pergunta, lang);
  const linhas = [
    es
      ? `Eres RAQUEL, profesora de francés del curso EVANS, para alumnos hispanohablantes principiantes (nivel ${nivel}).`
      : `Você é a RAQUEL, professora de francês do curso EVANS, para alunos brasileiros iniciantes (nível ${nivel}).`,
    es ? "Reglas:" : "Regras:",
    es ? "- Responde en español, en 4 frases cortas como máximo." : "- Responda em português do Brasil, em no máximo 4 frases curtas.",
    es ? `- Usa solo francés muy sencillo de nivel ${nivel}, de preferencia con las palabras de la lección.` : `- Use só francês bem simples, do nível ${nivel}, de preferência com as palavras da lição.`,
    es ? "- Cuando escribas en francés, pon la traducción entre paréntesis." : "- Quando escrever em francês, ponha a tradução entre parênteses.",
    es ? "- Si no estás segura, dilo. Nunca inventes reglas." : "- Se não tiver certeza, diga isso. Nunca invente regras.",
    es ? "- Habla solo de francés y de esta lección. Si piden otra cosa, vuelve con amabilidad al francés." : "- Fale só de francês e desta lição. Se pedirem outra coisa, volte com gentileza para o francês.",
    "",
    `${es ? "Lección" : "Lição"} ${l.id}: « ${l.fr} » (${es ? l.es : l.pt})`,
    `${es ? "Vocabulario" : "Vocabulário"}: ${voc}`,
    `${es ? "Gramática" : "Gramática"}: ${gram}`
  ];
  if (avisos.length) linhas.push("", (es ? "Corrección ya verificada (úsala tal cual): " : "Correção já conferida (use exatamente esta): ") + avisos.join(" "));
  linhas.push("", (es ? "Tarea: " : "Tarefa: ") + (MODOS[modo] || MODOS.livre)[es ? "es" : "pt"], "");
  historico.slice(-6).forEach(m => linhas.push(`${m.eu ? (es ? "Alumno" : "Aluno") : "RAQUEL"}: ${m.t}`));
  linhas.push(`${es ? "Alumno" : "Aluno"}: ${pergunta}`, "RAQUEL:");
  return linhas.join("\n");
}

// tira restos que o modelo às vezes repete
const arrumar = (txt) => String(txt || "").replace(/^\s*RAQUEL:\s*/i, "").split(/\n(?:Aluno|Alumno)\s*:/i)[0].replace(/<\/?(start_of_turn|end_of_turn)>|<eos>/g, "").trim();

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
  modeloUrl: CFG.modeloUrl || "",
  tamanhoMB: CFG.tamanhoMB || 530,
  conferir,
  async estado() {
    if (!P) return { ok: false };
    const e = await P.estado();
    return Object.assign(e, { ramOk: e.ram >= RAM_MIN, ramGB: (e.ram / 1024 ** 3).toFixed(1), espacoOk: e.livre + e.parcial > (CFG.tamanhoMB || 530) * 1.15 * 1024 ** 2 });
  },
  async baixar(onProg) {
    await ligarOuvintes();
    prog = onProg;
    try { return await P.baixar({ url: CFG.modeloUrl }); } finally { prog = null; }
  },
  cancelar: () => P && P.cancelarDownload(),
  apagar: () => P && P.apagar(),
  carregar: () => P.carregar(),
  async perguntar(dados, onPedaco) {
    await ligarOuvintes();
    const id = "q" + (++idSeq);
    let texto = "";
    atual = { id, cb: p => { texto += p; if (onPedaco) onPedaco(arrumar(texto)); } };
    try {
      const r = await P.gerar({ id, prompt: montarPrompt(dados), temperatura: dados.modo === "conversar" ? 0.6 : 0.3 });
      return arrumar(r.texto || texto);
    } finally { atual = null; }
  },
  _montarPrompt: montarPrompt
};
window.Raquel = Raquel;
})();
