// Evangelista Français — curso de francês A1 e A2 · Made by Evangelista P. Silva
(() => {
"use strict";
const L = window.LICOES.sort((a, b) => a.id - b.id);
const $ = (s, r = document) => r.querySelector(s);
const tela = $("#tela");
const NIVEIS = [{ cod: "A1", nome: "Débutant", de: 1, ate: 20 }, { cod: "A2", nome: "Élémentaire", de: 21, ate: 40 }];
const doNivel = n => L.filter(l => l.id >= n.de && l.id <= n.ate);
const nivelDe = l => NIVEIS.find(n => l.id >= n.de && l.id <= n.ate) || NIVEIS[0];
const feita = l => !!(S.prog[l.id] && S.prog[l.id].feita);

// ---------- armazenamento ----------
const CHAVE = "francais-hps-v1";
const padrao = { lang: (navigator.language || "pt").startsWith("es") ? "es" : "pt", prog: {}, visto: {}, leit: {}, rate: 0.9, url: "", modelo: "llama3.2", chat: [], dias: [] };
let S;
try { S = Object.assign({}, padrao, JSON.parse(localStorage.getItem(CHAVE) || "{}")); } catch (e) { S = Object.assign({}, padrao); }
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(S)); } catch (e) {} };
const hoje = new Date().toISOString().slice(0, 10);
if (!S.dias.includes(hoje)) { S.dias.push(hoje); S.dias = S.dias.slice(-400); salvar(); }

