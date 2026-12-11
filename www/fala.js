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
      nav: { firefox: "Firefox", brave: "Brave", opera: "Opera", chromium: "Chromium", safari: "Safari", samsung: "Samsung Internet", outro: "este navegador" },
      semFirefox: "O Firefox ainda não tem reconhecimento de voz. A Mozilla está criando essa função; quando ela chegar, esta aba vai funcionar sozinha, sem você fazer nada.",
      semGeral: "{nav} não tem reconhecimento de voz.",
      bloqueado: "{nav} não usa o serviço de reconhecimento de voz do Google, por isso a nota da pronúncia não funciona nele.",
      comoTit: "Como praticar a fala com nota:",
      como1: "Abra evanslanguages.com no Google Chrome ou no Microsoft Edge (computador ou Android);",
      como2: "no iPhone, iPad ou Mac, use o Safari (com o Ditado ativado);",
      como3: "ou instale o app Android Evans Languages.",
      soOuvir: "Enquanto isso, ouça cada frase e repita em voz alta — só não haverá nota.",
      negadoWeb: "O navegador bloqueou o microfone. Clique no cadeado (ou no ícone de ajustes) ao lado do endereço do site → Microfone → Permitir, e recarregue a página.",
      negadoSafari: "O Safari bloqueou o microfone. No Mac: Safari → Ajustes → Sites → Microfone → Permitir para evanslanguages.com. No iPhone/iPad: Ajustes → Apps → Safari → Microfone → Permitir.",
      ditado: "No Safari, o reconhecimento de voz precisa do Ditado ativado. iPhone/iPad: Ajustes → Geral → Teclado → Ativar Ditado. Mac: Ajustes do Sistema → Teclado → Ditado. Depois, tente de novo.",
      redeWeb: "O reconhecimento de voz não respondeu. Verifique a internet. Se você usa Chromium, Brave ou Opera, o serviço do Google não funciona neles: use o Google Chrome, o Edge ou o Safari.",
      baixando: "Baixando o idioma para o reconhecimento de voz…",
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
      nav: { firefox: "Firefox", brave: "Brave", opera: "Opera", chromium: "Chromium", safari: "Safari", samsung: "Samsung Internet", outro: "este navegador" },
      semFirefox: "Firefox todavía no tiene reconocimiento de voz. Mozilla está creando esta función; cuando llegue, esta pestaña funcionará sola, sin que hagas nada.",
      semGeral: "{nav} no tiene reconocimiento de voz.",
      bloqueado: "{nav} no usa el servicio de reconocimiento de voz de Google, por eso la nota de pronunciación no funciona en él.",
      comoTit: "Cómo practicar la pronunciación con nota:",
      como1: "abre evanslanguages.com en Google Chrome o Microsoft Edge (ordenador o Android);",
      como2: "en iPhone, iPad o Mac, usa Safari (con el Dictado activado);",
      como3: "o instala la app de Android Evans Languages.",
      soOuvir: "Mientras tanto, escucha cada frase y repítela en voz alta — solo que no habrá nota.",
      negadoWeb: "El navegador bloqueó el micrófono. Haz clic en el candado (o en el icono de ajustes) junto a la dirección del sitio → Micrófono → Permitir, y recarga la página.",
      negadoSafari: "Safari bloqueó el micrófono. En Mac: Safari → Ajustes → Sitios web → Micrófono → Permitir para evanslanguages.com. En iPhone/iPad: Ajustes → Apps → Safari → Micrófono → Permitir.",
      ditado: "En Safari, el reconocimiento de voz necesita el Dictado activado. iPhone/iPad: Ajustes → General → Teclado → Activar Dictado. Mac: Ajustes del Sistema → Teclado → Dictado. Después, inténtalo de nuevo.",
      redeWeb: "El reconocimiento de voz no respondió. Revisa internet. Si usas Chromium, Brave u Opera, el servicio de Google no funciona en ellos: usa Google Chrome, Edge o Safari.",
      baixando: "Descargando el idioma para el reconocimiento de voz…",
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
      nav: { firefox: "Firefox", brave: "Brave", opera: "Opera", chromium: "Chromium", safari: "Safari", samsung: "Samsung Internet", outro: "ce navigateur" },
      semFirefox: "Firefox n'a pas encore de reconnaissance vocale. Mozilla prépare cette fonction ; dès qu'elle arrivera, cet onglet fonctionnera tout seul, sans rien faire.",
      semGeral: "{nav} n'a pas de reconnaissance vocale.",
      bloqueado: "{nav} n'utilise pas le service de reconnaissance vocale de Google ; la note de prononciation n'y fonctionne donc pas.",
      comoTit: "Pour pratiquer l'oral avec une note :",
      como1: "ouvrez evanslanguages.com dans Google Chrome ou Microsoft Edge (ordinateur ou Android) ;",
      como2: "sur iPhone, iPad ou Mac, utilisez Safari (avec la Dictée activée) ;",
      como3: "ou installez l'app Android Evans Languages.",
      soOuvir: "En attendant, écoutez chaque phrase et répétez-la à voix haute — simplement, il n'y aura pas de note.",
      negadoWeb: "Le navigateur a bloqué le micro. Cliquez sur le cadenas (ou l'icône de réglages) à côté de l'adresse du site → Micro → Autoriser, puis rechargez la page.",
      negadoSafari: "Safari a bloqué le micro. Sur Mac : Safari → Réglages → Sites web → Micro → Autoriser pour evanslanguages.com. Sur iPhone/iPad : Réglages → Apps → Safari → Micro → Autoriser.",
      ditado: "Dans Safari, la reconnaissance vocale a besoin de la Dictée. iPhone/iPad : Réglages → Général → Clavier → Activer la dictée. Mac : Réglages Système → Clavier → Dictée. Puis réessayez.",
      redeWeb: "La reconnaissance vocale n'a pas répondu. Vérifiez internet. Si vous utilisez Chromium, Brave ou Opera, le service de Google n'y fonctionne pas : utilisez Google Chrome, Edge ou Safari.",
      baixando: "Téléchargement de la langue pour la reconnaissance vocale…",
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
      nav: { firefox: "Firefox", brave: "Brave", opera: "Opera", chromium: "Chromium", safari: "Safari", samsung: "Samsung Internet", outro: "Dieser Browser" },
      semFirefox: "Firefox hat noch keine Spracherkennung. Mozilla entwickelt diese Funktion gerade; sobald sie da ist, funktioniert dieser Tab von selbst.",
      semGeral: "{nav} hat keine Spracherkennung.",
      bloqueado: "{nav} nutzt den Spracherkennungsdienst von Google nicht, deshalb funktioniert die Aussprache-Bewertung dort nicht.",
      comoTit: "So übst du das Sprechen mit Bewertung:",
      como1: "Öffne evanslanguages.com in Google Chrome oder Microsoft Edge (Computer oder Android);",
      como2: "auf iPhone, iPad oder Mac nutze Safari (mit aktivierter Diktierfunktion);",
      como3: "oder installiere die Android-App Evans Languages.",
      soOuvir: "Bis dahin: Hör dir jeden Satz an und sprich ihn laut nach — nur ohne Bewertung.",
      negadoWeb: "Der Browser hat das Mikrofon blockiert. Klicke auf das Schloss (oder das Einstellungssymbol) neben der Adresse → Mikrofon → Erlauben, und lade die Seite neu.",
      negadoSafari: "Safari hat das Mikrofon blockiert. Mac: Safari → Einstellungen → Websites → Mikrofon → Erlauben für evanslanguages.com. iPhone/iPad: Einstellungen → Apps → Safari → Mikrofon → Erlauben.",
      ditado: "In Safari braucht die Spracherkennung die Diktierfunktion. iPhone/iPad: Einstellungen → Allgemein → Tastatur → Diktierfunktion aktivieren. Mac: Systemeinstellungen → Tastatur → Diktat. Danach noch einmal versuchen.",
      redeWeb: "Die Spracherkennung hat nicht geantwortet. Prüfe die Internetverbindung. In Chromium, Brave oder Opera funktioniert der Google-Dienst nicht: Nutze Google Chrome, Edge oder Safari.",
      baixando: "Die Sprache für die Spracherkennung wird heruntergeladen…",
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
      nav: { firefox: "Firefox", brave: "Brave", opera: "Opera", chromium: "Chromium", safari: "Safari", samsung: "Samsung Internet", outro: "This browser" },
      semFirefox: "Firefox doesn't have speech recognition yet. Mozilla is building it; once it arrives, this tab will work on its own, with nothing for you to do.",
      semGeral: "{nav} doesn't have speech recognition.",
      bloqueado: "{nav} doesn't use Google's speech recognition service, so pronunciation scoring doesn't work there.",
      comoTit: "How to practise speaking with a score:",
      como1: "open evanslanguages.com in Google Chrome or Microsoft Edge (computer or Android);",
      como2: "on iPhone, iPad or Mac, use Safari (with Dictation turned on);",
      como3: "or install the Evans Languages Android app.",
      soOuvir: "Meanwhile, listen to each sentence and repeat it out loud — there just won't be a score.",
      negadoWeb: "The browser blocked the microphone. Click the padlock (or settings icon) next to the site address → Microphone → Allow, then reload the page.",
      negadoSafari: "Safari blocked the microphone. On Mac: Safari → Settings → Websites → Microphone → Allow for evanslanguages.com. On iPhone/iPad: Settings → Apps → Safari → Microphone → Allow.",
      ditado: "In Safari, speech recognition needs Dictation. iPhone/iPad: Settings → General → Keyboard → Enable Dictation. Mac: System Settings → Keyboard → Dictation. Then try again.",
      redeWeb: "Speech recognition didn't respond. Check your internet. If you use Chromium, Brave or Opera, Google's service doesn't work there: use Google Chrome, Edge or Safari.",
      baixando: "Downloading the language for speech recognition…",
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
  // navegador (para mostrar o passo a passo certo quando não há reconhecimento de voz)
  const navegador = () => {
    const ua = navigator.userAgent || "";
    if (/Firefox|FxiOS/i.test(ua)) return "firefox";
    if (navigator.brave) return "brave";
    if (/OPR\/|Opera/i.test(ua)) return "opera";
    if (/SamsungBrowser/i.test(ua)) return "samsung";
    if (/Edg\//.test(ua)) return "edge";
    if (/Chromium\//.test(ua)) return "chromium";
    if (/Chrome\//.test(ua)) return "chrome";
    if (/Safari\//.test(ua)) return "safari";
    return "outro";
  };
  // a aba aparece no app Android (com o plugin) e em qualquer navegador; sem reconhecimento, vira "ouvir e repetir"
  const suportado = () => !!(nativo() || !window.Capacitor);
  // Brave e Opera têm a interface, mas não o serviço do Google por trás (dão erro de rede)
  const reconhece = () => !!(nativo() || (SRWeb() && !["brave", "opera"].includes(navegador())));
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

  async function idiomaLocal(SR, lang, status) {
    // navegadores com reconhecimento no próprio aparelho (Firefox) podem precisar baixar o idioma uma vez
    if (navegador() !== "firefox" || typeof SR.available !== "function") return;
    try {
      const st = await SR.available({ langs: [lang], processLocally: true });
      if ((st === "downloadable" || st === "downloading") && typeof SR.install === "function") { if (status) status("baixando"); await SR.install({ langs: [lang], processLocally: true }); }
    } catch (e) {}
  }
  async function ouvirWeb(lang, status) {
    const SR = SRWeb(); if (!SR) throw erroDe("semNav");
    await idiomaLocal(SR, lang, status);
    if (status) status("ouvindo");
    return new Promise((res, rej) => {
      const r = new SR(); let ok = false, falhou = null;
      r.lang = lang; r.interimResults = false; r.continuous = false; r.maxAlternatives = 5;
      if (navegador() === "firefox" && "processLocally" in r) r.processLocally = true;
      r.onresult = e => { ok = true; res([...e.results[0]].map(a => a.transcript).filter(Boolean)); };
      r.onerror = e => {
        const c = e.error;
        falhou = c === "service-not-allowed" && navegador() === "safari" ? "ditado" : c === "not-allowed" || c === "service-not-allowed" ? "negado" : c === "no-speech" || c === "aborted" ? "nada"
          : c === "network" ? "rede" : c === "language-not-supported" ? "semRec" : "erro";
      };
      r.onend = () => { pararAtual = null; if (!ok) rej(erroDe(falhou || "nada")); };
      pararAtual = () => { try { r.stop(); } catch (e) {} };
      try { r.start(); } catch (e) { pararAtual = null; rej(erroDe("erro")); }
    });
  }
  const ouvir = (lang, status) => nativo() ? ouvirNativo(lang) : ouvirWeb(lang, status);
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
    const soOuvir = !reconhece();   // sem reconhecimento de voz: ouvir e repetir, sem nota
    // mensagem de erro com o passo a passo do navegador
    const msgDe = codigo => {
      if (!nativo() && codigo === "negado") return tx(navegador() === "safari" ? "negadoSafari" : "negadoWeb");
      if (!nativo() && codigo === "rede") return tx("redeWeb");
      return tx(codigo || "erro");
    };
    function procedimento() {
      const nv = navegador(), nomes = tx("nav"), nome = nomes[nv] || nomes.outro;
      const motivo = nv === "firefox" ? tx("semFirefox") : ["brave", "opera"].includes(nv) ? tx("bloqueado").replace("{nav}", nome) : tx("semGeral").replace("{nav}", nome);
      return `<div class="cartao fala-proc"><p><b>${X.esc(motivo)}</b></p><p style="margin-top:8px">${X.esc(tx("comoTit"))}</p>
        <ol><li>${X.esc(tx("como1"))}</li><li>${X.esc(tx("como2"))}</li><li>${X.esc(tx("como3"))}</li></ol>
        <p class="dica">${X.esc(tx("soOuvir"))}</p></div>`;
    }
    const lingua = X.IDI.min ? (X.IDI.min[X.lang] || X.IDI.min.en) : X.IDI.cod;

    function avisoPrimeiro(seguir) {
      let visto = false; try { visto = localStorage.getItem("evans-fala-ok") === "1"; } catch (e) {}
      if (visto || soOuvir) return seguir();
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
      c.innerHTML = `${soOuvir ? procedimento() : `<p class="dica" style="margin:0 0 10px">${X.esc(tx("intro").replace("{lingua}", lingua))}</p>`}
        <div class="cartao fala-card">
          <div class="fala-topo"><span class="dica" style="margin:0">${X.esc(tx("frase").replace("{n}", i + 1).replace("{t}", total))}</span>
            <div class="fala-pontos">${notas.map((n, k) => `<i class="${n == null ? "" : n >= 70 ? "ok" : "erro"} ${k === i ? "atual" : ""}"></i>`).join("")}</div></div>
          <div class="fala-alvo" lang="${X.IDI.voz}">${palavras}</div>
          ${trad ? `<div class="tr">${X.esc(trad)}</div>` : ""}
          <div class="botoes fala-bts"><button class="bt sec" id="fOuvir">${X.ico("som")}${X.esc(tx("ouvir"))}</button>
            ${soOuvir ? "" : `<button class="bt fala-mic ${ouvindo ? "ouvindo" : ""}" id="fFalar" aria-live="polite">${X.ico("fala")}${X.esc(tx(ouvindo ? "ouvindo" : "falar"))}</button>`}</div>
          <div class="fala-res" aria-live="polite">${msgErro ? `<p class="fala-erro">${X.esc(msgErro)}</p>` : ""}
            ${r ? `<div class="fala-nota ${r.nota >= 70 ? "ok" : r.nota >= 40 ? "meio" : "erro"}">${r.nota}%</div><p><b>${X.esc(msg)}</b></p>
              <p class="dica">${X.esc(tx("voceDisse"))} “${X.esc(r.ouvido)}”</p>` : ""}</div>
          <div class="botoes fala-nav">${i > 0 ? `<button class="bt sec" id="fAnt">${X.esc(tx("anterior"))}</button>` : ""}
            ${r && r.nota < 70 ? `<button class="bt sec" id="fDeNovo">${X.ico("refazer")}${X.esc(tx("denovo"))}</button>` : ""}
            <button class="bt ${r || soOuvir ? "" : "sec"}" id="fProx">${X.esc(tx(r || soOuvir ? "proxima" : "pular"))}${X.ico("seta", "dir")}</button></div>
        </div>`;
      c.querySelector("#fOuvir").onclick = () => { parar(); X.pararVoz(); X.falar(alvo); };
      const fb = c.querySelector("#fFalar"); if (fb) fb.onclick = () => falarAgora(alvo);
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
        const m = await ouvir(X.IDI.voz, st => { const b = c.querySelector("#fFalar"); if (b && idx === i) b.innerHTML = `${X.ico("fala")}${X.esc(tx(st))}`; });
        if (idx !== i || !c.isConnected) return;
        const r = melhorDe(alvo, m, X.IDI.cod);
        notas[i] = Math.max(notas[i] || 0, r.nota);
        X.som(r.nota >= 70 ? "certo" : "errado");
        ouvindo = false; desenhar(r);
      } catch (e) {
        if (idx !== i || !c.isConnected) return;
        ouvindo = false; desenhar(null, msgDe(e && e.codigo));
      }
    }

    function fim() {
      const feitas = notas.filter(n => n != null), media = feitas.length ? Math.round(feitas.reduce((a, b) => a + b, 0) / feitas.length) : 0;
      X.S.fala = X.S.fala || {};
      if (feitas.length && media > (X.S.fala[l.id] || 0)) { X.S.fala[l.id] = media; X.salvar(); }
      if (feitas.length) X.som("fim");
      c.innerHTML = `<div class="cartao fala-card fala-fim"><h3>${X.ico("fala")} ${X.esc(tx("fimTit"))}</h3>
        ${feitas.length ? `<div class="fala-nota ${media >= 70 ? "ok" : media >= 40 ? "meio" : "erro"}">${media}%</div>` : ""}
        ${feitas.length ? `<p>${X.esc(tx("fimTxt").replace("{n}", feitas.length).replace("{p}", media))}</p>` : ""}
        ${X.S.fala[l.id] ? `<p class="dica">${X.esc(tx("melhor").replace("{p}", X.S.fala[l.id]))}</p>` : ""}
        <div class="botoes" style="margin:14px 0 0"><button class="bt sec" id="fRefazer">${X.ico("refazer")}${X.esc(tx("refazer"))}</button>
          <button class="bt" id="fExerc">${X.esc(tx("exercicios"))}${X.ico("seta", "dir")}</button></div></div>`;
      c.querySelector("#fRefazer").onclick = () => { i = 0; notas.fill(null); desenhar(); };
      c.querySelector("#fExerc").onclick = () => X.irExercicios(l);
    }

    if (!suportado()) { c.innerHTML = `<div class="cartao"><p>${X.esc(tx("semRec"))}</p></div>`; return; }
    avisoPrimeiro(() => desenhar());
  }

  window.EvansFala = { suportado, reconhece, navegador, ouvir, parar, comparar, aba: lang => (TX[lang] || TX.en).aba, painel };
})();
