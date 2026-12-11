// Evans Languages — prática de fala: o aluno repete as frases do diálogo e o reconhecimento de voz
// do aparelho (Android: plugin @capgo/capacitor-speech-recognition; site: Web Speech API do navegador)
// transforma a fala em texto no idioma do curso. O texto é comparado com a frase certa, palavra por palavra.
// O áudio não é gravado nem guardado pelo app: só o texto reconhecido é usado, no próprio aparelho.
// Made by Evangelista PS
(function () {
  "use strict";

  // ---------- textos (língua da interface) ----------
  const TX = {
    pt: {
      aba: "Fala", intro: "Ouça a frase, toque em Falar e repita em {lingua}. O app compara o que você disse com a frase certa.",
      frase: "Frase {n} de {t}", ouvir: "Ouvir", falar: "Falar", ouvindo: "Ouvindo… fale agora", parar: "Parar",
      voceDisse: "Você disse:", proxima: "Próxima", anterior: "Anterior", pular: "Pular", denovo: "Tentar de novo",
      n90: "Excelente pronúncia!", n70: "Muito bem! Quase perfeito.", n40: "Quase lá — ouça de novo e repita.", n0: "Não deu para entender. Fale devagar, perto do microfone.",
      nada: "Não ouvi nada. Toque em Falar e diga a frase.",
      semRec: "Este aparelho não tem reconhecimento de voz ativo. No Android, instale ou atualize o app Google (ou “Serviços de fala do Google”) na Play Store.",
      semNav: "Este navegador não reconhece fala. Use o Google Chrome ou o Microsoft Edge, ou o app Android.",
      negado: "Sem permissão para usar o microfone. Para praticar a fala, permita o microfone: Configurações → Apps → Evans Languages → Permissões → Microfone.",
      rede: "O reconhecimento de voz não respondeu. Ele precisa de internet (ou do idioma baixado para uso offline). Verifique a conexão e tente de novo.",
      erro: "O reconhecimento de voz falhou. Tente de novo.",
      avisoTit: "Prática de fala", aviso: "Para praticar a fala, o app usa o microfone. A sua voz é transformada em texto pelo serviço de reconhecimento de voz do aparelho (no Android, o do Google; no site, o do navegador), e esse texto é comparado com a frase da lição. O Evans Languages não grava nem guarda o seu áudio.",
      permitir: "Permitir o microfone", agoraNao: "Agora não", privacidade: "Política de privacidade",
      fimTit: "Prática de fala concluída!", fimTxt: "{n} frases praticadas · média {p}%", melhor: "Sua melhor média nesta lição: {p}%",
      refazer: "Praticar de novo", exercicios: "Ir para os exercícios"
    },
    es: {
      aba: "Hablar", intro: "Escucha la frase, toca Hablar y repítela en {lingua}. La app compara lo que dijiste con la frase correcta.",
      frase: "Frase {n} de {t}", ouvir: "Escuchar", falar: "Hablar", ouvindo: "Escuchando… habla ahora", parar: "Parar",
      voceDisse: "Has dicho:", proxima: "Siguiente", anterior: "Anterior", pular: "Saltar", denovo: "Intentar de nuevo",
      n90: "¡Pronunciación excelente!", n70: "¡Muy bien! Casi perfecto.", n40: "Casi — escucha otra vez y repite.", n0: "No se entendió. Habla despacio, cerca del micrófono.",
      nada: "No he oído nada. Toca Hablar y di la frase.",
      semRec: "Este dispositivo no tiene el reconocimiento de voz activo. En Android, instala o actualiza la app Google (o “Servicios de voz de Google”) en Play Store.",
      semNav: "Este navegador no reconoce la voz. Usa Google Chrome o Microsoft Edge, o la app de Android.",
      negado: "Sin permiso para usar el micrófono. Para practicar, permite el micrófono: Ajustes → Aplicaciones → Evans Languages → Permisos → Micrófono.",
      rede: "El reconocimiento de voz no respondió. Necesita internet (o el idioma descargado para usarlo sin conexión). Revisa la conexión e inténtalo de nuevo.",
      erro: "El reconocimiento de voz ha fallado. Inténtalo de nuevo.",
      avisoTit: "Práctica oral", aviso: "Para practicar la pronunciación, la app usa el micrófono. Tu voz se convierte en texto con el servicio de reconocimiento de voz del dispositivo (en Android, el de Google; en la web, el del navegador), y ese texto se compara con la frase de la lección. Evans Languages no graba ni guarda tu audio.",
      permitir: "Permitir el micrófono", agoraNao: "Ahora no", privacidade: "Política de privacidad",
      fimTit: "¡Práctica oral terminada!", fimTxt: "{n} frases practicadas · media {p}%", melhor: "Tu mejor media en esta lección: {p}%",
      refazer: "Practicar otra vez", exercicios: "Ir a los ejercicios"
    },
    fr: {
      aba: "Parler", intro: "Écoutez la phrase, touchez Parler et répétez-la en {lingua}. L'app compare ce que vous avez dit avec la bonne phrase.",
      frase: "Phrase {n} sur {t}", ouvir: "Écouter", falar: "Parler", ouvindo: "J'écoute… parlez maintenant", parar: "Arrêter",
      voceDisse: "Vous avez dit :", proxima: "Suivante", anterior: "Précédente", pular: "Passer", denovo: "Réessayer",
      n90: "Excellente prononciation !", n70: "Très bien ! Presque parfait.", n40: "Presque — réécoutez et répétez.", n0: "Ce n'était pas compréhensible. Parlez lentement, près du micro.",
      nada: "Je n'ai rien entendu. Touchez Parler et dites la phrase.",
      semRec: "La reconnaissance vocale n'est pas active sur cet appareil. Sur Android, installez ou mettez à jour l'app Google (ou « Services vocaux de Google ») sur le Play Store.",
      semNav: "Ce navigateur ne reconnaît pas la parole. Utilisez Google Chrome ou Microsoft Edge, ou l'app Android.",
      negado: "Pas d'accès au micro. Pour pratiquer l'oral, autorisez le micro : Paramètres → Applications → Evans Languages → Autorisations → Micro.",
      rede: "La reconnaissance vocale n'a pas répondu. Elle a besoin d'internet (ou de la langue téléchargée hors ligne). Vérifiez la connexion et réessayez.",
      erro: "La reconnaissance vocale a échoué. Réessayez.",
      avisoTit: "Pratique de l'oral", aviso: "Pour pratiquer l'oral, l'app utilise le micro. Votre voix est transformée en texte par le service de reconnaissance vocale de l'appareil (sur Android, celui de Google ; sur le site, celui du navigateur), puis ce texte est comparé à la phrase de la leçon. Evans Languages n'enregistre ni ne conserve votre audio.",
      permitir: "Autoriser le micro", agoraNao: "Pas maintenant", privacidade: "Politique de confidentialité",
      fimTit: "Pratique de l'oral terminée !", fimTxt: "{n} phrases pratiquées · moyenne {p} %", melhor: "Votre meilleure moyenne dans cette leçon : {p} %",
      refazer: "Recommencer", exercicios: "Aller aux exercices"
    },
    de: {
      aba: "Sprechen", intro: "Hör dir den Satz an, tippe auf Sprechen und wiederhole ihn auf {lingua}. Die App vergleicht, was du gesagt hast, mit dem richtigen Satz.",
      frase: "Satz {n} von {t}", ouvir: "Anhören", falar: "Sprechen", ouvindo: "Ich höre zu… sprich jetzt", parar: "Stopp",
      voceDisse: "Du hast gesagt:", proxima: "Weiter", anterior: "Zurück", pular: "Überspringen", denovo: "Noch einmal",
      n90: "Ausgezeichnete Aussprache!", n70: "Sehr gut! Fast perfekt.", n40: "Fast — hör noch einmal hin und wiederhole.", n0: "Das war nicht zu verstehen. Sprich langsam und nah am Mikrofon.",
      nada: "Ich habe nichts gehört. Tippe auf Sprechen und sag den Satz.",
      semRec: "Auf diesem Gerät ist keine Spracherkennung aktiv. Installiere oder aktualisiere unter Android die Google-App (oder „Sprachdienste von Google“) im Play Store.",
      semNav: "Dieser Browser erkennt keine Sprache. Nutze Google Chrome, Microsoft Edge oder die Android-App.",
      negado: "Kein Zugriff auf das Mikrofon. Erlaube das Mikrofon zum Üben: Einstellungen → Apps → Evans Languages → Berechtigungen → Mikrofon.",
      rede: "Die Spracherkennung hat nicht geantwortet. Sie braucht Internet (oder die Sprache offline heruntergeladen). Prüfe die Verbindung und versuche es noch einmal.",
      erro: "Die Spracherkennung ist fehlgeschlagen. Versuche es noch einmal.",
      avisoTit: "Sprechen üben", aviso: "Zum Sprechenüben nutzt die App das Mikrofon. Deine Stimme wird vom Spracherkennungsdienst des Geräts (unter Android der von Google, auf der Website der des Browsers) in Text umgewandelt, und dieser Text wird mit dem Satz der Lektion verglichen. Evans Languages nimmt dein Audio weder auf noch speichert es.",
      permitir: "Mikrofon erlauben", agoraNao: "Jetzt nicht", privacidade: "Datenschutzerklärung",
      fimTit: "Sprechübung abgeschlossen!", fimTxt: "{n} Sätze geübt · Durchschnitt {p} %", melhor: "Dein bester Durchschnitt in dieser Lektion: {p} %",
      refazer: "Noch einmal üben", exercicios: "Zu den Übungen"
    },
    en: {
      aba: "Speak", intro: "Listen to the sentence, tap Speak and repeat it in {lingua}. The app compares what you said with the correct sentence.",
      frase: "Sentence {n} of {t}", ouvir: "Listen", falar: "Speak", ouvindo: "Listening… speak now", parar: "Stop",
      voceDisse: "You said:", proxima: "Next", anterior: "Previous", pular: "Skip", denovo: "Try again",
      n90: "Excellent pronunciation!", n70: "Very good! Almost perfect.", n40: "Almost — listen again and repeat.", n0: "That wasn't clear. Speak slowly, close to the microphone.",
      nada: "I didn't hear anything. Tap Speak and say the sentence.",
      semRec: "Speech recognition isn't active on this device. On Android, install or update the Google app (or “Speech Services by Google”) from the Play Store.",
      semNav: "This browser can't recognise speech. Use Google Chrome, Microsoft Edge or the Android app.",
      negado: "No access to the microphone. To practise speaking, allow the microphone: Settings → Apps → Evans Languages → Permissions → Microphone.",
      rede: "Speech recognition didn't respond. It needs the internet (or the language downloaded for offline use). Check your connection and try again.",
      erro: "Speech recognition failed. Please try again.",
      avisoTit: "Speaking practice", aviso: "To practise speaking, the app uses the microphone. Your voice is turned into text by the device's speech recognition service (Google's on Android, the browser's on the website), and that text is compared with the sentence from the lesson. Evans Languages does not record or store your audio.",
      permitir: "Allow the microphone", agoraNao: "Not now", privacidade: "Privacy policy",
      fimTit: "Speaking practice complete!", fimTxt: "{n} sentences practised · average {p}%", melhor: "Your best average in this lesson: {p}%",
      refazer: "Practise again", exercicios: "Go to the exercises"
    }
  };
  const URL_PRIV = "https://evanslanguages.com/privacidade.html#microfone";

  // ---------- reconhecimento de voz ----------
  const nativo = () => { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.SpeechRecognition; };
  const SRWeb = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  const suportado = () => !!(nativo() || (!window.Capacitor && SRWeb()));
  let pararAtual = null;
  const erroDe = codigo => { const e = new Error(codigo); e.codigo = codigo; return e; };

  async function ouvirNativo(lang) {
    const P = nativo();
    const av = await P.available().catch(() => ({ available: false }));
    if (!av || !av.available) throw erroDe("semRec");
    let st = await P.checkPermissions().catch(() => ({}));
    if (!st || st.speechRecognition !== "granted") st = await P.requestPermissions().catch(() => ({}));
    if (!st || st.speechRecognition !== "granted") throw erroDe("negado");
    let tempo;
    pararAtual = () => { P.stop().catch(() => {}); };
    try {
      const r = await Promise.race([
        P.start({ language: lang, maxResults: 5, partialResults: false, popup: false }),
        new Promise((_, rej) => { tempo = setTimeout(() => { P.stop().catch(() => {}); rej(erroDe("nada")); }, 20000); })
      ]);
      const m = (r && r.matches || []).filter(Boolean);
      if (!m.length) throw erroDe("nada");
      return m;
    } catch (e) {
      if (e && e.codigo) throw e;
      const msg = String(e && (e.message || e.code || e) || "").toLowerCase();
      if (/no match|no speech|speech timeout|didn't understand|\b(6|7)\b/.test(msg)) throw erroDe("nada");
      if (/permission|insufficient|\b9\b/.test(msg)) throw erroDe("negado");
      if (/network|server|\b(1|2|4)\b/.test(msg)) throw erroDe("rede");
      if (/not available|unavailable|language/.test(msg)) throw erroDe("semRec");
      throw erroDe("erro");
    } finally { clearTimeout(tempo); pararAtual = null; }
  }

  function ouvirWeb(lang) {
    const SR = SRWeb(); if (!SR) return Promise.reject(erroDe("semNav"));
    return new Promise((res, rej) => {
      const r = new SR(); let ok = false, falhou = null;
      r.lang = lang; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
      r.onresult = e => { ok = true; res([...e.results[0]].map(a => a.transcript).filter(Boolean)); };
      r.onerror = e => {
        const c = e.error;
        falhou = c === "not-allowed" || c === "service-not-allowed" ? "negado" : c === "no-speech" || c === "aborted" ? "nada"
          : c === "network" ? "rede" : c === "language-not-supported" ? "semRec" : "erro";
      };
      r.onend = () => { pararAtual = null; if (!ok) rej(erroDe(falhou || "nada")); };
      pararAtual = () => { try { r.stop(); } catch (e) {} };
      try { r.start(); } catch (e) { pararAtual = null; rej(erroDe("erro")); }
    });
  }
  const ouvir = lang => nativo() ? ouvirNativo(lang) : ouvirWeb(lang);
  const parar = () => { if (pararAtual) pararAtual(); };

  // ---------- comparação da frase ----------
  // números: o reconhecimento costuma escrever "65" quando o aluno diz "sixty-five"; números por extenso
  // e em algarismos viram o mesmo símbolo, para não contar como erro
  const NUM = {
    en: /^(zero|oh|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|double|triple)$/,
    fr: /^(zero|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|cents?|mille|millions?)$/,
    es: /^(cero|uno?|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieci\w+|veinte|veinti\w+|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien|ciento|\w+cientos|quinientos|mil|millon|millones)$/,
    pt: /^(zero|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|catorze|quatorze|quinze|dezesseis|dezasseis|dezessete|dezassete|dezoito|dezenove|dezanove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|trezentos|quatrocentos|quinhentos|seiscentos|setecentos|oitocentos|novecentos|mil|milhao|milhoes)$/,
    de: /^(null|eins|(ein|zwei|drei|vier|funf|sechs|sieben|acht|neun|zehn|elf|zwolf|zwan|sech|sieb|und|zig|ssig|hundert|tausend)+|millionen?)$/
  };
  const LIGA = { en: "and", fr: "et", es: "y", pt: "e", de: "und" };
  const ehDig = w => /^\d+$/.test(w);
  // moedas ("€", "euros", "pounds"…) e grafias britânicas/americanas contam como a mesma palavra
  const MOEDA = /^(zzmoeda|euros?|pounds?|dollars?|libras?|dolares?|livres?)$/;
  const variante = (w, cod) => {
    if (MOEDA.test(w)) return "zzmoeda";
    if (cod === "en") w = w.replace(/^(\w{3,})re$/, "$1er").replace(/^(\w{3,})our$/, "$1or").replace(/^(\w{3,})is(e|ed|es|ing|ation)$/, "$1iz$2").replace(/^(\w{2,})yse(d|s)?$/, "$1yze$2");
    return w;
  };
  // limpa e separa em palavras; cada palavra normalizada lembra de qual palavra exibida ela veio
  function tokens(txt, cod) {
    const exib = txt.replace(/\([^)]*\)/g, " ").replace(/\s*\/\s*/g, " ").replace(/___/g, " ").split(/\s+/).filter(Boolean);
    const out = [];
    exib.forEach((w, i) => {
      w.toLowerCase().replace(/ß/g, "ss").replace(/[’‘`´']/g, "").normalize("NFD").replace(/[̀-ͯ]/g, "")
        .replace(/(\d)[.,](\d)/g, "$1$2").replace(/([£$€])\s*(\d+)/g, "$2 $1").replace(/[£$€]/g, " zzmoeda ").replace(/[-_]/g, " ").replace(/[^\p{L}\p{N}\s]/gu, " ")
        .split(/\s+/).filter(Boolean).forEach(n => out.push({ n: variante(n, cod), i }));
    });
    // junta sequências de números num símbolo só
    const re = NUM[cod] || NUM.en, liga = LIGA[cod] || "and", ehNum = w => ehDig(w) || (re.test(w) && w !== liga);
    const r = [];
    for (let k = 0; k < out.length; k++) {
      const tk = out[k];
      if (ehNum(tk.n)) {
        const g = { n: "#n", is: [tk.i] };
        while (k + 1 < out.length && (ehNum(out[k + 1].n) || (out[k + 1].n === liga && k + 2 < out.length && ehNum(out[k + 2].n)))) { k++; g.is.push(out[k].i); }
        r.push(g);
      } else r.push({ n: tk.n, is: [tk.i] });
    }
    return { exib, tk: r };
  }
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    let p = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      p = c;
    }
    return p[b.length];
  }
  const igual = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && lev(a, b) <= (a.length >= 8 ? 2 : 1));
  // alinhamento (maior subsequência comum) entre a frase certa e o que foi reconhecido
  function comparar(alvo, ouvido, cod) {
    const A = tokens(alvo, cod), H = tokens(ouvido, cod).tk.map(x => x.n), T = A.tk.map(x => x.n);
    const n = T.length, m = H.length;
    const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = igual(T[i], H[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    const ok = new Array(n).fill(false);
    for (let i = 0, j = 0; i < n && j < m;) {
      if (igual(T[i], H[j]) && D[i][j] === D[i + 1][j + 1] + 1) { ok[i] = T[i] === H[j] ? true : "quase"; i++; j++; }
      else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++;
    }
    // palavra quase certa (uma letra diferente) vale 3/4
    const acertos = ok.reduce((a, v) => a + (v === true ? 1 : v ? .75 : 0), 0);
    const nota = n ? Math.round(200 * acertos / (n + Math.max(m, 1))) : 0;
    // cor de cada palavra exibida: verde se todas as partes dela foram ditas
    const cor = A.exib.map(() => null);
    A.tk.forEach((tk, k) => tk.is.forEach(i => { cor[i] = cor[i] === false || !ok[k] ? false : cor[i] === "quase" ? "quase" : ok[k]; }));
    return { nota: Math.min(100, nota), exib: A.exib, cor };
  }
  const melhorDe = (alvo, matches, cod) => matches.map(h => Object.assign(comparar(alvo, h, cod), { ouvido: h })).sort((a, b) => b.nota - a.nota)[0];

  // ---------- tela ----------
  function painel(l, c, X) {
    const lg = TX[X.lang] ? X.lang : "en", tx = k => TX[lg][k] || TX.en[k];
    const fr = X.frases(l), total = fr.length, notas = new Array(total).fill(null);
    let i = 0, ouvindo = false;
    const lingua = X.IDI.min ? (X.IDI.min[X.lang] || X.IDI.min.en) : X.IDI.cod;

    function avisoPrimeiro(seguir) {
      let visto = false; try { visto = localStorage.getItem("evans-fala-ok") === "1"; } catch (e) {}
      if (visto) return seguir();
      c.innerHTML = `<div class="cartao fala-aviso"><h3>${X.ico("fala")} ${X.esc(tx("avisoTit"))}</h3><p>${X.esc(tx("aviso"))}</p>
        <p class="dica"><a href="${URL_PRIV}" target="_blank" rel="noopener">${X.esc(tx("privacidade"))}</a></p>
        <div class="botoes" style="margin:14px 0 0"><button class="bt" id="fPermitir">${X.esc(tx("permitir"))}</button><button class="bt sec" id="fAgoraNao">${X.esc(tx("agoraNao"))}</button></div></div>`;
      c.querySelector("#fPermitir").onclick = async () => {
        try { localStorage.setItem("evans-fala-ok", "1"); } catch (e) {}
        const P = nativo();
        if (P) { try { const st = await P.checkPermissions(); if (st.speechRecognition !== "granted") await P.requestPermissions(); } catch (e) {} }
        seguir();
      };
      c.querySelector("#fAgoraNao").onclick = () => X.voltar(l);
    }

    function desenhar(res, msgErro) {
      if (i >= total) return fim();
      const [alvo, trad] = fr[i];
      const r = res || null;
      const palavras = (r ? r.exib : tokens(alvo, X.IDI.cod).exib).map((w, k) => `<span class="w ${r ? (r.cor[k] === true ? "ok" : r.cor[k] ? "quase" : "erro") : ""}">${X.esc(w)}</span>`).join(" ");
      const msg = r ? tx(r.nota >= 90 ? "n90" : r.nota >= 70 ? "n70" : r.nota >= 40 ? "n40" : "n0") : "";
      c.innerHTML = `<p class="dica" style="margin:0 0 10px">${X.esc(tx("intro").replace("{lingua}", lingua))}</p>
        <div class="cartao fala-card">
          <div class="fala-topo"><span class="dica" style="margin:0">${X.esc(tx("frase").replace("{n}", i + 1).replace("{t}", total))}</span>
            <div class="fala-pontos">${notas.map((n, k) => `<i class="${n == null ? "" : n >= 70 ? "ok" : "erro"} ${k === i ? "atual" : ""}"></i>`).join("")}</div></div>
          <div class="fala-alvo" lang="${X.IDI.voz}">${palavras}</div>
          ${trad ? `<div class="tr">${X.esc(trad)}</div>` : ""}
          <div class="botoes fala-bts"><button class="bt sec" id="fOuvir">${X.ico("som")}${X.esc(tx("ouvir"))}</button>
            <button class="bt fala-mic ${ouvindo ? "ouvindo" : ""}" id="fFalar" aria-live="polite">${X.ico("fala")}${X.esc(tx(ouvindo ? "ouvindo" : "falar"))}</button></div>
          <div class="fala-res" aria-live="polite">${msgErro ? `<p class="fala-erro">${X.esc(msgErro)}</p>` : ""}
            ${r ? `<div class="fala-nota ${r.nota >= 70 ? "ok" : r.nota >= 40 ? "meio" : "erro"}">${r.nota}%</div><p><b>${X.esc(msg)}</b></p>
              <p class="dica">${X.esc(tx("voceDisse"))} “${X.esc(r.ouvido)}”</p>` : ""}</div>
          <div class="botoes fala-nav">${i > 0 ? `<button class="bt sec" id="fAnt">${X.esc(tx("anterior"))}</button>` : ""}
            ${r && r.nota < 70 ? `<button class="bt sec" id="fDeNovo">${X.ico("refazer")}${X.esc(tx("denovo"))}</button>` : ""}
            <button class="bt ${r ? "" : "sec"}" id="fProx">${X.esc(tx(r ? "proxima" : "pular"))}${X.ico("seta", "dir")}</button></div>
        </div>`;
      c.querySelector("#fOuvir").onclick = () => { parar(); X.pararVoz(); X.falar(alvo); };
      c.querySelector("#fFalar").onclick = () => falarAgora(alvo);
      c.querySelector("#fProx").onclick = () => { parar(); X.pararVoz(); i++; ouvindo = false; desenhar(); };
      const ant = c.querySelector("#fAnt"); if (ant) ant.onclick = () => { parar(); X.pararVoz(); i--; ouvindo = false; desenhar(); };
      const dn = c.querySelector("#fDeNovo"); if (dn) dn.onclick = () => falarAgora(alvo);
    }

    async function falarAgora(alvo) {
      if (ouvindo) { parar(); return; }
      X.pararVoz(); ouvindo = true; desenhar();
      const bt = c.querySelector("#fFalar"); if (bt) bt.innerHTML = `${X.ico("fala")}${X.esc(tx("ouvindo"))}`;
      const idx = i;
      try {
        const m = await ouvir(X.IDI.voz);
        if (idx !== i || !c.isConnected) return;
        const r = melhorDe(alvo, m, X.IDI.cod);
        notas[i] = Math.max(notas[i] || 0, r.nota);
        X.som(r.nota >= 70 ? "certo" : "errado");
        ouvindo = false; desenhar(r);
      } catch (e) {
        if (idx !== i || !c.isConnected) return;
        ouvindo = false; desenhar(null, tx((e && e.codigo) || "erro"));
      }
    }

    function fim() {
      const feitas = notas.filter(n => n != null), media = feitas.length ? Math.round(feitas.reduce((a, b) => a + b, 0) / feitas.length) : 0;
      X.S.fala = X.S.fala || {};
      if (feitas.length && media > (X.S.fala[l.id] || 0)) { X.S.fala[l.id] = media; X.salvar(); }
      if (feitas.length) X.som("fim");
      c.innerHTML = `<div class="cartao fala-card fala-fim"><h3>${X.ico("fala")} ${X.esc(tx("fimTit"))}</h3>
        ${feitas.length ? `<div class="fala-nota ${media >= 70 ? "ok" : media >= 40 ? "meio" : "erro"}">${media}%</div>` : ""}
        <p>${X.esc(tx("fimTxt").replace("{n}", feitas.length).replace("{p}", media))}</p>
        ${X.S.fala[l.id] ? `<p class="dica">${X.esc(tx("melhor").replace("{p}", X.S.fala[l.id]))}</p>` : ""}
        <div class="botoes" style="margin:14px 0 0"><button class="bt sec" id="fRefazer">${X.ico("refazer")}${X.esc(tx("refazer"))}</button>
          <button class="bt" id="fExerc">${X.esc(tx("exercicios"))}${X.ico("seta", "dir")}</button></div></div>`;
      c.querySelector("#fRefazer").onclick = () => { i = 0; notas.fill(null); desenhar(); };
      c.querySelector("#fExerc").onclick = () => X.irExercicios(l);
    }

    if (!suportado()) { c.innerHTML = `<div class="cartao"><p>${X.esc(tx(window.Capacitor ? "semRec" : "semNav"))}</p></div>`; return; }
    avisoPrimeiro(() => desenhar());
  }

  window.EvansFala = { suportado, ouvir, parar, comparar, aba: lang => (TX[lang] || TX.en).aba, painel };
})();
