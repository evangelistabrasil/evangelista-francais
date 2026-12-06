// Evangelista Français — contas (Firebase), progresso na nuvem, compra única (Google Play) e anúncios premiados (AdMob).
// Made by Evangelista P. Silva
window.criarConta = function (ctx) {
  "use strict";
  const CFG = window.EF_CONFIG || {};
  const CAP = window.Capacitor;
  const nativo = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
  const P = (CAP && CAP.Plugins) || {};
  const temFirebase = !!(CFG.firebase && CFG.firebase.apiKey);
  const PRIMEIRA = CFG.primeiraLicaoPaga || 41;
  const S = () => ctx.getS();
  const L = () => (S().lang === "es" ? "es" : "pt");

  // ---------- textos ----------
  const TX = {
    pt: {
      bemvindo: "Bem-vindo(a)!", subtitulo: "Crie sua conta grátis para começar e guardar seu progresso.",
      criar: "Criar conta", entrar: "Entrar", nome: "Seu nome", email: "E-mail", senha: "Senha (mínimo 6 caracteres)",
      google: "Continuar com Google", ou: "ou", esqueci: "Esqueci minha senha", jaTenho: "Já tenho conta", naoTenho: "Ainda não tenho conta",
      criarBt: "Criar conta e começar", entrarBt: "Entrar", demo: "Modo demonstração: as contas ficam só neste aparelho. O login com Google funciona depois de configurar o Firebase.",
      googleDemo: "O login com Google funciona depois de configurar o Firebase (veja o guia).",
      resetOk: "Enviamos um e-mail para você criar uma nova senha.", resetDemo: "No modo demonstração não é possível recuperar a senha.",
      preencha: "Preencha e-mail e senha.", nomeFalta: "Digite seu nome.", aguarde: "Aguarde…",
      e_uso: "Este e-mail já tem uma conta. Toque em “Já tenho conta”.", e_email: "E-mail inválido.", e_senhaFraca: "A senha precisa ter pelo menos 6 caracteres.",
      e_cred: "E-mail ou senha incorretos.", e_muitas: "Muitas tentativas. Espere alguns minutos.", e_rede: "Sem conexão com a internet.",
      e_recente: "Por segurança, saia e entre de novo antes de excluir a conta.", e_cancel: "Login cancelado.", e_geral: "Não foi possível concluir. Tente de novo.",
      premiumTit: "{niv} é Premium", premiumTxt: "Os níveis B1, B2, C1 e C2 são liberados com a compra única ou assistindo a um anúncio curto por lição.",
      verAnuncio: "Assistir anúncio e liberar esta lição", comprar: "Liberar B1 a C2 para sempre", restaurar: "Restaurar compra",
      soApp: "Os níveis B1 a C2 estão disponíveis no app Android, com compra única ou anúncios.", abrirPlay: "Baixar na Google Play",
      simAnuncio: "Simular anúncio (teste)", simCompra: "Simular compra (teste)", fechar: "Agora não",
      anuncioOk: "Lição liberada! Bons estudos.", compraOk: "Obrigado! Todos os níveis estão liberados para sempre.",
      semAnuncio: "Nenhum anúncio disponível agora. Tente de novo em alguns minutos.", compraErro: "A compra não foi concluída.",
      restaurado: "Compra restaurada. Todos os níveis liberados!", nadaRestaurar: "Nenhuma compra encontrada nesta conta Google Play.",
      anuncioTeste: "Anúncio de teste", anuncioSeg: "O anúncio termina em {s}s",
      conta: "Minha conta", sair: "Sair da conta", excluir: "Excluir minha conta", excluirOk: "Toque de novo para confirmar: tudo será apagado.",
      excluido: "Sua conta foi excluída.", premiumAtivo: "Premium ativo: B1 a C2 liberados", gratis: "Plano grátis: A1 e A2", licoesAnuncio: "lições liberadas por anúncio",
      privAnuncios: "Privacidade dos anúncios", sincronizado: "Progresso salvo na nuvem", local: "Conta neste aparelho (demonstração)",
      tag: "Premium"
    },
    es: {
      bemvindo: "¡Bienvenido(a)!", subtitulo: "Crea tu cuenta gratis para empezar y guardar tu progreso.",
      criar: "Crear cuenta", entrar: "Entrar", nome: "Tu nombre", email: "Correo electrónico", senha: "Contraseña (mínimo 6 caracteres)",
      google: "Continuar con Google", ou: "o", esqueci: "Olvidé mi contraseña", jaTenho: "Ya tengo cuenta", naoTenho: "Todavía no tengo cuenta",
      criarBt: "Crear cuenta y empezar", entrarBt: "Entrar", demo: "Modo demostración: las cuentas se guardan solo en este dispositivo. El acceso con Google funciona después de configurar Firebase.",
      googleDemo: "El acceso con Google funciona después de configurar Firebase (ver la guía).",
      resetOk: "Te enviamos un correo para crear una nueva contraseña.", resetDemo: "En el modo demostración no se puede recuperar la contraseña.",
      preencha: "Rellena el correo y la contraseña.", nomeFalta: "Escribe tu nombre.", aguarde: "Espera…",
      e_uso: "Este correo ya tiene una cuenta. Toca “Ya tengo cuenta”.", e_email: "Correo no válido.", e_senhaFraca: "La contraseña debe tener al menos 6 caracteres.",
      e_cred: "Correo o contraseña incorrectos.", e_muitas: "Demasiados intentos. Espera unos minutos.", e_rede: "Sin conexión a internet.",
      e_recente: "Por seguridad, sal y vuelve a entrar antes de eliminar la cuenta.", e_cancel: "Acceso cancelado.", e_geral: "No se pudo completar. Inténtalo de nuevo.",
      premiumTit: "{niv} es Premium", premiumTxt: "Los niveles B1, B2, C1 y C2 se desbloquean con la compra única o viendo un anuncio corto por lección.",
      verAnuncio: "Ver anuncio y desbloquear esta lección", comprar: "Desbloquear B1 a C2 para siempre", restaurar: "Restaurar compra",
      soApp: "Los niveles B1 a C2 están disponibles en la app de Android, con compra única o anuncios.", abrirPlay: "Descargar en Google Play",
      simAnuncio: "Simular anuncio (prueba)", simCompra: "Simular compra (prueba)", fechar: "Ahora no",
      anuncioOk: "¡Lección desbloqueada! A estudiar.", compraOk: "¡Gracias! Todos los niveles están desbloqueados para siempre.",
      semAnuncio: "No hay anuncios disponibles ahora. Inténtalo en unos minutos.", compraErro: "La compra no se completó.",
      restaurado: "Compra restaurada. ¡Todos los niveles desbloqueados!", nadaRestaurar: "No se encontró ninguna compra en esta cuenta de Google Play.",
      anuncioTeste: "Anuncio de prueba", anuncioSeg: "El anuncio termina en {s}s",
      conta: "Mi cuenta", sair: "Cerrar sesión", excluir: "Eliminar mi cuenta", excluirOk: "Toca de nuevo para confirmar: se borrará todo.",
      excluido: "Tu cuenta ha sido eliminada.", premiumAtivo: "Premium activo: B1 a C2 desbloqueados", gratis: "Plan gratuito: A1 y A2", licoesAnuncio: "lecciones desbloqueadas con anuncios",
      privAnuncios: "Privacidad de los anuncios", sincronizado: "Progreso guardado en la nube", local: "Cuenta en este dispositivo (demostración)",
      tag: "Premium"
    }
  };
  const x = k => TX[L()][k] || TX.pt[k] || k;

  // ---------- estado ----------
  let usuario = null;            // { uid, nome, email, local }
  let fb = null;                 // { app, auth, db, A (módulo auth), F (módulo firestore) }
  let preco = "";
  let privacidadeAnuncios = false;
  let timerSync = null;

  // ---------- Firebase (carregado da CDN só se estiver configurado) ----------
  async function carregarFirebase() {
    const v = CFG.firebaseVersao || "12.19.0", base = `https://www.gstatic.com/firebasejs/${v}/`;
    const [M, A, F] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
    const app = M.initializeApp(CFG.firebase);
    const auth = nativo ? A.initializeAuth(app, { persistence: A.indexedDBLocalPersistence }) : A.getAuth(app);
    A.useDeviceLanguage && A.useDeviceLanguage(auth);
    fb = { app, auth, db: F.getFirestore(app), A, F };
  }
  const nomeDe = u => u.displayName || (u.email ? u.email.split("@")[0] : "Aluno");

  async function puxarNuvem() {
    if (!fb || !usuario) return;
    const { F, db } = fb, ref = F.doc(db, "alunos", usuario.uid);
    try {
      const snap = await F.getDoc(ref);
      const d = snap.exists() ? snap.data() : null;
      if (d && d.estado) ctx.setS(mesclar(S(), JSON.parse(d.estado)));
      enviarNuvem();
    } catch (e) { console.warn("nuvem", e); }
  }
  // junta o progresso do aparelho com o da nuvem, sempre mantendo o melhor de cada um
  function mesclar(a, b) {
    const r = Object.assign({}, b, a);
    r.prog = Object.assign({}, b.prog || {});
    Object.entries(a.prog || {}).forEach(([k, p]) => {
      const q = r.prog[k];
      r.prog[k] = !q ? p : Object.assign({}, q, p, { melhor: Math.max(p.melhor || 0, q.melhor || 0), feita: !!(p.feita || q.feita), data: q.data || p.data, noPrazo: !!(p.noPrazo || q.noPrazo) });
    });
    r.leit = Object.assign({}, b.leit || {});
    Object.entries(a.leit || {}).forEach(([k, n]) => { r.leit[k] = Math.max(n || 1, r.leit[k] || 1); });
    r.visto = Object.assign({}, b.visto || {}, a.visto || {});
    r.dias = Array.from(new Set([...(b.dias || []), ...(a.dias || [])])).sort().slice(-400);
    r.anuncio = Array.from(new Set([...(b.anuncio || []), ...(a.anuncio || [])]));
    r.plano = a.plano || b.plano || null;
    const pa = a.pts || {}, pb = b.pts || {};
    r.pts = (pa.cartoes || 0) >= (pb.cartoes || 0) ? pa : pb;
    r.chat = a.chat || [];
    r.premium = a.premium;   // a compra é sempre conferida no Google Play, nunca na nuvem
    return r;
  }
  async function enviarNuvem() {
    if (!fb || !usuario) return;
    const { F, db } = fb, s = Object.assign({}, S()); delete s.chat;
    try {
      await F.setDoc(F.doc(db, "alunos", usuario.uid), {
        nome: usuario.nome, email: usuario.email || "", estado: JSON.stringify(s), atualizado: Date.now(),
        premiumNoAparelho: !!s.premium, licoesPorAnuncio: (s.anuncio || []).length, idioma: s.lang || "pt"
      }, { merge: true });
    } catch (e) { console.warn("nuvem", e); }
  }
  const agendarSync = () => { if (!fb || !usuario) return; clearTimeout(timerSync); timerSync = setTimeout(enviarNuvem, 2500); };

  // ---------- contas no modo demonstração ----------
  const LC = "ef-contas-demo", LS = "ef-sessao-demo";
  const lerJ = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const gravarJ = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  async function hash(s) {
    try { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("ef:" + s)); return [...new Uint8Array(b)].map(n => n.toString(16).padStart(2, "0")).join(""); }
    catch (e) { return btoa(unescape(encodeURIComponent("ef:" + s))); }
  }

  // ---------- erros ----------
  function msgErro(e) {
    const c = (e && (e.code || e.message)) || "";
    if (/email-already-in-use/.test(c)) return x("e_uso");
    if (/invalid-email/.test(c)) return x("e_email");
    if (/weak-password/.test(c)) return x("e_senhaFraca");
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return x("e_cred");
    if (/too-many-requests/.test(c)) return x("e_muitas");
    if (/network/.test(c)) return x("e_rede");
    if (/requires-recent-login/.test(c)) return x("e_recente");
    if (/cancel|popup-closed|12501|16:/.test(c)) return x("e_cancel");
    return x("e_geral");
  }

  // ---------- ações de conta ----------
  async function cadastrar(nome, email, senha) {
    if (!nome) throw { code: "nome" };
    if (!temFirebase) {
      const contas = lerJ(LC, {});
      if (contas[email]) throw { code: "email-already-in-use" };
      if (!/^\S+@\S+\.\S+$/.test(email)) throw { code: "invalid-email" };
      if (senha.length < 6) throw { code: "weak-password" };
      contas[email] = { nome, h: await hash(senha) }; gravarJ(LC, contas);
      return definirUsuario({ uid: "local:" + email, nome, email, local: true });
    }
    const { A, auth } = fb, r = await A.createUserWithEmailAndPassword(auth, email, senha);
    await A.updateProfile(r.user, { displayName: nome });
    usuario = { uid: r.user.uid, nome, email };
    enviarNuvem(); ctx.aoEntrar && ctx.aoEntrar();
  }
  async function entrar(email, senha) {
    if (!temFirebase) {
      const c = lerJ(LC, {})[email];
      if (!c || c.h !== await hash(senha)) throw { code: "invalid-credential" };
      return definirUsuario({ uid: "local:" + email, nome: c.nome, email, local: true });
    }
    await fb.A.signInWithEmailAndPassword(fb.auth, email, senha);
  }
  async function entrarGoogle() {
    if (!temFirebase) throw { code: "demo-google" };
    const { A, auth } = fb;
    if (nativo && P.FirebaseAuthentication) {
      const r = await P.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true });
      const tok = r && r.credential && r.credential.idToken;
      if (!tok) throw { code: "cancel" };
      await A.signInWithCredential(auth, A.GoogleAuthProvider.credential(tok));
    } else await A.signInWithPopup(auth, new A.GoogleAuthProvider());
  }
  async function recuperar(email) {
    if (!temFirebase) throw { code: "demo-reset" };
    await fb.A.sendPasswordResetEmail(fb.auth, email);
  }
  function definirUsuario(u) {
    usuario = u;
    if (u && u.local) { gravarJ(LS, { uid: u.uid, nome: u.nome, email: u.email }); const salvo = lerJ("ef-prog-demo:" + u.email, null); if (salvo) ctx.setS(salvo); }
    ctx.aoEntrar && ctx.aoEntrar();
  }
  async function sair() {
    clearTimeout(timerSync);
    if (fb) { await enviarNuvem(); try { if (nativo && P.FirebaseAuthentication) await P.FirebaseAuthentication.signOut(); } catch (e) {} await fb.A.signOut(fb.auth); }
    else { if (usuario) gravarJ("ef-prog-demo:" + usuario.email, S()); localStorage.removeItem(LS); }
    usuario = null; ctx.resetar(); ctx.aoSair && ctx.aoSair();
  }
  async function excluirConta() {
    if (fb && fb.auth.currentUser) {
      const u = fb.auth.currentUser;
      try { await fb.F.deleteDoc(fb.F.doc(fb.db, "alunos", u.uid)); } catch (e) {}
      await u.delete();
    } else if (usuario) {
      const contas = lerJ(LC, {}); delete contas[usuario.email]; gravarJ(LC, contas); localStorage.removeItem(LS); localStorage.removeItem("ef-prog-demo:" + usuario.email);
    }
    usuario = null; ctx.resetar(true); ctx.aoSair && ctx.aoSair();
  }

  // ---------- compra única (Google Play Billing) ----------
  const IAP = () => nativo && P.NativePurchases;
  async function verificarCompras() {
    if (!IAP()) return;
    try {
      const { purchases } = await IAP().getPurchases({ productType: "inapp" });
      const tem = (purchases || []).some(p => p.productIdentifier === CFG.produtoPremium && (p.purchaseState === undefined || String(p.purchaseState) === "1"));
      if (!!S().premium !== tem) { S().premium = tem; ctx.salvar(); ctx.rerender(); }
    } catch (e) { console.warn("compras", e); }
    try { const r = await IAP().getProduct({ productIdentifier: CFG.produtoPremium, productType: "inapp" }); preco = (r.product && r.product.priceString) || ""; } catch (e) {}
  }
  async function comprar() {
    if (!IAP()) { if (ctx.modoTeste) { S().premium = true; ctx.salvar(); return true; } return false; }
    try {
      const t = await IAP().purchaseProduct({ productIdentifier: CFG.produtoPremium, productType: "inapp" });
      if (t && (t.purchaseState === undefined || String(t.purchaseState) === "1")) { S().premium = true; ctx.salvar(); return true; }
    } catch (e) { console.warn("compra", e); }
    return false;
  }
  async function restaurar() {
    if (!IAP()) return false;
    try { await IAP().restorePurchases(); } catch (e) {}
    await verificarCompras();
    return !!S().premium;
  }

  // ---------- anúncios premiados (AdMob) ----------
  let admobPronto = null;
  function iniciarAdmob() {
    if (admobPronto || !nativo || !P.AdMob) return admobPronto;
    admobPronto = (async () => {
      const AD = P.AdMob;
      await AD.initialize({});
      try {
        let info = await AD.requestConsentInfo();
        if (info.status === "REQUIRED" && info.isConsentFormAvailable) info = await AD.showConsentForm();
        privacidadeAnuncios = info.privacyOptionsRequirementStatus === "REQUIRED";
      } catch (e) { console.warn("consentimento", e); }
    })().catch(e => { console.warn("admob", e); admobPronto = null; });
    return admobPronto;
  }
  async function verAnuncio() {
    if (!nativo || !P.AdMob) return ctx.modoTeste ? anuncioSimulado() : false;
    await iniciarAdmob();
    const AD = P.AdMob;
    try {
      await AD.prepareRewardVideoAd({ adId: CFG.admob.premiadoAndroid, isTesting: !!CFG.admob.anunciosDeTeste });
      const r = await AD.showRewardVideoAd();
      return !!r;
    } catch (e) { console.warn("anuncio", e); return null; }
  }
  function anuncioSimulado() {
    return new Promise(res => {
      const d = document.createElement("div"); d.className = "anuncio-sim";
      let s = 5;
      d.innerHTML = `<div class="anuncio-caixa"><span class="anuncio-tag">${x("anuncioTeste")}</span><div class="anuncio-arte">${ctx.MASCOTE("feliz pula")}</div><p id="anSeg">${x("anuncioSeg").replace("{s}", s)}</p></div>`;
      document.body.appendChild(d);
      const it = setInterval(() => { s--; const p = d.querySelector("#anSeg"); if (p) p.textContent = x("anuncioSeg").replace("{s}", s); if (s <= 0) { clearInterval(it); d.remove(); res(true); } }, 1000);
    });
  }

  // ---------- regras de acesso ----------
  const paga = l => l.id >= PRIMEIRA;
  const porAnuncio = l => (S().anuncio || []).includes(l.id);
  function acesso(l) {
    if (!paga(l)) return true;
    if (!nativo && !ctx.modoTeste) return false;      // no site, B1–C2 só no app
    return !!S().premium || porAnuncio(l);
  }

  // ---------- telas ----------
  function telaEntrar(alvo) {
    let modo = "criar";
    const desenhar = () => {
      const c = modo === "criar";
      alvo.innerHTML = `<div class="entrar">
        <div class="entrar-topo">${ctx.MASCOTE("feliz")}<h2>${x("bemvindo")}</h2><p>${x("subtitulo")}</p></div>
        <div class="cartao entrar-caixa">
          <div class="entrar-abas"><button data-m="criar" class="${c ? "ativa" : ""}">${x("criar")}</button><button data-m="entrar" class="${c ? "" : "ativa"}">${x("entrar")}</button></div>
          <button class="bt3d sec google" id="eGoogle"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>${x("google")}</button>
          <div class="ou"><span>${x("ou")}</span></div>
          <form id="eForm" novalidate>
            ${c ? `<label class="e-campo"><span>${x("nome")}</span><input id="eNome" autocomplete="name" required></label>` : ""}
            <label class="e-campo"><span>${x("email")}</span><input id="eEmail" type="email" autocomplete="email" inputmode="email" required></label>
            <label class="e-campo"><span>${x("senha")}</span><input id="eSenha" type="password" autocomplete="${c ? "new-password" : "current-password"}" minlength="6" required></label>
            <p class="erro" id="eErro" role="alert" hidden></p>
            <button class="bt3d" id="eEnviar" type="submit">${x(c ? "criarBt" : "entrarBt")}</button>
          </form>
          <div class="entrar-links">${c ? "" : `<button class="link" id="eReset">${x("esqueci")}</button>`}<button class="link" id="eTroca">${x(c ? "jaTenho" : "naoTenho")}</button></div>
        </div>
        ${temFirebase ? "" : `<p class="aviso teste entrar-demo">${x("demo")}</p>`}
        <p class="rodape"><span class="ass">Evangelista Français</span><br>Made by Evangelista P. Silva<br><a href="privacidade.html" style="color:inherit">${L() === "es" ? "Privacidad" : "Privacidade"}</a></p>
      </div>`;
      const erro = m => { const e = alvo.querySelector("#eErro"); e.textContent = m; e.hidden = !m; };
      const ocupado = (on) => { const b = alvo.querySelector("#eEnviar"); b.disabled = on; b.textContent = on ? x("aguarde") : x(c ? "criarBt" : "entrarBt"); };
      alvo.querySelectorAll(".entrar-abas button").forEach(b => b.onclick = () => { modo = b.dataset.m; desenhar(); });
      alvo.querySelector("#eTroca").onclick = () => { modo = c ? "entrar" : "criar"; desenhar(); };
      alvo.querySelector("#eForm").onsubmit = async ev => {
        ev.preventDefault(); erro("");
        const nome = c ? alvo.querySelector("#eNome").value.trim() : "", email = alvo.querySelector("#eEmail").value.trim().toLowerCase(), senha = alvo.querySelector("#eSenha").value;
        if (c && !nome) return erro(x("nomeFalta"));
        if (!email || !senha) return erro(x("preencha"));
        ocupado(true);
        try { c ? await cadastrar(nome, email, senha) : await entrar(email, senha); }
        catch (e) { ocupado(false); erro(e && e.code === "nome" ? x("nomeFalta") : msgErro(e)); }
      };
      alvo.querySelector("#eGoogle").onclick = async () => {
        erro("");
        try { await entrarGoogle(); } catch (e) { erro(e && e.code === "demo-google" ? x("googleDemo") : msgErro(e)); }
      };
      const r = alvo.querySelector("#eReset");
      if (r) r.onclick = async () => {
        const email = alvo.querySelector("#eEmail").value.trim();
        if (!email) return erro(x("preencha"));
        try { await recuperar(email); ctx.avisar(x("resetOk")); } catch (e) { erro(e && e.code === "demo-reset" ? x("resetDemo") : msgErro(e)); }
      };
    };
    desenhar();
  }

  function abrirPaywall(l, nivel, aoLiberar) {
    const ant = document.querySelector(".paywall"); if (ant) ant.remove();
    const d = document.createElement("div"); d.className = "paywall"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.style.setProperty("--cor", nivel.cor);
    const noApp = nativo || ctx.modoTeste;
    d.innerHTML = `<div class="paywall-fundo" data-x></div><div class="paywall-caixa">
      <div class="paywall-topo">${ctx.MASCOTE("feliz")}<div><span class="tag-premium">${x("tag")}</span><h3>${x("premiumTit").replace("{niv}", nivel.cod)}</h3></div></div>
      <p>${x(noApp ? "premiumTxt" : "soApp")}</p>
      <div class="paywall-acoes">${noApp ? `
        <button class="bt3d" id="pwAnuncio">${nativo ? "" : "🧪 "}${x(nativo ? "verAnuncio" : "simAnuncio")}</button>
        <button class="bt3d ouro" id="pwComprar">${nativo ? "" : "🧪 "}${x(nativo ? "comprar" : "simCompra")}${preco ? ` · ${ctx.esc(preco)}` : ""}</button>
        ${nativo ? `<button class="link" id="pwRestaurar">${x("restaurar")}</button>` : ""}` :
        `<a class="bt3d" href="${ctx.esc(CFG.linkPlayStore || "#")}" target="_blank" rel="noopener">${x("abrirPlay")}</a>`}
        <button class="link" data-x>${x("fechar")}</button></div></div>`;
    document.body.appendChild(d);
    const fechar = () => d.remove();
    d.querySelectorAll("[data-x]").forEach(b => b.onclick = fechar);
    const bA = d.querySelector("#pwAnuncio"), bC = d.querySelector("#pwComprar"), bR = d.querySelector("#pwRestaurar");
    if (bA) bA.onclick = async () => {
      bA.disabled = true;
      const ok = await verAnuncio();
      if (ok) { S().anuncio = Array.from(new Set([...(S().anuncio || []), l.id])); ctx.salvar(); fechar(); ctx.avisar(x("anuncioOk")); aoLiberar && aoLiberar(); }
      else { bA.disabled = false; ctx.avisar(x("semAnuncio")); }
    };
    if (bC) bC.onclick = async () => {
      bC.disabled = true;
      const ok = await comprar();
      if (ok) { fechar(); ctx.avisar(x("compraOk")); ctx.rerender(); aoLiberar && aoLiberar(); }
      else { bC.disabled = false; ctx.avisar(x("compraErro")); }
    };
    if (bR) bR.onclick = async () => { const ok = await restaurar(); ctx.avisar(x(ok ? "restaurado" : "nadaRestaurar")); if (ok) { fechar(); aoLiberar && aoLiberar(); } };
    setTimeout(() => { const b = d.querySelector(".bt3d"); if (b) b.focus(); }, 50);
  }

  function cartaoConta() {
    if (!usuario) return "";
    const n = (S().anuncio || []).length;
    return `<div class="cartao conta-cartao"><div class="conta-topo"><span class="avatar">${ctx.esc((usuario.nome || "?").charAt(0).toUpperCase())}</span>
      <div><b>${ctx.esc(usuario.nome)}</b><div class="tr">${ctx.esc(usuario.email || "")}</div><div class="tr" style="font-size:.8rem">${x(usuario.local ? "local" : "sincronizado")}</div></div></div>
      <div class="conta-plano ${S().premium ? "premium" : ""}">${S().premium ? "★ " + x("premiumAtivo") : x("gratis") + (n ? ` · ${n} ${x("licoesAnuncio")}` : "")}</div>
      <div class="botoes" style="margin:12px 0 0">
        ${nativo && !S().premium ? `<button class="bt sec" id="cRestaurar">${x("restaurar")}</button>` : ""}
        ${privacidadeAnuncios ? `<button class="bt sec" id="cPriv">${x("privAnuncios")}</button>` : ""}
        <button class="bt sec" id="cSair">${x("sair")}</button><button class="bt nao" id="cExcluir">${x("excluir")}</button></div></div>`;
  }
  function ligarCartaoConta(raiz) {
    const q = s => raiz.querySelector(s);
    if (q("#cSair")) q("#cSair").onclick = () => sair();
    if (q("#cRestaurar")) q("#cRestaurar").onclick = async () => { const ok = await restaurar(); ctx.avisar(x(ok ? "restaurado" : "nadaRestaurar")); };
    if (q("#cPriv")) q("#cPriv").onclick = () => { try { P.AdMob.showPrivacyOptionsForm(); } catch (e) {} };
    if (q("#cExcluir")) q("#cExcluir").onclick = async e => {
      const b = e.currentTarget;
      if (b.dataset.ok !== "1") { b.dataset.ok = "1"; b.textContent = x("excluirOk"); return; }
      try { await excluirConta(); ctx.avisar(x("excluido")); } catch (er) { ctx.avisar(msgErro(er)); }
    };
  }

  // ---------- início ----------
  const pronto = (async () => {
    if (!temFirebase) {
      const s = lerJ(LS, null);
      if (s && lerJ(LC, {})[s.email]) usuario = Object.assign({ local: true }, s);
    } else {
      try { await carregarFirebase(); }
      catch (e) { console.warn("firebase", e); }
      if (fb) await new Promise(res => {
        let primeira = true;
        fb.A.onAuthStateChanged(fb.auth, async u => {
          if (u) { usuario = { uid: u.uid, nome: (usuario && usuario.uid === u.uid && usuario.nome) || nomeDe(u), email: u.email || "" }; await puxarNuvem(); if (!primeira) ctx.aoEntrar && ctx.aoEntrar(); }
          else usuario = null;
          if (primeira) { primeira = false; res(); }
        });
      });
    }
    if (nativo) { verificarCompras(); iniciarAdmob(); }
  })();

  return {
    pronto, nativo, temFirebase,
    logado: () => !!usuario, usuario: () => usuario,
    premium: () => !!S().premium, paga, acesso, porAnuncio,
    telaEntrar, abrirPaywall, cartaoConta, ligarCartaoConta,
    agendarSync, sair, tag: () => x("tag")
  };
};
