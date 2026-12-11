// Evans Languages — contas (Firebase), progresso na nuvem, compra única (Google Play) e anúncios premiados (AdMob).
// Made by Evangelista PS
window.criarConta = function (ctx) {
  "use strict";
  const CFG = window.EF_CONFIG || {};
  const CAP = window.Capacitor;
  const nativo = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform());
  const P = (CAP && CAP.Plugins) || {};
  const temFirebase = !!(CFG.firebase && CFG.firebase.apiKey);
  const PRIMEIRA = CFG.primeiraLicaoPaga || 41;
  const S = () => ctx.getS();
  const LGS = window.EVANS_LINGUAS || { TX: {}, LOCALE: {} };
  const L = () => (TX[S().lang] ? S().lang : "pt");

  // ---------- textos ----------
  const TX = {
    pt: {
      bemvindo: "Bem-vindo(a)!", subtitulo: "Crie sua conta grátis para começar e guardar seu progresso.",
      criar: "Criar conta", entrar: "Entrar", nome: "Seu nome", email: "E-mail", senha: "Senha", senha2: "Confirme a senha",
      dicaSenha: "Mínimo de 6 caracteres. Pode usar letras, números e símbolos como ! @ # $ % & *.",
      mostrar: "Mostrar senha", ocultar: "Ocultar senha", forca0: "Senha fraca", forca1: "Senha média", forca2: "Senha forte",
      e_senhas: "As duas senhas não são iguais.", e_resetEmail: "Digite seu e-mail acima para receber o link.",
      verifTit: "Confirme seu e-mail", verifTxt: "Enviamos um link de confirmação para <b>{email}</b>. Abra o e-mail, toque no link e volte aqui.",
      verifSpam: "Não chegou? Veja também a caixa de spam ou de promoções.", jaConfirmei: "Já confirmei meu e-mail",
      reenviar: "Reenviar e-mail", reenviarEm: "Reenviar em {s}s", reenviado: "E-mail de confirmação reenviado.",
      aindaNao: "Ainda não foi confirmado. Toque no link do e-mail e tente de novo.", outroEmail: "Usar outro e-mail",
      verifOk: "E-mail confirmado! Bons estudos.", simVerif: "🧪 Simular confirmação do e-mail (teste)",
      verifDemo: "Modo demonstração: nenhum e-mail é enviado de verdade. Use o botão de teste abaixo.",
      e_semGoogle: "Não há conta Google neste celular. Adicione uma em Configurações → Contas e tente de novo.",
      e_googleConfig: "O login com Google ainda não está configurado neste app (impressão digital SHA-1 no Firebase).",
      e_popup: "O navegador bloqueou a janela do Google. Permita pop-ups e tente de novo.",
      e_moldura: "O login com Google não funciona nesta prévia. Abra o site evanslanguages.com ou use o app. E-mail e senha funcionam aqui.", googleEntrando: "Conectando ao Google…",
      google: "Continuar com o Google", ou: "ou", esqueci: "Esqueci minha senha", jaTenho: "Já tenho conta", naoTenho: "Ainda não tenho conta",
      criarBt: "Criar conta e começar", entrarBt: "Entrar", demo: "Modo demonstração: as contas ficam só neste aparelho. O login com Google funciona depois de configurar o Firebase.",
      googleDemo: "O login com Google funciona depois de configurar o Firebase (veja o guia).",
      resetOk: "Enviamos um e-mail para você criar uma nova senha.", resetDemo: "No modo demonstração não é possível recuperar a senha.",
      preencha: "Preencha e-mail e senha.", nomeFalta: "Digite seu nome.", aguarde: "Aguarde…",
      e_uso: "Este e-mail já tem uma conta. Toque em “Já tenho conta”.", e_email: "E-mail inválido.", e_senhaFraca: "A senha precisa ter pelo menos 6 caracteres.",
      e_cred: "E-mail ou senha incorretos.", e_muitas: "Muitas tentativas. Espere alguns minutos.", e_rede: "Sem conexão com a internet.",
      e_recente: "Por segurança, saia e entre de novo antes de excluir a conta.", e_cancel: "Login cancelado.", e_geral: "Não foi possível concluir. Tente de novo.",
      premiumTit: "{niv} é Premium", premiumTxt: "Os níveis B1, B2, C1 e C2 de todos os idiomas são liberados com o plano anual, o vitalício ou assistindo a um anúncio curto por lição.",
      verAnuncio: "Assistir anúncio e liberar esta lição", restaurar: "Restaurar compra",
      comprarAnual: "Plano anual: 1 ano de acesso", comprarVital: "Vitalício: acesso para sempre",
      notaPlanos: "Anual: acesso por 12 meses, sem renovação automática — no fim, você decide se renova. Vitalício: pagamento único, acesso para sempre, inclusive aos idiomas que chegarem.",
      soApp: "Os níveis B1 a C2 estão disponíveis no app Android, com plano anual, vitalício ou anúncios.", abrirPlay: "Baixar na Google Play",
      simAnuncio: "Simular anúncio (teste)", simCompra: "Simular compra (teste)", fechar: "Agora não",
      anuncioOk: "Lição liberada! Bons estudos.", compraOk: "Obrigado! Os níveis B1 a C2 estão liberados.",
      premiumAnual: "Premium anual ativo até {data}", premiumVital: "Premium vitalício: B1 a C2 liberados para sempre", passarVital: "Passar para o vitalício",
      venceu: "Seu plano anual terminou. Renove para continuar nos níveis B1 a C2.",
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
      criar: "Crear cuenta", entrar: "Entrar", nome: "Tu nombre", email: "Correo electrónico", senha: "Contraseña", senha2: "Confirma la contraseña",
      dicaSenha: "Mínimo 6 caracteres. Puedes usar letras, números y símbolos como ! @ # $ % & *.",
      mostrar: "Mostrar contraseña", ocultar: "Ocultar contraseña", forca0: "Contraseña débil", forca1: "Contraseña media", forca2: "Contraseña fuerte",
      e_senhas: "Las dos contraseñas no son iguales.", e_resetEmail: "Escribe tu correo arriba para recibir el enlace.",
      verifTit: "Confirma tu correo", verifTxt: "Enviamos un enlace de confirmación a <b>{email}</b>. Abre el correo, toca el enlace y vuelve aquí.",
      verifSpam: "¿No llegó? Mira también la carpeta de spam o promociones.", jaConfirmei: "Ya confirmé mi correo",
      reenviar: "Reenviar correo", reenviarEm: "Reenviar en {s}s", reenviado: "Correo de confirmación reenviado.",
      aindaNao: "Todavía no está confirmado. Toca el enlace del correo e inténtalo de nuevo.", outroEmail: "Usar otro correo",
      verifOk: "¡Correo confirmado! A estudiar.", simVerif: "🧪 Simular confirmación del correo (prueba)",
      verifDemo: "Modo demostración: no se envía ningún correo de verdad. Usa el botón de prueba abajo.",
      e_semGoogle: "No hay ninguna cuenta de Google en este móvil. Añade una en Ajustes → Cuentas e inténtalo de nuevo.",
      e_googleConfig: "El acceso con Google todavía no está configurado en esta app (huella SHA-1 en Firebase).",
      e_popup: "El navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo de nuevo.",
      e_moldura: "El acceso con Google no funciona en esta vista previa. Abre el sitio evanslanguages.com o usa la app. Correo y contraseña funcionan aquí.", googleEntrando: "Conectando con Google…",
      google: "Continuar con Google", ou: "o", esqueci: "Olvidé mi contraseña", jaTenho: "Ya tengo cuenta", naoTenho: "Todavía no tengo cuenta",
      criarBt: "Crear cuenta y empezar", entrarBt: "Entrar", demo: "Modo demostración: las cuentas se guardan solo en este dispositivo. El acceso con Google funciona después de configurar Firebase.",
      googleDemo: "El acceso con Google funciona después de configurar Firebase (ver la guía).",
      resetOk: "Te enviamos un correo para crear una nueva contraseña.", resetDemo: "En el modo demostración no se puede recuperar la contraseña.",
      preencha: "Rellena el correo y la contraseña.", nomeFalta: "Escribe tu nombre.", aguarde: "Espera…",
      e_uso: "Este correo ya tiene una cuenta. Toca “Ya tengo cuenta”.", e_email: "Correo no válido.", e_senhaFraca: "La contraseña debe tener al menos 6 caracteres.",
      e_cred: "Correo o contraseña incorrectos.", e_muitas: "Demasiados intentos. Espera unos minutos.", e_rede: "Sin conexión a internet.",
      e_recente: "Por seguridad, sal y vuelve a entrar antes de eliminar la cuenta.", e_cancel: "Acceso cancelado.", e_geral: "No se pudo completar. Inténtalo de nuevo.",
      premiumTit: "{niv} es Premium", premiumTxt: "Los niveles B1, B2, C1 y C2 de todos los idiomas se desbloquean con el plan anual, el vitalicio o viendo un anuncio corto por lección.",
      verAnuncio: "Ver anuncio y desbloquear esta lección", restaurar: "Restaurar compra",
      comprarAnual: "Plan anual: 1 año de acceso", comprarVital: "Vitalicio: acceso para siempre",
      notaPlanos: "Anual: acceso durante 12 meses, sin renovación automática — al final, tú decides si renuevas. Vitalicio: pago único, acceso para siempre, incluidos los idiomas que lleguen.",
      soApp: "Los niveles B1 a C2 están disponibles en la app de Android, con plan anual, vitalicio o anuncios.", abrirPlay: "Descargar en Google Play",
      simAnuncio: "Simular anuncio (prueba)", simCompra: "Simular compra (prueba)", fechar: "Ahora no",
      anuncioOk: "¡Lección desbloqueada! A estudiar.", compraOk: "¡Gracias! Los niveles B1 a C2 están desbloqueados.",
      premiumAnual: "Premium anual activo hasta el {data}", premiumVital: "Premium vitalicio: B1 a C2 desbloqueados para siempre", passarVital: "Pasar al vitalicio",
      venceu: "Tu plan anual ha terminado. Renuévalo para seguir en los niveles B1 a C2.",
      semAnuncio: "No hay anuncios disponibles ahora. Inténtalo en unos minutos.", compraErro: "La compra no se completó.",
      restaurado: "Compra restaurada. ¡Todos los niveles desbloqueados!", nadaRestaurar: "No se encontró ninguna compra en esta cuenta de Google Play.",
      anuncioTeste: "Anuncio de prueba", anuncioSeg: "El anuncio termina en {s}s",
      conta: "Mi cuenta", sair: "Cerrar sesión", excluir: "Eliminar mi cuenta", excluirOk: "Toca de nuevo para confirmar: se borrará todo.",
      excluido: "Tu cuenta ha sido eliminada.", premiumAtivo: "Premium activo: B1 a C2 desbloqueados", gratis: "Plan gratuito: A1 y A2", licoesAnuncio: "lecciones desbloqueadas con anuncios",
      privAnuncios: "Privacidad de los anuncios", sincronizado: "Progreso guardado en la nube", local: "Cuenta en este dispositivo (demostración)",
      tag: "Premium"
    }
  };
  Object.assign(TX, LGS.TX);
  const x = k => TX[L()][k] || (TX.en || {})[k] || TX.pt[k] || k;

  // ---------- estado ----------
  let usuario = null;            // { uid, nome, email, local }
  let pendente = null;           // conta criada com e-mail que ainda não confirmou o endereço
  let fb = null;                 // { app, auth, db, A (módulo auth), F (módulo firestore) }
  let preco = "";
  let privacidadeAnuncios = false;
  let timerSync = null;

  // ---------- Firebase (vem dentro do app, em vendor/firebase; a CDN do Google fica de reserva) ----------
  async function importarFirebase(base) {
    return Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
  }
  async function carregarFirebase() {
    const v = CFG.firebaseVersao || "12.19.0";
    let mods;
    try { mods = await importarFirebase(new URL("vendor/firebase/", document.baseURI).href); }
    catch (e) { console.warn("firebase local", e); mods = await importarFirebase(`https://www.gstatic.com/firebasejs/${v}/`); }
    const [M, A, F] = mods;
    const app = M.initializeApp(CFG.firebase);
    const auth = nativo ? A.initializeAuth(app, { persistence: A.indexedDBLocalPersistence }) : A.getAuth(app);
    A.useDeviceLanguage && A.useDeviceLanguage(auth);
    fb = { app, auth, db: F.getFirestore(app), A, F };
  }
  const nomeDe = u => u.displayName || (u.email ? u.email.split("@")[0] : "Aluno");

  // cada curso guarda o progresso num campo próprio do documento do aluno
  const CAMPO = () => (window.EVANS_CURSO && window.EVANS_CURSO !== "fr" ? "estado_" + window.EVANS_CURSO : "estado");
  async function puxarNuvem() {
    if (!fb || !usuario) return;
    const { F, db } = fb, ref = F.doc(db, "alunos", usuario.uid);
    try {
      const snap = await F.getDoc(ref);
      const d = snap.exists() ? snap.data() : null;
      if (d && d[CAMPO()]) ctx.setS(mesclar(S(), JSON.parse(d[CAMPO()])));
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
    r.rq = a.rq || {};
    r.premium = a.premium; r.premiumTipo = a.premiumTipo; r.premiumAte = a.premiumAte;   // a compra é sempre conferida no Google Play, nunca na nuvem
    return r;
  }
  async function enviarNuvem() {
    if (!fb || !usuario) return;
    const { F, db } = fb, s = Object.assign({}, S()); delete s.chat; delete s.rq;
    try {
      await F.setDoc(F.doc(db, "alunos", usuario.uid), {
        nome: usuario.nome, email: usuario.email || "", [CAMPO()]: JSON.stringify(s), atualizado: Date.now(),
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
    if (/em-moldura/.test(c)) return x("e_moldura");
    if (/popup-blocked/.test(c)) return x("e_popup");
    if (/NoCredential|No credentials|no google account|no_account/i.test(c)) return x("e_semGoogle");
    if (/DEVELOPER_ERROR|^10:|\b10\b.*google|invalid audience|SHA/i.test(c)) return x("e_googleConfig");
    if (/cancel|popup-closed|12501|16:/i.test(c)) return x("e_cancel");
    console.warn("erro de conta", e);
    const cod = String(c).replace(/^auth\//, "").slice(0, 60);
    return x("e_geral") + (cod ? ` (${cod})` : "");
  }

  // ---------- ações de conta ----------
  // contas com e-mail e senha só entram depois de confirmar o endereço; Google já vem confirmado
  const precisaConfirmar = u => !!u && !u.emailVerified && (u.providerData || []).some(p => p.providerId === "password") && !(u.providerData || []).some(p => p.providerId === "google.com");
  function validarSenha(senha) { if (!senha || senha.length < 6) throw { code: "weak-password" }; }

  async function cadastrar(nome, email, senha) {
    if (!nome) throw { code: "nome" };
    validarSenha(senha);
    if (!temFirebase) {
      const contas = lerJ(LC, {});
      if (contas[email]) throw { code: "email-already-in-use" };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw { code: "invalid-email" };
      contas[email] = { nome, h: await hash(senha), verificado: false }; gravarJ(LC, contas);
      pendente = { email, nome, local: true }; ctx.rerender(); return;
    }
    if (!fb) throw { code: "network-request-failed" };
    const { A, auth } = fb, r = await A.createUserWithEmailAndPassword(auth, email, senha);
    await A.updateProfile(r.user, { displayName: nome });
    try { await A.sendEmailVerification(r.user); } catch (e) { console.warn("verificação", e); }
    pendente = r.user; usuario = null; ctx.rerender();
  }
  async function entrar(email, senha) {
    if (!temFirebase) {
      const c = lerJ(LC, {})[email];
      if (!c || c.h !== await hash(senha)) throw { code: "invalid-credential" };
      if (c.verificado === false) { pendente = { email, nome: c.nome, local: true }; ctx.rerender(); return; }
      return definirUsuario({ uid: "local:" + email, nome: c.nome, email, local: true });
    }
    if (!fb) throw { code: "network-request-failed" };
    const r = await fb.A.signInWithEmailAndPassword(fb.auth, email, senha);
    if (precisaConfirmar(r.user)) { pendente = r.user; usuario = null; ctx.rerender(); }
  }
  async function entrarGoogle() {
    if (!temFirebase) throw { code: "demo-google" };
    if (!fb) throw { code: "network-request-failed" };
    const { A, auth } = fb;
    if (nativo && P.FirebaseAuthentication) {
      // 1ª tentativa: Credential Manager (padrão). Se o Android recusar (ex.: "[16] Account reauth failed",
      // comum em apps assinados pela Play Store), tenta de novo pelo login clássico do Google.
      let r;
      try { r = await P.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true }); }
      catch (e) {
        const m = String((e && (e.message || e.code)) || "");
        if (/cancel|12501/i.test(m) && !/\[16\]/.test(m)) throw e;
        console.warn("login Google: tentando o método clássico", m);
        r = await P.FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true, useCredentialManager: false });
      }
      const tok = r && r.credential && r.credential.idToken;
      if (!tok) throw { code: "cancel" };
      await A.signInWithCredential(auth, A.GoogleAuthProvider.credential(tok));
    } else {
      // dentro de uma moldura (ex.: prévia do site em outro app) o Google bloqueia a janela de login
      let emMoldura = true; try { emMoldura = window.self !== window.top; } catch (e) {}
      if (emMoldura) throw { code: "em-moldura" };
      const prov = new A.GoogleAuthProvider(); prov.setCustomParameters({ prompt: "select_account" });
      try { await A.signInWithPopup(auth, prov); }
      catch (e) { if (/popup-blocked|operation-not-supported/.test(e && e.code || "")) await A.signInWithRedirect(auth, prov); else throw e; }
    }
  }
  // ---------- confirmação do e-mail ----------
  async function reenviarConfirmacao() {
    if (!pendente || pendente.local) return;
    await fb.A.sendEmailVerification(pendente);
  }
  async function conferirConfirmacao() {
    if (!pendente) return false;
    if (pendente.local) return false;
    await pendente.reload();
    const u = fb.auth.currentUser;
    if (!u || precisaConfirmar(u)) return false;
    await u.getIdToken(true);               // token novo já com email_verified = true (exigido pelas regras do Firestore)
    pendente = null;
    usuario = { uid: u.uid, nome: nomeDe(u), email: u.email || "" };
    await puxarNuvem(); ctx.avisar(x("verifOk")); ctx.aoEntrar && ctx.aoEntrar();
    return true;
  }
  function simularConfirmacao() {
    if (!pendente || !pendente.local) return;
    const contas = lerJ(LC, {}), c = contas[pendente.email]; if (c) { c.verificado = true; gravarJ(LC, contas); }
    const p = pendente; pendente = null; ctx.avisar(x("verifOk"));
    definirUsuario({ uid: "local:" + p.email, nome: p.nome, email: p.email, local: true });
  }
  async function cancelarPendente() {
    const p = pendente; pendente = null;
    if (p && !p.local && fb) { try { await fb.A.signOut(fb.auth); } catch (e) {} }
    ctx.rerender();
  }
  async function recuperar(email) {
    if (!temFirebase) throw { code: "demo-reset" };
    if (!fb) throw { code: "network-request-failed" };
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
    usuario = null; pendente = null; ctx.resetar(); ctx.aoSair && ctx.aoSair();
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

  // ---------- planos Premium (Google Play Billing) ----------
  // vitalício = produto único (CFG.produtoPremium) · anual = assinatura PRÉ-PAGA de 1 ano, sem renovação automática (CFG.produtoAnual)
  const IAP = () => nativo && P.NativePurchases;
  const ok1 = p => p && (p.purchaseState === undefined || String(p.purchaseState) === "1");
  const umAno = d => { const x = new Date(d); x.setFullYear(x.getFullYear() + 1); return x.toISOString(); };
  let precoAnual = "";
  // Premium vale se for vitalício, ou anual dentro da validade (confere também sem internet)
  function premiumAtivo() {
    const s = S(); if (!s.premium) return false;
    if (s.premiumTipo === "anual" && s.premiumAte && new Date(s.premiumAte) < new Date()) return false;
    return true;
  }
  function gravarPlano(plano, ate, redesenhar) {
    const s = S(), antes = JSON.stringify([!!s.premium, s.premiumTipo || null, s.premiumAte || null]);
    s.premium = !!plano; s.premiumTipo = plano || null; s.premiumAte = plano === "anual" ? ate : null;
    if (antes !== JSON.stringify([s.premium, s.premiumTipo, s.premiumAte])) { ctx.salvar(); if (redesenhar) ctx.rerender(); }
  }
  // ---------- Premium no servidor (vale também no site) ----------
  // O app manda o comprovante da compra para a função verificarCompra, que confere no Google Play
  // e grava /direitos/{uid}. O site lê esse documento: quem comprou no app estuda B1–C2 no site também.
  let direitoServidor = null;              // { tipo: "vitalicio" | "anual", ate }
  const direitoValido = d => !!d && (d.tipo === "vitalicio" || (d.tipo === "anual" && !!d.ate && new Date(d.ate) > new Date()));
  async function registrarNoServidor(tipo, token) {
    if (!CFG.servidorPremium || !CFG.verificarCompraUrl || !fb || !token) return;
    const u = fb.auth.currentUser; if (!u) return;
    try {
      const r = await fetch(CFG.verificarCompraUrl, { method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + await u.getIdToken() },
        body: JSON.stringify({ data: { tipo, token } }) });
      const j = await r.json().catch(() => ({}));
      if (j && j.result) direitoServidor = j.result;
    } catch (e) { console.warn("servidor", e); }
  }
  async function lerDireito() {
    if (!CFG.servidorPremium || !fb || !usuario) { direitoServidor = null; return; }
    try {
      const snap = await fb.F.getDoc(fb.F.doc(fb.db, "direitos", usuario.uid));
      direitoServidor = snap.exists() ? snap.data() : null;
    } catch (e) { direitoServidor = null; }
  }

  async function verificarCompras() {
    if (!IAP()) return;
    try {
      const [a, b] = await Promise.all([
        IAP().getPurchases({ productType: "inapp" }).catch(() => ({})),
        IAP().getPurchases({ productType: "subs" }).catch(() => ({}))]);
      const vitalTx = (a.purchases || []).find(p => p.productIdentifier === CFG.produtoPremium && ok1(p)), vital = !!vitalTx;
      const anual = (b.purchases || []).filter(p => p.productIdentifier === CFG.produtoAnual && ok1(p))
        .sort((x, y) => new Date(y.purchaseDate) - new Date(x.purchaseDate))[0];
      // o Google só devolve o plano anual enquanto ele está válido; a data mostrada é a da compra + 1 ano
      const ate = anual ? (S().premiumTipo === "anual" && S().premiumAte && new Date(S().premiumAte) > new Date(anual.purchaseDate) ? S().premiumAte : umAno(anual.purchaseDate)) : null;
      gravarPlano(vital ? "vitalicio" : anual ? "anual" : null, ate, true);
      if (vitalTx) registrarNoServidor("vitalicio", vitalTx.purchaseToken);
      else if (anual) registrarNoServidor("anual", anual.purchaseToken);
    } catch (e) { console.warn("compras", e); }
    try { const r = await IAP().getProduct({ productIdentifier: CFG.produtoPremium, productType: "inapp" }); preco = (r.product && r.product.priceString) || ""; } catch (e) {}
    try { const r = await IAP().getProduct({ productIdentifier: CFG.produtoAnual, productType: "subs" }); precoAnual = (r.product && r.product.priceString) || ""; } catch (e) {}
  }
  async function comprar(tipo) {
    const anual = tipo === "anual";
    // comprar o anual de novo antes de vencer soma mais 1 ano (recarga do plano pré-pago)
    const base = d => (premiumAtivo() && S().premiumTipo === "anual" && S().premiumAte ? S().premiumAte : d);
    const simular = () => { gravarPlano(anual ? "anual" : "vitalicio", anual ? umAno(base(new Date())) : null); return true; };
    if (!IAP()) return ctx.modoTeste ? simular() : false;
    try {
      const t = anual
        ? await IAP().purchaseProduct({ productIdentifier: CFG.produtoAnual, planIdentifier: CFG.planoAnual, productType: "subs" })
        : await IAP().purchaseProduct({ productIdentifier: CFG.produtoPremium, productType: "inapp" });
      if (ok1(t)) {
        if (anual) gravarPlano("anual", umAno(base(t.purchaseDate || new Date()))); else gravarPlano("vitalicio");
        registrarNoServidor(anual ? "anual" : "vitalicio", t.purchaseToken);
        return true;
      }
    } catch (e) { console.warn("compra", e); }
    // build de teste (sem Firebase real): o app ainda não está na Play Store, então simula a compra
    if (ctx.modoTeste && !temFirebase) return simular();
    return false;
  }
  async function restaurar() {
    if (!IAP()) return false;
    try { await IAP().restorePurchases(); } catch (e) {}
    await verificarCompras();
    return premiumAtivo();
  }
  const dataCurta = iso => { try { return new Date(iso).toLocaleDateString(LGS.LOCALE[L()] || "pt-BR"); } catch (e) { return ""; } };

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
    } catch (e) { console.warn("anuncio", e); return ctx.modoTeste && !temFirebase ? anuncioSimulado() : null; }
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
    if (!nativo && !ctx.modoTeste) return direitoValido(direitoServidor);   // no site: só com compra conferida pelo servidor
    return premiumAtivo() || porAnuncio(l);
  }

  // ---------- telas ----------
  const OLHO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="risco" d="M4 4l16 16"/></svg>';
  const G_LOGO = '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.4-4.6 7.1l7.6 5.9c4.4-4.1 6.7-10.1 6.7-17.5z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
  function forcaSenha(v) {
    let p = 0;
    if (v.length >= 6) p++; if (v.length >= 10) p++;
    if (/[a-z]/.test(v) && /[A-Z]/.test(v)) p++; if (/\d/.test(v)) p++; if (/[^A-Za-z0-9]/.test(v)) p++;
    return v.length < 6 ? 0 : p <= 2 ? 0 : p <= 3 ? 1 : 2;
  }
  function campoSenha(id, rotulo, auto) {
    return `<label class="e-campo e-senha"><span>${rotulo}</span><span class="e-senha-caixa"><input id="${id}" type="password" autocomplete="${auto}" minlength="6" maxlength="128" required autocapitalize="off" autocorrect="off" spellcheck="false">
      <button type="button" class="olho" data-alvo="${id}" aria-label="${x("mostrar")}" aria-pressed="false">${OLHO}</button></span></label>`;
  }

  function telaVerificar(alvo) {
    const p = pendente;
    alvo.innerHTML = `<div class="entrar verificar">
      <div class="entrar-topo"><div class="envelope" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="38" rx="7" class="env-corpo"/><path d="M8 18l24 18 24-18" class="env-aba"/><circle cx="50" cy="16" r="9" class="env-selo"/><path d="M45.5 16l3 3 6-6" class="env-ok"/></svg></div>
        <h2>${x("verifTit")}</h2><p>${x("verifTxt").replace("{email}", ctx.esc(p.email || ""))}</p></div>
      <div class="cartao entrar-caixa">
        ${p.local ? `<p class="aviso teste">${x("verifDemo")}</p><button class="bt3d" id="vSim">${x("simVerif")}</button>` :
          `<button class="bt3d" id="vJa">${x("jaConfirmei")}</button><button class="bt3d sec" id="vReenviar">${x("reenviar")}</button>`}
        <p class="erro" id="vErro" role="alert" hidden></p>
        <p class="dica-senha">${x("verifSpam")}</p>
        <div class="entrar-links"><button class="link" id="vOutro">${x("outroEmail")}</button></div>
      </div></div>`;
    const q = s => alvo.querySelector(s);
    const erro = m => { const e = q("#vErro"); e.textContent = m; e.hidden = !m; };
    q("#vOutro").onclick = () => cancelarPendente();
    if (p.local) { q("#vSim").onclick = () => simularConfirmacao(); return; }
    const bJa = q("#vJa"), bR = q("#vReenviar");
    bJa.onclick = async () => {
      erro(""); bJa.disabled = true; bJa.textContent = x("aguarde");
      try { if (!await conferirConfirmacao()) erro(x("aindaNao")); } catch (e) { erro(msgErro(e)); }
      if (bJa.isConnected) { bJa.disabled = false; bJa.textContent = x("jaConfirmei"); }
    };
    let espera = 0, t = null;
    const contar = n => {
      espera = n; clearInterval(t);
      const passo = () => { if (!bR.isConnected) return clearInterval(t); bR.disabled = espera > 0; bR.textContent = espera > 0 ? x("reenviarEm").replace("{s}", espera) : x("reenviar"); if (espera-- <= 0) clearInterval(t); };
      passo(); t = setInterval(passo, 1000);
    };
    contar(45);
    bR.onclick = async () => {
      erro("");
      try { await reenviarConfirmacao(); ctx.avisar(x("reenviado")); contar(60); } catch (e) { erro(msgErro(e)); contar(60); }
    };
    // confere sozinho a cada poucos segundos e quando a pessoa volta do app de e-mail
    const tela = alvo.querySelector(".verificar");
    const auto = async () => { if (!tela.isConnected || pendente !== p) return parar(); try { await conferirConfirmacao(); } catch (e) {} };
    const vis = () => { if (document.visibilityState === "visible") auto(); };
    const iv = setInterval(auto, 5000);
    document.addEventListener("visibilitychange", vis);
    function parar() { clearInterval(iv); document.removeEventListener("visibilitychange", vis); }
  }

  function telaEntrar(alvo) {
    if (pendente) return telaVerificar(alvo);
    let modo = "criar";
    const desenhar = () => {
      const c = modo === "criar";
      alvo.innerHTML = `<div class="entrar">
        <div class="entrar-topo">${ctx.MASCOTE("feliz")}<h2>${x("bemvindo")}</h2><p>${x("subtitulo")}</p></div>
        <div class="cartao entrar-caixa">
          <div class="entrar-abas"><button data-m="criar" class="${c ? "ativa" : ""}">${x("criar")}</button><button data-m="entrar" class="${c ? "" : "ativa"}">${x("entrar")}</button></div>
          <button class="bt-google" id="eGoogle" type="button">${G_LOGO}<span>${x("google")}</span></button>
          <p class="erro" id="gErro" role="alert" hidden></p>
          <div class="ou"><span>${x("ou")}</span></div>
          <form id="eForm" novalidate>
            ${c ? `<label class="e-campo"><span>${x("nome")}</span><input id="eNome" autocomplete="name" maxlength="60" required></label>` : ""}
            <label class="e-campo"><span>${x("email")}</span><input id="eEmail" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" maxlength="120" required></label>
            ${campoSenha("eSenha", x("senha"), c ? "new-password" : "current-password")}
            ${c ? `<div class="forca" id="eForca" data-n="-1" aria-live="polite"><i></i><i></i><i></i><span></span></div>
              ${campoSenha("eSenha2", x("senha2"), "new-password")}
              <p class="dica-senha">${x("dicaSenha")}</p>` : ""}
            <p class="erro" id="eErro" role="alert" hidden></p>
            <button class="bt3d" id="eEnviar" type="submit">${x(c ? "criarBt" : "entrarBt")}</button>
          </form>
          <div class="entrar-links">${c ? "" : `<button class="link" id="eReset" type="button">${x("esqueci")}</button>`}<button class="link" id="eTroca" type="button">${x(c ? "jaTenho" : "naoTenho")}</button></div>
        </div>
        ${temFirebase ? "" : `<p class="aviso teste entrar-demo">${x("demo")}</p>`}
        <p class="rodape"><span class="ass">Evans Languages</span><br>Made by Evangelista PS<br><a href="privacidade.html" style="color:inherit">${({ pt: "Privacidade", es: "Privacidad", fr: "Confidentialité", de: "Datenschutz", en: "Privacy" })[L()] || "Privacy"}</a></p>
      </div>`;
      const q = s => alvo.querySelector(s);
      const erro = m => { const e = q("#eErro"); e.textContent = m; e.hidden = !m; };
      const ocupado = (on) => { const b = q("#eEnviar"); b.disabled = on; b.textContent = on ? x("aguarde") : x(c ? "criarBt" : "entrarBt"); };
      alvo.querySelectorAll(".entrar-abas button").forEach(b => b.onclick = () => { modo = b.dataset.m; desenhar(); });
      q("#eTroca").onclick = () => { modo = c ? "entrar" : "criar"; desenhar(); };
      alvo.querySelectorAll(".olho").forEach(b => b.onclick = () => {
        const i = q("#" + b.dataset.alvo), ver = i.type === "password";
        i.type = ver ? "text" : "password"; b.setAttribute("aria-pressed", ver); b.setAttribute("aria-label", x(ver ? "ocultar" : "mostrar")); b.classList.toggle("on", ver);
        i.focus({ preventScroll: true });
      });
      const fz = q("#eForca");
      if (fz) q("#eSenha").oninput = e => {
        const v = e.target.value, n = v ? forcaSenha(v) : -1;
        fz.dataset.n = n; fz.querySelector("span").textContent = n < 0 ? "" : v.length < 6 ? x("e_senhaFraca") : x("forca" + n);
      };
      q("#eForm").onsubmit = async ev => {
        ev.preventDefault(); erro("");
        const nome = c ? q("#eNome").value.trim() : "", email = q("#eEmail").value.trim().toLowerCase(), senha = q("#eSenha").value;
        if (c && !nome) return erro(x("nomeFalta"));
        if (!email || !senha) return erro(x("preencha"));
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return erro(x("e_email"));
        if (c && senha.length < 6) return erro(x("e_senhaFraca"));
        if (c && senha !== q("#eSenha2").value) return erro(x("e_senhas"));
        ocupado(true);
        try { c ? await cadastrar(nome, email, senha) : await entrar(email, senha); }
        catch (e) { if (q("#eEnviar")) ocupado(false); erro(e && e.code === "nome" ? x("nomeFalta") : msgErro(e)); }
      };
      const bG = q("#eGoogle");
      const erroG = m => { const e = q("#gErro"); e.textContent = m; e.hidden = !m; };
      bG.onclick = async () => {
        erro(""); erroG(""); bG.disabled = true; bG.classList.add("carregando"); bG.querySelector("span").textContent = x("googleEntrando");
        try { await entrarGoogle(); }
        catch (e) { erroG(e && e.code === "demo-google" ? x("googleDemo") : msgErro(e)); }
        if (bG.isConnected) { bG.disabled = false; bG.classList.remove("carregando"); bG.querySelector("span").textContent = x("google"); }
      };
      const r = q("#eReset");
      if (r) r.onclick = async () => {
        const email = q("#eEmail").value.trim().toLowerCase();
        if (!email) { erro(x("e_resetEmail")); q("#eEmail").focus(); return; }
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
      <div class="paywall-topo">${ctx.MASCOTE("feliz")}<div><span class="tag-premium">${x("tag")}</span><h3>${x("premiumTit").replace("{niv}", nivel.rotulo || nivel.cod)}</h3></div></div>
      ${S().premium && S().premiumTipo === "anual" && !premiumAtivo() ? `<p><b>${x("venceu")}</b></p>` : ""}<p>${x(noApp ? "premiumTxt" : "soApp")}</p>
      <div class="paywall-acoes">${noApp ? `
        <button class="bt3d" id="pwAnuncio">${nativo ? "" : "🧪 "}${x(nativo ? "verAnuncio" : "simAnuncio")}</button>
        <button class="bt3d ouro" data-plano="anual">${nativo ? "" : "🧪 "}${x("comprarAnual")}${precoAnual ? ` · ${ctx.esc(precoAnual)}` : ""}</button>
        <button class="bt3d ouro" data-plano="vitalicio">${nativo ? "" : "🧪 "}${x("comprarVital")}${preco ? ` · ${ctx.esc(preco)}` : ""}</button>
        <p class="nota-planos">${x("notaPlanos")}</p>
        ${nativo ? `<button class="link" id="pwRestaurar">${x("restaurar")}</button>` : ""}` :
        `<a class="bt3d" href="${ctx.esc(CFG.linkPlayStore || "#")}" target="_blank" rel="noopener">${x("abrirPlay")}</a>`}
        <button class="link" data-x>${x("fechar")}</button></div></div>`;
    document.body.appendChild(d);
    const fechar = () => d.remove();
    d.querySelectorAll("[data-x]").forEach(b => b.onclick = fechar);
    const bA = d.querySelector("#pwAnuncio"), bR = d.querySelector("#pwRestaurar");
    if (bA) bA.onclick = async () => {
      bA.disabled = true;
      const ok = await verAnuncio();
      if (ok) { S().anuncio = Array.from(new Set([...(S().anuncio || []), l.id])); ctx.salvar(); fechar(); ctx.avisar(x("anuncioOk")); aoLiberar && aoLiberar(); }
      else { bA.disabled = false; ctx.avisar(x("semAnuncio")); }
    };
    d.querySelectorAll("[data-plano]").forEach(bC => bC.onclick = async () => {
      bC.disabled = true;
      const ok = await comprar(bC.dataset.plano);
      if (ok) { fechar(); ctx.avisar(x("compraOk")); ctx.rerender(); aoLiberar && aoLiberar(); }
      else { bC.disabled = false; ctx.avisar(x("compraErro")); }
    });
    if (bR) bR.onclick = async () => { const ok = await restaurar(); ctx.avisar(x(ok ? "restaurado" : "nadaRestaurar")); if (ok) { fechar(); aoLiberar && aoLiberar(); } };
    setTimeout(() => { const b = d.querySelector(".bt3d"); if (b) b.focus(); }, 50);
  }

  // no app vale a compra conferida no Google Play; no site, o direito gravado pelo servidor
  const noApp = () => nativo || ctx.modoTeste;
  const premiumGeral = () => noApp() ? premiumAtivo() : direitoValido(direitoServidor);
  function cartaoConta() {
    if (!usuario) return "";
    const n = (S().anuncio || []).length;
    const tipoP = noApp() ? S().premiumTipo : direitoServidor && direitoServidor.tipo;
    const ateP = noApp() ? S().premiumAte : direitoServidor && direitoServidor.ate;
    return `<div class="cartao conta-cartao"><div class="conta-topo"><span class="avatar">${ctx.esc((usuario.nome || "?").charAt(0).toUpperCase())}</span>
      <div><b>${ctx.esc(usuario.nome)}</b><div class="tr">${ctx.esc(usuario.email || "")}</div><div class="tr" style="font-size:.8rem">${x(usuario.local ? "local" : "sincronizado")}</div></div></div>
      <div class="conta-plano ${premiumGeral() ? "premium" : ""}">${premiumGeral() ? "★ " + (tipoP === "anual" && ateP ? x("premiumAnual").replace("{data}", dataCurta(ateP)) : tipoP === "vitalicio" ? x("premiumVital") : x("premiumAtivo")) : x("gratis") + (n ? ` · ${n} ${x("licoesAnuncio")}` : "")}</div>
      <div class="botoes" style="margin:12px 0 0">
        ${(nativo || ctx.modoTeste) && premiumAtivo() && S().premiumTipo === "anual" ? `<button class="bt sec" id="cVital">${x("passarVital")}${preco ? ` · ${ctx.esc(preco)}` : ""}</button>` : ""}
        ${nativo && !premiumAtivo() ? `<button class="bt sec" id="cRestaurar">${x("restaurar")}</button>` : ""}
        ${privacidadeAnuncios ? `<button class="bt sec" id="cPriv">${x("privAnuncios")}</button>` : ""}
        <button class="bt sec" id="cSair">${x("sair")}</button><button class="bt nao" id="cExcluir">${x("excluir")}</button></div></div>`;
  }
  function ligarCartaoConta(raiz) {
    const q = s => raiz.querySelector(s);
    if (q("#cSair")) q("#cSair").onclick = () => sair();
    if (q("#cVital")) q("#cVital").onclick = async e => { const b = e.currentTarget; b.disabled = true; const ok = await comprar("vitalicio"); ctx.avisar(x(ok ? "compraOk" : "compraErro")); if (ok) ctx.rerender(); else b.disabled = false; };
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
          if (u && precisaConfirmar(u)) { pendente = u; usuario = null; if (!primeira) ctx.rerender(); }
          else if (u) { pendente = null; usuario = { uid: u.uid, nome: (usuario && usuario.uid === u.uid && usuario.nome) || nomeDe(u), email: u.email || "" }; await puxarNuvem(); await lerDireito(); if (!primeira) ctx.aoEntrar && ctx.aoEntrar(); }
          else { usuario = null; if (!pendente || !pendente.local) pendente = null; }
          if (primeira) { primeira = false; res(); }
        });
      });
    }
    if (nativo) { verificarCompras(); iniciarAdmob(); }
  })();

  return {
    pronto, nativo, temFirebase,
    logado: () => !!usuario, usuario: () => usuario,
    premium: premiumGeral, paga, acesso, porAnuncio,
    telaEntrar, abrirPaywall, cartaoConta, ligarCartaoConta,
    agendarSync, sair, tag: () => x("tag")
  };
};
