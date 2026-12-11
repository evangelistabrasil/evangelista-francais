// Evans Languages — francês e inglês, do A1 ao C2 · Made by Evangelista PS
(() => {
"use strict";
const IDI = window.EVANS || { cod: "fr", chave: "francais-hps-v1", voz: "fr-FR", vozRe: /^fr/i, vozPref: /fr[-_]FR/i, trocar: s => s };   // curso escolhido (idioma.js)
const L = window.LICOES.sort((a, b) => a.id - b.id);
const $ = (s, r = document) => r.querySelector(s);
const tela = $("#tela");
const NIVEIS = [{ cod: "A1", cor: "#FFC23D", nome: "Débutant", de: 1, ate: 20 }, { cod: "A2", cor: "#FF7A45", nome: "Élémentaire", de: 21, ate: 40 }, { cod: "B1", cor: "#2FD08A", nome: "Intermédiaire", de: 41, ate: 60 }, { cod: "B2", cor: "#38B6FF", nome: "Avancé", de: 61, ate: 80 }, { cod: "C1", cor: "#B08BFF", nome: "Autonome", de: 81, ate: 100 }, { cod: "C2", cor: "#FF5A8C", nome: "Maîtrise", de: 101, ate: 120 }];
const doNivel = n => L.filter(l => l.id >= n.de && l.id <= n.ate);
const nivelDe = l => NIVEIS.find(n => l.id >= n.de && l.id <= n.ate) || NIVEIS[0];
const feita = l => !!(S.prog[l.id] && S.prog[l.id].feita);
const corLinha = c => document.documentElement.style.setProperty("--c", c);
// MODO_TESTE = true libera todas as lições para testar. Para bloquear de novo, troque para false.
const MODO_TESTE = false;
// o nível anterior libera o seguinte; um nível extra pode dizer qual nível o libera (ex.: a trilha TOEFL & IELTS abre depois do B1)
const anteriorDe = n => n.libera ? NIVEIS.find(x => x.cod === n.libera) : NIVEIS[NIVEIS.indexOf(n) - 1];
const nivelLiberado = n => { if (MODO_TESTE) return true; const a = anteriorDe(n); return !a || doNivel(a).every(feita); };
const liberada = l => nivelLiberado(nivelDe(l));
const txtNivel = (k, n) => { const ant = anteriorDe(n) || NIVEIS[0]; return t(k).replace("{ant}", ant.cod).replace("{niv}", n.rotulo || n.cod); };
const avisoBloq = l => avisar(txtNivel("bloqueada", nivelDe(l)));
const temAcesso = l => !Conta || Conta.acesso(l);
const irLicao = l => {
  if (!liberada(l)) return avisoBloq(l);
  if (!temAcesso(l)) return Conta.abrirPaywall(l, nivelDe(l), () => { location.hash = "licao/" + l.id + "/dialogo"; });
  location.hash = "licao/" + l.id + "/dialogo";
};

// ---------- datas ----------
const dataStr = d => d.toISOString().slice(0, 10);
const somaDias = (iso, n) => { const d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return dataStr(d); };
const fmtData = iso => new Date(iso + "T12:00:00Z").toLocaleDateString(LOCALE(), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });


// ---------- ícones (SVG próprios, traço) ----------
const ICONES = {
  raquel: '<path d="M11 3.5l1.8 4.7 4.7 1.8-4.7 1.8L11 16.5l-1.8-4.7L4.5 10l4.7-1.8z" class="p"/><path class="b2" d="M18 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  som: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" class="p"/><path class="w w1" d="M15.5 9.5a3.5 3.5 0 0 1 0 5"/><path class="w w2" d="M18 7a7 7 0 0 1 0 10"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" class="p"/>',
  parar: '<rect x="7" y="7" width="10" height="10" rx="2" class="p"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  seta: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>',
  voltar: '<path d="M19 12H6M11 6.5L5.5 12l5.5 5.5"/>',
  cadeado: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  aberto: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"/>',
  chama: '<path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.4 2.6-5.1 3.6-8.4.9 1.7 1.6 2.6 2.7 3.2.2-2.4 1.4-4.3 2.6-5.7.4 3.3 3.1 5.4 3.1 9.3C18 18.4 15.6 21 12 21z" class="p"/>',
  estrela: '<path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z" class="p"/>',
  trofeu: '<path d="M8 4h8v5.5a4 4 0 0 1-8 0z" class="p"/><path d="M8 6H5a3 3 0 0 0 3 3.5M16 6h3a3 3 0 0 1-3 3.5M12 13.5V17M8.5 20h7M9.5 17h5"/>',
  refazer: '<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M19.5 4.5v4h-4"/>',
  engrenagem: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M20.5 12h-2.2M5.7 12H3.5M18 6l-1.6 1.6M7.6 16.4L6 18M18 18l-1.6-1.6M7.6 7.6L6 6"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  broto: '<path d="M12 20v-8"/><path d="M12 12c0-4 2.5-6.5 7-6.5 0 4.5-2.5 6.5-7 6.5zM12 14.5c0-3-2-5-6-5 0 3.5 2 5 6 5z" class="p"/>',
  medalha: '<path d="M8 3.5l2.5 6M16 3.5l-2.5 6"/><circle cx="12" cy="15" r="5.5" class="p"/>',
  diamante: '<path d="M7 4.5h10l3.5 5L12 20 3.5 9.5z" class="p"/><path d="M3.5 9.5h17M9.5 4.5L8 9.5l4 10.5 4-10.5-1.5-5"/>',
  coroa: '<path d="M4 8l4 4 4-7 4 7 4-4-1.5 11h-13z" class="p"/>',
  dialogo: '<path d="M3.5 6A2.5 2.5 0 0 1 6 3.5h7A2.5 2.5 0 0 1 15.5 6v4a2.5 2.5 0 0 1-2.5 2.5H8l-3 2.6v-2.7A2.5 2.5 0 0 1 3.5 10z" class="p"/><path class="b2" d="M18 8.5h.4a2 2 0 0 1 2 2v4.2a2 2 0 0 1-2 2v2.6l-3.1-2.6H12a2 2 0 0 1-2-1.7"/>',
  vocab: '<rect x="3.5" y="4.5" width="17" height="15" rx="3.2" class="p"/><path d="M6.8 15.6l2.6-7.2 2.6 7.2M7.7 13.2h3.4"/><circle cx="15.6" cy="14" r="1.7"/><path d="M17.3 12.1v3.5"/>',
  gramatica: '<path d="M5 8h3.1a2 2 0 1 1 3.8 0H15v3.1a2 2 0 1 1 0 3.8V18H5z" class="p"/>',
  fala: '<rect x="9" y="3.5" width="6" height="10.5" rx="3" class="p"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5v3M9 20.5h6"/>',
  exercicios: '<circle cx="12" cy="12" r="8.3" class="p"/><circle cx="12" cy="12" r="4.4"/><circle class="mira" cx="12" cy="12" r=".9"/><path class="dardo" d="M12 12l6.6-6.6M16.1 5.4h2.5v2.5"/>'
};
const ico = (n, cls = "") => `<svg class="ic ic-${n} ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n] || ""}</svg>`;
const RANK_ICO = ["broto", "medalha", "medalha", "medalha", "diamante", "coroa"];
const rankIco = (pts, cls = "") => { const i = RANKS.indexOf(rank(pts).r); return `<span class="rk rk${i} ${cls}">${ico(RANK_ICO[i])}</span>`; };
const rankIcoN = (i, cls = "") => `<span class="rk rk${i} ${cls}">${ico(RANK_ICO[i])}</span>`;

// ---------- pontos ----------
const RANKS = [[0, "🌱", "Débutant"], [500, "🥉", "Bronze"], [3500, "🥈", "Argent"], [9000, "🥇", "Or"], [16000, "💎", "Diamant"], [23000, "👑", "Maître"]];
if (IDI.niveis) NIVEIS.forEach((n, i) => { n.nome = IDI.niveis[i]; });
// níveis extras do curso (ex.: a trilha TOEFL & IELTS do inglês), só se o curso tiver lições neles
(IDI.extras || []).forEach(n => { if (L.some(l => l.id >= n.de && l.id <= n.ate)) NIVEIS.push(Object.assign({}, n)); });
if (IDI.ranks) RANKS.forEach((r, i) => { r[2] = IDI.ranks[i]; });
function pontos() {
  let t = 0;
  L.forEach(l => { const p = S.prog[l.id]; if (!p) return; t += p.melhor || 0; if (p.feita) t += 50; if ((p.melhor || 0) >= 90) t += 30; if (p.noPrazo) t += 25; });
  NIVEIS.forEach(n => { if (doNivel(n).every(feita)) t += 200; });
  return t + (S.pts.cartoes || 0) * 2 + S.dias.length * 10;
}
const rank = pts => { let r = RANKS[0], prox = null; RANKS.forEach((x, i) => { if (pts >= x[0]) { r = x; prox = RANKS[i + 1] || null; } }); return { r, prox }; };
function sequencia() {
  const set = new Set(S.dias); let n = 0, d = set.has(hoje) ? hoje : somaDias(hoje, -1);
  while (set.has(d)) { n++; d = somaDias(d, -1); }
  return n;
}
const fmtPts = n => n.toLocaleString(LOCALE());

// ---------- plano de estudo ----------
const RITMOS = [[2, "leve"], [3, "normal"], [5, "intenso"], [7, "maximo"]];
function dataPlanejada(id) {
  if (!S.plano) return null;
  const k = S.plano.ordem.indexOf(id);
  return k < 0 ? null : somaDias(S.plano.inicio, Math.floor(k * 7 / S.plano.ritmo));
}
function statusPlano() {
  const o = S.plano.ordem;
  const vencidas = o.filter(id => dataPlanejada(id) < hoje).length, ateHoje = o.filter(id => dataPlanejada(id) <= hoje).length;
  const feitas = o.filter(id => feita(L.find(l => l.id === id))).length;
  const proxId = o.find(id => !feita(L.find(l => l.id === id)));
  const dif = feitas < vencidas ? feitas - vencidas : feitas > ateHoje ? feitas - ateHoje : 0;
  return { feitas, dif, proxId, fim: somaDias(S.plano.inicio, Math.floor((o.length - 1) * 7 / S.plano.ritmo)) };
}

// ---------- armazenamento ----------
const CHAVE = IDI.chave || "francais-hps-v1";   // cada curso guarda o seu progresso
const LGS = window.EVANS_LINGUAS;
const padrao = { lang: LGS.linguaInicial(), prog: {}, visto: {}, leit: {}, rate: 0.9, url: "", modelo: "llama3.2", chat: [], dias: [], plano: null, pts: { cartoes: 0, dia: "", hoje: 0 } };
let S;
// curso novo: aproveita as preferências (idioma da interface, voz) do outro curso
try { if (!localStorage.getItem(CHAVE)) Object.values(window.EVANS_CURSOS || {}).forEach(c => { const o = c.chave !== CHAVE && JSON.parse(localStorage.getItem(c.chave) || "null"); if (o) ["lang", "rate", "sfx", "url", "modelo"].forEach(k => { if (o[k] !== undefined) padrao[k] = o[k]; }); }); } catch (e) {}
try { S = Object.assign({}, padrao, JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch (e) { S = Object.assign({}, padrao); }
// a língua do app vale para todos os cursos; a própria língua estudada não serve de língua do app
try { const g = localStorage.getItem("evans-lingua"); if (LGS.LINGUAS[g]) S.lang = g; } catch (e) {}
if (!LGS.LINGUAS[S.lang] || S.lang === IDI.cod) {
  let g = null; try { g = localStorage.getItem("evans-lingua"); } catch (e) {}
  S.lang = [g, LGS.linguaInicial(), "en", "es", "pt"].find(x => LGS.LINGUAS[x] && x !== IDI.cod);
}
// um Premium libera todos os cursos (no celular a compra também é conferida no Google Play ao abrir)
try { if (!S.premium) Object.values(window.EVANS_CURSOS || {}).forEach(c => { const o = c.chave !== CHAVE && JSON.parse(localStorage.getItem(c.chave) || "null"); if (o && o.premium && !S.premium) { S.premium = true; S.premiumTipo = o.premiumTipo || null; S.premiumAte = o.premiumAte || null; } }); } catch (e) {}
let Conta = null;   // contas, nuvem, compra e anúncios (conta.js)
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} if (Conta) Conta.agendarSync(); };
const hoje = new Date().toISOString().slice(0, 10);
if (!S.dias.includes(hoje)) { S.dias.push(hoje); S.dias = S.dias.slice(-400); salvar(); }
if (!S.pts || typeof S.pts !== "object") S.pts = { cartoes: 0, dia: "", hoje: 0 };

// ---------- textos da interface ----------
const T = {
  pt: {
    nav_licoes: "Lições", nav_cartoes: "Cartões", nav_tutora: "Tutora", nav_progresso: "Progresso",
    ola: "Bonjour !", sub: "Curso completo de francês, do A1 ao C2 — 120 lições com áudio.", concluidas: "lições concluídas",
    nivel_A1: "Iniciante — o básico do dia a dia", nivel_A2: "Elementar — passado, futuro e conversas reais", nivel_B1: "Intermediário — opinar, argumentar e o subjuntivo", nivel_B2: "Avançado — nuances, estilo e francês autêntico", nivel_C1: "Autônomo — estilo, literatura e o DALF C1", nivel_C2: "Domínio — precisão, nuance e o DALF C2",
    avisoNivel: "🔒 Conclua as lições do {ant} para desbloquear o {niv}.", bloqueada: "🔒 Lição bloqueada. Conclua todas as lições do {ant} para desbloquear o {niv}.", faltam: "faltam",
    verificar: "Verificar", continuar: "Continuar", respCerta: "Resposta correta:", acentos: "Atenção aos acentos:", seguidas: "seguidas!",
    elogios: ["Excelente!", "Muito bem!", "Perfeito!", "Isso aí!", "Incrível!", "Mandou bem!"],
    q_lacuna: "Complete a frase", q_sentido: "O que significa", q_ouvir: "Ouça e escolha", q_pares: "Toque nos pares", q_escrever: "Escreva em francês", naoSei: "Não sei — ver a resposta", tambem: "Também se diz:",
    q_traduzir: "O que significa esta frase?", q_montar: "Monte a frase em francês", q_ditado: "Ouça e monte a frase",
    digite: "Digite aqui…", licaoOk: "Lição concluída!", quaseLa: "Quase lá!", precisao: "Precisão", tempo: "Tempo", voltarMapa: "Voltar ao mapa",
    sons: "Efeitos sonoros", revisao: "Revisão", modoTeste: "Modo teste: todas as lições estão liberadas.", comecarAqui: "Começar", continuarAqui: "Continuar", lentamente: "Mais devagar",
    nav_plano: "Plano", proxEstacao: "Próxima estação", comecarLicao: "Começar a lição", estacoes: "estações", licaoN: "Lição", fazerPlano: "Crie seu plano de estudo", fimCurso: "Você chegou ao fim da linha C2. Bravo !", pontos: "pontos", seq: "dias seguidos", nivelJog: "Nível",
    planoTit: "Plano de estudo", planoSub: "Escolha seu ritmo e veja quando você vai terminar o curso completo (A1 → C2).",
    ritmo: "Ritmo", porSemana: "lições por semana", leve: "Leve", normal: "Normal", intenso: "Intenso", maximo: "Máximo",
    porDia: "min por dia (média)", inicio: "Começa em", termino: "Termina em", semanas: "semanas", criarPlano: "Criar meu plano",
    mudarPlano: "Mudar ritmo / recomeçar", hojeMeta: "Meta de hoje", proximaMeta: "Próxima lição", estudarAgora: "Estudar agora",
    emDia: "✅ Você está em dia com o plano!", adiantado: "🚀 Você está adiantado(a)", atrasado: "⏰ Você está atrasado(a)", licoesTxt: "lição(ões)",
    semana: "Semana", fimPlano: "🏆 Plano concluído! Você terminou o curso.", semPlano: "Você ainda não tem um plano.",
    comoPontos: "Como ganhar pontos", regras: "• Exercícios: até 100 pts por lição (sua melhor nota)\n• Lição concluída: +50 · 3 estrelas: +30\n• Lição feita no prazo do plano: +25\n• Nível completo: +200\n• Cada cartão que você sabia: +2 (até 50 por dia)\n• Cada dia de estudo: +10",
    ganhou: "pontos ganhos!", tempoLicao: "Cada lição leva cerca de 45 minutos (diálogo, vocabulário, gramática, exercícios e cartões). As do B1 ao C2 podem levar um pouco mais.",
    parabensA1: "🎉 Você concluiu o A1! Agora é a vez do A2.", parabensA2: "🏆 Você concluiu o A2! Você está pronto(a) para o DELF A2. Agora, o B1!", parabensB1: "🎓 Você concluiu o B1! Você é um(a) usuário(a) independente — pronto(a) para o DELF B1. Agora, o B2!", parabensB2: "🎓 Você concluiu o B2! Você pode estudar e trabalhar em francês — pronto(a) para o DELF B2. Agora, o C1!", parabensC1: "👑 Você concluiu o C1! Você é um(a) usuário(a) experiente do francês — pronto(a) para o DALF C1. Agora, o C2!", parabensC2: "🏆 Você concluiu o curso completo, do A1 ao C2! Você domina o francês com precisão e nuance — pronto(a) para o DALF C2. Félicitations !",
    dialogo: "Diálogo", vocab: "Vocabulário", gramatica: "Gramática", exercicios: "Exercícios",
    ouvirTudo: "Ouvir tudo", parar: "Parar", mostrarTrad: "Mostrar tradução", esconderTrad: "Esconder tradução",
    complete: "Complete a frase:", significa: "O que significa", ouca: "Ouça e escolha a palavra:", ouvir: "Ouvir",
    proxima: "Próxima", resultado: "Resultado", acertos: "acertos", refazer: "Refazer", proximaLicao: "Próxima lição",
    parabens: "Parabéns! Lição concluída.", quase: "Quase! Faça 50% ou mais para concluir.",
    comecar: "Começar exercícios", questao: "Questão",
    cartoesTit: "Flashcards", cartoesSub: "Toque no cartão para virar. As palavras que você erra voltam mais vezes.",
    semCartoes: "Abra uma lição primeiro: o vocabulário dela entra nos seus cartões.",
    sabia: "Sabia", naoSabia: "Não sabia", todas: "Todas as lições estudadas", caixa: "Nível",
    tutoraTit: "Tutora de francês", tutoraSub: "Pergunte qualquer coisa: tradução, gramática, pronúncia ou converse em francês.",
    placeholder: "Escreva sua pergunta…", enviar: "Enviar", config: "Servidor da IA",
    urlRot: "Endereço do servidor Ollama (ex.: RAQUEL IA)", modeloRot: "Modelo", salvarCfg: "Salvar", limpar: "Limpar conversa",
    cfgDica: "Sem servidor, a tutora responde offline com o vocabulário do curso. O servidor precisa aceitar pedidos deste app (OLLAMA_ORIGINS=*).",
    pensando: "Pensando…", offline: "Modo offline — encontrei no curso:", nada: "Não encontrei essa palavra no curso. Configure o servidor da IA para perguntas livres.",
    erroIA: "Não consegui falar com o servidor da IA. Usando o modo offline.",
    boasVindas: "Bonjour ! Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?” ou “explique o verbo être”.",
    progTit: "Seu progresso", diasEst: "dias de estudo", palavras: "palavras vistas", media: "nota média", dominadas: "palavras dominadas",
    voz: "Velocidade da voz", testarVoz: "Testar voz", zerar: "Apagar progresso", certeza: "Apagar todo o progresso?",
    semVoz: "Seu aparelho não tem voz em francês instalada. No Android: Configurações → Idioma → Saída de texto para fala → instale o francês.",
    sobre: "Conteúdo original. Áudio gerado pela voz francesa do seu aparelho."
  },
  es: {
    nav_licoes: "Lecciones", nav_cartoes: "Tarjetas", nav_tutora: "Tutora", nav_progresso: "Progreso",
    ola: "Bonjour !", sub: "Curso completo de francés, del A1 al C2 — 120 lecciones con audio.", concluidas: "lecciones completadas",
    nivel_A1: "Principiante — lo básico del día a día", nivel_A2: "Elemental — pasado, futuro y conversaciones reales", nivel_B1: "Intermedio — opinar, argumentar y el subjuntivo", nivel_B2: "Avanzado — matices, estilo y francés auténtico", nivel_C1: "Autónomo — estilo, literatura y el DALF C1", nivel_C2: "Maestría — precisión, matiz y el DALF C2",
    avisoNivel: "🔒 Completa las lecciones del {ant} para desbloquear el {niv}.", bloqueada: "🔒 Lección bloqueada. Completa todas las lecciones del {ant} para desbloquear el {niv}.", faltam: "faltan",
    verificar: "Comprobar", continuar: "Continuar", respCerta: "Respuesta correcta:", acentos: "Ojo con los acentos:", seguidas: "seguidas!",
    elogios: ["¡Excelente!", "¡Muy bien!", "¡Perfecto!", "¡Eso es!", "¡Increíble!", "¡Genial!"],
    q_lacuna: "Completa la frase", q_sentido: "¿Qué significa", q_ouvir: "Escucha y elige", q_pares: "Toca los pares", q_escrever: "Escribe en francés", naoSei: "No lo sé — ver la respuesta", tambem: "También se dice:",
    q_traduzir: "¿Qué significa esta frase?", q_montar: "Forma la frase en francés", q_ditado: "Escucha y forma la frase",
    digite: "Escribe aquí…", licaoOk: "¡Lección completada!", quaseLa: "¡Casi!", precisao: "Precisión", tempo: "Tiempo", voltarMapa: "Volver al mapa",
    sons: "Efectos de sonido", revisao: "Repaso", modoTeste: "Modo prueba: todas las lecciones están desbloqueadas.", comecarAqui: "Empezar", continuarAqui: "Continuar", lentamente: "Más despacio",
    nav_plano: "Plan", proxEstacao: "Próxima estación", comecarLicao: "Empezar la lección", estacoes: "estaciones", licaoN: "Lección", fazerPlano: "Crea tu plan de estudio", fimCurso: "Has llegado al final de la línea C2. Bravo !", pontos: "puntos", seq: "días seguidos", nivelJog: "Nivel",
    planoTit: "Plan de estudio", planoSub: "Elige tu ritmo y mira cuándo terminarás el curso completo (A1 → C2).",
    ritmo: "Ritmo", porSemana: "lecciones por semana", leve: "Suave", normal: "Normal", intenso: "Intenso", maximo: "Máximo",
    porDia: "min al día (media)", inicio: "Empieza el", termino: "Termina el", semanas: "semanas", criarPlano: "Crear mi plan",
    mudarPlano: "Cambiar ritmo / reiniciar", hojeMeta: "Meta de hoy", proximaMeta: "Próxima lección", estudarAgora: "Estudiar ahora",
    emDia: "✅ ¡Vas al día con el plan!", adiantado: "🚀 Vas adelantado(a)", atrasado: "⏰ Vas con retraso", licoesTxt: "lección(es)",
    semana: "Semana", fimPlano: "🏆 ¡Plan completado! Has terminado el curso.", semPlano: "Todavía no tienes un plan.",
    comoPontos: "Cómo ganar puntos", regras: "• Ejercicios: hasta 100 pts por lección (tu mejor nota)\n• Lección completada: +50 · 3 estrellas: +30\n• Lección hecha a tiempo según el plan: +25\n• Nivel completo: +200\n• Cada tarjeta que sabías: +2 (hasta 50 al día)\n• Cada día de estudio: +10",
    ganhou: "¡puntos ganados!", tempoLicao: "Cada lección lleva unos 45 minutos (diálogo, vocabulario, gramática, ejercicios y tarjetas). Las del B1 al C2 pueden llevar un poco más.",
    parabensA1: "🎉 ¡Has terminado el A1! Ahora le toca al A2.", parabensA2: "🏆 ¡Has terminado el A2! Estás listo(a) para el DELF A2. ¡Ahora, el B1!", parabensB1: "🎓 ¡Has terminado el B1! Eres un(a) usuario(a) independiente — listo(a) para el DELF B1. ¡Ahora, el B2!", parabensB2: "🎓 ¡Has terminado el B2! Puedes estudiar y trabajar en francés — listo(a) para el DELF B2. ¡Ahora, el C1!", parabensC1: "👑 ¡Has terminado el C1! Eres un(a) usuario(a) competente del francés — listo(a) para el DALF C1. ¡Ahora, el C2!", parabensC2: "🏆 ¡Has terminado el curso completo, del A1 al C2! Dominas el francés con precisión y matiz — listo(a) para el DALF C2. Félicitations !",
    dialogo: "Diálogo", vocab: "Vocabulario", gramatica: "Gramática", exercicios: "Ejercicios",
    ouvirTudo: "Escuchar todo", parar: "Parar", mostrarTrad: "Mostrar traducción", esconderTrad: "Ocultar traducción",
    complete: "Completa la frase:", significa: "¿Qué significa", ouca: "Escucha y elige la palabra:", ouvir: "Escuchar",
    proxima: "Siguiente", resultado: "Resultado", acertos: "aciertos", refazer: "Repetir", proximaLicao: "Siguiente lección",
    parabens: "¡Enhorabuena! Lección completada.", quase: "¡Casi! Consigue un 50% o más para completarla.",
    comecar: "Empezar ejercicios", questao: "Pregunta",
    cartoesTit: "Flashcards", cartoesSub: "Toca la tarjeta para darle la vuelta. Las palabras que fallas vuelven más a menudo.",
    semCartoes: "Abre primero una lección: su vocabulario se añade a tus tarjetas.",
    sabia: "La sabía", naoSabia: "No la sabía", todas: "Todas las lecciones estudiadas", caixa: "Nivel",
    tutoraTit: "Tutora de francés", tutoraSub: "Pregunta lo que quieras: traducción, gramática, pronunciación o conversa en francés.",
    placeholder: "Escribe tu pregunta…", enviar: "Enviar", config: "Servidor de IA",
    urlRot: "Dirección del servidor Ollama (ej.: RAQUEL IA)", modeloRot: "Modelo", salvarCfg: "Guardar", limpar: "Borrar conversación",
    cfgDica: "Sin servidor, la tutora responde sin conexión con el vocabulario del curso. El servidor debe aceptar peticiones de esta app (OLLAMA_ORIGINS=*).",
    pensando: "Pensando…", offline: "Modo sin conexión — encontré en el curso:", nada: "No encontré esa palabra en el curso. Configura el servidor de IA para preguntas libres.",
    erroIA: "No pude conectar con el servidor de IA. Uso el modo sin conexión.",
    boasVindas: "Bonjour ! Soy tu tutora. Pregunta, por ejemplo: “¿cómo se dice gracias?” o “explica el verbo être”.",
    progTit: "Tu progreso", diasEst: "días de estudio", palavras: "palabras vistas", media: "nota media", dominadas: "palabras dominadas",
    voz: "Velocidad de la voz", testarVoz: "Probar voz", zerar: "Borrar progreso", certeza: "¿Borrar todo el progreso?",
    semVoz: "Tu dispositivo no tiene voz en francés instalada. En Android: Ajustes → Idioma → Salida de texto a voz → instala el francés.",
    sobre: "Contenido original. Audio generado con la voz francesa de tu dispositivo."
  }
};
// textos da escolha do curso e adaptação ao idioma estudado (inglês etc.)
Object.assign(T.pt, { cursoTit: "Qual idioma você quer aprender?", cursoSub: "Você pode trocar quando quiser no botão da bandeira, lá em cima. O progresso de cada idioma fica guardado.", cursoLicoes: "lições", cursoBotao: "Trocar de idioma", fecharCurso: "Fechar" });
Object.assign(T.es, { cursoTit: "¿Qué idioma quieres aprender?", cursoSub: "Puedes cambiarlo cuando quieras con el botón de la bandera, arriba. El progreso de cada idioma queda guardado.", cursoLicoes: "lecciones", cursoBotao: "Cambiar de idioma", fecharCurso: "Cerrar" });
// francês, alemão e inglês vêm de linguas.js; textos que dependem do curso vêm do próprio curso ou dos modelos
Object.assign(T, { en: LGS.T.en, fr: LGS.T.fr, de: LGS.T.de });
const DADOS_CURSO = lg => Object.assign({ curso: IDI.min[lg], ola: IDI.ola, bravo: IDI.bravo, exemplo: IDI.exemplo, souRaquel: IDI.souRaquel }, IDI.exames || {});
const USA_MODELO = lg => !(IDI.textos && IDI.textos[lg]) && !(IDI.cod === "fr" && (lg === "pt" || lg === "es"));
Object.keys(LGS.LINGUAS).forEach(lg => {
  Object.keys(T[lg]).forEach(k => { T[lg][k] = IDI.trocar(T[lg][k]); });
  Object.assign(T[lg], LGS.T_NOVOS[lg]);   // estes não falam do curso: entram depois da troca do nome
  if (IDI.textos && IDI.textos[lg]) Object.assign(T[lg], IDI.textos[lg]);
  else if (USA_MODELO(lg)) { const d = DADOS_CURSO(lg); Object.entries(LGS.GEN[lg]).forEach(([k, v]) => { if (!/^rq/.test(k)) T[lg][k] = IDI.elidir(LGS.preencher(v, d)); }); T[lg].ola = IDI.ola; }
  if (IDI.extraTextos && IDI.extraTextos[lg]) Object.assign(T[lg], IDI.extraTextos[lg]);   // textos dos níveis extras
});
const t = k => (T[S.lang] && T[S.lang][k]) || T.en[k] || T.pt[k] || k;
const LOCALE = () => LGS.LOCALE[S.lang] || "pt-BR";
// explicações da lição na língua do aluno (ou na de reserva, enquanto a tradução não chega)
const tema = l => IDI.tema(l, S.lang);
const gramDe = l => IDI.gram(l, S.lang);
const dlgTr = (l, i) => IDI.dlgTr(l, i, S.lang);
const vocTr = (l, i) => IDI.vocTr(l, i, S.lang);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- voz (TTS) ----------
const capTTS = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;
let vozFr = null, falando = 0;
function carregarVozes() {
  if (!("speechSynthesis" in window)) return;
  const v = speechSynthesis.getVoices().filter(x => IDI.vozRe.test(x.lang));
  vozFr = v.find(x => IDI.vozPref.test(x.lang) && /google|natural|premium/i.test(x.name)) || v.find(x => IDI.vozPref.test(x.lang)) || v[0] || null;
}
if ("speechSynthesis" in window) { carregarVozes(); speechSynthesis.onvoiceschanged = carregarVozes; }
const limparFala = s => s.replace(/\([^)]*\)/g, "").replace(/\s*\/\s*/g, ", ").replace(/___/g, "…").trim();
function falar(txt) {
  const texto = limparFala(txt), id = ++falando;
  const p = capTTS();
  if (p) return p.speak({ text: texto, lang: IDI.voz, rate: S.rate, pitch: 1, volume: 1, category: "playback" }).catch(() => {});
  if (!("speechSynthesis" in window)) { avisar(t("semVoz")); return Promise.resolve(); }
  speechSynthesis.cancel();
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = IDI.voz; u.rate = S.rate; if (vozFr) u.voice = vozFr;
    u.onend = u.onerror = () => res(id);
    speechSynthesis.speak(u);
    setTimeout(res, 15000);
  });
}
function pararVoz() { falando++; const p = capTTS(); if (p) p.stop().catch(() => {}); else if ("speechSynthesis" in window) speechSynthesis.cancel(); }
function avisar(m) { const d = document.createElement("div"); d.className = "cartao"; d.style.cssText = "position:fixed;left:16px;right:16px;bottom:90px;z-index:9;max-width:728px;margin:auto"; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 6000); }