// ---------- textos da interface ----------
const T = {
  pt: {
    nav_licoes: "Lições", nav_cartoes: "Cartões", nav_tutora: "Tutora", nav_progresso: "Progresso",
    ola: "Bonjour ! 👋", sub: "Curso de francês níveis A1 e A2 — 40 lições com áudio.", concluidas: "lições concluídas",
    nivel_A1: "Iniciante — o básico do dia a dia", nivel_A2: "Elementar — passado, futuro e conversas reais",
    avisoA2: "💡 Recomendado: termine o A1 antes de começar o A2. Mas fique à vontade para dar uma olhada!",
    parabensA1: "🎉 Você concluiu o A1! Agora é a vez do A2.", parabensA2: "🏆 Você concluiu o A2! Você está pronto(a) para o DELF A2.",
    dialogo: "Diálogo", vocab: "Vocabulário", gramatica: "Gramática", exercicios: "Exercícios",
    ouvirTudo: "▶ Ouvir tudo", parar: "■ Parar", mostrarTrad: "Mostrar tradução", esconderTrad: "Esconder tradução",
    complete: "Complete a frase:", significa: "O que significa", ouca: "Ouça e escolha a palavra:", ouvir: "🔊 Ouvir",
    proxima: "Próxima →", resultado: "Resultado", acertos: "acertos", refazer: "Refazer", proximaLicao: "Próxima lição →",
    parabens: "Parabéns! Lição concluída.", quase: "Quase! Faça 50% ou mais para concluir.",
    comecar: "Começar exercícios", questao: "Questão",
    cartoesTit: "Flashcards", cartoesSub: "Toque no cartão para virar. As palavras que você erra voltam mais vezes.",
    semCartoes: "Abra uma lição primeiro: o vocabulário dela entra nos seus cartões.",
    sabia: "✓ Sabia", naoSabia: "✗ Não sabia", todas: "Todas as lições estudadas", caixa: "Nível",
    tutoraTit: "Tutora de francês", tutoraSub: "Pergunte qualquer coisa: tradução, gramática, pronúncia ou converse em francês.",
    placeholder: "Escreva sua pergunta…", enviar: "Enviar", config: "⚙️ Servidor da IA",
    urlRot: "Endereço do servidor Ollama (ex.: RAQUEL IA)", modeloRot: "Modelo", salvarCfg: "Salvar", limpar: "Limpar conversa",
    cfgDica: "Sem servidor, a tutora responde offline com o vocabulário do curso. O servidor precisa aceitar pedidos deste app (OLLAMA_ORIGINS=*).",
    pensando: "Pensando…", offline: "Modo offline — encontrei no curso:", nada: "Não encontrei essa palavra no curso. Configure o servidor da IA para perguntas livres.",
    erroIA: "Não consegui falar com o servidor da IA. Usando o modo offline.",
    boasVindas: "Bonjour ! Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?” ou “explique o verbo être”.",
    progTit: "Seu progresso", diasEst: "dias de estudo", palavras: "palavras vistas", media: "nota média", dominadas: "palavras dominadas",
    voz: "Velocidade da voz", testarVoz: "🔊 Testar voz", zerar: "Apagar progresso", certeza: "Apagar todo o progresso?",
    semVoz: "Seu aparelho não tem voz em francês instalada. No Android: Configurações → Idioma → Saída de texto para fala → instale o francês.",
    sobre: "Conteúdo original. Áudio gerado pela voz francesa do seu aparelho."
  },
  es: {
    nav_licoes: "Lecciones", nav_cartoes: "Tarjetas", nav_tutora: "Tutora", nav_progresso: "Progreso",
    ola: "Bonjour ! 👋", sub: "Curso de francés niveles A1 y A2 — 40 lecciones con audio.", concluidas: "lecciones completadas",
    nivel_A1: "Principiante — lo básico del día a día", nivel_A2: "Elemental — pasado, futuro y conversaciones reales",
    avisoA2: "💡 Recomendado: termina el A1 antes de empezar el A2. ¡Pero puedes echar un vistazo!",
    parabensA1: "🎉 ¡Has terminado el A1! Ahora le toca al A2.", parabensA2: "🏆 ¡Has terminado el A2! Estás listo(a) para el DELF A2.",
    dialogo: "Diálogo", vocab: "Vocabulario", gramatica: "Gramática", exercicios: "Ejercicios",
    ouvirTudo: "▶ Escuchar todo", parar: "■ Parar", mostrarTrad: "Mostrar traducción", esconderTrad: "Ocultar traducción",
    complete: "Completa la frase:", significa: "¿Qué significa", ouca: "Escucha y elige la palabra:", ouvir: "🔊 Escuchar",
    proxima: "Siguiente →", resultado: "Resultado", acertos: "aciertos", refazer: "Repetir", proximaLicao: "Siguiente lección →",
    parabens: "¡Enhorabuena! Lección completada.", quase: "¡Casi! Consigue un 50% o más para completarla.",
    comecar: "Empezar ejercicios", questao: "Pregunta",
    cartoesTit: "Flashcards", cartoesSub: "Toca la tarjeta para darle la vuelta. Las palabras que fallas vuelven más a menudo.",
    semCartoes: "Abre primero una lección: su vocabulario se añade a tus tarjetas.",
    sabia: "✓ La sabía", naoSabia: "✗ No la sabía", todas: "Todas las lecciones estudiadas", caixa: "Nivel",
    tutoraTit: "Tutora de francés", tutoraSub: "Pregunta lo que quieras: traducción, gramática, pronunciación o conversa en francés.",
    placeholder: "Escribe tu pregunta…", enviar: "Enviar", config: "⚙️ Servidor de IA",
    urlRot: "Dirección del servidor Ollama (ej.: RAQUEL IA)", modeloRot: "Modelo", salvarCfg: "Guardar", limpar: "Borrar conversación",
    cfgDica: "Sin servidor, la tutora responde sin conexión con el vocabulario del curso. El servidor debe aceptar peticiones de esta app (OLLAMA_ORIGINS=*).",
    pensando: "Pensando…", offline: "Modo sin conexión — encontré en el curso:", nada: "No encontré esa palabra en el curso. Configura el servidor de IA para preguntas libres.",
    erroIA: "No pude conectar con el servidor de IA. Uso el modo sin conexión.",
    boasVindas: "Bonjour ! Soy tu tutora. Pregunta, por ejemplo: “¿cómo se dice gracias?” o “explica el verbo être”.",
    progTit: "Tu progreso", diasEst: "días de estudio", palavras: "palabras vistas", media: "nota media", dominadas: "palabras dominadas",
    voz: "Velocidad de la voz", testarVoz: "🔊 Probar voz", zerar: "Borrar progreso", certeza: "¿Borrar todo el progreso?",
    semVoz: "Tu dispositivo no tiene voz en francés instalada. En Android: Ajustes → Idioma → Salida de texto a voz → instala el francés.",
    sobre: "Contenido original. Audio generado con la voz francesa de tu dispositivo."
  }
};
const t = k => (T[S.lang] && T[S.lang][k]) || T.pt[k] || k;
const tr = o => o[S.lang] || o.pt;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- voz (TTS) ----------
const capTTS = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.TextToSpeech;
let vozFr = null, falando = 0;
function carregarVozes() {
  if (!("speechSynthesis" in window)) return;
  const v = speechSynthesis.getVoices().filter(x => /^fr/i.test(x.lang));
  vozFr = v.find(x => /fr[-_]FR/i.test(x.lang) && /google|natural|premium/i.test(x.name)) || v.find(x => /fr[-_]FR/i.test(x.lang)) || v[0] || null;
}
if ("speechSynthesis" in window) { carregarVozes(); speechSynthesis.onvoiceschanged = carregarVozes; }
const limparFala = s => s.replace(/\([^)]*\)/g, "").replace(/\s*\/\s*/g, ", ").replace(/___/g, "…").trim();
function falar(txt) {
  const texto = limparFala(txt), id = ++falando;
  const p = capTTS();
  if (p) return p.speak({ text: texto, lang: "fr-FR", rate: S.rate, pitch: 1, volume: 1, category: "playback" }).catch(() => {});
  if (!("speechSynthesis" in window)) { avisar(t("semVoz")); return Promise.resolve(); }
  speechSynthesis.cancel();
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(texto);
    u.lang = "fr-FR"; u.rate = S.rate; if (vozFr) u.voice = vozFr;
    u.onend = u.onerror = () => res(id);
    speechSynthesis.speak(u);
    setTimeout(res, 15000);
  });
}
function pararVoz() { falando++; const p = capTTS(); if (p) p.stop().catch(() => {}); else if ("speechSynthesis" in window) speechSynthesis.cancel(); }
function avisar(m) { const d = document.createElement("div"); d.className = "cartao"; d.style.cssText = "position:fixed;left:16px;right:16px;bottom:90px;z-index:9;max-width:728px;margin:auto"; d.textContent = m; document.body.appendChild(d); setTimeout(() => d.remove(), 6000); }

