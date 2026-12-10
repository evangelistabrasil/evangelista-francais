// Evans Languages — escolhe o curso (francês, inglês ou espanhol) antes do app abrir.
// Cada curso tem as suas lições, o seu progresso e a sua voz. O app recarrega ao trocar de curso.
// Made by Evangelista PS
(() => {
"use strict";
const CURSOS = {
  fr: {
    cod: "fr", bandeira: "🇫🇷", nome: { pt: "Francês", es: "Francés" }, min: { pt: "francês", es: "francés" },
    voz: "fr-FR", vozRe: /^fr/i, vozPref: /fr[-_]FR/i, chave: "francais-hps-v1",
    teste: "Bonjour ! Je m'appelle Raquel. J'adore le français."
  },
  en: {
    cod: "en", bandeira: "🇬🇧", nome: { pt: "Inglês", es: "Inglés" }, min: { pt: "inglês", es: "inglés" },
    voz: "en-US", vozRe: /^en/i, vozPref: /en[-_]US/i, chave: "evans-en-v1",
    teste: "Hello! My name is Raquel. I love the English language.",
    niveis: ["Beginner", "Elementary", "Intermediate", "Upper-Intermediate", "Advanced", "Proficiency"],
    ranks: ["Beginner", "Bronze", "Silver", "Gold", "Diamond", "Master"],
    textos: {
      pt: {
        ola: "Hello!", sub: "Curso completo de inglês, do A1 ao C2 — 120 lições com áudio.",
        nivel_B1: "Intermediário — present perfect, condicionais e opinião",
        nivel_B2: "Avançado — voz passiva, phrasal verbs e inglês autêntico",
        nivel_C1: "Autônomo — estilo, nuance e o exame C1 Advanced",
        nivel_C2: "Domínio — precisão, nuance e o exame C2 Proficiency",
        fimCurso: "Você chegou ao fim da linha C2. Well done!",
        parabensA2: "🏆 Você concluiu o A2! Você está pronto(a) para o exame A2 Key. Agora, o B1!",
        parabensB1: "🎓 Você concluiu o B1! Você é um(a) usuário(a) independente — pronto(a) para o B1 Preliminary. Agora, o B2!",
        parabensB2: "🎓 Você concluiu o B2! Você pode estudar e trabalhar em inglês — pronto(a) para o B2 First. Agora, o C1!",
        parabensC1: "👑 Você concluiu o C1! Você é um(a) usuário(a) experiente do inglês — pronto(a) para o C1 Advanced. Agora, o C2!",
        parabensC2: "🏆 Você concluiu o curso completo, do A1 ao C2! Você domina o inglês com precisão e nuance — pronto(a) para o C2 Proficiency. Congratulations!",
        boasVindas: "Hello! Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?” ou “explique o verbo to be”.",
        sobre: "Conteúdo original. Áudio gerado pela voz em inglês do seu aparelho."
      },
      es: {
        ola: "Hello!", sub: "Curso completo de inglés, del A1 al C2 — 120 lecciones con audio.",
        nivel_B1: "Intermedio — present perfect, condicionales y opinión",
        nivel_B2: "Avanzado — voz pasiva, phrasal verbs e inglés auténtico",
        nivel_C1: "Autónomo — estilo, matiz y el examen C1 Advanced",
        nivel_C2: "Maestría — precisión, matiz y el examen C2 Proficiency",
        fimCurso: "Has llegado al final de la línea C2. Well done!",
        parabensA2: "🏆 ¡Has terminado el A2! Estás listo(a) para el examen A2 Key. ¡Ahora, el B1!",
        parabensB1: "🎓 ¡Has terminado el B1! Eres un(a) usuario(a) independiente — listo(a) para el B1 Preliminary. ¡Ahora, el B2!",
        parabensB2: "🎓 ¡Has terminado el B2! Puedes estudiar y trabajar en inglés — listo(a) para el B2 First. ¡Ahora, el C1!",
        parabensC1: "👑 ¡Has terminado el C1! Eres un(a) usuario(a) competente del inglés — listo(a) para el C1 Advanced. ¡Ahora, el C2!",
        parabensC2: "🏆 ¡Has terminado el curso completo, del A1 al C2! Dominas el inglés con precisión y matiz — listo(a) para el C2 Proficiency. Congratulations!",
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
    cod: "es", bandeira: "🇪🇸", nome: { pt: "Espanhol", es: "Español" }, min: { pt: "espanhol", es: "español" },
    voz: "es-ES", vozRe: /^es/i, vozPref: /es[-_]ES/i, chave: "evans-es-v1",
    soPt: true,   // curso para quem fala português: explicações e interface só em português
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
  }
};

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

// troca "francês" pelo nome do idioma do curso nos textos que não têm versão própria
const ROTULOS = [["francês", "min", "pt"], ["Francês", "nome", "pt"], ["francés", "min", "es"], ["Francés", "nome", "es"]];
C.trocar = s => cod === "fr" || typeof s !== "string" ? s : ROTULOS.reduce((r, [de, campo, lg]) => r.split(de).join(C[campo][lg]), s);

if (cod === "en") {
  const en = (window.LICOES_EN || []).slice();
  en.forEach(l => { l.fr = l.en; });   // o app lê o texto da língua estudada no campo "fr"
  window.LICOES = en;
}

if (cod === "es") {
  // o curso de espanhol tem explicações só em português: completa os campos que o app lê no modo ES
  const es = (window.LICOES_ES || []).slice();
  es.forEach(l => {
    l.fr = l.tit;   // o app lê o texto da língua estudada no campo "fr"
    l.es = l.pt;
    l.dlg.forEach(d => { d[3] = d[2]; });
    l.voc.forEach(v => { v[2] = v[1]; });
    l.gram.es = l.gram.pt;
  });
  window.LICOES = es;
}
if (C.soPt && C.textos && C.textos.pt) { C.textos.es = C.textos.pt; C.textosRQ.es = C.textosRQ.pt; }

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