// ---------- cabeçalho, abas, idioma ----------
function aplicarIdioma() {
  document.documentElement.lang = S.lang === "pt" ? "pt-BR" : S.lang;
  $("#btIdioma").textContent = S.lang.toUpperCase();
  $("#btIdioma").setAttribute("aria-label", t("linguaBotao"));
  const bc = $("#btCurso"); if (bc) { bc.textContent = (IDI.bandeira || "") + " " + IDI.cod.toUpperCase(); bc.setAttribute("aria-label", t("cursoBotao")); }
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
}
$("#btIdioma").onclick = () => escolherLingua();
// escolha da língua do app (menus e explicações): português, espanhol, francês, alemão ou inglês
function escolherLingua() {
  if (document.querySelector(".curso-fundo")) return;
  const d = document.createElement("div"); d.className = "curso-fundo";
  d.innerHTML = `<div class="curso-caixa" role="dialog" aria-modal="true" aria-labelledby="linguaTit">
    <h2 id="linguaTit">${esc(t("linguaTit"))}</h2><p>${esc(t("linguaSub"))}</p>
    <div class="curso-ops">${IDI.linguas.map(lg => `<button class="curso-op ${lg === S.lang ? "ativa" : ""}" data-l="${lg}" lang="${lg}"><span class="band" aria-hidden="true">${lg.toUpperCase()}</span><span class="nm"><b>${esc(LGS.LINGUAS[lg])}</b></span>${lg === S.lang ? ico("ok", "marc") : ""}</button>`).join("")}</div>
    <button class="bt sec" id="linguaFechar">${esc(t("fecharCurso"))}</button></div>`;
  document.body.appendChild(d);
  const fechar = () => d.remove();
  d.querySelectorAll(".curso-op").forEach(b => b.onclick = () => {
    S.lang = b.dataset.l; try { localStorage.setItem("evans-lingua", S.lang); } catch (e) {}
    salvar(); fechar(); aplicarIdioma(); rotear();
  });
  d.querySelector("#linguaFechar").onclick = fechar;
  d.onclick = e => { if (e.target === d) fechar(); };
  const a = d.querySelector(".curso-op.ativa") || d.querySelector(".curso-op"); if (a) a.focus();
}
$("#btVoltar").onclick = () => history.back();
// ---------- escolha do curso (francês / inglês) ----------
function escolherCurso(primeira) {
  const CS = window.EVANS_CURSOS; if (!CS || document.querySelector(".curso-fundo")) return;
  const d = document.createElement("div"); d.className = "curso-fundo";
  d.innerHTML = `<div class="curso-caixa" role="dialog" aria-modal="true" aria-labelledby="cursoTit">
    <h2 id="cursoTit">${esc(t("cursoTit"))}</h2><p>${esc(t("cursoSub"))}</p>
    <div class="curso-ops">${Object.values(CS).map(c => `<button class="curso-op ${!primeira && c.cod === IDI.cod ? "ativa" : ""}" data-c="${c.cod}"><span class="band" aria-hidden="true">${c.bandeira}</span><span class="nm"><b>${esc(c.nome[S.lang] || c.nome.pt)}</b><small>A1 → C2 · 120 ${esc(t("cursoLicoes"))}</small></span>${!primeira && c.cod === IDI.cod ? ico("ok", "marc") : ""}</button>`).join("")}</div>
    ${primeira ? "" : `<button class="bt sec" id="cursoFechar">${esc(t("fecharCurso"))}</button>`}</div>`;
  document.body.appendChild(d);
  const fechar = () => d.remove();
  d.querySelectorAll(".curso-op").forEach(b => b.onclick = () => { if (!window.evansTrocarCurso(b.dataset.c)) fechar(); });
  const f = d.querySelector("#cursoFechar"); if (f) f.onclick = fechar;
  if (!primeira) d.onclick = e => { if (e.target === d) fechar(); };
  const a = d.querySelector(".curso-op"); if (a) a.focus();
}
{ const bc = $("#btCurso"); if (bc) bc.onclick = () => escolherCurso(false); }
document.querySelectorAll(".abas button").forEach(b => b.onclick = () => { location.hash = b.dataset.rota; });