// ---------- cabeçalho, abas, idioma ----------
function aplicarIdioma() {
  document.documentElement.lang = S.lang === "es" ? "es" : "pt-BR";
  $("#btIdioma").textContent = S.lang.toUpperCase();
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
}
$("#btIdioma").onclick = () => { S.lang = S.lang === "pt" ? "es" : "pt"; salvar(); aplicarIdioma(); rotear(); };
$("#btVoltar").onclick = () => history.back();
document.querySelectorAll(".abas button").forEach(b => b.onclick = () => { location.hash = b.dataset.rota; });

function cabecalho(titulo, voltar) {
  $("#titulo").innerHTML = titulo || 'Evangelista <span>Français</span>';
  $("#btVoltar").hidden = !voltar;
  const base = (location.hash.slice(1) || "inicio").split("/")[0];
  document.querySelectorAll(".abas button").forEach(b => b.classList.toggle("ativa", b.dataset.rota === base || (base === "licao" && b.dataset.rota === "inicio")));
  window.scrollTo(0, 0);
}
const rodape = () => `<p class="rodape">Made by Evangelista P. Silva<br>${esc(t("sobre"))}<br><a href="privacidade.html" style="color:inherit">${S.lang === "es" ? "Privacidad" : "Privacidade"}</a></p>`;
const estrelas = n => n >= 90 ? "★★★" : n >= 70 ? "★★☆" : n >= 50 ? "★☆☆" : "☆☆☆";

// ---------- tela inicial ----------
function inicio() {
  cabecalho();
  const total = L.filter(feita).length;
  const a1ok = doNivel(NIVEIS[0]).every(feita);
  const item = l => {
    const p = S.prog[l.id];
    return `<button class="licao ${p && p.feita ? "feita" : ""}" data-id="${l.id}">
        <span class="num">${p && p.feita ? "✓" : l.id}</span>
        <span class="info"><span class="fr">${esc(l.fr)}</span><br><span class="tr">${esc(tr(l))}</span></span>
        <span class="estrelas">${p ? estrelas(p.melhor || 0) : ""}</span></button>`;
  };
  const secao = n => {
    const ls = doNivel(n), f = ls.filter(feita).length, completo = ls.length && f === ls.length;
    const aviso = n.cod === "A2" && !a1ok ? `<div class="cartao aviso">${esc(t("avisoA2"))}</div>` : "";
    const fim = completo ? `<div class="cartao aviso ok">${esc(t("parabens" + n.cod))}</div>` : "";
    return `<section class="nivel" id="nivel-${n.cod}"><div class="nivel-topo"><span class="selo">${n.cod}</span>
        <div><h3>${n.nome}</h3><p>${esc(t("nivel_" + n.cod))}</p></div><b>${f}/${ls.length}</b></div>
        <div class="barra fina"><i style="width:${ls.length ? f / ls.length * 100 : 0}%"></i></div>
        ${aviso}${fim}<div class="lista">${ls.map(item).join("")}</div></section>`;
  };
  tela.innerHTML = `
    <section class="hero"><h2>${t("ola")}</h2><p>${esc(t("sub"))}</p>
      <div class="barra"><i style="width:${total / L.length * 100}%"></i></div>
      <p style="margin-top:6px;font-size:.85rem">${total}/${L.length} ${esc(t("concluidas"))}</p></section>
    ${NIVEIS.map(secao).join("")}${rodape()}`;
  tela.querySelectorAll(".licao").forEach(b => b.onclick = () => location.hash = "licao/" + b.dataset.id + "/dialogo");
}

