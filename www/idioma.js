// Evans Languages — escolhe o curso (português, francês, espanhol, alemão ou inglês) antes do app abrir.
// Cada curso tem as suas lições, o seu progresso e a sua voz. O app recarrega ao trocar de curso.
// Made by Evangelista PS
(() => {
"use strict";
const TODOS = {
  fr: {
    cod: "fr", bandeira: "🇫🇷", nome: { pt: "Francês", es: "Francés", fr: "Français", de: "Französisch", en: "French" }, min: { pt: "francês", es: "francés", fr: "français", de: "Französisch", en: "French" },
    ola: "Bonjour !", bravo: "Félicitations !", souRaquel: "Je suis Raquel", exemplo: "être", exames: { A2: "DELF A2", B1: "DELF B1", B2: "DELF B2", C1: "DALF C1", C2: "DALF C2" },
    voz: "fr-FR", vozRe: /^fr/i, vozPref: /fr[-_]FR/i, chave: "francais-hps-v1",
    teste: "Bonjour ! Je m'appelle Raquel. J'adore le français."
  },
  en: {
    cod: "en", bandeira: "🇬🇧", nome: { pt: "Inglês", es: "Inglés", fr: "Anglais", de: "Englisch", en: "English" }, min: { pt: "inglês", es: "inglés", fr: "anglais", de: "Englisch", en: "English" },
    ola: "Hello!", bravo: "Congratulations!", souRaquel: "I'm Raquel", exemplo: "to be", exames: { A2: "A2 Key", B1: "B1 Preliminary", B2: "B2 First", C1: "C1 Advanced", C2: "C2 Proficiency" },
    voz: "en-US", vozRe: /^en/i, vozPref: /en[-_]US/i, chave: "evans-en-v1",
    teste: "Hello! My name is Raquel. I love the English language.",
    niveis: ["Beginner", "Elementary", "Intermediate", "Upper-Intermediate", "Advanced", "Proficiency"],
    ranks: ["Beginner", "Bronze", "Silver", "Gold", "Diamond", "Master"],
    // trilha extra de preparação para o TOEFL e o IELTS (lições 121 em diante), liberada depois do B1
    extras: [{ cod: "EX", cor: "#14C3B8", nome: "TOEFL & IELTS", rotulo: "TOEFL & IELTS", de: 121, ate: 140, libera: "B1" }],
    extraTextos: {
      pt: { nivel_EX: "Preparação para o TOEFL e o IELTS — formato, estratégias e prática", parabensEX: "🎯 Você concluiu a trilha TOEFL & IELTS! Agora é escolher a prova e marcar a data. Good luck!" },
      es: { nivel_EX: "Preparación para el TOEFL y el IELTS — formato, estrategias y práctica", parabensEX: "🎯 ¡Has terminado la ruta TOEFL & IELTS! Ahora elige el examen y reserva la fecha. Good luck!" },
      fr: { nivel_EX: "Préparation au TOEFL et à l'IELTS — format, stratégies et entraînement", parabensEX: "🎯 Vous avez terminé le parcours TOEFL & IELTS ! Il ne reste plus qu'à choisir l'examen et à vous inscrire. Good luck!" },
      de: { nivel_EX: "Vorbereitung auf TOEFL und IELTS — Format, Strategien und Übung", parabensEX: "🎯 Du hast den Kurs TOEFL & IELTS abgeschlossen! Jetzt nur noch die Prüfung wählen und anmelden. Good luck!" }
    },
    textos: {
      pt: {
        ola: "Hello!", sub: "Curso completo de inglês, do A1 ao C2 — 120 lições com áudio, mais a preparação para o TOEFL e o IELTS.",
        nivel_B1: "Intermediário — present perfect, condicionais e opinião",
        nivel_B2: "Avançado — voz passiva, phrasal verbs e inglês autêntico",
        nivel_C1: "Autônomo — estilo, nuance, o C1 Advanced, o IELTS e o TOEFL",
        nivel_C2: "Domínio — precisão, nuance, o C2 Proficiency, o IELTS e o TOEFL",
        fimCurso: "Você chegou ao fim da linha C2. Well done!",
        parabensA2: "🏆 Você concluiu o A2! Você está pronto(a) para o exame A2 Key. Agora, o B1!",
        parabensB1: "🎓 Você concluiu o B1! Você é um(a) usuário(a) independente — pronto(a) para o B1 Preliminary (≈ IELTS 4.0–5.0 · TOEFL 3–3.5). Agora, o B2!",
        parabensB2: "🎓 Você concluiu o B2! Você pode estudar e trabalhar em inglês — pronto(a) para o B2 First (≈ IELTS 5.5–6.5 · TOEFL 4–4.5). Agora, o C1!",
        parabensC1: "👑 Você concluiu o C1! Você é um(a) usuário(a) experiente do inglês — pronto(a) para o C1 Advanced (≈ IELTS 7.0–8.0 · TOEFL 5–5.5). Agora, o C2!",
        parabensC2: "🏆 Você concluiu o curso completo, do A1 ao C2! Você domina o inglês com precisão e nuance — pronto(a) para o C2 Proficiency (≈ IELTS 8.5–9.0 · TOEFL 6). Congratulations!",
        boasVindas: "Hello! Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?” ou “explique o verbo to be”.",
        sobre: "Conteúdo original. Áudio gerado pela voz em inglês do seu aparelho."
      },
      es: {
        ola: "Hello!", sub: "Curso completo de inglés, del A1 al C2 — 120 lecciones con audio, más la preparación para el TOEFL y el IELTS.",
        nivel_B1: "Intermedio — present perfect, condicionales y opinión",
        nivel_B2: "Avanzado — voz pasiva, phrasal verbs e inglés auténtico",
        nivel_C1: "Autónomo — estilo, matiz, el C1 Advanced, el IELTS y el TOEFL",
        nivel_C2: "Maestría — precisión, matiz, el C2 Proficiency, el IELTS y el TOEFL",
        fimCurso: "Has llegado al final de la línea C2. Well done!",
        parabensA2: "🏆 ¡Has terminado el A2! Estás listo(a) para el examen A2 Key. ¡Ahora, el B1!",
        parabensB1: "🎓 ¡Has terminado el B1! Eres un(a) usuario(a) independiente — listo(a) para el B1 Preliminary (≈ IELTS 4.0–5.0 · TOEFL 3–3.5). ¡Ahora, el B2!",
        parabensB2: "🎓 ¡Has terminado el B2! Puedes estudiar y trabajar en inglés — listo(a) para el B2 First (≈ IELTS 5.5–6.5 · TOEFL 4–4.5). ¡Ahora, el C1!",
        parabensC1: "👑 ¡Has terminado el C1! Eres un(a) usuario(a) competente del inglés — listo(a) para el C1 Advanced (≈ IELTS 7.0–8.0 · TOEFL 5–5.5). ¡Ahora, el C2!",
        parabensC2: "🏆 ¡Has terminado el curso completo, del A1 al C2! Dominas el inglés con precisión y matiz — listo(a) para el C2 Proficiency (≈ IELTS 8.5–9.0 · TOEFL 6). Congratulations!",
        boasVindas: "Hello! Soy tu tutora. Pregunta, por ejemplo: “¿cómo se dice gracias?” o “explica el verbo to be”.",
        sobre: "Contenido original. Audio generado con la voz en inglés de tu dispositivo."
      }
    },
    textosRQ: {
      pt: {
        pronta: "A RAQUEL foi instalada. Hello!",
        ola: "Hello! I'm Raquel (Olá! Eu sou a Raquel). Escolha uma opção acima ou me pergunte algo sobre a lição {id}."
      },
      es: {
        pronta: "RAQUEL está instalada. Hello!",
        ola: "Hello! I'm Raquel (¡Hola! Soy Raquel). Elige una opción arriba o pregúntame algo sobre la lección {id}."
      }
    }
  },
  es: {
    cod: "es", bandeira: "🇪🇸", nome: { pt: "Espanhol", es: "Español", fr: "Espagnol", de: "Spanisch", en: "Spanish" }, min: { pt: "espanhol", es: "español", fr: "espagnol", de: "Spanisch", en: "Spanish" },
    ola: "¡Hola!", bravo: "¡Enhorabuena!", souRaquel: "Soy Raquel", exemplo: "ser / estar", exames: { A2: "DELE A2", B1: "DELE B1", B2: "DELE B2", C1: "DELE C1", C2: "DELE C2" },
    voz: "es-ES", vozRe: /^es/i, vozPref: /es[-_]ES/i, chave: "evans-es-v1",
    teste: "¡Hola! Me llamo Raquel. Me encanta el español.",
    niveis: ["Principiante", "Elemental", "Intermedio", "Intermedio alto", "Avanzado", "Maestría"],
    ranks: ["Principiante", "Bronce", "Plata", "Oro", "Diamante", "Maestro"],
    textos: {
      pt: {
        ola: "¡Hola!", sub: "Curso completo de espanhol, do A1 ao C2 — 120 lições com áudio.",
        nivel_B1: "Intermediário — subjuntivo, condições e opinião",
        nivel_B2: "Avançado — nuances, falsos amigos e espanhol autêntico",
        nivel_C1: "Autônomo — estilo, registros e o DELE C1",
        nivel_C2: "Domínio — precisão, nuance e o DELE C2",
        fimCurso: "Você chegou ao fim da linha C2. ¡Enhorabuena!",
        parabensA2: "🏆 Você concluiu o A2! Você está pronto(a) para o DELE A2. Agora, o B1!",
        parabensB1: "🎓 Você concluiu o B1! Você é um(a) usuário(a) independente — pronto(a) para o DELE B1. Agora, o B2!",
        parabensB2: "🎓 Você concluiu o B2! Você pode estudar e trabalhar em espanhol — pronto(a) para o DELE B2. Agora, o C1!",
        parabensC1: "👑 Você concluiu o C1! Você é um(a) usuário(a) experiente do espanhol — pronto(a) para o DELE C1. Agora, o C2!",
        parabensC2: "🏆 Você concluiu o curso completo, do A1 ao C2! Você domina o espanhol com precisão e nuance — pronto(a) para o DELE C2. ¡Enhorabuena!",
        boasVindas: "¡Hola! Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?” ou “explique ser e estar”.",
        sobre: "Conteúdo original. Áudio gerado pela voz em espanhol do seu aparelho."
      }
    },
    textosRQ: {
      pt: {
        pronta: "A RAQUEL foi instalada. ¡Hola!",
        ola: "¡Hola! Soy Raquel (Olá! Eu sou a Raquel). Escolha uma opção acima ou me pergunte algo sobre a lição {id}."
      }
    }
  },
  de: {
    cod: "de", bandeira: "🇩🇪", nome: { pt: "Alemão", es: "Alemán", fr: "Allemand", de: "Deutsch", en: "German" }, min: { pt: "alemão", es: "alemán", fr: "allemand", de: "Deutsch", en: "German" },
    ola: "Hallo!", bravo: "Herzlichen Glückwunsch!", souRaquel: "Ich bin Raquel", exemplo: "der, die, das", exames: { A2: "Goethe-Zertifikat A2", B1: "Goethe-Zertifikat B1", B2: "Goethe-Zertifikat B2", C1: "Goethe-Zertifikat C1", C2: "Goethe-Zertifikat C2" },
    voz: "de-DE", vozRe: /^de/i, vozPref: /de[-_]DE/i, chave: "evans-de-v1",
    teste: "Hallo! Ich heiße Raquel. Ich liebe die deutsche Sprache.",
    niveis: ["Anfänger", "Grundstufe", "Mittelstufe", "Obere Mittelstufe", "Fortgeschritten", "Meisterschaft"],
    ranks: ["Anfänger", "Bronze", "Silber", "Gold", "Diamant", "Meister"],
    textos: {
      pt: {
        ola: "Hallo!", sub: "Curso completo de alemão, do A1 ao C2 — 120 lições com áudio.",
        nivel_B1: "Intermediário — subordinadas, passiva e opinião",
        nivel_B2: "Avançado — Konjunktiv, nuances e alemão autêntico",
        nivel_C1: "Autônomo — estilo, registros e o Goethe C1",
        nivel_C2: "Domínio — precisão, nuance e o Goethe C2",
        fimCurso: "Você chegou ao fim da linha C2. Herzlichen Glückwunsch!",
        parabensA2: "🏆 Você concluiu o A2! Você está pronto(a) para o Goethe-Zertifikat A2. Agora, o B1!",
        parabensB1: "🎓 Você concluiu o B1! Você é um(a) usuário(a) independente — pronto(a) para o Goethe-Zertifikat B1. Agora, o B2!",
        parabensB2: "🎓 Você concluiu o B2! Você pode estudar e trabalhar em alemão — pronto(a) para o Goethe-Zertifikat B2. Agora, o C1!",
        parabensC1: "👑 Você concluiu o C1! Você é um(a) usuário(a) experiente do alemão — pronto(a) para o Goethe-Zertifikat C1. Agora, o C2!",
        parabensC2: "🏆 Você concluiu o curso completo, do A1 ao C2! Você domina o alemão com precisão e nuance — pronto(a) para o Goethe-Zertifikat C2. Herzlichen Glückwunsch!",
        boasVindas: "Hallo! Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?” ou “explique der, die, das”.",
        sobre: "Conteúdo original. Áudio gerado pela voz em alemão do seu aparelho."
      }
    },
    textosRQ: {
      pt: {
        pronta: "A RAQUEL foi instalada. Hallo!",
        ola: "Hallo! Ich bin Raquel (Olá! Eu sou a Raquel). Escolha uma opção acima ou me pergunte algo sobre a lição {id}."
      }
    }
  },
  pt: {
    cod: "pt", bandeira: "🇧🇷", nome: { pt: "Português", es: "Portugués", fr: "Portugais", de: "Portugiesisch", en: "Portuguese" }, min: { pt: "português", es: "portugués", fr: "portugais", de: "Portugiesisch", en: "Portuguese" },
    ola: "Oi!", bravo: "Parabéns!", souRaquel: "Eu sou a Raquel", exemplo: "gostar de", exames: { B1: "Celpe-Bras (Intermediário)", B2: "Celpe-Bras (Intermediário Superior)", C1: "Celpe-Bras (Avançado)", C2: "Celpe-Bras (Avançado Superior)" },
    voz: "pt-BR", vozRe: /^pt/i, vozPref: /pt[-_]BR/i, chave: "evans-pt-v1",
    teste: "Oi! Eu me chamo Raquel. Eu adoro a língua portuguesa.",
    niveis: ["Iniciante", "Básico", "Intermediário", "Intermediário superior", "Avançado", "Avançado superior"],
    ranks: ["Iniciante", "Bronze", "Prata", "Ouro", "Diamante", "Mestre"],
    textos: {
      es: {
        ola: "Oi!", sub: "Curso completo de portugués de Brasil, del A1 al C2 — 120 lecciones con audio.",
        nivel_B1: "Intermedio — subjuntivo, futuro de subjuntivo e infinitivo personal",
        nivel_B2: "Avanzado — matices, falsos amigos y portugués auténtico",
        nivel_C1: "Autónomo — estilo, registros y el Celpe-Bras Avançado",
        nivel_C2: "Maestría — precisión, matiz y el Celpe-Bras Avançado Superior",
        fimCurso: "Has llegado al final de la línea C2. Parabéns!",
        parabensA2: "🏆 ¡Has terminado el A2! Ya te defiendes en el día a día en Brasil. ¡Ahora, el B1!",
        parabensB1: "🎓 ¡Has terminado el B1! Eres un(a) usuario(a) independiente — nivel aproximado del Celpe-Bras Intermediário. ¡Ahora, el B2!",
        parabensB2: "🎓 ¡Has terminado el B2! Puedes estudiar y trabajar en portugués — nivel aproximado del Celpe-Bras Intermediário Superior. ¡Ahora, el C1!",
        parabensC1: "👑 ¡Has terminado el C1! Eres un(a) usuario(a) competente — nivel aproximado del Celpe-Bras Avançado. ¡Ahora, el C2!",
        parabensC2: "🏆 ¡Has terminado el curso completo, del A1 al C2! Dominas el portugués de Brasil con precisión y matiz — nivel aproximado del Celpe-Bras Avançado Superior. Parabéns!",
        boasVindas: "Oi! Soy tu tutora. Pregunta, por ejemplo: «¿cómo se dice gracias?» o «explica gostar de».",
        sobre: "Contenido original. Audio generado con la voz en portugués de tu dispositivo."
      }
    },
    textosRQ: {
      es: {
        pronta: "RAQUEL está instalada. Oi!",
        ola: "Oi! Eu sou a Raquel (¡Hola! Soy Raquel). Elige una opción arriba o pregúntame algo sobre la lección {id}."
      }
    }
  }
};
// ordem dos cursos no seletor
const CURSOS = {};
["pt", "fr", "es", "de", "en"].forEach(k => { CURSOS[k] = TODOS[k]; });

let cod = null, guardado = false;
// o QR code do livro escolhe o curso: ?curso=en
try { const q = new URLSearchParams(location.search).get("curso"); if (CURSOS[q]) localStorage.setItem("evans-curso", q); } catch (e) {}
try { cod = localStorage.getItem("evans-curso"); } catch (e) {}
if (CURSOS[cod]) guardado = true;
else {
  // quem já estudava francês continua no francês; quem é novo escolhe na primeira tela
  let temFr = false;
  try { temFr = !!localStorage.getItem(CURSOS.fr.chave); } catch (e) {}
  cod = "fr";
  if (temFr) { guardado = true; try { localStorage.setItem("evans-curso", "fr"); } catch (e) {} }
}
const C = CURSOS[cod];

// troca "francês" pelo nome do idioma do curso nos textos-base (que falam do curso de francês), em todas as línguas
const BASE = TODOS.fr;
const ROTULOS = [];
Object.keys(BASE.nome).forEach(lg => { ROTULOS.push([BASE.min[lg], C.min[lg]]); if (BASE.nome[lg] !== BASE.min[lg]) ROTULOS.push([BASE.nome[lg], C.nome[lg]]); });
const elidir = s => s.replace(/\b(de|le|Le) (anglais|allemand|espagnol)\b/g, (m, a, b) => (a === "de" ? "d'" : a === "Le" ? "L'" : "l'") + b);
C.elidir = s => typeof s === "string" ? elidir(s) : s;
C.trocar = s => cod === "fr" || typeof s !== "string" ? s : elidir(ROTULOS.reduce((r, [de, para]) => r.split(de).join(para), s));

// explicações de cada lição por língua: l.X = { pt: { t: tema, d: [diálogo], v: [vocabulário], g: gramática }, es: {…}, en: {…} }
// O app lê a texto da língua estudada no campo "fr" e as explicações em l.X.
const LG = window.EVANS_LINGUAS || {};
const RESERVA = LG.RESERVA || ["en", "es", "pt", "fr", "de"];
function montar(lista, linguas) {
  lista.forEach(l => {
    l.X = {};
    linguas.forEach(([lg, temaCampo, iD, iV]) => {
      l.X[lg] = { t: l[temaCampo] || "", d: l.dlg.map(d => d[iD] || ""), v: l.voc.map(v => v[iV] || ""), g: (l.gram && l.gram[lg]) || "" };
    });
  });
  return lista;
}
let lista;
if (cod === "fr") lista = montar((window.LICOES || []).slice(), [["pt", "pt", 2, 1], ["es", "es", 3, 2]]);
if (cod === "en") { lista = montar((window.LICOES_EN || []).slice(), [["pt", "pt", 2, 1], ["es", "es", 3, 2]]); lista.forEach(l => { l.fr = l.en; }); }
if (cod === "es") { lista = montar((window.LICOES_ES || []).slice(), [["pt", "pt", 2, 1]]); lista.forEach(l => { l.fr = l.tit; }); }
if (cod === "de") { lista = montar((window.LICOES_DE || []).slice(), [["pt", "pt", 2, 1]]); lista.forEach(l => { l.fr = l.tit; }); }
if (cod === "pt") { lista = montar((window.LICOES_PT || []).slice(), [["es", "es", 2, 1]]); lista.forEach(l => { l.fr = l.tit; }); }
lista.sort((x, y) => x.id - y.id);
// traduções das explicações para outras línguas: window.EVANS_TRAD.push({ curso: "fr", lingua: "en", licoes: { 1: { t, d, v, g }, … } })
(window.EVANS_TRAD || []).forEach(p => {
  if (!p || p.curso !== cod || !p.licoes) return;
  lista.forEach(l => { const x = p.licoes[l.id]; if (x) l.X[p.lingua] = Object.assign({ t: "", d: [], v: [], g: "" }, x); });
});
window.LICOES = lista;

// ordem de línguas para as explicações: a do aluno primeiro, depois as de reserva
const ordem = lang => [lang, ...RESERVA.filter(x => x !== lang)];
const pega = (l, lang, f) => { for (const g of ordem(lang)) { const x = l && l.X && l.X[g]; const r = x && f(x); if (r) return r; } return ""; };
C.linguaDe = (l, lang) => ordem(lang).find(g => l && l.X && l.X[g] && l.X[g].g) || lang;   // língua das explicações desta lição
C.tema = (l, lang) => pega(l, lang, x => x.t);
C.dlgTr = (l, i, lang) => pega(l, lang, x => x.d && x.d[i]);
C.vocTr = (l, i, lang) => pega(l, lang, x => x.v && x.v[i]);
C.gram = (l, lang) => pega(l, lang, x => x.g);
// línguas da interface que fazem sentido neste curso (não aparece a própria língua estudada)
C.linguas = Object.keys(LG.LINGUAS || { pt: 1, es: 1 }).filter(x => x !== cod);

window.EVANS_CURSO = cod;
window.EVANS = C;
window.EVANS_CURSOS = CURSOS;
window.EVANS_ESCOLHER = !guardado;   // primeira vez: mostrar a escolha do curso
window.evansTrocarCurso = novo => {
  if (!CURSOS[novo]) return;
  try { localStorage.setItem("evans-curso", novo); } catch (e) {}
  if (novo === cod) { window.EVANS_ESCOLHER = false; return false; }
  location.reload();
  return true;
};
})();