// giro da logo: uma volta por vez, sem reiniciar a abertura
document.addEventListener("mouseover", e => {
  const m = e.target.closest && e.target.closest(".marca"); if (!m || (e.relatedTarget && m.contains(e.relatedTarget))) return;
  m.querySelectorAll(".giro3d").forEach(g => {
    if (g.classList.contains("girando")) return;
    g.classList.add("girando");
    const fim = e => { if (e.target !== g) return; g.classList.remove("girando"); g.removeEventListener("animationend", fim); };
    g.addEventListener("animationend", fim);
  });
});
const MARCA = () => {
  // símbolo: dois triângulos de "play" em 3D (camadas empilhadas em profundidade) · EVANS Languages
  const letras = (txt, cls) => [...txt].map((c, i) => `<span class="${cls}" style="--i:${i}">${c === " " ? "&nbsp;" : c}</span>`).join("");
  // cada letra de EVANS: face da frente + 8 camadas para trás (espessura 3D, como as setas)
  const letras3d = txt => [...txt].map((c, i) => `<span class="lt3" style="--i:${i}"><b>${c}</b>${Array.from({ length: 8 }, (_, z) => `<i style="--z:${z + 1}">${c}</i>`).join("")}</span>`).join("");
  const sub = t("slogan");
  return `<span class="marca" aria-label="EVANS — ${sub}">
  <span class="play3d" aria-hidden="true"><span class="giro3d"><span class="cena3d">
    <span class="pr tras">${Array.from({ length: 11 }, (_, z) => `<i style="--z:${z}"></i>`).join("")}</span>
    <span class="pr frente">${Array.from({ length: 11 }, (_, z) => `<i style="--z:${z}"></i>`).join("")}</span>
  </span></span><span class="sombra3d"></span></span>
  <span class="nome" aria-hidden="true"><span class="l1 nome3d"><span class="giro3d"><span class="cena-nome">${letras3d("EVANS")}</span></span></span><span class="l2${sub.length > 18 ? " longo" : ""}">${letras(sub, "lt")}</span></span>
</span>`;
};
function moverIndicador() {
  const nav = $("#abas"), a = nav && nav.querySelector("button.ativa"), ind = $("#indicador");
  if (!a || !ind) return;
  ind.style.width = a.offsetWidth + "px"; ind.style.height = a.offsetHeight + "px";
  ind.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
}
window.addEventListener("resize", () => moverIndicador());
function cabecalho(titulo, voltar) {
  $("#titulo").innerHTML = titulo || MARCA();
  $("#btVoltar").hidden = !voltar;
  const base = (location.hash.slice(1) || "inicio").split("/")[0];
  document.querySelectorAll(".abas button").forEach(b => b.classList.toggle("ativa", b.dataset.rota === base || (base === "licao" && b.dataset.rota === "inicio")));
  moverIndicador();
  window.scrollTo(0, 0);
}
const rodape = () => `<footer class="rodape"><span class="ass">Evans Languages</span><span>Made by Evangelista PS</span><span>${esc(t("sobre"))}</span><span class="direitos">© ${new Date().getFullYear()} Evangelista PS. ${esc(t("direitos"))}</span><a href="privacidade.html">${esc(t("privacidade"))}</a></footer>`;
const estrelas = n => { const k = n >= 90 ? 3 : n >= 70 ? 2 : n >= 50 ? 1 : 0; return `<span class="est" aria-label="${k}/3">${[0, 1, 2].map(i => ico("estrela", i < k ? "on" : "")).join("")}</span>`; };

// ---------- tela inicial ----------
function inicio() {
  cabecalho();
  if (window.EVANS_ESCOLHER) setTimeout(() => escolherCurso(true), 50);
  const total = L.filter(feita).length;
  const prox = (S.plano && statusPlano().proxId && L.find(l => l.id === statusPlano().proxId && liberada(l))) || L.find(l => !feita(l) && liberada(l));
  const nProx = prox ? nivelDe(prox) : NIVEIS[NIVEIS.length - 1];
  corLinha(nProx.cor);
  const pts = pontos();
  let estado = "";
  if (S.plano && prox) { const st = statusPlano(); estado = st.dif > 0 ? `${t("adiantado")} (+${st.dif})` : st.dif < 0 ? `${t("atrasado")}: ${-st.dif} ${t("licoesTxt")}` : t("emDia"); }
  else if (!S.plano) estado = `<a href="#plano">${esc(t("fazerPlano"))}</a>`;
  const heroi = `<section class="trajet" style="--cor:${nProx.cor}">
      <div class="ola">${t("ola")}</div>
      ${prox ? `<div class="rotulo"><span class="roundel p">${nProx.cod}</span>${esc(t("proxEstacao"))}</div>
      <h2 class="station">${esc(prox.fr)}</h2>
      <p class="station-tr">${esc(t("licaoN"))} ${prox.id}: ${esc(tema(prox))}</p>
      <div class="acoes"><button class="bt" id="btMeta" data-id="${prox.id}">${esc(t("comecarLicao"))}${ico("seta", "dir")}</button><span class="estado">${estado}</span></div>`
      : `<div class="trofeu-g">${ico("trofeu")}</div><p class="station-tr">${esc(t("fimCurso"))}</p>`}
      <div class="percurso" aria-hidden="true">${NIVEIS.map(n => { const ls = doNivel(n); return `<span style="--cor:${n.cor}"><i style="width:${ls.length ? ls.filter(feita).length / ls.length * 100 : 0}%"></i></span>`; }).join("")}</div>
      <div class="percurso-txt"><span><b>${total}</b>/${L.length} ${esc(t("estacoes"))}</span><span>${rankIco(pts)}<b>${fmtPts(pts)}</b> ${t("pontos")}</span><span>${ico("chama", "fogo")}<b>${sequencia()}</b> ${t("seq")}</span></div>
    </section>`;
  const item = l => {
    const p = S.prog[l.id], bloq = !liberada(l), atual = prox && prox.id === l.id, prem = !bloq && !temAcesso(l);
    return `<button class="licao ${p && p.feita ? "feita" : ""} ${bloq ? "bloq" : ""} ${prem ? "premium" : ""} ${atual ? "atual" : ""}" data-id="${l.id}" ${atual ? 'aria-current="step"' : ""}>
        <span class="num" aria-hidden="true"></span>
        <span class="info"><span class="fr"><span class="n">${l.id}</span>${esc(l.fr)}${bloq ? ico("cadeado", "mini") : prem ? `<span class="tag-premium mini">★</span>` : ""}</span><span class="tr">${esc(tema(l))}</span></span>
        <span class="estrelas">${p ? estrelas(p.melhor || 0) : ""}</span>${atual ? `<span class="balao">${t(S.visto[l.id] ? "continuarAqui" : "comecarAqui")}</span>` : ""}</button>`;
  };
  const secao = n => {
    const ls = doNivel(n), f = ls.filter(feita).length, completo = ls.length && f === ls.length;
    const anterior = anteriorDe(n);
    const aviso = !nivelLiberado(n) ? `<div class="aviso">${esc(txtNivel("avisoNivel", n))} (${t("faltam")} ${doNivel(anterior).filter(l => !feita(l)).length})</div>` : "";
    const fim = completo ? `<div class="aviso ok">${esc(t("parabens" + n.cod))}</div>` : "";
    return `<section class="nivel ${nivelLiberado(n) ? "" : "trancado"}" id="nivel-${n.cod}" style="--cor:${n.cor}"><div class="nivel-topo"><span class="selo">${nivelLiberado(n) ? n.cod : ico("cadeado")}</span>
        <div><h3>${n.nome}${Conta && Conta.paga(doNivel(n)[0]) && !Conta.premium() ? ` <span class="tag-premium">${Conta.tag()}</span>` : ""}</h3><p>${esc(t("nivel_" + n.cod))}</p></div><b>${f}/${ls.length}</b></div>
        <div class="barra fina"><i style="width:${ls.length ? f / ls.length * 100 : 0}%"></i></div>
        ${aviso}${fim}<div class="lista">${ls.map(item).join("")}</div></section>`;
  };
  tela.innerHTML = `<div class="casa"><div class="lado">${heroi}${MODO_TESTE ? `<div class="aviso teste">${esc(t("modoTeste"))}</div>` : ""}</div><div class="linhas">${NIVEIS.map(secao).join("")}</div></div>${rodape()}`;
  tela.querySelectorAll(".licao").forEach(b => b.onclick = () => irLicao(L.find(x => x.id === +b.dataset.id)));
  const bm = $("#btMeta"); if (bm) bm.onclick = () => irLicao(L.find(x => x.id === +bm.dataset.id));
}

function metaHoje() {
  if (!S.plano) return `<button class="cartao meta" onclick="location.hash='plano'">${ico("calendario", "cal")} <b>${t("planoTit")}</b><br><span class="tr">${esc(t("semPlano"))} ${esc(t("criarPlano"))} →</span></button>`;
  const st = statusPlano();
  if (!st.proxId) return `<div class="cartao meta ok">${t("fimPlano")}</div>`;
  const l = L.find(x => x.id === st.proxId), dp = dataPlanejada(l.id), ehHoje = dp <= hoje;
  const est = st.dif > 0 ? `${t("adiantado")} (+${st.dif})` : st.dif < 0 ? `${t("atrasado")}: ${-st.dif} ${t("licoesTxt")}` : t("emDia");
  return `<div class="cartao meta ${st.dif < 0 ? "atras" : ""}"><div class="contador">${t(ehHoje ? "hojeMeta" : "proximaMeta")}${ehHoje ? "" : " · " + fmtData(dp)}</div>
    <div style="margin:6px 0 10px"><b>${l.id}. ${esc(l.fr)}</b> <span class="tr">— ${esc(tema(l))}</span></div>
    <div class="botoes" style="margin:0;align-items:center"><button class="bt" id="btMeta" data-id="${l.id}">${t("estudarAgora")}${ico("seta", "dir")}</button><span class="tr" style="font-size:.85rem">${est}</span></div></div>`;
}

// ---------- lição ----------
let mostrarTrad = false;
function licao(id, aba) {
  const l = L.find(x => x.id === +id); if (!l) return inicio();
  if (!liberada(l)) { avisoBloq(l); location.replace("#inicio"); return; }
  if (!temAcesso(l)) { location.replace("#inicio"); Conta.abrirPaywall(l, nivelDe(l), () => { location.hash = "licao/" + l.id + "/dialogo"; }); return; }
  corLinha(nivelDe(l).cor);
  if (!S.visto[l.id]) { S.visto[l.id] = 1; salvar(); }
  cabecalho(`<small class="selo-mini">${nivelDe(l).cod}</small> ${l.id}. ${esc(l.fr)}`, true);
  const abas = ["dialogo", "vocab", "gramatica", "exercicios", ...(window.EvansFala && window.EvansFala.suportado() ? ["fala"] : []), ...(RQ_OK() && window.Raquel.serve(l) ? ["raquel"] : [])];
  tela.innerHTML = `<div class="sub">${abas.map(a => `<button data-a="${a}" class="${a === aba ? "ativa" : ""}">${ico(a)}${a === "raquel" ? "RAQUEL" : a === "fala" ? esc(window.EvansFala.aba(S.lang)) : t(a)}</button>`).join("")}</div>${IDI.linguaDe(l, S.lang) !== S.lang && aba !== "raquel" ? `<p class="dica aviso-lingua" style="margin:0 0 10px">${esc(t("expOutra").replace("{lingua}", LGS.NOMES[S.lang][IDI.linguaDe(l, S.lang)]))}</p>` : ""}<div id="conteudo"></div>`;
  tela.querySelectorAll(".sub button").forEach(b => b.onclick = () => { pararVoz(); if (window.EvansFala) window.EvansFala.parar(); location.replace("#licao/" + l.id + "/" + b.dataset.a); });
  const c = $("#conteudo");
  if (aba === "vocab") return vocab(l, c);
  if (aba === "gramatica") { c.innerHTML = `<div class="cartao gram">${gramDe(l)}</div>
      <div class="botoes"><button class="bt" onclick="location.replace('#licao/${l.id}/exercicios')">${t("comecar")}</button></div>`; return; }
  if (aba === "raquel") return raquelPainel(l, c);
  if (aba === "exercicios") return exercicios(l, c);
  if (aba === "fala" && window.EvansFala) return window.EvansFala.painel(l, c, {
    lang: S.lang, IDI, S, salvar, esc, ico, falar, pararVoz, som,
    frases: x => x.dlg.map((d, i) => [limparFala(d[1]), dlgTr(x, i)]),
    voltar: x => location.replace("#licao/" + x.id + "/dialogo"), irExercicios: x => location.replace("#licao/" + x.id + "/exercicios")
  });
  dialogo(l, c);
}

function dialogo(l, c) {
  const pessoas = unicos(l.dlg.map(d => d[0]));
  const rotTudo = on => on ? `${ico("parar")}${t("parar")}` : `${ico("play")}${t("ouvirTudo")}`;
  c.innerHTML = `<div class="botoes"><button class="bt" id="tudo">${rotTudo(false)}</button>
      <button class="bt sec" id="trad">${t(mostrarTrad ? "esconderTrad" : "mostrarTrad")}</button></div>
    <div class="cartao conversa">${l.dlg.map((d, i) => `<div class="fala lado${pessoas.indexOf(d[0]) % 2}" style="--i:${i}"><span class="quem"><span class="av" style="--h:${(pessoas.indexOf(d[0]) * 137) % 360}">${esc(d[0].replace(/^(M\.|Mme|Mlle)\s*/, "").charAt(0))}</span>${esc(d[0])}</span>
      <div class="txt"><div>${esc(d[1])}</div><div class="trad" ${mostrarTrad ? "" : "hidden"}>${esc(dlgTr(l, i))}</div></div>
      <button class="som" data-i="${i}" aria-label="ouvir">${ico("som")}</button></div>`).join("")}</div>`;
  const sons = [...c.querySelectorAll(".som")];
  const marcar = i => sons.forEach((s, j) => s.classList.toggle("tocando", j === i));
  sons.forEach(b => b.onclick = async () => { pararVoz(); marcar(+b.dataset.i); await falar(l.dlg[b.dataset.i][1]); marcar(-1); });
  let tocando = false;
  $("#tudo").onclick = async () => {
    const bt = $("#tudo");
    if (tocando) { tocando = false; pararVoz(); marcar(-1); bt.innerHTML = rotTudo(false); return; }
    tocando = true; bt.innerHTML = rotTudo(true); pararVoz();
    for (let i = 0; i < l.dlg.length && tocando; i++) { marcar(i); await falar(l.dlg[i][1]); await new Promise(r => setTimeout(r, 350)); }
    tocando = false; marcar(-1); if (bt.isConnected) bt.innerHTML = rotTudo(false);
  };
  $("#trad").onclick = () => { mostrarTrad = !mostrarTrad; dialogo(l, c); };
}

function vocab(l, c) {
  c.innerHTML = `<div class="voc">${l.voc.map((v, i) => `<div class="item"><div><b>${esc(v[0])}</b><div class="tr">${esc(vocTr(l, i))}</div></div>
    <button class="som" data-i="${i}" aria-label="ouvir">${ico("som")}</button></div>`).join("")}</div>`;
  c.querySelectorAll(".som").forEach(b => b.onclick = async () => { b.classList.add("tocando"); await falar(l.voc[b.dataset.i][0]); b.classList.remove("tocando"); });
}

// ---------- sons (sintetizados, sem arquivos) ----------
let actx;
function som(tipo) {
  if (S.sfx === false) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const N = { certo: [[659, 0, .1], [988, .09, .22]], errado: [[196, 0, .16], [165, .12, .26]], toque: [[1200, 0, .03]],
      fim: [[523, 0, .12], [659, .11, .12], [784, .22, .12], [1047, .33, .4]], combo: [[784, 0, .08], [988, .07, .08], [1319, .14, .2]] }[tipo];
    const t0 = actx.currentTime;
    N.forEach(([f, d0, d]) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = tipo === "errado" ? "square" : "triangle"; o.frequency.value = f;
      const vol = tipo === "errado" ? .05 : tipo === "toque" ? .04 : .16;
      g.gain.setValueAtTime(.0001, t0 + d0); g.gain.exponentialRampToValueAtTime(vol, t0 + d0 + .015); g.gain.exponentialRampToValueAtTime(.0001, t0 + d0 + d);
      o.connect(g).connect(actx.destination); o.start(t0 + d0); o.stop(t0 + d0 + d + .05);
    });
  } catch (e) {}
}
const vibrar = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };

// ---------- mascote: Plouf, o peixinho do curso (personagem original) ----------
let MASC_N = 0;
const MASCOTE = (estado = "") => { const u = "pf" + (++MASC_N); return `<svg class="mascote ${estado}" viewBox="0 0 120 110" aria-hidden="true">
 <defs>
  <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient>
  <linearGradient id="${u}n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="s2"/><stop offset="1" class="s3"/></linearGradient>
  <radialGradient id="${u}o" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#3B5AA8"/><stop offset="1" stop-color="#0E173A"/></radialGradient>
 </defs>
 <g class="perfil">
  <g class="fita"><path class="lenco" d="M70 76 C60 84 50 86 40 96 L50 98 C58 90 66 86 76 80 Z"/></g>
  <g class="cauda"><path fill="url(#${u}n)" d="M34 54 C22 38 12 30 4 30 C11 44 11 64 4 78 C12 78 22 70 34 54 Z"/>
   <path class="risco" d="M28 54 L10 40 M28 54 L8 54 M28 54 L10 68"/></g>
  <g class="dorsal"><path fill="url(#${u}n)" d="M46 34 C52 14 72 12 84 30 Z"/><path class="risco" d="M56 30 L58 20 M66 30 L68 18 M76 30 L76 22"/></g>
  <ellipse class="pe pe1" cx="60" cy="88" rx="7" ry="4"/><ellipse class="pe pe2" cx="78" cy="88" rx="7" ry="4"/>
  <path fill="url(#${u}c)" d="M32 55 C32 32 54 26 74 27 C98 28 112 42 112 56 C112 73 95 85 72 85 C49 85 32 75 32 55 Z"/>
  <path class="barriga" d="M46 66 C58 84 94 84 108 62 C96 76 62 78 46 66 Z"/>
  <path class="escama" d="M48 46 q5 -6 10 0 M58 40 q5 -6 10 0 M54 54 q5 -6 10 0 M64 48 q5 -6 10 0 M44 58 q5 -6 10 0"/>
  <ellipse class="luz" cx="70" cy="35" rx="13" ry="4" transform="rotate(-10 70 35)"/>
  <path class="lenco" d="M76 30 C83 48 83 66 76 82 L85 82 C92 66 92 48 85 30 Z"/><circle class="bolinha" cx="80" cy="44" r="1.6"/><circle class="bolinha" cx="82" cy="58" r="1.6"/><circle class="bolinha" cx="80" cy="72" r="1.6"/>
  <g class="peitoral"><path fill="url(#${u}n)" d="M64 58 C54 63 53 75 62 76 C70 72 72 64 64 58 Z"/></g>
  <g class="olhos"><circle class="olho" cx="96" cy="47" r="10"/><circle fill="url(#${u}o)" cx="98.5" cy="48" r="6.3"/><circle class="brilho" cx="100.5" cy="45.5" r="2.2"/><circle class="brilho" cx="96.5" cy="51" r="1"/></g>
  <ellipse class="bochecha" cx="101" cy="63" rx="4" ry="2.6"/>
  <path class="boca" d="M104 67 q4 3 7 -2"/>
  <g transform="rotate(14 82 25)"><ellipse class="boina" cx="82" cy="25" rx="19" ry="6.5"/><ellipse class="boina-luz" cx="77" cy="22.5" rx="8" ry="1.6"/><rect class="boina" x="80.5" y="15" width="3" height="6" rx="1.5"/></g>
 </g>
 <g class="frente"><g class="corpo">
  <g class="nuvem"><path d="M38 14 a8 8 0 0 1 14 -6 a10 10 0 0 1 18 2 a7 7 0 0 1 4 13 h-34 a7 7 0 0 1 -2 -9 z"/><path class="chuva" d="M44 26 l-2 6 M56 26 l-2 6 M68 26 l-2 6"/></g>
  <g class="brilhos"><path d="M14 30 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path d="M104 22 l1.6 4.8 4.8 1.6 -4.8 1.6 -1.6 4.8 -1.6 -4.8 -4.8 -1.6 4.8 -1.6z"/><path d="M108 70 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4z"/></g>
  <g class="peitoral esq"><path fill="url(#${u}n)" d="M28 58 C12 50 4 58 6 70 C16 74 24 70 30 64 Z"/></g>
  <g class="peitoral dir"><path fill="url(#${u}n)" d="M92 58 C108 50 116 58 114 70 C104 74 96 70 90 64 Z"/></g>
  <path fill="url(#${u}n)" class="dorsal-f" d="M50 28 C56 10 68 10 72 26 Z"/>
  <ellipse class="pe" cx="49" cy="94" rx="8" ry="4.2"/><ellipse class="pe" cx="71" cy="94" rx="8" ry="4.2"/>
  <ellipse fill="url(#${u}c)" cx="60" cy="58" rx="35" ry="33"/>
  <ellipse class="barriga" cx="60" cy="73" rx="21" ry="14"/>
  <path class="escama" d="M34 46 q4 -5 8 0 M78 46 q4 -5 8 0 M38 56 q4 -5 8 0 M74 56 q4 -5 8 0"/>
  <ellipse class="luz" cx="46" cy="34" rx="10" ry="4" transform="rotate(-25 46 34)"/>
  <g class="olhos"><circle class="olho" cx="47" cy="52" r="11.5"/><circle class="olho" cx="73" cy="52" r="11.5"/>
   <circle class="iris" fill="url(#${u}o)" cx="48.5" cy="53.5" r="7"/><circle class="iris" fill="url(#${u}o)" cx="71.5" cy="53.5" r="7"/>
   <circle class="brilho" cx="51" cy="50.5" r="2.6"/><circle class="brilho" cx="74" cy="50.5" r="2.6"/><circle class="brilho" cx="46.5" cy="57" r="1.1"/><circle class="brilho" cx="69.5" cy="57" r="1.1"/></g>
  <path class="sobr" d="M36 40 Q42 37 51 32"/><path class="sobr" d="M84 40 Q78 37 69 32"/>
  <g class="boca-feliz"><path class="boca-cheia" d="M49 68 Q60 82 71 68 Z"/><path class="lingua" d="M54 74 Q60 79 66 74 Q60 71 54 74 Z"/></g>
  <path class="boca boca-triste" d="M50 76 Q60 67 70 76"/>
  <path class="lagrima" d="M37 64 Q32 71 37 75 Q42 71 37 64 Z"/>
  <ellipse class="bochecha" cx="35" cy="67" rx="5" ry="3"/><ellipse class="bochecha" cx="85" cy="67" rx="5" ry="3"/>
  <path class="lenco" d="M28 80 Q60 96 92 80 L90 88 Q60 104 30 88 Z"/><circle class="bolinha" cx="44" cy="90" r="1.6"/><circle class="bolinha" cx="60" cy="93" r="1.6"/><circle class="bolinha" cx="76" cy="90" r="1.6"/>
  <g class="fita"><path class="lenco" d="M70 89 L80 104 L68 101 Z"/></g>
  <g transform="rotate(-8 60 27)"><ellipse class="boina" cx="60" cy="27" rx="26" ry="8"/><ellipse class="boina-luz" cx="52" cy="24" rx="11" ry="2"/><rect class="boina" x="58.5" y="15" width="3" height="7" rx="1.5"/></g>
 </g></g></svg>`; };

// Plouf nadando pela tela, por trás das lições
const reduzMov = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const Peixe = (() => {
  let timer = null, parado = false, x = 30, y = 160;
  const n = () => document.getElementById("nadador");
  const montar = () => {
    if (n()) return;
    const aq = document.createElement("div"); aq.id = "aquario"; aq.setAttribute("aria-hidden", "true");
    aq.innerHTML = `<div class="nadador" id="nadador"><div class="vira">${MASCOTE("nada")}</div><span class="bolhas"><i></i><i></i><i></i><i></i></span></div>`;
    document.body.appendChild(aq);
    n().style.transform = `translate(${x}px,${y}px)`;
  };
  const ir = (nx, ny, seg) => { const e = n(); e.style.transition = `transform ${seg}s cubic-bezier(.45,.05,.55,.95)`; e.style.transform = `translate(${nx}px,${ny}px)`; x = nx; y = ny; };
  const nadar = () => {
    clearTimeout(timer); timer = null;
    if (parado || !n() || !document.body.classList.contains("com-peixe")) return;
    const e = n(), s = e.offsetWidth || 90, W = innerWidth, H = innerHeight;
    const nx = 10 + Math.random() * Math.max(10, W - s - 20), ny = 70 + Math.random() * Math.max(10, H - s - 170);
    const seg = Math.max(2.6, Math.hypot(nx - x, ny - y) / 85);
    e.style.setProperty("--dir", nx >= x ? 1 : -1);
    if (reduzMov) { ir(W - s - 16, H - s - 150, 0); return; }
    ir(nx, ny, seg);
    timer = setTimeout(nadar, seg * 1000 + 400 + Math.random() * 1600);
  };
  return {
    ligar() { montar(); document.body.classList.add("com-peixe"); if (!timer && !parado) nadar(); },
    desligar() { document.body.classList.remove("com-peixe", "peixe-frente"); clearTimeout(timer); timer = null; parado = false; if (n()) n().className = "nadador"; },
    reagir(ok) {
      montar(); parado = true; clearTimeout(timer); timer = null;
      const e = n(), s = e.offsetWidth || 90, pe = document.getElementById("qPe");
      const topo = innerHeight - (pe ? pe.offsetHeight : 150) - s - 6;
      const nx = Math.min(innerWidth - s * 1.2 - 14, (innerWidth + 820) / 2 - s * 1.2);
      e.className = "nadador parado " + (ok ? "feliz" : "triste");
      document.body.classList.add("peixe-frente");
      ir(nx, Math.max(60, topo), reduzMov ? 0 : .55);
    },
    retomar() { parado = false; document.body.classList.remove("peixe-frente"); if (n()) n().className = "nadador"; nadar(); }
  };
})();