// ---------- lição ----------
let mostrarTrad = false;
function licao(id, aba) {
  const l = L.find(x => x.id === +id); if (!l) return inicio();
  if (!S.visto[l.id]) { S.visto[l.id] = 1; salvar(); }
  cabecalho(`<small class="selo-mini">${nivelDe(l).cod}</small> ${l.id}. ${esc(l.fr)}`, true);
  const abas = ["dialogo", "vocab", "gramatica", "exercicios"];
  tela.innerHTML = `<div class="sub">${abas.map(a => `<button data-a="${a}" class="${a === aba ? "ativa" : ""}">${t(a)}</button>`).join("")}</div><div id="conteudo"></div>`;
  tela.querySelectorAll(".sub button").forEach(b => b.onclick = () => { pararVoz(); location.replace("#licao/" + l.id + "/" + b.dataset.a); });
  const c = $("#conteudo");
  if (aba === "vocab") return vocab(l, c);
  if (aba === "gramatica") { c.innerHTML = `<div class="cartao gram">${tr(l.gram)}</div>
      <div class="botoes"><button class="bt" onclick="location.replace('#licao/${l.id}/exercicios')">${t("comecar")}</button></div>`; return; }
  if (aba === "exercicios") return exercicios(l, c);
  dialogo(l, c);
}

function dialogo(l, c) {
  c.innerHTML = `<div class="botoes"><button class="bt" id="tudo">${t("ouvirTudo")}</button>
      <button class="bt sec" id="trad">${t(mostrarTrad ? "esconderTrad" : "mostrarTrad")}</button></div>
    <div class="cartao">${l.dlg.map((d, i) => `<div class="fala"><span class="quem">${esc(d[0])}</span>
      <div class="txt"><div>${esc(d[1])}</div><div class="trad" ${mostrarTrad ? "" : "hidden"}>${esc(S.lang === "es" ? d[3] : d[2])}</div></div>
      <button class="som" data-i="${i}" aria-label="ouvir">🔊</button></div>`).join("")}</div>`;
  const sons = [...c.querySelectorAll(".som")];
  const marcar = i => sons.forEach((s, j) => s.classList.toggle("tocando", j === i));
  sons.forEach(b => b.onclick = async () => { pararVoz(); marcar(+b.dataset.i); await falar(l.dlg[b.dataset.i][1]); marcar(-1); });
  let tocando = false;
  $("#tudo").onclick = async e => {
    if (tocando) { tocando = false; pararVoz(); marcar(-1); e.target.textContent = t("ouvirTudo"); return; }
    tocando = true; e.target.textContent = t("parar"); pararVoz();
    for (let i = 0; i < l.dlg.length && tocando; i++) { marcar(i); await falar(l.dlg[i][1]); await new Promise(r => setTimeout(r, 350)); }
    tocando = false; marcar(-1); if (e.target.isConnected) e.target.textContent = t("ouvirTudo");
  };
  $("#trad").onclick = () => { mostrarTrad = !mostrarTrad; dialogo(l, c); };
}

function vocab(l, c) {
  c.innerHTML = `<div class="voc">${l.voc.map((v, i) => `<div class="item"><div><b>${esc(v[0])}</b><div class="tr">${esc(S.lang === "es" ? v[2] : v[1])}</div></div>
    <button class="som" data-i="${i}">🔊</button></div>`).join("")}</div>`;
  c.querySelectorAll(".som").forEach(b => b.onclick = () => falar(l.voc[b.dataset.i][0]));
}

// ---------- exercícios ----------
function montarQuiz(l) {
  const q = [];
  const idx = S.lang === "es" ? 2 : 1;
  l.ex.forEach(e => q.push({ tipo: "lacuna", texto: e[0], certa: e[1], ops: embaralhar(e[2]), falar: e[0].replace("___", e[1]) }));
  embaralhar(l.voc).slice(0, 4).forEach(v => {
    const outras = embaralhar(l.voc.filter(x => x !== v)).slice(0, 3).map(x => x[idx]);
    q.push({ tipo: "sentido", texto: v[0], certa: v[idx], ops: embaralhar([v[idx], ...outras]), falar: v[0] });
  });
  embaralhar(l.voc).slice(0, 2).forEach(v => {
    const outras = embaralhar(l.voc.filter(x => x !== v)).slice(0, 2).map(x => x[0]);
    q.push({ tipo: "ouvir", texto: v[0], certa: v[0], ops: embaralhar([v[0], ...outras]), falar: v[0] });
  });
  return embaralhar(q);
}
function exercicios(l, c) {
  const q = montarQuiz(l); let i = 0, acertos = 0;
  const mostrar = () => {
    if (i >= q.length) return fim();
    const p = q[i];
    let enun;
    if (p.tipo === "lacuna") enun = `<div class="contador">${t("complete")}</div><div class="pergunta">${esc(p.texto).replace("___", '<span class="lacuna">___</span>')}</div>`;
    else if (p.tipo === "sentido") enun = `<div class="contador">${t("significa")}</div><div class="pergunta">« ${esc(p.texto)} » ?</div>`;
    else enun = `<div class="contador">${t("ouca")}</div><div class="botoes" style="margin:10px 0 14px"><button class="bt" id="ouvirQ">${t("ouvir")}</button></div>`;
    c.innerHTML = `<div class="cartao"><div class="contador">${t("questao")} ${i + 1}/${q.length}</div>
      <div class="barra" style="background:#ffffff14;margin:6px 0 12px"><i style="width:${i / q.length * 100}%"></i></div>
      ${enun}<div class="opcoes">${p.ops.map(o => `<button class="opcao">${esc(o)}</button>`).join("")}</div>
      <div class="botoes" style="margin:14px 0 0" hidden id="seg"><button class="bt">${t("proxima")}</button></div></div>`;
    if (p.tipo === "ouvir") { $("#ouvirQ").onclick = () => falar(p.falar); falar(p.falar); }
    c.querySelectorAll(".opcao").forEach(b => b.onclick = () => {
      if (c.querySelector(".opcao.certa,.opcao.errada")) return;
      const ok = b.textContent === p.certa;
      if (ok) acertos++;
      b.classList.add(ok ? "certa" : "errada");
      c.querySelectorAll(".opcao").forEach(x => { if (x.textContent === p.certa) x.classList.add("certa"); });
      if (p.tipo !== "ouvir") falar(p.falar);
      const s = $("#seg"); s.hidden = false; s.querySelector("button").onclick = () => { i++; mostrar(); };
    });
  };
  const fim = () => {
    const nota = Math.round(acertos / q.length * 100);
    const p = S.prog[l.id] || { melhor: 0, feita: false };
    p.melhor = Math.max(p.melhor, nota); p.ultima = nota; if (nota >= 50) p.feita = true;
    S.prog[l.id] = p; salvar();
    const prox = L.find(x => x.id === l.id + 1);
    c.innerHTML = `<div class="cartao resultado"><div class="grande">${nota >= 50 ? "🎉" : "💪"}</div>
      <div class="nota">${nota}%</div><div class="estrelas" style="font-size:1.6rem">${estrelas(nota)}</div>
      <p>${acertos}/${q.length} ${t("acertos")}</p><p style="margin-top:8px">${t(nota >= 50 ? "parabens" : "quase")}</p>
      <div class="botoes" style="justify-content:center;margin-top:16px"><button class="bt sec" id="refazer">${t("refazer")}</button>
      ${prox ? `<button class="bt" id="prox">${t("proximaLicao")}</button>` : ""}</div></div>`;
    $("#refazer").onclick = () => exercicios(l, c);
    if (prox) $("#prox").onclick = () => location.hash = "licao/" + prox.id + "/dialogo";
  };
  mostrar();
}