// ---------- cenário: fundo do oceano ----------
function montarOceano() {
  if (document.getElementById("fundo")) return;
  const f = document.createElement("div"); f.id = "fundo"; f.setAttribute("aria-hidden", "true");
  const r = (a, b) => a + Math.random() * (b - a);
  const raios = Array.from({ length: 6 }, (_, k) => `<i style="left:${8 + k * 16 + r(-4, 4)}%;--w:${r(60, 160)}px;--d:${r(7, 13)}s;--a:${-r(0, 10)}s"></i>`).join("");
  const bolhas = Array.from({ length: 22 }, () => `<i style="left:${r(0, 100)}%;--s:${r(4, 16)}px;--d:${r(9, 22)}s;--a:${-r(0, 22)}s;--x:${r(-30, 30)}px"></i>`).join("");
  const peixinho = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 C6 -7 18 -7 24 0 C18 7 6 7 0 0 Z M24 0 L32 -6 L31 0 L32 6 Z"/>`;
  const cardume = `<svg viewBox="0 0 200 80">${[[10, 20, 1], [44, 8, .8], [40, 40, 1.1], [80, 24, .9], [76, 56, .7], [118, 36, 1], [112, 10, .75], [150, 26, .85]].map(p => peixinho(...p)).join("")}</svg>`;
  const alga = (x, h, cor, d, a) => `<path class="alga" style="--d:${d}s;--a:${a}s" d="M${x} 220 C${x - 18} ${220 - h * .35} ${x + 18} ${220 - h * .65} ${x} ${220 - h}" stroke="${cor}"/>`;
  const coral = (x, cor, e) => `<g class="coral" style="--d:${r(4, 7)}s" transform="translate(${x} 0) scale(${e})"><path stroke="${cor}" d="M0 220 V170 M0 190 L-16 160 M0 178 L14 146 M-16 160 L-24 140 M-16 160 L-6 138 M14 146 L6 126 M14 146 L26 130"/></g>`;
  const anemona = x => `<g class="anemona" transform="translate(${x} 200)">${Array.from({ length: 9 }, (_, k) => `<path style="--k:${k}" d="M0 0 Q${(k - 4) * 4} -16 ${(k - 4) * 6} -30"/>`).join("")}<ellipse cx="0" cy="4" rx="16" ry="8"/></g>`;
  const estrela = (x, y) => `<path class="estrela-mar" transform="translate(${x} ${y})" d="M0 -12 L3.5 -4 12 -3.5 5.5 2 7.5 11 0 6 -7.5 11 -5.5 2 -12 -3.5 -3.5 -4 Z"/>`;
  const leito = `<svg viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice">
    <defs><linearGradient id="areia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4C6696"/><stop offset="1" stop-color="#263A66"/></linearGradient></defs>
    <path fill="#16305F" d="M0 170 C200 140 380 175 600 150 C820 128 1000 168 1200 145 C1320 132 1400 150 1440 145 V220 H0 Z"/>
    ${[[60, 150, "#1E7F73", 6, -1], [90, 110, "#25A08A", 7.5, -3], [300, 170, "#1E7F73", 8, -2], [330, 120, "#2FD08A", 6.5, -4], [700, 140, "#25A08A", 7, -1], [1010, 180, "#1E7F73", 9, -5], [1040, 120, "#2FD08A", 6, -2], [1300, 150, "#25A08A", 8, -3], [1330, 100, "#1E7F73", 7, -6]].map(a => alga(...a)).join("")}
    ${coral(470, "#FF5A8C", 1)}${coral(860, "#FF7A45", 1.2)}${coral(1180, "#B08BFF", .9)}${coral(200, "#FF7A45", .8)}
    <path fill="url(#areia)" d="M0 192 C180 176 360 198 560 186 C760 174 940 200 1140 188 C1280 180 1380 192 1440 188 V220 H0 Z"/>
    <ellipse fill="#1A2C55" cx="620" cy="196" rx="46" ry="16"/><ellipse fill="#22386A" cx="660" cy="200" rx="30" ry="11"/><ellipse fill="#1A2C55" cx="1390" cy="198" rx="34" ry="12"/>
    ${anemona(960)}${anemona(160)}${estrela(560, 205)}${estrela(1240, 208)}
    <path class="concha" transform="translate(380 206)" d="M-10 4 A10 10 0 0 1 10 4 Z M0 4 L0 -6 M-5 4 L-3 -5 M5 4 L3 -5"/>
    ${Array.from({ length: 40 }, () => `<circle fill="#7F93C2" opacity=".35" cx="${r(0, 1440)}" cy="${r(196, 218)}" r="${r(.8, 2)}"/>`).join("")}
  </svg>`;
  const agua = `<svg class="agua-viva" viewBox="0 0 60 110"><path class="sino" d="M4 34 C4 8 56 8 56 34 C48 30 40 36 30 32 C20 36 12 30 4 34 Z"/>
    ${[12, 22, 30, 38, 48].map((x, k) => `<path class="tent" style="--k:${k}" d="M${x} 33 C${x - 6} 55 ${x + 6} 75 ${x} 100"/>`).join("")}</svg>`;

  // fauna marinha passando ao fundo
  const SV = {
    tartaruga: `<svg viewBox="0 0 120 80"><g class="nb nb1"><path fill="#6FAF88" d="M34 52 C28 62 20 66 14 62 C20 58 26 54 32 48 Z"/></g><g class="nb nb2"><path fill="#6FAF88" d="M34 28 C28 18 20 14 14 18 C20 22 26 26 32 32 Z"/></g>
      <path fill="#6FAF88" d="M24 40 L12 37 L12 43 Z"/>
      <g class="nf nf1"><path fill="#7FC49A" d="M70 48 C80 62 92 70 100 66 C92 60 82 52 74 44 Z"/></g><g class="nf nf2"><path fill="#7FC49A" d="M70 32 C80 18 92 10 100 14 C92 20 82 28 74 36 Z"/></g>
      <ellipse cx="96" cy="40" rx="13" ry="9" fill="#8DCDA4"/><circle cx="101" cy="37" r="2.2" fill="#13204A"/><circle cx="101.7" cy="36.3" r=".7" fill="#fff"/>
      <ellipse cx="56" cy="40" rx="33" ry="22" fill="#2F7A5C"/><ellipse cx="56" cy="40" rx="28" ry="18" fill="#3E9471"/>
      <path fill="#5DB389" d="M50 30 l6 -5 7 5 -2 8 -9 0 z M38 38 l5 -6 6 2 1 8 -6 4 z M70 38 l-5 -6 -6 2 -1 8 6 4 z M50 50 l6 5 7 -5 -2 -8 -9 0 z"/>
      <ellipse cx="50" cy="31" rx="12" ry="3" fill="#fff" opacity=".18"/></svg>`,
    baleia: `<svg viewBox="0 0 300 120"><g class="cauda-b"><path fill="#2B4E8E" d="M44 58 L20 44 C10 38 2 40 4 47 L16 60 L4 73 C2 80 10 82 20 76 L44 64 Z"/></g>
      <path fill="#2B4E8E" d="M290 62 C285 38 240 26 180 26 C120 26 70 38 40 56 L40 66 C70 84 120 96 180 96 C240 96 285 84 290 62 Z"/>
      <path fill="#5F82C4" d="M286 70 C270 88 220 96 180 95 C140 94 100 88 70 78 C110 84 170 86 230 80 C254 78 272 74 286 70 Z"/>
      <path stroke="#3C5FA2" stroke-width="2" fill="none" d="M150 84 L240 80 M140 88 L236 86"/>
      <path fill="#244380" d="M196 82 C192 100 180 112 170 110 C178 100 186 90 190 80 Z"/><circle cx="252" cy="62" r="3" fill="#0E173A"/></svg>`,
    tubarao: `<svg viewBox="0 0 200 70"><path fill="#24427A" d="M196 38 C180 28 150 22 110 24 L96 4 L86 24 C60 26 34 30 20 34 L4 20 L10 38 L2 56 L22 42 C40 46 70 50 100 50 L108 62 L116 50 C150 50 180 46 196 38 Z"/><circle cx="176" cy="34" r="1.8" fill="#0E173A"/></svg>`,
    arraia: `<svg viewBox="0 0 170 110"><path stroke="#4565AE" stroke-width="3" stroke-linecap="round" fill="none" d="M50 55 C34 56 18 50 2 56"/>
      <g class="asa asa-c"><path fill="#4A6CB8" d="M118 55 C104 36 80 8 48 2 C62 22 66 40 60 55 Z"/></g>
      <g class="asa asa-b"><path fill="#4A6CB8" d="M118 55 C104 74 80 102 48 108 C62 88 66 70 60 55 Z"/></g>
      <ellipse cx="94" cy="55" rx="32" ry="13" fill="#5B7FCB"/><path fill="#5B7FCB" d="M124 48 q10 -4 12 4 q-6 -2 -10 2 z M124 62 q10 4 12 -4 q-6 2 -10 -2 z"/>
      <circle cx="118" cy="49" r="1.8" fill="#0E173A"/><circle cx="118" cy="61" r="1.8" fill="#0E173A"/></svg>`,
    polvo: `<svg viewBox="0 0 90 120">${[14, 24, 34, 42, 48, 56, 66, 76].map((x, k) => `<path class="tentaculo" style="--k:${k}" stroke="#D9577A" stroke-width="7" stroke-linecap="round" fill="none" d="M${x * .6 + 18} 52 C${x - 6} 72 ${x + 8} 88 ${x} 108"/>`).join("")}
      <path fill="#E76F8E" d="M45 6 C20 6 12 30 16 46 C18 58 72 58 74 46 C78 30 70 6 45 6 Z"/><ellipse cx="36" cy="22" rx="9" ry="4" fill="#fff" opacity=".22"/>
      <circle cx="34" cy="40" r="6" fill="#fff"/><circle cx="56" cy="40" r="6" fill="#fff"/><circle cx="35" cy="41" r="3" fill="#13204A"/><circle cx="57" cy="41" r="3" fill="#13204A"/>
      <circle cx="28" cy="34" r="2" fill="#F59AB2"/><circle cx="62" cy="30" r="2.5" fill="#F59AB2"/><circle cx="48" cy="18" r="2" fill="#F59AB2"/></svg>`,
    cavalo: `<svg viewBox="0 0 60 110"><g class="barbatana"><path fill="#FFE08A" d="M34 44 C46 42 50 52 42 58 Z"/></g>
      <path fill="none" stroke="#F2B533" stroke-width="11" stroke-linecap="round" d="M30 18 C38 30 34 44 28 56 C22 70 34 76 32 88 C30 100 16 100 16 90 C16 84 24 84 24 90"/>
      <path fill="#F2B533" d="M24 10 C30 4 40 8 40 16 L54 18 L54 24 L38 24 C34 30 26 30 22 24 Z"/>
      <path fill="none" stroke="#FFD56B" stroke-width="2" d="M36 34 l6 -1 M34 46 l6 0 M30 58 l6 1 M30 70 l6 1"/>
      <path fill="#F2B533" d="M26 8 l2 -6 4 5 z"/><circle cx="32" cy="15" r="2.6" fill="#13204A"/><circle cx="32.8" cy="14.2" r=".8" fill="#fff"/></svg>`,
    caranguejo: `<svg viewBox="0 0 90 56">${[0, 1, 2].map(k => `<path class="perna pe${k}" stroke="#C9432F" stroke-width="3" stroke-linecap="round" fill="none" d="M${32 - k * 4} ${34 + k * 2} l-${12 + k * 2} ${8 + k * 2}"/><path class="perna pd${k}" stroke="#C9432F" stroke-width="3" stroke-linecap="round" fill="none" d="M${58 + k * 4} ${34 + k * 2} l${12 + k * 2} ${8 + k * 2}"/>`).join("")}
      <g class="garra ge"><path stroke="#C9432F" stroke-width="3.5" fill="none" d="M28 28 L16 18"/><path fill="#E8553B" d="M16 18 C4 18 4 4 14 4 C10 8 12 12 18 12 Z"/></g>
      <g class="garra gd"><path stroke="#C9432F" stroke-width="3.5" fill="none" d="M62 28 L74 18"/><path fill="#E8553B" d="M74 18 C86 18 86 4 76 4 C80 8 78 12 72 12 Z"/></g>
      <ellipse cx="45" cy="32" rx="20" ry="12" fill="#E8553B"/><ellipse cx="40" cy="27" rx="8" ry="3" fill="#fff" opacity=".25"/>
      <path stroke="#C9432F" stroke-width="2.5" d="M40 22 V14 M50 22 V14"/><circle cx="40" cy="13" r="3.5" fill="#fff"/><circle cx="50" cy="13" r="3.5" fill="#fff"/><circle cx="40.5" cy="13.5" r="1.8" fill="#13204A"/><circle cx="50.5" cy="13.5" r="1.8" fill="#13204A"/>
      <path stroke="#13204A" stroke-width="1.8" fill="none" stroke-linecap="round" d="M41 36 q4 3 8 0"/></svg>`,
    tropical: (c1, c2) => `<svg viewBox="0 0 64 40"><g class="cauda-t"><path fill="${c2}" d="M12 20 L0 8 L3 20 L0 32 Z"/></g>
      <path fill="${c2}" d="M26 7 C30 0 40 0 44 6 Z M26 33 C30 40 40 40 44 34 Z"/>
      <path fill="${c1}" d="M8 20 C16 4 40 2 56 20 C40 38 16 36 8 20 Z"/>
      <path fill="${c2}" d="M24 7 C22 14 22 26 24 33 L30 34 C28 26 28 14 30 6 Z M38 6 C36 14 36 26 38 34 L42 33 C40 26 40 14 42 7 Z" opacity=".9"/>
      <circle cx="49" cy="17" r="3" fill="#fff"/><circle cx="49.6" cy="17.2" r="1.6" fill="#13204A"/></svg>`
  };
  const B = (svg, cls, st) => `<div class="bicho ${cls}" style="${st}"><div class="mov"><div class="flip">${svg}</div></div></div>`;
  const faunaLonge = B(SV.baleia, "esq longe", "--t:9%;--w:min(420px,85vw);--d:110s;--a:-35s;--b:9s") + B(SV.tubarao, "longe", "--t:36%;--w:min(220px,45vw);--d:75s;--a:-60s;--b:6s");
  const faunaPerto = B(SV.tartaruga, "meio", "--t:24%;--w:min(150px,34vw);--d:46s;--a:-12s;--b:5s")
    + B(SV.arraia, "esq meio", "--t:52%;--w:min(180px,40vw);--d:58s;--a:-40s;--b:7s")
    + B(SV.polvo, "esq polvo", "--t:62%;--w:min(76px,18vw);--d:70s;--a:-22s;--b:3.5s")
    + B(SV.cavalo, "cavalo", "--t:40%;--w:min(48px,12vw);--d:90s;--a:-70s;--b:3s")
    + B(SV.tropical("#FFD23F", "#2D7FE0"), "perto", "--t:30%;--w:min(64px,15vw);--d:26s;--a:-5s;--b:2.5s")
    + B(SV.tropical("#3BA7FF", "#FFD23F"), "esq perto", "--t:46%;--w:min(56px,13vw);--d:32s;--a:-18s;--b:2.2s")
    + B(SV.tropical("#B08BFF", "#FFC23D"), "perto", "--t:70%;--w:min(52px,12vw);--d:29s;--a:-9s;--b:2.8s")
    + B(SV.tropical("#FF8FB1", "#7FE3C3"), "esq perto", "--t:16%;--w:min(48px,11vw);--d:36s;--a:-27s;--b:2.4s");
  const caranguejo = `<div class="caranguejo"><div class="mov">${SV.caranguejo}</div></div>`;
  f.innerHTML = `<div class="raios">${raios}</div><div class="fauna">${faunaLonge}</div><div class="cardume c1">${cardume}</div><div class="cardume c2">${cardume}</div>${agua}<div class="fauna">${faunaPerto}</div><div class="bolhas-fundo">${bolhas}</div><div class="leito">${leito}</div>${caranguejo}`;
  document.body.prepend(f);
  const est = document.createElement("div"); est.id = "estouros"; est.setAttribute("aria-hidden", "true"); document.body.appendChild(est);
  if (!reduzMov) document.addEventListener("pointerdown", e => {
    const alvo = e.target.closest("button, .bt, .bt3d, a, .licao"); if (!alvo) return;
    for (let k = 0; k < 7; k++) {
      const b = document.createElement("i"); const ang = Math.random() * Math.PI * 2, dist = 18 + Math.random() * 30;
      b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--tx:${Math.cos(ang) * dist}px;--ty:${Math.sin(ang) * dist - 30}px;--s:${4 + Math.random() * 8}px`;
      est.appendChild(b); setTimeout(() => b.remove(), 900);
    }
  }, { passive: true });
}

// ---------- exercícios (estilo Duolingo) ----------
const normTxt = s => String(s).toLowerCase().replace(/ß/g, "ss").replace(/[’`]/g, "'").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\([^)]*\)/g, "").replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim();
const semAcento = s => normTxt(s);
// formas contraídas e completas valem igual (What's = What is, geht's = geht es, pra = para, num = em um…)
const CONTRACOES = {
  en: [[/^can'?t$|^cannot$/, ["cannot", "can not"]], [/^won't$/, ["will not"]], [/^shan't$/, ["shall not"]], [/^(\w+)n't$/, ["$1 not"]],
    [/^let's$/, ["let us"]], [/^(\w+)'m$/, ["$1 am"]], [/^(\w+)'re$/, ["$1 are"]], [/^(\w+)'ve$/, ["$1 have"]],
    [/^(\w+)'ll$/, ["$1 will"]], [/^(\w+)'d$/, ["$1 would", "$1 had"]], [/^(\w+)'s$/, ["$1 is", "$1 has"]]],
  de: [[/^(\w+)'s$/, ["$1 es"]], [/^ins$/, ["in das"]], [/^im$/, ["in dem"]], [/^ans$/, ["an das"]], [/^am$/, ["an dem"]],
    [/^zum$/, ["zu dem"]], [/^zur$/, ["zu der"]], [/^vom$/, ["von dem"]], [/^beim$/, ["bei dem"]]],
  fr: [[/^t'es$/, ["tu es"]], [/^t'as$/, ["tu as"]], [/^y'a$/, ["il y a"]], [/^j'suis$/, ["je suis"]]],
  pt: [[/^pra$/, ["para", "para a"]], [/^pro$/, ["para o"]], [/^pras$/, ["para as"]], [/^pros$/, ["para os"]], [/^ta$/, ["esta"]], [/^to$/, ["estou"]],
    [/^tava$/, ["estava"]], [/^ce$/, ["voce"]], [/^ne$/, ["nao e"]], [/^num$/, ["em um"]], [/^numa$/, ["em uma"]], [/^nuns$/, ["em uns"]],
    [/^numas$/, ["em umas"]], [/^dum$/, ["de um"]], [/^duma$/, ["de uma"]], [/^duns$/, ["de uns"]], [/^dumas$/, ["de umas"]]],
  es: [[/^pa'?$/, ["para"]]]
};
function formas(s) {
  const regras = CONTRACOES[IDI.cod] || [];
  let res = [""];
  for (const w of normTxt(s).split(" ").filter(Boolean)) {
    const ops = [w];
    for (const [re, exp] of regras) if (re.test(w)) { exp.forEach(e => ops.push(w.replace(re, e))); break; }
    res = res.flatMap(r => ops.map(o => (r ? r + " " : "") + o));
    if (res.length > 256) res = res.slice(0, 256);
  }
  return res;
}
const mesmaFrase = (a, b) => { const A = new Set(formas(a)); return formas(b).some(x => A.has(x)); };
const comAcento = s => String(s).toLowerCase().replace(/[’`]/g, "'").replace(/\([^)]*\)/g, "").replace(/[.,!?;:«»"“”„…]/g, " ").replace(/\s+/g, " ").trim();
const blocosDe = s => String(s).replace(/[«»"“”„]/g, "").split(/\s+/).map(w => w.replace(/[.,!?;:…]+$/g, "")).filter(w => w && /[\p{L}\p{N}]/u.test(w));
const unicos = a => [...new Set(a)];

function montarQuiz(l) {
  // lições com mais conteúdo (ex.: A1 ampliado) ganham mais questões, sorteadas a cada vez
  const idx = 1, trd = d => d[2], q = [];
  const VT = x => x.voc.map((v, i) => [v[0], vocTr(x, i)]), lv = VT(l), ld = l.dlg.map((d, i) => [d[0], d[1], dlgTr(l, i)]);
  const grande = lv.length >= 16;
  embaralhar(l.ex).slice(0, 6).forEach(e => q.push({ tipo: "lacuna", texto: e[0], certa: e[1], ops: embaralhar(e[2]), falar: e[0].replace("___", e[1]) }));
  const vs = embaralhar(lv); let p = 0;
  const tira = n => { const r = vs.slice(p, p + n); p += n; return r; };
  tira(3).forEach(v => q.push({ tipo: "sentido", texto: v[0], certa: v[idx], ops: embaralhar(unicos([v[idx], ...embaralhar(lv.filter(x => x !== v)).map(x => x[idx])]).slice(0, 4)), falar: v[0] }));
  tira(grande ? 2 : 1).forEach(vo => q.push({ tipo: "ouvir", certa: vo[0], ops: embaralhar(unicos([vo[0], ...embaralhar(lv.filter(x => x !== vo)).slice(0, 2).map(x => x[0])])), falar: vo[0] }));
  q.push({ tipo: "pares", pares: tira(4).map(v => [v[0], v[idx]]) });
  if (grande) q.push({ tipo: "pares", pares: tira(4).map(v => [v[0], v[idx]]) });
  vs.slice(p).filter(v => !/[→/…(]/.test(v[0]) && v[0].split(" ").length <= 3).slice(0, grande ? 2 : 1)
    .forEach(v => {
      // mais de uma palavra pode ter a mesma tradução (ex.: "nome" = name / first name): todas valem
      const alvo = semAcento(v[idx]);
      const aceitas = unicos([v[0], ...L.flatMap(VT).filter(x => semAcento(x[idx]) === alvo).flatMap(x => x[0].split(" / "))]);
      q.push({ tipo: "escrever", texto: v[idx], certa: v[0], aceitas, falar: v[0] });
    });
  const ds = embaralhar(ld);
  ds.slice(0, 2).forEach(d => q.push({ tipo: "traduzir", texto: d[1], certa: trd(d), ops: embaralhar(unicos([trd(d), ...embaralhar(ld.filter(x => x !== d)).map(trd)]).slice(0, 3)), falar: d[1] }));
  const todas = unicos(blocosDe(ld.map(d => d[1]).join(" ")));
  ds.slice(2).filter(d => { const n = blocosDe(d[1]).length; return n >= 3 && n <= 10; }).slice(0, 3).forEach((d, k) => {
    const certas = blocosDe(d[1]);
    const distr = embaralhar(todas.filter(w => !certas.map(normTxt).includes(normTxt(w)))).slice(0, 3);
    q.push({ tipo: k === 2 ? "ditado" : "montar", texto: trd(d), certa: d[1], blocos: embaralhar([...certas, ...distr]), falar: d[1] });
  });
  return embaralhar(q);
}

function confete(alvo) {
  const cores = NIVEIS.map(n => n.cor), caixa = document.createElement("div");
  caixa.className = "confete"; caixa.setAttribute("aria-hidden", "true");
  for (let k = 0; k < 90; k++) {
    const i = document.createElement("i");
    i.style.cssText = `--x:${Math.random() * 100}vw;--dx:${(Math.random() - .5) * 40}vw;--r:${Math.random() * 900 - 450}deg;--d:${1.8 + Math.random() * 1.6}s;--a:${Math.random() * .4}s;background:${cores[k % cores.length]};${Math.random() < .3 ? "border-radius:50%;" : ""}`;
    caixa.appendChild(i);
  }
  (alvo || document.body).appendChild(caixa); setTimeout(() => caixa.remove(), 4000);
}
function contar(el, ate, ms = 900) {
  if (!el) return; const t0 = performance.now();
  const passo = agora => { const k = Math.min(1, (agora - t0) / ms); el.textContent = fmtPts(Math.round(ate * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
}

function exercicios(l, c) {
  const fila = montarQuiz(l), total = fila.length, inicioT = Date.now();
  let feitas = 0, acertos = 0, combo = 0, melhorCombo = 0, resposta = null, naoSei = false;
  c.innerHTML = `<div class="quiz" id="quiz" role="dialog" aria-label="${esc(t("exercicios"))}">
    <div class="q-topo"><button class="q-fechar" id="qFechar" aria-label="${esc(t("voltarMapa"))}">${ico("x")}</button>
      <div class="q-barra"><i id="qBarra"></i></div><span class="q-combo" id="qCombo" hidden>${ico("chama", "fogo")}<b>0</b></span></div>
    <div class="q-corpo" id="qCorpo"></div>
    <div class="q-pe" id="qPe"><button class="bt3d" id="qVerificar" disabled>${t("verificar")}</button></div></div>`;
  document.body.classList.add("em-quiz");
  $("#qFechar").onclick = () => { pararVoz(); location.replace("#licao/" + l.id + "/dialogo"); };
  const corpo = $("#qCorpo"), pe = $("#qPe");
  let podeVerificarRef = () => {};
  const atualizarBarra = () => { $("#qBarra").style.width = (feitas / total * 100) + "%"; };

  const proxima = () => {
    resposta = null; naoSei = false; atualizarBarra(); Peixe.retomar();
    if (!fila.length) return fim();
    const p = fila[0];
    // "Não sei": nas questões de escrever ou montar, o aluno pode ver a resposta (conta como erro e volta na revisão)
    const comNaoSei = ["escrever", "montar", "ditado"].includes(p.tipo);
    pe.className = "q-pe"; pe.innerHTML = `${comNaoSei ? `<button class="q-naosei" id="qNaoSei">${t("naoSei")}</button>` : ""}<button class="bt3d" id="qVerificar" disabled>${t("verificar")}</button>`;
    const bt = $("#qVerificar");
    bt.onclick = () => verificar(p);
    if (comNaoSei) $("#qNaoSei").onclick = () => { resposta = ""; naoSei = true; verificar(p); };
    podeVerificarRef = on => { bt.disabled = !on; };
    const tit = t("q_" + p.tipo) + (p.tipo === "sentido" ? ` « ${esc(p.texto)} » ?` : "");
    const rev = p.revisao ? `<span class="q-rev">${ico("refazer")}${t("revisao")}</span>` : "";
    let html = `<div class="q-cab">${rev}<h2 class="q-tit">${tit}</h2></div>`;
    const btSom = (lento) => `<button class="q-som ${lento ? "lento" : ""}" data-lento="${lento ? 1 : 0}" aria-label="${lento ? t("lentamente") : t("ouvir")}">${ico("som")}</button>`;
    if (p.tipo === "lacuna") html += `<div class="q-frase">${esc(p.texto).replace("___", '<span class="q-lacuna">___</span>')}</div>`;
    if (p.tipo === "traduzir") html += `<div class="q-balao">${MASCOTE()}<div class="q-fala">${btSom(false)}<span>${esc(p.texto)}</span></div></div>`;
    if (p.tipo === "ouvir") html += `<div class="q-ouvir">${btSom(false)}${btSom(true)}</div>`;
    if (p.tipo === "montar") html += `<div class="q-balao">${MASCOTE()}<div class="q-fala"><span>${esc(p.texto)}</span></div></div>`;
    if (p.tipo === "ditado") html += `<div class="q-ouvir">${btSom(false)}${btSom(true)}</div>`;
    if (p.tipo === "escrever") html += `<div class="q-balao">${MASCOTE()}<div class="q-fala"><span>${esc(p.texto)}</span></div></div><input class="q-input" id="qInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t("digite"))}">`;
    if (["lacuna", "sentido", "ouvir", "traduzir"].includes(p.tipo)) html += `<div class="q-ops">${p.ops.map((o, k) => `<button class="q-op" data-v="${esc(o)}" style="--k:${k}"><span class="q-k">${k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
    if (p.tipo === "montar" || p.tipo === "ditado") html += `<div class="q-linha" id="qLinha"></div><div class="q-banco" id="qBanco">${p.blocos.map((w, k) => `<button class="q-bloco" data-k="${k}" style="--k:${k}">${esc(w)}</button>`).join("")}</div>`;
    if (p.tipo === "pares") { const dir = embaralhar(p.pares.map(x => x[1])); html += `<div class="q-pares">${p.pares.map((x, k) => `<button class="q-par" data-l="e" data-v="${esc(x[0])}" style="--k:${k}">${esc(x[0])}</button><button class="q-par" data-l="d" data-v="${esc(dir[k])}" style="--k:${k}">${esc(dir[k])}</button>`).join("")}</div>`; }
    corpo.innerHTML = html; corpo.classList.remove("entra"); void corpo.offsetWidth; corpo.classList.add("entra");
    corpo.querySelectorAll(".q-som").forEach(b => b.onclick = async () => { b.classList.add("tocando"); const r0 = S.rate; if (b.dataset.lento === "1") S.rate = Math.max(.5, r0 - .35); await falar(p.falar); S.rate = r0; b.classList.remove("tocando"); });
    if (p.tipo === "ouvir" || p.tipo === "ditado" || p.tipo === "traduzir") setTimeout(() => { const b = corpo.querySelector(".q-som"); if (b) b.click(); }, 350);
    // opções
    corpo.querySelectorAll(".q-op").forEach(b => b.onclick = () => {
      corpo.querySelectorAll(".q-op").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); resposta = b.dataset.v; som("toque"); podeVerificarRef(true);
    });
    // blocos
    if (p.tipo === "montar" || p.tipo === "ditado") {
      const linha = $("#qLinha"), banco = $("#qBanco");
      const atual = () => [...linha.querySelectorAll(".q-bloco")].map(x => x.textContent);
      banco.querySelectorAll(".q-bloco").forEach(b => b.onclick = () => {
        if (b.classList.contains("usado")) return;
        som("toque"); b.classList.add("usado");
        const novo = document.createElement("button"); novo.className = "q-bloco na-linha"; novo.textContent = b.textContent; novo.dataset.k = b.dataset.k;
        novo.onclick = () => { som("toque"); novo.remove(); b.classList.remove("usado"); resposta = atual().join(" "); podeVerificarRef(atual().length > 0); };
        linha.appendChild(novo); resposta = atual().join(" "); podeVerificarRef(true);
      });
    }
    // escrever
    if (p.tipo === "escrever") { const inp = $("#qInput"); inp.focus(); inp.oninput = () => { resposta = inp.value; podeVerificarRef(inp.value.trim().length > 0); }; inp.onkeydown = e => { if (e.key === "Enter" && inp.value.trim()) verificar(p); }; }
    // pares
    if (p.tipo === "pares") {
      let sel = null, erros = 0, ok = 0;
      corpo.querySelectorAll(".q-par").forEach(b => b.onclick = () => {
        if (b.classList.contains("feito")) return;
        if (!sel || sel.dataset.l === b.dataset.l) { corpo.querySelectorAll(".q-par.sel").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b; som("toque"); if (b.dataset.l === "e") falar(b.dataset.v); return; }
        const e = sel.dataset.l === "e" ? sel : b, d = sel.dataset.l === "e" ? b : sel;
        const certo = p.pares.some(x => x[0] === e.dataset.v && x[1] === d.dataset.v);
        sel.classList.remove("sel"); sel = null;
        if (certo) { [e, d].forEach(x => x.classList.add("feito")); ok++; som("certo"); if (ok === p.pares.length) { resposta = erros <= 1 ? "__ok__" : "__erro__"; setTimeout(() => verificar(p), 350); } }
        else { erros++; [e, d].forEach(x => { x.classList.add("errou"); setTimeout(() => x.classList.remove("errou"), 450); }); som("errado"); vibrar(60); }
      });
    }
  };

  const verificar = p => {
    if (resposta === null || pe.classList.contains("certo") || pe.classList.contains("errado")) return;
    let ok, nota = "";
    if (naoSei) ok = false;
    else if (p.tipo === "pares") ok = resposta === "__ok__";
    else if (p.tipo === "escrever") {
      const lista = p.aceitas || [p.certa];
      const certa = lista.find(c => semAcento(resposta) === semAcento(c)) || lista.find(c => mesmaFrase(resposta, c));
      ok = !!certa;
      if (ok && semAcento(resposta) === semAcento(certa) && comAcento(resposta) !== comAcento(certa)) nota = `${t("acentos")} <b>${esc(certa)}</b>`;
      else if (ok && semAcento(resposta) !== semAcento(p.certa)) nota = `${t("tambem")} <b>${esc(p.certa)}</b>`;
    }
    else if (p.tipo === "montar" || p.tipo === "ditado") ok = normTxt(resposta) === normTxt(p.certa);
    else ok = resposta === p.certa;
    fila.shift();
    if (!p.revisao) { feitas++; if (ok) acertos++; }
    if (!ok && !p.revisao) fila.push(Object.assign({}, p, { revisao: true }));
    if (ok) { combo++; melhorCombo = Math.max(melhorCombo, combo); } else combo = 0;
    // marca opções
    corpo.querySelectorAll(".q-op").forEach(b => { if (b.dataset.v === p.certa) b.classList.add("certa"); else if (b.classList.contains("sel")) b.classList.add("errada"); });
    corpo.querySelectorAll(".q-op,.q-bloco,.q-par,#qInput").forEach(b => b.disabled = true);
    const cb = $("#qCombo");
    if (combo >= 2) { cb.hidden = false; cb.querySelector("b").textContent = combo; cb.classList.remove("pulsa"); void cb.offsetWidth; cb.classList.add("pulsa"); } else cb.hidden = true;
    const marco = ok && [3, 5, 10, 15].includes(combo);
    if (ok) { som(marco ? "combo" : "certo"); } else { som("errado"); vibrar([40, 60, 40]); corpo.classList.remove("treme"); void corpo.offsetWidth; corpo.classList.add("treme"); }
    if (["lacuna", "sentido", "traduzir", "montar", "escrever"].includes(p.tipo) && p.falar) setTimeout(() => falar(p.falar), 150);
    const elogio = t("elogios")[Math.floor(Math.random() * t("elogios").length)];
    pe.className = "q-pe " + (ok ? "certo" : "errado");
    pe.innerHTML = `<div class="q-feed"><span class="q-selo">${ico(ok ? "ok" : "x")}</span><div><b>${ok ? elogio : t("respCerta")}</b>
      ${ok ? (marco ? `<p class="q-marco">${ico("chama", "fogo")}${combo} ${t("seguidas")}</p>` : (nota ? `<p>${nota}</p>` : "")) : `<p>${esc(p.tipo === "pares" ? p.pares.map(x => x.join(" = ")).join(" · ") : (p.aceitas || [p.certa]).join(" / "))}</p>`}</div></div>
      <button class="bt3d" id="qCont">${t("continuar")}</button>`;
    feitas = Math.min(feitas, total); atualizarBarra();
    Peixe.reagir(ok);
    const cont = $("#qCont"); cont.focus(); cont.onclick = () => { pararVoz(); proxima(); };
  };
  document.onkeydown = e => {
    if (!document.getElementById("quiz")) { document.onkeydown = null; return; }
    if (e.key === "Enter") { const b = $("#qCont") || $("#qVerificar"); if (b && !b.disabled && document.activeElement !== $("#qInput")) { e.preventDefault(); b.click(); } }
    const n = +e.key; if (n >= 1 && n <= 4) { const o = corpo.querySelectorAll(".q-op")[n - 1]; if (o && !o.disabled) o.click(); }
  };

  const fim = () => {
    Peixe.retomar();
    const nota = Math.round(acertos / total * 100), seg = Math.round((Date.now() - inicioT) / 1000);
    const antes = pontos(), estavaLib = NIVEIS.map(nivelLiberado);
    const p = S.prog[l.id] || { melhor: 0, feita: false };
    p.melhor = Math.max(p.melhor, nota); p.ultima = nota;
    if (nota >= 50 && !p.feita) { p.feita = true; p.data = hoje; const dp = dataPlanejada(l.id); if (dp && hoje <= dp) p.noPrazo = true; }
    S.prog[l.id] = p; salvar();
    const ganho = pontos() - antes, passou = nota >= 50;
    const desbloq = NIVEIS.find((n, i) => !estavaLib[i] && nivelLiberado(n));
    let prox = L.find(x => x.id === l.id + 1); if (prox && !liberada(prox)) prox = null;
    som(passou ? "fim" : "errado");
    c.innerHTML = `<div class="quiz fim ${passou ? "passou" : ""}">
      <div class="r-topo">${MASCOTE(passou ? "feliz pula" : "triste")}
        <h2 class="r-tit">${t(passou ? "licaoOk" : "quaseLa")}</h2>
        <div class="estrelas grandes">${estrelas(nota)}</div>
        ${desbloq ? `<p class="ganho">${ico("aberto")} ${desbloq.rotulo || (desbloq.cod + " — " + desbloq.nome)}!</p>` : ""}</div>
      <div class="r-cards">
        <div class="r-card xp"><span>XP</span><b>${ico("estrela", "on")}<em id="rXp">0</em></b></div>
        <div class="r-card pr"><span>${t("precisao")}</span><b>${ico("ok")}<em>${nota}%</em></b></div>
        <div class="r-card tp"><span>${t("tempo")}</span><b>${ico("calendario")}<em>${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, "0")}</em></b></div></div>
      <div class="r-acoes"><button class="bt3d" id="rCont">${prox && passou ? t("proximaLicao") : t("voltarMapa")}</button>
        <button class="bt3d sec" id="rRef">${ico("refazer")}${t("refazer")}</button></div></div>`;
    contar($("#rXp"), Math.max(0, ganho));
    if (passou) setTimeout(() => confete($("#conteudo")), 250);
    $("#rRef").onclick = () => exercicios(l, c);
    $("#rCont").onclick = () => { location.hash = prox && passou ? "licao/" + prox.id + "/dialogo" : "inicio"; };
  };
  proxima();
}

// ---------- flashcards (sistema de Leitner, 5 níveis) ----------
let filtroCartoes = "todas";
function cartoes() {
  cabecalho(t("cartoesTit"));
  const estudadas = L.filter(l => S.visto[l.id]);
  if (!estudadas.length) { tela.innerHTML = `<div class="cartao">${t("semCartoes")}</div>${rodape()}`; return; }
  const fonte = filtroCartoes === "todas" ? estudadas : String(filtroCartoes).startsWith("nivel-") ? estudadas.filter(l => "nivel-" + nivelDe(l).cod === filtroCartoes) : estudadas.filter(l => l.id === +filtroCartoes);
  if (!fonte.length) { filtroCartoes = "todas"; return cartoes(); }
  const deck = fonte.flatMap(l => l.voc.map((v, i) => [v[0], vocTr(l, i)]));
  const nivel = v => S.leit[v[0]] || 1;
  const cont = [1, 2, 3, 4, 5].map(n => deck.filter(v => nivel(v) === n).length);
  const menor = Math.min(...deck.map(nivel));
  const peso = deck.flatMap(v => Array(6 - nivel(v)).fill(v));
  const candidatos = Math.random() < 0.6 ? deck.filter(v => nivel(v) === menor) : peso;
  const v = candidatos[Math.floor(Math.random() * candidatos.length)];
  tela.innerHTML = `<p class="dica" style="margin:0 0 10px">${t("cartoesSub")}</p>
    <select class="campo" id="filtro"><option value="todas">${t("todas")}</option>${NIVEIS.map(n => { const ls = estudadas.filter(l => nivelDe(l) === n); return ls.length ? `<option value="nivel-${n.cod}" ${filtroCartoes === "nivel-" + n.cod ? "selected" : ""}>— ${n.cod} (${ls.length}) —</option><optgroup label="${n.cod} — ${n.nome}">${ls.map(l => `<option value="${l.id}" ${filtroCartoes == l.id ? "selected" : ""}>${l.id}. ${esc(l.fr)}</option>`).join("")}</optgroup>` : ""; }).join("")}</select>
    <div class="flash" id="flash"><div class="vira"><div class="face">${esc(v[0])}<small>${ico("som")}</small></div>
    <div class="face verso">${esc(v[1])}<small>${esc(v[0])}</small></div></div></div>
    <div class="caixas">${cont.map((n, i) => `<span>${t("caixa")} ${i + 1}: ${n}</span>`).join("")}</div>
    <div class="botoes" style="justify-content:center"><button class="bt nao" id="nao">${ico("x")}${t("naoSabia")}</button><button class="bt ok" id="sim">${ico("ok")}${t("sabia")}</button></div>${rodape()}`;
  $("#filtro").onchange = e => { filtroCartoes = e.target.value; cartoes(); };
  const f = $("#flash");
  f.onclick = () => { f.classList.toggle("virado"); if (!f.classList.contains("virado")) falar(v[0]); };
  falar(v[0]);
  $("#sim").onclick = () => {
    S.leit[v[0]] = Math.min(5, nivel(v) + 1);
    if (S.pts.dia !== hoje) { S.pts.dia = hoje; S.pts.hoje = 0; }
    if (S.pts.hoje < 50) { S.pts.hoje++; S.pts.cartoes = (S.pts.cartoes || 0) + 1; }
    salvar(); cartoes();
  };
  $("#nao").onclick = () => { S.leit[v[0]] = 1; salvar(); cartoes(); };
}

// ---------- RAQUEL: IA dentro do celular, lições A1 e A2 ----------
const RQ = {
  pt: {
    tab: "RAQUEL", titulo: "Conheça a RAQUEL",
    intro: "Uma professora de francês com IA que funciona dentro do seu celular, nas lições A1 e A2. Ela explica a gramática de outro jeito, corrige suas frases e conversa com você.",
    baixarTxt: "Ela é baixada uma vez (cerca de {mb} MB, use o Wi-Fi) e depois funciona sem internet. Suas mensagens não saem do aparelho.",
    baixar: "Baixar a RAQUEL", continuar: "Continuar o download", cancelar: "Cancelar", baixando: "Baixando a RAQUEL…",
    ramPouca: "Seu celular tem {gb} GB de memória. A RAQUEL precisa de um celular com 6 GB de memória ou mais.",
    ramJusta: "Seu celular tem {gb} GB de memória. A RAQUEL pode ficar lenta.",
    semEspaco: "Falta espaço: libere cerca de {mb} MB no celular.",
    pronta: "A RAQUEL foi instalada. Bonjour !", erroBaixar: "O download parou. Toque em “Continuar o download” para seguir de onde parou.",
    explicar: "Explique de outro jeito", corrigir: "Corrija minha frase", conversar: "Vamos conversar",
    pedeExplicar: "Explique a gramática desta lição de outro jeito, por favor.", pedeConversar: "Vamos conversar em francês!",
    phLivre: "Pergunte sobre esta lição…", phCorrigir: "Escreva uma frase em francês…", phConversar: "Responda em francês…",
    ola: "Bonjour ! Je suis Raquel (Olá! Eu sou a Raquel). Escolha uma opção acima ou me pergunte algo sobre a lição {id}.",
    acordando: "A RAQUEL está acordando… (só na primeira vez demora alguns segundos)", pensando: "A RAQUEL está pensando…",
    ocupada: "A RAQUEL ainda está respondendo. Espere um pouco.",
    falhou: "A RAQUEL não conseguiu responder agora. Resposta offline:",
    aviso: "A RAQUEL é uma IA e pode errar. Na dúvida, confira com a lição.", errada: "Resposta errada?",
    limpar: "Apagar conversa", remover: "Remover a RAQUEL do celular", removerOk: "Toque de novo para remover",
    removida: "A RAQUEL foi removida do celular.", licao: "Lição", outraLicao: "Lição para a RAQUEL",
    offline: "Usar a tutora offline (todas as lições)", voltar: "Voltar para a RAQUEL (A1–A2)",
    emBreve: "A RAQUEL atende as lições A1 e A2. Nos níveis B1–C2 ela chega em breve.",
    gemma: "Modelo Gemma 3n E2B, do Google, usado conforme os Termos de Uso do Gemma.",
    ouvir: "Ouvir o francês", soAndroid: "A RAQUEL funciona no app Android do EVANS."
  },
  es: {
    tab: "RAQUEL", titulo: "Conoce a RAQUEL",
    intro: "Una profesora de francés con IA que funciona dentro de tu celular, en las lecciones A1 y A2. Explica la gramática de otra forma, corrige tus frases y conversa contigo.",
    baixarTxt: "Se descarga una vez (unos {mb} MB, usa Wi-Fi) y después funciona sin internet. Tus mensajes no salen del dispositivo.",
    baixar: "Descargar a RAQUEL", continuar: "Continuar la descarga", cancelar: "Cancelar", baixando: "Descargando a RAQUEL…",
    ramPouca: "Tu celular tiene {gb} GB de memoria. RAQUEL necesita un celular con 6 GB de memoria o más.",
    ramJusta: "Tu celular tiene {gb} GB de memoria. RAQUEL puede ir lenta.",
    semEspaco: "Falta espacio: libera unos {mb} MB en el celular.",
    pronta: "RAQUEL está instalada. Bonjour !", erroBaixar: "La descarga se detuvo. Toca “Continuar la descarga” para seguir donde quedó.",
    explicar: "Explícalo de otra forma", corrigir: "Corrige mi frase", conversar: "Vamos a conversar",
    pedeExplicar: "Explica la gramática de esta lección de otra forma, por favor.", pedeConversar: "¡Vamos a conversar en francés!",
    phLivre: "Pregunta sobre esta lección…", phCorrigir: "Escribe una frase en francés…", phConversar: "Responde en francés…",
    ola: "Bonjour ! Je suis Raquel (¡Hola! Soy Raquel). Elige una opción arriba o pregúntame algo sobre la lección {id}.",
    acordando: "RAQUEL se está despertando… (solo la primera vez tarda unos segundos)", pensando: "RAQUEL está pensando…",
    ocupada: "RAQUEL todavía está respondiendo. Espera un poco.",
    falhou: "RAQUEL no pudo responder ahora. Respuesta sin conexión:",
    aviso: "RAQUEL es una IA y puede equivocarse. Si dudas, revisa la lección.", errada: "¿Respuesta incorrecta?",
    limpar: "Borrar conversación", remover: "Quitar a RAQUEL del celular", removerOk: "Toca otra vez para quitar",
    removida: "RAQUEL se quitó del celular.", licao: "Lección", outraLicao: "Lección para RAQUEL",
    offline: "Usar la tutora sin conexión (todas las lecciones)", voltar: "Volver a RAQUEL (A1–A2)",
    emBreve: "RAQUEL atiende las lecciones A1 y A2. En los niveles B1–C2 llega pronto.",
    gemma: "Modelo Gemma 3n E2B, de Google, usado según los Términos de Uso de Gemma.",
    ouvir: "Escuchar el francés", soAndroid: "RAQUEL funciona en la app Android de EVANS."
  }
};
Object.assign(RQ, { en: LGS.RQ.en, fr: LGS.RQ.fr, de: LGS.RQ.de });
Object.keys(LGS.LINGUAS).forEach(lg => {
  Object.keys(RQ[lg]).forEach(k => { RQ[lg][k] = IDI.trocar(RQ[lg][k]); });
  if (IDI.textosRQ && IDI.textosRQ[lg]) Object.assign(RQ[lg], IDI.textosRQ[lg]);
  else if (USA_MODELO(lg)) { const d = DADOS_CURSO(lg); RQ[lg].pronta = IDI.elidir(LGS.preencher(LGS.GEN[lg].rqPronta, d)); RQ[lg].ola = IDI.elidir(LGS.preencher(LGS.GEN[lg].rqOla, Object.assign({}, d, { id: "{id}" }))); }
});
const rq = (k, o = {}) => Object.entries(o).reduce((s, [a, b]) => s.replace("{" + a + "}", b), ((RQ[S.lang] || RQ.en)[k] || RQ.en[k]));
const RQ_OK = () => !!(window.Raquel && window.Raquel.disponivel);
let rqDown = null, rqAcordada = false, rqOcupada = false;
const mb = b => Math.round(b / 1048576);
// trechos em francês para o botão de ouvir: « … » e "frase (tradução)"
function rqFrances(txt) {
  const out = [];
  txt.replace(/«\s*([^»]{2,120}?)\s*»/g, (_, a) => out.push(a));
  txt.replace(/(^|[\n:.!?]\s*)([A-Za-zÀ-ÿ'’][^()«»\n:]{1,100}?)\s*\([^)]{2,}\)/g, (_, __, a) => out.push(a.trim()));
  return [...new Set(out)].filter(s => /[a-zàâçéèêëîïôûùüÿœ]/i.test(s)).slice(0, 6);
}
function rqMsg(m, l, k) {
  if (m.eu) return `<div class="msg eu">${esc(m.t)}</div>`;
  const fr = m.ola ? [] : rqFrances(m.t || "");
  return `<div class="msg ia rq">${esc(m.t)}${m.ola ? "" : `<div class="rq-acoes">${fr.length ? `<button class="rq-ouvir" data-fr="${esc(JSON.stringify(fr))}">${ico("som")}${rq("ouvir")}</button>` : ""}<button class="rq-errada" data-k="${k}">${rq("errada")}</button></div>`}</div>`;
}
function rqLigarMsgs(box, l, msgs) {
  box.querySelectorAll(".rq-ouvir").forEach(b => b.onclick = async () => { pararVoz(); b.classList.add("tocando"); for (const f of JSON.parse(b.dataset.fr)) await falar(f); b.classList.remove("tocando"); });
  box.querySelectorAll(".rq-errada").forEach(b => b.onclick = () => {
    const k = +b.dataset.k, resp = msgs[k] || {}, perg = k > 0 && msgs[k - 1] ? msgs[k - 1].t : "";
    const corpo = `Lição ${l.id} (${l.fr})\n\nPergunta: ${perg}\n\nResposta da RAQUEL: ${resp.t || ""}\n\nO que está errado:\n`;
    location.href = "mailto:contato@evanslanguages.com?subject=" + encodeURIComponent("RAQUEL — resposta errada") + "&body=" + encodeURIComponent(corpo);
  });
}
async function raquelPainel(l, c) {
  if (!RQ_OK()) { c.innerHTML = `<div class="cartao"><p class="dica" style="margin:0">${esc(rq("soAndroid"))}</p></div>`; return; }
  S.rq = S.rq || {};
  const e = await window.Raquel.estado().catch(() => ({ ok: false }));
  if (!c.isConnected) return;
  if (!e.temModelo) return rqInstalar(l, c, e);
  rqChat(l, c);
}
function rqInstalar(l, c, e) {
  const tam = window.Raquel.tamanhoMB, ram = +e.ramGB, bloq = e.ramBloq, faltaEspaco = e.espacoOk === false;
  const barra = rqDown ? `<div class="barra"><i id="rqBarra" style="width:${rqDown.t ? rqDown.b / rqDown.t * 100 : 0}%"></i></div><p class="dica" id="rqTxt">${rqDown.t ? `${mb(rqDown.b)} / ${mb(rqDown.t)} MB` : rq("baixando")}</p>` : "";
  c.innerHTML = `<div class="cartao rq-intro"><h3 style="margin-top:0">${ico("raquel", "rq-ic")} ${esc(rq("titulo"))}</h3>
      <p>${esc(rq("intro"))}</p><p class="dica">${esc(rq("baixarTxt", { mb: tam }))}</p>
      ${e.ramOk === false ? `<div class="aviso">${esc(rq(bloq ? "ramPouca" : "ramJusta", { gb: e.ramGB }))}</div>` : ""}
      ${faltaEspaco ? `<div class="aviso">${esc(rq("semEspaco", { mb: Math.round(tam * 1.2) }))}</div>` : ""}
      ${barra}
      <div class="botoes" style="margin:12px 0 0">${rqDown ? `<button class="bt sec" id="rqCancelar">${esc(rq("cancelar"))}</button>`
        : `<button class="bt" id="rqBaixar" ${bloq || faltaEspaco ? "disabled" : ""}>${ico("raquel")}${esc(rq(e.parcial > 0 ? "continuar" : "baixar"))}${e.parcial > 0 ? ` (${mb(e.parcial)}/${tam} MB)` : ` (${tam} MB)`}</button>`}</div>
      <p class="dica rq-gemma">${esc(rq("gemma"))} <a href="https://ai.google.dev/gemma/terms" target="_blank" rel="noopener">ai.google.dev/gemma/terms</a></p></div>`;
  const bt = $("#rqBaixar", c);
  if (bt) bt.onclick = () => {
    rqDown = { b: e.parcial || 0, t: 0 };
    window.Raquel.baixar(p => {
      rqDown && Object.assign(rqDown, { b: p.baixado, t: p.total });
      const i = $("#rqBarra"), x = $("#rqTxt");
      if (i && p.total) i.style.width = (p.baixado / p.total * 100) + "%";
      if (x && p.total) x.textContent = `${mb(p.baixado)} / ${mb(p.total)} MB`;
    }).then(() => { rqDown = null; avisar(rq("pronta")); if (c.isConnected) raquelPainel(l, c); },
      () => { rqDown = null; if (c.isConnected) { avisar(rq("erroBaixar")); raquelPainel(l, c); } });
    rqInstalar(l, c, e);
  };
  const cn = $("#rqCancelar", c);
  if (cn) cn.onclick = () => window.Raquel.cancelar();
}
function rqChat(l, c, opcoes = {}) {
  const msgs = S.rq[l.id] = (S.rq[l.id] || []);
  const ola = { eu: false, ola: true, t: rq("ola", { id: l.id }) };
  let modo = "livre";
  c.innerHTML = `${opcoes.topo || ""}<div class="rq-chips">${["explicar", "corrigir", "conversar"].map(m => `<button class="chip" data-m="${m}">${esc(rq(m))}</button>`).join("")}</div>
    <div class="chat" id="rqChat">${[ola, ...msgs].map((m, i) => rqMsg(m, l, i - 1)).join("")}</div>
    <form class="entrada" id="rqForm"><input id="rqPerg" autocomplete="off" placeholder="${esc(rq("phLivre"))}"><button class="bt">${t("enviar")}</button></form>
    <p class="dica rq-aviso">${esc(rq("aviso"))}</p>
    <details class="cartao rq-mais"><summary>${ico("engrenagem", "eng")}RAQUEL</summary>
      <div class="botoes" style="margin:8px 0 0"><button class="bt sec" id="rqLimpar">${esc(rq("limpar"))}</button><button class="bt nao" id="rqRemover">${esc(rq("remover"))}</button></div>
      ${opcoes.rodape || ""}<p class="dica rq-gemma">${esc(rq("gemma"))} <a href="https://ai.google.dev/gemma/terms" target="_blank" rel="noopener">ai.google.dev/gemma/terms</a></p></details>`;
  const box = $("#rqChat", c), inp = $("#rqPerg", c);
  rqLigarMsgs(box, l, msgs);
  const add = (eu, txt) => { const d = document.createElement("div"); d.className = "msg " + (eu ? "eu" : "ia rq"); d.textContent = txt; box.appendChild(d); d.scrollIntoView({ block: "end", behavior: "smooth" }); return d; };
  const marcarModo = m => { modo = m; c.querySelectorAll(".chip").forEach(b => b.classList.toggle("ativa", b.dataset.m === m)); inp.placeholder = rq(m === "corrigir" ? "phCorrigir" : m === "conversar" ? "phConversar" : "phLivre"); };
  async function enviar(p, m = modo) {
    if (rqOcupada) return avisar(rq("ocupada"));
    rqOcupada = true;
    add(true, p);
    const d = add(false, rq(rqAcordada ? "pensando" : "acordando"));
    let r;
    try {
      r = await window.Raquel.perguntar({ licao: l, nivel: nivelDe(l).cod, modo: m, historico: msgs, pergunta: p, lang: S.lang, ling: IDI.linguaDe(l, S.lang) }, parcial => { rqAcordada = true; d.textContent = parcial; });
      rqAcordada = true;
      if (!r) throw new Error("vazio");
    } catch (err) {
      console.warn("RAQUEL", err);
      r = rq("falhou") + "\n\n" + (m === "explicar" ? gramDe(l).replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").trim() : tutoraOffline(p));
    }
    rqOcupada = false;
    msgs.push({ eu: true, t: p }, { eu: false, t: r });
    const k = msgs.length - 1;
    S.rq[l.id] = msgs.slice(-30);
    const ids = Object.keys(S.rq); if (ids.length > 8) delete S.rq[ids[0]];
    salvar();
    const novo = document.createElement("div"); novo.innerHTML = rqMsg({ eu: false, t: r }, l, k); d.replaceWith(novo.firstChild);
    rqLigarMsgs(box, l, msgs);
  }
  c.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    const m = b.dataset.m; marcarModo(m);
    if (m === "explicar") enviar(rq("pedeExplicar"), m);
    else if (m === "conversar") enviar(rq("pedeConversar"), m);
    else inp.focus();
  });
  $("#rqForm", c).onsubmit = ev => { ev.preventDefault(); const p = inp.value.trim(); if (!p) return; inp.value = ""; enviar(p); };
  $("#rqLimpar", c).onclick = () => { S.rq[l.id] = []; salvar(); rqChat(l, c, opcoes); };
  $("#rqRemover", c).onclick = async ev => {
    const b = ev.currentTarget; if (b.dataset.ok !== "1") { b.dataset.ok = "1"; b.textContent = rq("removerOk"); return; }
    await window.Raquel.apagar(); rqAcordada = false; avisar(rq("removida")); raquelPainel(l, c);
  };
  if (opcoes.aoMontar) opcoes.aoMontar(c);
}
// aba Tutora: escolhe a lição A1/A2 em que o aluno está
function licoesRQ() { return L.filter(l => window.Raquel.serve(l) && liberada(l) && temAcesso(l)); }
function tutoraRaquel() {
  const ls = licoesRQ();
  const prox = L.find(l => !feita(l) && liberada(l));
  const l = ls.find(x => x.id === S.rqLicao) || (prox && ls.find(x => x.id === prox.id)) || ls[ls.length - 1];
  cabecalho(t("tutoraTit"));
  corLinha(nivelDe(l).cor);
  const topo = `<label class="rot" style="margin-top:0">${esc(rq("outraLicao"))}</label>
    <select class="campo" id="rqLicao">${["A1", "A2"].map(cod => `<optgroup label="${cod}">${ls.filter(x => nivelDe(x).cod === cod).map(x => `<option value="${x.id}" ${x.id === l.id ? "selected" : ""}>${x.id}. ${esc(x.fr)}</option>`).join("")}</optgroup>`).join("")}</select>`;
  tela.innerHTML = `<div id="rqArea"></div>`;
  const area = $("#rqArea");
  const montar = async () => {
    S.rq = S.rq || {};
    const e = await window.Raquel.estado().catch(() => ({}));
    if (!area.isConnected) return;
    if (!e.temModelo) { rqInstalar(l, area, e); area.insertAdjacentHTML("beforeend", `<div class="botoes"><button class="bt sec" id="rqOff">${esc(rq("offline"))}</button></div>`); }
    else rqChat(l, area, { topo, rodape: `<div class="botoes" style="margin:8px 0 0"><button class="bt sec" id="rqOff">${esc(rq("offline"))}</button></div>` });
    const sel = $("#rqLicao"); if (sel) sel.onchange = () => { S.rqLicao = +sel.value; salvar(); tutoraRaquel(); };
    const off = $("#rqOff"); if (off) off.onclick = () => { S.rqOff = true; salvar(); tutora(); };
  };
  montar();
}

// ---------- tutora IA ----------
const normal = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]/g, " ");
function tutoraOffline(pergunta) {
  const pal = normal(pergunta).split(/\s+/).filter(w => w.length > 2 && !["como", "que", "diz", "dice", "se", "significa", "para", "uma", "una", "the", "est", "por", "favor", "em", "en", "frances", "ingles", "palavra", "palabra", "quer", "dizer", "traduz", "traduzir", "traducir"].includes(w));
  const achou = [];
  L.forEach(l => l.voc.forEach((v0, i) => {
    const v = [v0[0], vocTr(l, i)];
    const alvo = normal(v.join(" "));
    if (pal.some(p => alvo.split(/\s+/).includes(p))) achou.push(`• ${v[0]} = ${v[1]}  (${l.id}. ${l.fr})`);
  }));
  const gram = L.filter(l => pal.some(p => normal(gramDe(l)).includes(" " + p + " ") && p.length > 3)).slice(0, 3);
  let r = achou.length ? t("offline") + "\n" + [...new Set(achou)].slice(0, 8).join("\n") : "";
  if (gram.length) r += (r ? "\n\n" : "") + "📖 " + gram.map(l => `${l.id}. ${l.fr} → ${t("gramatica")}`).join("\n📖 ");
  return r || t("nada");
}
async function perguntarIA(pergunta) {
  if (!S.url) return tutoraOffline(pergunta);
  const sistema = IDI.elidir(LGS.preencher(LGS.SISTEMA[S.lang] || LGS.SISTEMA.en, { lingua: IDI.min[S.lang] || IDI.min.en }));
  const msgs = [{ role: "system", content: sistema }, ...S.chat.slice(-10).map(m => ({ role: m.eu ? "user" : "assistant", content: m.t }))];
  try {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 90000);
    const r = await fetch(S.url.replace(/\/+$/, "") + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: S.modelo, messages: msgs, stream: false }), signal: ctl.signal });
    clearTimeout(to);
    if (!r.ok) throw new Error(r.status);
    const j = await r.json();
    return (j.message && j.message.content) || j.response || "…";
  } catch (e) { return t("erroIA") + "\n\n" + tutoraOffline(pergunta); }
}
function tutora() {
  if (RQ_OK() && !S.rqOff && licoesRQ().length) { const px = L.find(x => !feita(x) && liberada(x)); if (!px || window.Raquel.serve(px) || S.rqLicao) return tutoraRaquel(); }
  cabecalho(t("tutoraTit"));
  const msgs = S.chat.length ? S.chat : [{ eu: false, t: t("boasVindas") }];
  tela.innerHTML = `<p class="dica" style="margin:0 0 12px">${t("tutoraSub")}</p>
    <details class="cartao"><summary>${ico("engrenagem", "eng")}${t("config")}</summary>
      <label class="rot">${t("urlRot")}</label><input class="campo" id="url" placeholder="https://…" value="${esc(S.url)}">
      <label class="rot">${t("modeloRot")}</label><input class="campo" id="modelo" value="${esc(S.modelo)}">
      <p class="dica">${t("cfgDica")}</p>
      <div class="botoes" style="margin:10px 0 0"><button class="bt" id="salvarCfg">${t("salvarCfg")}</button><button class="bt sec" id="limpar">${t("limpar")}</button></div></details>
    <div class="chat" id="chat">${msgs.map(m => `<div class="msg ${m.eu ? "eu" : "ia"}">${esc(m.t)}</div>`).join("")}</div>
    <form class="entrada" id="form"><input id="perg" autocomplete="off" placeholder="${t("placeholder")}"><button class="bt">${t("enviar")}</button></form>`;
  $("#salvarCfg").onclick = () => { S.url = $("#url").value.trim(); S.modelo = $("#modelo").value.trim() || "llama3.2"; salvar(); avisar("✓"); };
  $("#limpar").onclick = () => { S.chat = []; salvar(); tutora(); };
  if (RQ_OK() && licoesRQ().length) { tela.insertAdjacentHTML("afterbegin", `<div class="cartao rq-nota"><p class="dica" style="margin:0 0 10px">${esc(rq("emBreve"))}</p><button class="bt sec" id="rqVoltar">${ico("raquel")}${esc(rq("voltar"))}</button></div>`); $("#rqVoltar").onclick = () => { S.rqOff = false; if (!S.rqLicao) S.rqLicao = licoesRQ().slice(-1)[0].id; salvar(); tutoraRaquel(); }; }
  const chat = $("#chat");
  const add = (eu, txt) => { const d = document.createElement("div"); d.className = "msg " + (eu ? "eu" : "ia"); d.textContent = txt; chat.appendChild(d); d.scrollIntoView({ block: "end", behavior: "smooth" }); return d; };
  $("#form").onsubmit = async e => {
    e.preventDefault();
    const p = $("#perg").value.trim(); if (!p) return;
    $("#perg").value = "";
    add(true, p); S.chat.push({ eu: true, t: p });
    const d = add(false, t("pensando"));
    const r = await perguntarIA(p);
    d.textContent = r; S.chat.push({ eu: false, t: r }); S.chat = S.chat.slice(-40); salvar();
  };
}

// ---------- progresso ----------
function progresso() {
  cabecalho(t("progTit"));
  const notas = Object.values(S.prog).map(p => p.melhor || 0);
  const media = notas.length ? Math.round(notas.reduce((a, b) => a + b, 0) / notas.length) : 0;
  const vistas = L.filter(l => S.visto[l.id]).reduce((n, l) => n + l.voc.length, 0);
  const dom = Object.values(S.leit).filter(n => n >= 4).length;
  const pts = pontos(), rk = rank(pts);
  tela.innerHTML = `${Conta ? Conta.cartaoConta() : ""}<div class="cartao rank"><div class="grande">${rankIco(pts, "xl")}</div><div><div class="contador">${t("nivelJog")}</div><b style="font-size:1.2rem">${rk.r[2]}</b>
      <div class="rk-linha"><span><b>${fmtPts(pts)}</b> ${t("pontos")}</span><span>${ico("chama", "fogo")}<b>${sequencia()}</b> ${t("seq")}</span></div>
      ${rk.prox ? `<div class="barra fina"><i style="width:${(pts - rk.r[0]) / (rk.prox[0] - rk.r[0]) * 100}%"></i></div><div class="tr" style="font-size:.8rem">${rankIcoN(RANKS.indexOf(rk.prox), "p")} ${rk.prox[2]}: ${fmtPts(rk.prox[0] - pts)} ${t("pontos")}</div>` : ""}</div></div>
    <details class="cartao"><summary>${ico("estrela", "on")}${t("comoPontos")}</summary><p class="dica" style="white-space:pre-line">${esc(t("regras"))}</p></details>
    <div class="stats">
      ${NIVEIS.map(n => `<div class="stat"><b>${doNivel(n).filter(feita).length}/${doNivel(n).length}</b><span>${n.cod} · ${t("concluidas")}</span></div>`).join("")}
      <div class="stat"><b>${media}%</b><span>${t("media")}</span></div>
      <div class="stat"><b>${vistas}</b><span>${t("palavras")}</span></div>
      <div class="stat"><b>${dom}</b><span>${t("dominadas")}</span></div>
      <div class="stat" ${(NIVEIS.length + 4) % 2 ? 'style="grid-column:span 2"' : ""}><b>${S.dias.length}</b><span>${t("diasEst")}</span></div></div>
    <div class="cartao"><label class="rot" style="margin-top:0">${t("voz")}: <b id="rv">${S.rate.toFixed(1)}</b></label>
      <input type="range" id="rate" min="0.5" max="1.3" step="0.1" value="${S.rate}">
      <label class="interruptor"><input type="checkbox" id="sfx" ${S.sfx === false ? "" : "checked"}><span></span>${t("sons")}</label>
      <div class="botoes" style="margin:12px 0 0"><button class="bt sec" id="testar">${ico("som")}${t("testarVoz")}</button></div></div>
    <div class="botoes"><button class="bt nao" id="zerar">${t("zerar")}</button></div>${rodape()}`;
  if (Conta) Conta.ligarCartaoConta(tela);
  $("#sfx").onchange = e => { S.sfx = e.target.checked; salvar(); if (S.sfx) som("certo"); };
  $("#rate").oninput = e => { S.rate = +e.target.value; $("#rv").textContent = S.rate.toFixed(1); salvar(); };
  $("#testar").onclick = () => falar(IDI.teste || "Bonjour ! Je m'appelle Raquel. J'adore le français.");
  $("#zerar").onclick = e => { if (e.target.dataset.ok !== "1") { e.target.dataset.ok = "1"; e.target.textContent = t("certeza"); return; } { const { lang, url, modelo, rate } = S; S = Object.assign({}, padrao, { lang, url, modelo, rate, dias: [hoje], pts: { cartoes: 0, dia: "", hoje: 0 } }); salvar(); progresso(); } };
}

// ---------- plano de estudo ----------
let editandoPlano = false;
function plano() {
  cabecalho(t("planoTit"));
  if (!S.plano || editandoPlano) return configPlano();
  const st = statusPlano(), o = S.plano.ordem;
  const semanas = [];
  o.forEach(id => { const w = Math.floor((new Date(dataPlanejada(id)) - new Date(S.plano.inicio)) / 864e5 / 7); (semanas[w] = semanas[w] || []).push(id); });
  const semAtual = Math.floor((new Date(hoje) - new Date(S.plano.inicio)) / 864e5 / 7);
  const est = !st.proxId ? t("fimPlano") : st.dif > 0 ? `${t("adiantado")} (+${st.dif})` : st.dif < 0 ? `${t("atrasado")}: ${-st.dif} ${t("licoesTxt")}` : t("emDia");
  tela.innerHTML = `${metaHoje()}
    <div class="stats">
      <div class="stat"><b>${st.feitas}/${o.length}</b><span>${t("concluidas")}</span></div>
      <div class="stat"><b>${S.plano.ritmo}</b><span>${t("porSemana")}</span></div>
      <div class="stat"><b style="font-size:1.05rem">${fmtData(S.plano.inicio)}</b><span>${t("inicio")}</span></div>
      <div class="stat"><b style="font-size:1.05rem">${fmtData(st.fim)}</b><span>${t("termino")}</span></div></div>
    <div class="cartao ${st.dif < 0 ? "atras" : ""}" style="text-align:center">${est}</div>
    <div class="semanas">${semanas.map((ids, w) => ids ? `<div class="semana ${w === semAtual ? "atual" : ""} ${w < semAtual ? "passada" : ""}">
      <div class="contador">${t("semana")} ${w + 1} · ${fmtData(somaDias(S.plano.inicio, w * 7))}</div>
      <div class="chips">${ids.map(id => { const l = L.find(x => x.id === id), f = feita(l), at = !f && dataPlanejada(id) < hoje;
        return `<button class="chip ${f ? "ok" : ""} ${at ? "atras" : ""} ${liberada(l) ? "" : "bloq"}" data-id="${id}" title="${esc(l.fr)}">${f ? ico("ok", "mini") : liberada(l) ? "" : ico("cadeado", "mini")}${id}</button>`; }).join("")}</div></div>` : "").join("")}</div>
    <div class="botoes"><button class="bt sec" id="mudar">${t("mudarPlano")}</button></div>${rodape()}`;
  tela.querySelectorAll(".chip").forEach(b => b.onclick = () => irLicao(L.find(x => x.id === +b.dataset.id)));
  const bm = $("#btMeta"); if (bm) bm.onclick = () => location.hash = "licao/" + bm.dataset.id + "/dialogo";
  $("#mudar").onclick = () => { editandoPlano = true; plano(); };
  const at = tela.querySelector(".semana.atual"); if (at) at.scrollIntoView({ block: "center" });
}
function configPlano() {
  const faltam = L.filter(l => !feita(l)).map(l => l.id);
  let escolhido = (S.plano && S.plano.ritmo) || 3;
  const desenhar = () => {
    const fim = somaDias(hoje, Math.floor(Math.max(0, faltam.length - 1) * 7 / escolhido));
    const sem = Math.ceil(faltam.length / escolhido), min = Math.round(escolhido * 45 / 7);
    tela.innerHTML = `<p class="dica" style="margin:0 0 12px">${t("planoSub")}</p>
      <div class="ritmos">${RITMOS.map(([n, k]) => `<button class="ritmo ${n === escolhido ? "ativo" : ""}" data-n="${n}"><b>${t(k)}</b><span>${n} ${t("porSemana")}</span><small>≈ ${Math.round(n * 45 / 7)} ${t("porDia")}</small></button>`).join("")}</div>
      <div class="stats">
        <div class="stat"><b>${faltam.length}</b><span>${t("licoesTxt")}</span></div>
        <div class="stat"><b>${sem}</b><span>${t("semanas")}</span></div>
        <div class="stat"><b>≈ ${min}</b><span>${t("porDia")}</span></div>
        <div class="stat"><b style="font-size:1.05rem">${fmtData(fim)}</b><span>${t("termino")}</span></div></div>
      <p class="dica">${t("tempoLicao")}</p>
      <div class="botoes" style="margin-top:14px"><button class="bt" id="criar">${t("criarPlano")}</button>
      ${S.plano ? `<button class="bt sec" id="cancelar" aria-label="Cancelar">${ico("x")}</button>` : ""}</div>${rodape()}`;
    tela.querySelectorAll(".ritmo").forEach(b => b.onclick = () => { escolhido = +b.dataset.n; desenhar(); });
    $("#criar").onclick = () => { S.plano = { ritmo: escolhido, inicio: hoje, ordem: faltam }; salvar(); editandoPlano = false; plano(); };
    const c = $("#cancelar"); if (c) c.onclick = () => { editandoPlano = false; plano(); };
  };
  desenhar();
}

// planos antigos ganham as lições novas no final (ex.: B1 adicionado depois)
if (S.plano && Array.isArray(S.plano.ordem)) {
  const novas = L.filter(l => !S.plano.ordem.includes(l.id) && !feita(l)).map(l => l.id);
  if (novas.length) { S.plano.ordem = S.plano.ordem.concat(novas); salvar(); }
}

// ---------- roteador ----------
function rotear() {
  pararVoz();
  document.body.classList.remove("em-quiz"); document.onkeydown = null;
  tela.classList.remove("entra"); void tela.offsetWidth; tela.classList.add("entra");
  const [r, a, b] = (location.hash.slice(1) || "inicio").split("/");
  const pw = document.querySelector(".paywall"); if (pw && r === "licao") pw.remove();
  if (!Conta || !Conta.logado()) {
    Peixe.desligar(); document.body.classList.add("sem-conta"); cabecalho();
    if (Conta) Conta.telaEntrar(tela); else tela.innerHTML = `<div class="carregando">${MASCOTE("feliz pula")}</div>`;
    return;
  }
  document.body.classList.remove("sem-conta");
  if (r === "licao") Peixe.ligar(); else Peixe.desligar();
  if (r === "licao") licao(a, b || "dialogo");
  else if (r === "cartoes") cartoes();
  else if (r === "tutora") tutora();
  else if (r === "progresso") progresso();
  else if (r === "plano") plano();
  else inicio();
}
window.addEventListener("hashchange", rotear);
montarOceano();
aplicarIdioma();
rotear();
Conta = window.criarConta({
  getS: () => S,
  setS: o => { S = Object.assign({}, padrao, o); salvar(); },
  salvar, avisar, esc, modoTeste: MODO_TESTE,
  MASCOTE: (...a) => MASCOTE(...a),
  rerender: () => rotear(),
  resetar: () => { const { lang, rate, sfx } = S; S = Object.assign({}, padrao, { lang, rate, sfx, dias: [hoje], pts: { cartoes: 0, dia: "", hoje: 0 } }); salvar(); },
  aoEntrar: () => { if ((location.hash.slice(1) || "inicio") !== "inicio") location.hash = "inicio"; else rotear(); },
  aoSair: () => { if (location.hash && location.hash !== "#inicio") location.hash = "inicio"; else rotear(); }
});
Conta.pronto.then(rotear, rotear);

// botão "voltar" do Android (Capacitor)
const App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
if (App) App.addListener("backButton", () => { if ((location.hash.slice(1) || "inicio") === "inicio") App.exitApp(); else history.back(); });

// modo offline no site (service worker)
if ("serviceWorker" in navigator && location.protocol === "https:" && !window.Capacitor) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