// ---------- flashcards (sistema de Leitner, 5 níveis) ----------
let filtroCartoes = "todas";
function cartoes() {
  cabecalho(t("cartoesTit"));
  const estudadas = L.filter(l => S.visto[l.id]);
  if (!estudadas.length) { tela.innerHTML = `<div class="cartao">${t("semCartoes")}</div>${rodape()}`; return; }
  const fonte = filtroCartoes === "todas" ? estudadas : String(filtroCartoes).startsWith("nivel-") ? estudadas.filter(l => "nivel-" + nivelDe(l).cod === filtroCartoes) : estudadas.filter(l => l.id === +filtroCartoes);
  if (!fonte.length) { filtroCartoes = "todas"; return cartoes(); }
  const deck = fonte.flatMap(l => l.voc);
  const nivel = v => S.leit[v[0]] || 1;
  const cont = [1, 2, 3, 4, 5].map(n => deck.filter(v => nivel(v) === n).length);
  const menor = Math.min(...deck.map(nivel));
  const peso = deck.flatMap(v => Array(6 - nivel(v)).fill(v));
  const candidatos = Math.random() < 0.6 ? deck.filter(v => nivel(v) === menor) : peso;
  const v = candidatos[Math.floor(Math.random() * candidatos.length)];
  tela.innerHTML = `<p class="dica" style="margin:0 0 10px">${t("cartoesSub")}</p>
    <select class="campo" id="filtro"><option value="todas">${t("todas")}</option>${NIVEIS.map(n => { const ls = estudadas.filter(l => nivelDe(l) === n); return ls.length ? `<option value="nivel-${n.cod}" ${filtroCartoes === "nivel-" + n.cod ? "selected" : ""}>— ${n.cod} (${ls.length}) —</option><optgroup label="${n.cod} — ${n.nome}">${ls.map(l => `<option value="${l.id}" ${filtroCartoes == l.id ? "selected" : ""}>${l.id}. ${esc(l.fr)}</option>`).join("")}</optgroup>` : ""; }).join("")}</select>
    <div class="flash" id="flash"><div class="vira"><div class="face">${esc(v[0])}<small>🔊</small></div>
    <div class="face verso">${esc(S.lang === "es" ? v[2] : v[1])}<small>${esc(v[0])}</small></div></div></div>
    <div class="caixas">${cont.map((n, i) => `<span>${t("caixa")} ${i + 1}: ${n}</span>`).join("")}</div>
    <div class="botoes" style="justify-content:center"><button class="bt nao" id="nao">${t("naoSabia")}</button><button class="bt ok" id="sim">${t("sabia")}</button></div>${rodape()}`;
  $("#filtro").onchange = e => { filtroCartoes = e.target.value; cartoes(); };
  const f = $("#flash");
  f.onclick = () => { f.classList.toggle("virado"); if (!f.classList.contains("virado")) falar(v[0]); };
  falar(v[0]);
  $("#sim").onclick = () => { S.leit[v[0]] = Math.min(5, nivel(v) + 1); salvar(); cartoes(); };
  $("#nao").onclick = () => { S.leit[v[0]] = 1; salvar(); cartoes(); };
}

// ---------- tutora IA ----------
const normal = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9' ]/g, " ");
function tutoraOffline(pergunta) {
  const pal = normal(pergunta).split(/\s+/).filter(w => w.length > 2 && !["como", "que", "diz", "dice", "se", "significa", "para", "uma", "una", "the", "est", "por", "favor", "em", "en", "frances", "palavra", "palabra", "quer", "dizer", "traduz", "traduzir", "traducir"].includes(w));
  const achou = [];
  L.forEach(l => l.voc.forEach(v => {
    const alvo = normal(v.join(" "));
    if (pal.some(p => alvo.split(/\s+/).includes(p))) achou.push(`• ${v[0]} = ${S.lang === "es" ? v[2] : v[1]}  (${l.id}. ${l.fr})`);
  }));
  const gram = L.filter(l => pal.some(p => normal(l.gram.pt).includes(" " + p + " ") && p.length > 3)).slice(0, 3);
  let r = achou.length ? t("offline") + "\n" + [...new Set(achou)].slice(0, 8).join("\n") : "";
  if (gram.length) r += (r ? "\n\n" : "") + "📖 " + gram.map(l => `${l.id}. ${l.fr} → ${t("gramatica")}`).join("\n📖 ");
  return r || t("nada");
}
async function perguntarIA(pergunta) {
  if (!S.url) return tutoraOffline(pergunta);
  const sistema = S.lang === "es"
    ? "Eres una profesora de francés amable para hispanohablantes de nivel principiante (A1–A2). Responde en español, breve y claro, con ejemplos en francés. Si el alumno escribe en francés, contesta en francés sencillo y corrige sus errores con amabilidad."
    : "Você é uma professora de francês simpática para falantes de português de nível iniciante (A1–A2). Responda em português do Brasil, de forma curta e clara, com exemplos em francês. Se o aluno escrever em francês, responda em francês simples e corrija os erros com gentileza.";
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
  cabecalho(t("tutoraTit"));
  const msgs = S.chat.length ? S.chat : [{ eu: false, t: t("boasVindas") }];
  tela.innerHTML = `<p class="dica" style="margin:0 0 12px">${t("tutoraSub")}</p>
    <details class="cartao"><summary>${t("config")}</summary>
      <label class="rot">${t("urlRot")}</label><input class="campo" id="url" placeholder="https://…" value="${esc(S.url)}">
      <label class="rot">${t("modeloRot")}</label><input class="campo" id="modelo" value="${esc(S.modelo)}">
      <p class="dica">${t("cfgDica")}</p>
      <div class="botoes" style="margin:10px 0 0"><button class="bt" id="salvarCfg">${t("salvarCfg")}</button><button class="bt sec" id="limpar">${t("limpar")}</button></div></details>
    <div class="chat" id="chat">${msgs.map(m => `<div class="msg ${m.eu ? "eu" : "ia"}">${esc(m.t)}</div>`).join("")}</div>
    <form class="entrada" id="form"><input id="perg" autocomplete="off" placeholder="${t("placeholder")}"><button class="bt">${t("enviar")}</button></form>`;
  $("#salvarCfg").onclick = () => { S.url = $("#url").value.trim(); S.modelo = $("#modelo").value.trim() || "llama3.2"; salvar(); avisar("✓"); };
  $("#limpar").onclick = () => { S.chat = []; salvar(); tutora(); };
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
  tela.innerHTML = `<div class="stats">
      ${NIVEIS.map(n => `<div class="stat"><b>${doNivel(n).filter(feita).length}/${doNivel(n).length}</b><span>${n.cod} · ${t("concluidas")}</span></div>`).join("")}
      <div class="stat"><b>${media}%</b><span>${t("media")}</span></div>
      <div class="stat"><b>${vistas}</b><span>${t("palavras")}</span></div>
      <div class="stat"><b>${dom}</b><span>${t("dominadas")}</span></div>
      <div class="stat"><b>${S.dias.length}</b><span>${t("diasEst")}</span></div></div>
    <div class="cartao"><label class="rot" style="margin-top:0">${t("voz")}: <b id="rv">${S.rate.toFixed(1)}</b></label>
      <input type="range" id="rate" min="0.5" max="1.3" step="0.1" value="${S.rate}">
      <div class="botoes" style="margin:12px 0 0"><button class="bt sec" id="testar">${t("testarVoz")}</button></div></div>
    <div class="botoes"><button class="bt nao" id="zerar">${t("zerar")}</button></div>${rodape()}`;
  $("#rate").oninput = e => { S.rate = +e.target.value; $("#rv").textContent = S.rate.toFixed(1); salvar(); };
  $("#testar").onclick = () => falar("Bonjour ! Je m'appelle Raquel. J'adore le français.");
  $("#zerar").onclick = e => { if (e.target.dataset.ok !== "1") { e.target.dataset.ok = "1"; e.target.textContent = t("certeza"); return; } { const { lang, url, modelo, rate } = S; S = Object.assign({}, padrao, { lang, url, modelo, rate, dias: [hoje] }); salvar(); progresso(); } };
}

// ---------- roteador ----------
function rotear() {
  pararVoz();
  const [r, a, b] = (location.hash.slice(1) || "inicio").split("/");
  if (r === "licao") licao(a, b || "dialogo");
  else if (r === "cartoes") cartoes();
  else if (r === "tutora") tutora();
  else if (r === "progresso") progresso();
  else inicio();
}
window.addEventListener("hashchange", rotear);
aplicarIdioma();
rotear();

// botão "voltar" do Android (Capacitor)
const App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
if (App) App.addListener("backButton", () => { if ((location.hash.slice(1) || "inicio") === "inicio") App.exitApp(); else history.back(); });

// modo offline no site (service worker)
if ("serviceWorker" in navigator && location.protocol === "https:" && !window.Capacitor) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
