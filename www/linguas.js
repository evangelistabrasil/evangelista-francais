// Evans Languages — as cinco línguas da interface (português, espanhol, francês, alemão e inglês).
// Textos do app em francês, alemão e inglês, modelos de textos por curso e frases da RAQUEL.
// Os textos-base falam do curso de francês; o app troca o nome do idioma pelo do curso escolhido.
// Made by Evangelista PS
(() => {
"use strict";

// nome de cada língua na própria língua (para o seletor de idioma do app)
const LINGUAS = { pt: "Português", es: "Español", fr: "Français", de: "Deutsch", en: "English" };
// ordem de reserva quando uma lição ainda não tem explicação na língua do aluno
const RESERVA = ["en", "es", "pt", "fr", "de"];
// formato de datas e números
const LOCALE = { pt: "pt-BR", es: "es-ES", fr: "fr-FR", de: "de-DE", en: "en-GB" };

// ---------- interface do app ----------
const T = {
  en: {
    nav_licoes: "Lessons", nav_cartoes: "Cards", nav_tutora: "Tutor", nav_progresso: "Progress",
    ola: "Bonjour !", sub: "Complete French course, from A1 to C2 — 120 lessons with audio.", concluidas: "lessons completed",
    nivel_A1: "Beginner — everyday basics", nivel_A2: "Elementary — past, future and real conversations",
    nivel_B1: "Intermediate — opinions, arguments and longer texts", nivel_B2: "Upper intermediate — nuance, style and authentic French",
    nivel_C1: "Advanced — style, register and complex texts", nivel_C2: "Proficiency — precision and nuance",
    avisoNivel: "🔒 Finish the {ant} lessons to unlock {niv}.", bloqueada: "🔒 Lesson locked. Finish all the {ant} lessons to unlock {niv}.",
    faltam: "left", verificar: "Check", continuar: "Continue", respCerta: "Correct answer:", acentos: "Watch the accents:", seguidas: "in a row!",
    elogios: ["Excellent!", "Very good!", "Perfect!", "That's it!", "Amazing!", "Well done!"],
    q_lacuna: "Complete the sentence", q_sentido: "What does this mean:", q_ouvir: "Listen and choose", q_pares: "Tap the pairs",
    q_escrever: "Write in French", naoSei: "I don't know — show the answer", tambem: "You can also say:",
    q_traduzir: "What does this sentence mean?", q_montar: "Build the sentence in French", q_ditado: "Listen and build the sentence",
    digite: "Type here…", licaoOk: "Lesson completed!", quaseLa: "Almost there!", precisao: "Accuracy", tempo: "Time", voltarMapa: "Back to the map",
    sons: "Sound effects", revisao: "Review", modoTeste: "Test mode: all lessons are unlocked.", comecarAqui: "Start", continuarAqui: "Continue",
    lentamente: "Slower", nav_plano: "Plan", proxEstacao: "Next station", comecarLicao: "Start the lesson", estacoes: "stations", licaoN: "Lesson",
    fazerPlano: "Create your study plan", fimCurso: "You have reached the end of the C2 line. Bravo !", pontos: "points", seq: "days in a row", nivelJog: "Level",
    planoTit: "Study plan", planoSub: "Choose your pace and see when you will finish the complete course (A1 → C2).",
    ritmo: "Pace", porSemana: "lessons per week", leve: "Light", normal: "Normal", intenso: "Intense", maximo: "Maximum",
    porDia: "min per day (average)", inicio: "Starts on", termino: "Ends on", semanas: "weeks", criarPlano: "Create my plan",
    mudarPlano: "Change pace / start over", hojeMeta: "Today's goal", proximaMeta: "Next lesson", estudarAgora: "Study now",
    emDia: "✅ You are on track with your plan!", adiantado: "🚀 You are ahead", atrasado: "⏰ You are behind", licoesTxt: "lesson(s)",
    semana: "Week", fimPlano: "🏆 Plan completed! You have finished the course.", semPlano: "You don't have a plan yet.",
    comoPontos: "How to earn points",
    regras: "• Exercises: up to 100 pts per lesson (your best score)\n• Lesson completed: +50 · 3 stars: +30\n• Lesson done on time for your plan: +25\n• Level completed: +200\n• Each card you knew: +2 (up to 50 per day)\n• Each day of study: +10",
    ganhou: "points earned!", tempoLicao: "Each lesson takes about 45 minutes (dialogue, vocabulary, grammar, exercises and cards). Lessons from B1 to C2 may take a little longer.",
    parabensA1: "🎉 You have finished A1! Now it's time for A2.", parabensA2: "🏆 You have finished A2! Now, B1!", parabensB1: "🎓 You have finished B1! Now, B2!",
    parabensB2: "🎓 You have finished B2! Now, C1!", parabensC1: "👑 You have finished C1! Now, C2!", parabensC2: "🏆 You have finished the complete course, from A1 to C2!",
    dialogo: "Dialogue", vocab: "Vocabulary", gramatica: "Grammar", exercicios: "Exercises",
    ouvirTudo: "Listen to all", parar: "Stop", mostrarTrad: "Show translation", esconderTrad: "Hide translation",
    complete: "Complete the sentence:", significa: "What does this mean:", ouca: "Listen and choose the word:", ouvir: "Listen",
    proxima: "Next", resultado: "Result", acertos: "correct", refazer: "Try again", proximaLicao: "Next lesson",
    parabens: "Congratulations! Lesson completed.", quase: "Almost! Score 50% or more to complete it.",
    comecar: "Start exercises", questao: "Question",
    cartoesTit: "Flashcards", cartoesSub: "Tap the card to flip it. The words you get wrong come back more often.",
    semCartoes: "Open a lesson first: its vocabulary is added to your cards.",
    sabia: "I knew it", naoSabia: "I didn't know it", todas: "All lessons studied", caixa: "Level",
    tutoraTit: "French tutor", tutoraSub: "Ask anything: translation, grammar, pronunciation, or chat in French.",
    placeholder: "Write your question…", enviar: "Send", config: "AI server",
    urlRot: "Ollama server address (e.g. RAQUEL IA)", modeloRot: "Model", salvarCfg: "Save", limpar: "Clear chat",
    cfgDica: "Without a server, the tutor answers offline using the course vocabulary. The server must accept requests from this app (OLLAMA_ORIGINS=*).",
    pensando: "Thinking…", offline: "Offline mode — found in the course:", nada: "I couldn't find that word in the course. Set up the AI server for free questions.",
    erroIA: "I couldn't reach the AI server. Using offline mode.",
    boasVindas: "Bonjour ! I'm your tutor. Ask me, for example: “how do you say thank you?”",
    progTit: "Your progress", diasEst: "days of study", palavras: "words seen", media: "average score", dominadas: "words mastered",
    voz: "Voice speed", testarVoz: "Test voice", zerar: "Delete progress", certeza: "Delete all your progress?",
    semVoz: "Your device has no French voice installed. On Android: Settings → Language → Text-to-speech output → install French.",
    sobre: "Original content. Audio generated by your device's French voice.",
    cursoTit: "Which language do you want to learn?", cursoSub: "You can change it at any time with the flag button at the top. The progress of each language is saved.",
    cursoLicoes: "lessons", cursoBotao: "Change language", fecharCurso: "Close"
  },
  fr: {
    nav_licoes: "Leçons", nav_cartoes: "Cartes", nav_tutora: "Tutrice", nav_progresso: "Progrès",
    ola: "Bonjour !", sub: "Cours complet de français, du A1 au C2 — 120 leçons avec audio.", concluidas: "leçons terminées",
    nivel_A1: "Débutant — les bases du quotidien", nivel_A2: "Élémentaire — passé, futur et vraies conversations",
    nivel_B1: "Intermédiaire — donner son avis, argumenter et raconter", nivel_B2: "Intermédiaire avancé — nuances, style et français authentique",
    nivel_C1: "Avancé — style, registre et textes complexes", nivel_C2: "Maîtrise — précision et nuance",
    avisoNivel: "🔒 Terminez les leçons du {ant} pour débloquer le {niv}.", bloqueada: "🔒 Leçon bloquée. Terminez toutes les leçons du {ant} pour débloquer le {niv}.",
    faltam: "restantes", verificar: "Vérifier", continuar: "Continuer", respCerta: "Bonne réponse :", acentos: "Attention aux accents :", seguidas: "d'affilée !",
    elogios: ["Excellent !", "Très bien !", "Parfait !", "C'est ça !", "Incroyable !", "Bien joué !"],
    q_lacuna: "Complétez la phrase", q_sentido: "Que signifie", q_ouvir: "Écoutez et choisissez", q_pares: "Touchez les paires",
    q_escrever: "Écrivez en français", naoSei: "Je ne sais pas — voir la réponse", tambem: "On dit aussi :",
    q_traduzir: "Que signifie cette phrase ?", q_montar: "Construisez la phrase en français", q_ditado: "Écoutez et construisez la phrase",
    digite: "Écrivez ici…", licaoOk: "Leçon terminée !", quaseLa: "Presque !", precisao: "Précision", tempo: "Temps", voltarMapa: "Retour à la carte",
    sons: "Effets sonores", revisao: "Révision", modoTeste: "Mode test : toutes les leçons sont débloquées.", comecarAqui: "Commencer", continuarAqui: "Continuer",
    lentamente: "Plus lentement", nav_plano: "Plan", proxEstacao: "Prochaine station", comecarLicao: "Commencer la leçon", estacoes: "stations", licaoN: "Leçon",
    fazerPlano: "Créez votre plan d'étude", fimCurso: "Vous êtes arrivé(e) au bout de la ligne C2. Bravo !", pontos: "points", seq: "jours d'affilée", nivelJog: "Niveau",
    planoTit: "Plan d'étude", planoSub: "Choisissez votre rythme et voyez quand vous terminerez le cours complet (A1 → C2).",
    ritmo: "Rythme", porSemana: "leçons par semaine", leve: "Léger", normal: "Normal", intenso: "Intense", maximo: "Maximum",
    porDia: "min par jour (moyenne)", inicio: "Début le", termino: "Fin le", semanas: "semaines", criarPlano: "Créer mon plan",
    mudarPlano: "Changer de rythme / recommencer", hojeMeta: "Objectif du jour", proximaMeta: "Prochaine leçon", estudarAgora: "Étudier maintenant",
    emDia: "✅ Vous êtes à jour dans votre plan !", adiantado: "🚀 Vous êtes en avance", atrasado: "⏰ Vous êtes en retard", licoesTxt: "leçon(s)",
    semana: "Semaine", fimPlano: "🏆 Plan terminé ! Vous avez fini le cours.", semPlano: "Vous n'avez pas encore de plan.",
    comoPontos: "Comment gagner des points",
    regras: "• Exercices : jusqu'à 100 pts par leçon (votre meilleure note)\n• Leçon terminée : +50 · 3 étoiles : +30\n• Leçon faite dans les délais du plan : +25\n• Niveau terminé : +200\n• Chaque carte que vous saviez : +2 (jusqu'à 50 par jour)\n• Chaque jour d'étude : +10",
    ganhou: "points gagnés !", tempoLicao: "Chaque leçon dure environ 45 minutes (dialogue, vocabulaire, grammaire, exercices et cartes). Celles du B1 au C2 peuvent prendre un peu plus.",
    parabensA1: "🎉 Vous avez terminé le A1 ! Place au A2.", parabensA2: "🏆 Vous avez terminé le A2 ! Maintenant, le B1 !", parabensB1: "🎓 Vous avez terminé le B1 ! Maintenant, le B2 !",
    parabensB2: "🎓 Vous avez terminé le B2 ! Maintenant, le C1 !", parabensC1: "👑 Vous avez terminé le C1 ! Maintenant, le C2 !", parabensC2: "🏆 Vous avez terminé le cours complet, du A1 au C2 !",
    dialogo: "Dialogue", vocab: "Vocabulaire", gramatica: "Grammaire", exercicios: "Exercices",
    ouvirTudo: "Tout écouter", parar: "Arrêter", mostrarTrad: "Afficher la traduction", esconderTrad: "Masquer la traduction",
    complete: "Complétez la phrase :", significa: "Que signifie", ouca: "Écoutez et choisissez le mot :", ouvir: "Écouter",
    proxima: "Suivante", resultado: "Résultat", acertos: "bonnes réponses", refazer: "Recommencer", proximaLicao: "Leçon suivante",
    parabens: "Félicitations ! Leçon terminée.", quase: "Presque ! Obtenez 50 % ou plus pour la terminer.",
    comecar: "Commencer les exercices", questao: "Question",
    cartoesTit: "Flashcards", cartoesSub: "Touchez la carte pour la retourner. Les mots que vous ratez reviennent plus souvent.",
    semCartoes: "Ouvrez d'abord une leçon : son vocabulaire s'ajoute à vos cartes.",
    sabia: "Je savais", naoSabia: "Je ne savais pas", todas: "Toutes les leçons étudiées", caixa: "Niveau",
    tutoraTit: "Tutrice de français", tutoraSub: "Demandez ce que vous voulez : traduction, grammaire, prononciation, ou discutez en français.",
    placeholder: "Écrivez votre question…", enviar: "Envoyer", config: "Serveur d'IA",
    urlRot: "Adresse du serveur Ollama (ex. : RAQUEL IA)", modeloRot: "Modèle", salvarCfg: "Enregistrer", limpar: "Effacer la conversation",
    cfgDica: "Sans serveur, la tutrice répond hors ligne avec le vocabulaire du cours. Le serveur doit accepter les requêtes de cette app (OLLAMA_ORIGINS=*).",
    pensando: "Réflexion…", offline: "Mode hors ligne — trouvé dans le cours :", nada: "Je n'ai pas trouvé ce mot dans le cours. Configurez le serveur d'IA pour les questions libres.",
    erroIA: "Impossible de joindre le serveur d'IA. Passage en mode hors ligne.",
    boasVindas: "Bonjour ! Je suis votre tutrice. Demandez par exemple : « comment dit-on merci ? »",
    progTit: "Vos progrès", diasEst: "jours d'étude", palavras: "mots vus", media: "note moyenne", dominadas: "mots maîtrisés",
    voz: "Vitesse de la voix", testarVoz: "Tester la voix", zerar: "Effacer les progrès", certeza: "Effacer tous vos progrès ?",
    semVoz: "Votre appareil n'a pas de voix en français installée. Sur Android : Paramètres → Langue → Synthèse vocale → installez le français.",
    sobre: "Contenu original. Audio généré par la voix en français de votre appareil.",
    cursoTit: "Quelle langue voulez-vous apprendre ?", cursoSub: "Vous pouvez la changer à tout moment avec le bouton du drapeau, en haut. Les progrès de chaque langue sont conservés.",
    cursoLicoes: "leçons", cursoBotao: "Changer de langue", fecharCurso: "Fermer"
  },
  de: {
    nav_licoes: "Lektionen", nav_cartoes: "Karten", nav_tutora: "Tutorin", nav_progresso: "Fortschritt",
    ola: "Bonjour !", sub: "Kompletter Kurs Französisch, von A1 bis C2 — 120 Lektionen mit Audio.", concluidas: "Lektionen abgeschlossen",
    nivel_A1: "Anfänger — die Grundlagen des Alltags", nivel_A2: "Grundstufe — Vergangenheit, Zukunft und echte Gespräche",
    nivel_B1: "Mittelstufe — Meinungen, Argumente und Erzählen", nivel_B2: "Gute Mittelstufe — Nuancen, Stil und authentisches Französisch",
    nivel_C1: "Fortgeschritten — Stil, Register und komplexe Texte", nivel_C2: "Kompetente Sprachverwendung — Präzision und Nuance",
    avisoNivel: "🔒 Schließe die Lektionen von {ant} ab, um {niv} freizuschalten.", bloqueada: "🔒 Lektion gesperrt. Schließe alle Lektionen von {ant} ab, um {niv} freizuschalten.",
    faltam: "übrig", verificar: "Prüfen", continuar: "Weiter", respCerta: "Richtige Antwort:", acentos: "Achte auf die Akzente:", seguidas: "in Folge!",
    elogios: ["Ausgezeichnet!", "Sehr gut!", "Perfekt!", "Genau!", "Super!", "Gut gemacht!"],
    q_lacuna: "Ergänze den Satz", q_sentido: "Was bedeutet", q_ouvir: "Hör zu und wähle", q_pares: "Tippe auf die Paare",
    q_escrever: "Schreib auf Französisch", naoSei: "Weiß ich nicht — Antwort zeigen", tambem: "Man sagt auch:",
    q_traduzir: "Was bedeutet dieser Satz?", q_montar: "Bilde den Satz auf Französisch", q_ditado: "Hör zu und bilde den Satz",
    digite: "Hier schreiben…", licaoOk: "Lektion abgeschlossen!", quaseLa: "Fast geschafft!", precisao: "Genauigkeit", tempo: "Zeit", voltarMapa: "Zurück zur Karte",
    sons: "Soundeffekte", revisao: "Wiederholung", modoTeste: "Testmodus: Alle Lektionen sind freigeschaltet.", comecarAqui: "Starten", continuarAqui: "Weiter",
    lentamente: "Langsamer", nav_plano: "Plan", proxEstacao: "Nächste Station", comecarLicao: "Lektion starten", estacoes: "Stationen", licaoN: "Lektion",
    fazerPlano: "Erstelle deinen Lernplan", fimCurso: "Du bist am Ende der Linie C2 angekommen. Bravo !", pontos: "Punkte", seq: "Tage in Folge", nivelJog: "Stufe",
    planoTit: "Lernplan", planoSub: "Wähle dein Tempo und sieh, wann du den kompletten Kurs (A1 → C2) beendest.",
    ritmo: "Tempo", porSemana: "Lektionen pro Woche", leve: "Locker", normal: "Normal", intenso: "Intensiv", maximo: "Maximum",
    porDia: "Min. pro Tag (Durchschnitt)", inicio: "Beginn am", termino: "Ende am", semanas: "Wochen", criarPlano: "Meinen Plan erstellen",
    mudarPlano: "Tempo ändern / neu beginnen", hojeMeta: "Ziel für heute", proximaMeta: "Nächste Lektion", estudarAgora: "Jetzt lernen",
    emDia: "✅ Du liegst im Plan!", adiantado: "🚀 Du bist voraus", atrasado: "⏰ Du bist im Rückstand", licoesTxt: "Lektion(en)",
    semana: "Woche", fimPlano: "🏆 Plan erfüllt! Du hast den Kurs abgeschlossen.", semPlano: "Du hast noch keinen Plan.",
    comoPontos: "So sammelst du Punkte",
    regras: "• Übungen: bis zu 100 Pkt. pro Lektion (dein bestes Ergebnis)\n• Lektion abgeschlossen: +50 · 3 Sterne: +30\n• Lektion pünktlich nach Plan: +25\n• Stufe abgeschlossen: +200\n• Jede Karte, die du wusstest: +2 (bis zu 50 pro Tag)\n• Jeder Lerntag: +10",
    ganhou: "Punkte gewonnen!", tempoLicao: "Jede Lektion dauert etwa 45 Minuten (Dialog, Wortschatz, Grammatik, Übungen und Karten). Die Lektionen von B1 bis C2 können etwas länger dauern.",
    parabensA1: "🎉 Du hast A1 abgeschlossen! Jetzt ist A2 dran.", parabensA2: "🏆 Du hast A2 abgeschlossen! Jetzt B1!", parabensB1: "🎓 Du hast B1 abgeschlossen! Jetzt B2!",
    parabensB2: "🎓 Du hast B2 abgeschlossen! Jetzt C1!", parabensC1: "👑 Du hast C1 abgeschlossen! Jetzt C2!", parabensC2: "🏆 Du hast den kompletten Kurs von A1 bis C2 abgeschlossen!",
    dialogo: "Dialog", vocab: "Wortschatz", gramatica: "Grammatik", exercicios: "Übungen",
    ouvirTudo: "Alles anhören", parar: "Stopp", mostrarTrad: "Übersetzung zeigen", esconderTrad: "Übersetzung ausblenden",
    complete: "Ergänze den Satz:", significa: "Was bedeutet", ouca: "Hör zu und wähle das Wort:", ouvir: "Anhören",
    proxima: "Weiter", resultado: "Ergebnis", acertos: "richtig", refazer: "Wiederholen", proximaLicao: "Nächste Lektion",
    parabens: "Glückwunsch! Lektion abgeschlossen.", quase: "Fast! Erreiche 50 % oder mehr, um sie abzuschließen.",
    comecar: "Übungen starten", questao: "Frage",
    cartoesTit: "Karteikarten", cartoesSub: "Tippe auf die Karte, um sie umzudrehen. Wörter, die du falsch hast, kommen öfter zurück.",
    semCartoes: "Öffne zuerst eine Lektion: Ihr Wortschatz kommt in deine Karten.",
    sabia: "Wusste ich", naoSabia: "Wusste ich nicht", todas: "Alle gelernten Lektionen", caixa: "Stufe",
    tutoraTit: "Tutorin für Französisch", tutoraSub: "Frag, was du willst: Übersetzung, Grammatik, Aussprache — oder unterhalte dich auf Französisch.",
    placeholder: "Schreib deine Frage…", enviar: "Senden", config: "KI-Server",
    urlRot: "Adresse des Ollama-Servers (z. B. RAQUEL IA)", modeloRot: "Modell", salvarCfg: "Speichern", limpar: "Chat löschen",
    cfgDica: "Ohne Server antwortet die Tutorin offline mit dem Wortschatz des Kurses. Der Server muss Anfragen dieser App annehmen (OLLAMA_ORIGINS=*).",
    pensando: "Denke nach…", offline: "Offline-Modus — im Kurs gefunden:", nada: "Ich habe dieses Wort im Kurs nicht gefunden. Richte den KI-Server für freie Fragen ein.",
    erroIA: "Der KI-Server ist nicht erreichbar. Ich nutze den Offline-Modus.",
    boasVindas: "Bonjour ! Ich bin deine Tutorin. Frag zum Beispiel: „Wie sagt man danke?“",
    progTit: "Dein Fortschritt", diasEst: "Lerntage", palavras: "gesehene Wörter", media: "Durchschnittsnote", dominadas: "beherrschte Wörter",
    voz: "Sprechtempo", testarVoz: "Stimme testen", zerar: "Fortschritt löschen", certeza: "Deinen ganzen Fortschritt löschen?",
    semVoz: "Auf deinem Gerät ist keine Stimme für Französisch installiert. Unter Android: Einstellungen → Sprache → Sprachausgabe → Französisch installieren.",
    sobre: "Originalinhalte. Audio mit der Stimme für Französisch deines Geräts.",
    cursoTit: "Welche Sprache möchtest du lernen?", cursoSub: "Du kannst sie jederzeit mit dem Flaggen-Knopf oben wechseln. Der Fortschritt jeder Sprache bleibt gespeichert.",
    cursoLicoes: "Lektionen", cursoBotao: "Sprache wechseln", fecharCurso: "Schließen"
  }
};

// textos novos (todas as línguas): escolha da língua do app e aviso de explicação em outra língua
const T_NOVOS = {
  pt: { linguaTit: "Idioma do app", linguaSub: "Escolha a língua dos menus e das explicações.", linguaBotao: "Idioma do app",
    expOutra: "As explicações desta lição ainda não existem em português. Por enquanto aparecem em {lingua}.", slogan: "Comunicação sem fronteiras", direitos: "Todos os direitos reservados.", privacidade: "Privacidade" },
  es: { linguaTit: "Idioma de la app", linguaSub: "Elige el idioma de los menús y de las explicaciones.", linguaBotao: "Idioma de la app",
    expOutra: "Las explicaciones de esta lección todavía no están en español. Por ahora aparecen en {lingua}.", slogan: "Comunicación sin fronteras", direitos: "Todos los derechos reservados.", privacidade: "Privacidad" },
  fr: { linguaTit: "Langue de l'app", linguaSub: "Choisissez la langue des menus et des explications.", linguaBotao: "Langue de l'app",
    expOutra: "Les explications de cette leçon ne sont pas encore disponibles en français. Pour l'instant, elles s'affichent en {lingua}.", slogan: "Communiquer sans frontières", direitos: "Tous droits réservés.", privacidade: "Confidentialité" },
  de: { linguaTit: "Sprache der App", linguaSub: "Wähle die Sprache der Menüs und Erklärungen.", linguaBotao: "Sprache der App",
    expOutra: "Die Erklärungen dieser Lektion gibt es noch nicht auf Deutsch. Vorerst erscheinen sie auf {lingua}.", slogan: "Kommunikation ohne Grenzen", direitos: "Alle Rechte vorbehalten.", privacidade: "Datenschutz" },
  en: { linguaTit: "App language", linguaSub: "Choose the language of the menus and explanations.", linguaBotao: "App language",
    expOutra: "The explanations for this lesson are not available in English yet. For now they are shown in {lingua}.", slogan: "Communication without borders", direitos: "All rights reserved.", privacidade: "Privacy" }
};
// nome de cada língua dentro das outras (para o aviso “aparecem em espanhol”)
const NOMES = {
  pt: { pt: "português", es: "espanhol", fr: "francês", de: "alemão", en: "inglês" },
  es: { pt: "portugués", es: "español", fr: "francés", de: "alemán", en: "inglés" },
  fr: { pt: "portugais", es: "espagnol", fr: "français", de: "allemand", en: "anglais" },
  de: { pt: "Portugiesisch", es: "Spanisch", fr: "Französisch", de: "Deutsch", en: "Englisch" },
  en: { pt: "Portuguese", es: "Spanish", fr: "French", de: "German", en: "English" }
};

// ---------- textos que mudam com o curso (usados quando o curso não tem texto próprio nessa língua) ----------
// {curso} = nome do idioma estudado · {ola} = saudação · {bravo} = parabéns no idioma · {A2}…{C2} = exames
// Uma frase entre colchetes [ … ] some quando o curso não tem o dado (por exemplo, sem exame oficial).
const GEN = {
  pt: {
    sub: "Curso completo de {curso}, do A1 ao C2 — 120 lições com áudio.",
    nivel_B1: "Intermediário — opinar, argumentar e contar histórias", nivel_B2: "Avançado — nuances, estilo e {curso} autêntico",
    nivel_C1: "Autônomo — estilo, registro e textos complexos", nivel_C2: "Domínio — precisão e nuance",
    fimCurso: "Você chegou ao fim da linha C2. {bravo}",
    parabensA2: "🏆 Você concluiu o A2![ Você está pronto(a) para o {A2}.] Agora, o B1!",
    parabensB1: "🎓 Você concluiu o B1! Você é um(a) usuário(a) independente[ — pronto(a) para o {B1}]. Agora, o B2!",
    parabensB2: "🎓 Você concluiu o B2! Você pode estudar e trabalhar em {curso}[ — pronto(a) para o {B2}]. Agora, o C1!",
    parabensC1: "👑 Você concluiu o C1! Você é um(a) usuário(a) experiente do {curso}[ — pronto(a) para o {C1}]. Agora, o C2!",
    parabensC2: "🏆 Você concluiu o curso completo, do A1 ao C2! Você domina o {curso} com precisão e nuance[ — pronto(a) para o {C2}]. {bravo}",
    boasVindas: "{ola} Sou sua tutora. Pergunte, por exemplo: “como se diz obrigado?”[ ou “explique {exemplo}”].",
    sobre: "Conteúdo original. Áudio gerado pela voz em {curso} do seu aparelho.",
    rqPronta: "A RAQUEL foi instalada. {ola}", rqOla: "{ola} {souRaquel} (Olá! Eu sou a Raquel). Escolha uma opção acima ou me pergunte algo sobre a lição {id}."
  },
  es: {
    sub: "Curso completo de {curso}, del A1 al C2 — 120 lecciones con audio.",
    nivel_B1: "Intermedio — opinar, argumentar y contar historias", nivel_B2: "Intermedio alto — matices, estilo y {curso} auténtico",
    nivel_C1: "Avanzado — estilo, registro y textos complejos", nivel_C2: "Maestría — precisión y matiz",
    fimCurso: "Has llegado al final de la línea C2. {bravo}",
    parabensA2: "🏆 ¡Has terminado el A2![ Estás listo(a) para el {A2}.] ¡Ahora, el B1!",
    parabensB1: "🎓 ¡Has terminado el B1! Eres un(a) usuario(a) independiente[ — listo(a) para el {B1}]. ¡Ahora, el B2!",
    parabensB2: "🎓 ¡Has terminado el B2! Puedes estudiar y trabajar en {curso}[ — listo(a) para el {B2}]. ¡Ahora, el C1!",
    parabensC1: "👑 ¡Has terminado el C1! Eres un(a) usuario(a) experto(a) del {curso}[ — listo(a) para el {C1}]. ¡Ahora, el C2!",
    parabensC2: "🏆 ¡Has terminado el curso completo, del A1 al C2! Dominas el {curso} con precisión y matiz[ — listo(a) para el {C2}]. {bravo}",
    boasVindas: "{ola} Soy tu tutora. Pregunta, por ejemplo: “¿cómo se dice gracias?”[ o “explica {exemplo}”].",
    sobre: "Contenido original. Audio generado con la voz en {curso} de tu dispositivo.",
    rqPronta: "RAQUEL está instalada. {ola}", rqOla: "{ola} {souRaquel} (¡Hola! Soy Raquel). Elige una opción arriba o pregúntame algo sobre la lección {id}."
  },
  fr: {
    sub: "Cours complet de {curso}, du A1 au C2 — 120 leçons avec audio.",
    nivel_B1: "Intermédiaire — donner son avis, argumenter et raconter", nivel_B2: "Intermédiaire avancé — nuances, style et {curso} authentique",
    nivel_C1: "Avancé — style, registre et textes complexes", nivel_C2: "Maîtrise — précision et nuance",
    fimCurso: "Vous êtes arrivé(e) au bout de la ligne C2. {bravo}",
    parabensA2: "🏆 Vous avez terminé le A2 ![ Vous êtes prêt(e) pour le {A2}.] Maintenant, le B1 !",
    parabensB1: "🎓 Vous avez terminé le B1 ! Vous êtes un(e) utilisateur(trice) indépendant(e)[ — prêt(e) pour le {B1}]. Maintenant, le B2 !",
    parabensB2: "🎓 Vous avez terminé le B2 ! Vous pouvez étudier et travailler en {curso}[ — prêt(e) pour le {B2}]. Maintenant, le C1 !",
    parabensC1: "👑 Vous avez terminé le C1 ! Vous êtes un(e) utilisateur(trice) expérimenté(e) en {curso}[ — prêt(e) pour le {C1}]. Maintenant, le C2 !",
    parabensC2: "🏆 Vous avez terminé le cours complet, du A1 au C2 ! Vous maîtrisez le {curso} avec précision et nuance[ — prêt(e) pour le {C2}]. {bravo}",
    boasVindas: "{ola} Je suis votre tutrice. Demandez par exemple : « comment dit-on merci ? »[ ou « explique {exemplo} »].",
    sobre: "Contenu original. Audio généré par la voix en {curso} de votre appareil.",
    rqPronta: "RAQUEL est installée. {ola}", rqOla: "{ola} {souRaquel} (Bonjour ! Je suis Raquel). Choisissez une option ci-dessus ou posez-moi une question sur la leçon {id}."
  },
  de: {
    sub: "Kompletter Kurs {curso}, von A1 bis C2 — 120 Lektionen mit Audio.",
    nivel_B1: "Mittelstufe — Meinungen, Argumente und Erzählen", nivel_B2: "Gute Mittelstufe — Nuancen, Stil und authentisches {curso}",
    nivel_C1: "Fortgeschritten — Stil, Register und komplexe Texte", nivel_C2: "Kompetente Sprachverwendung — Präzision und Nuance",
    fimCurso: "Du bist am Ende der Linie C2 angekommen. {bravo}",
    parabensA2: "🏆 Du hast A2 abgeschlossen![ Du bist bereit für das {A2}.] Jetzt B1!",
    parabensB1: "🎓 Du hast B1 abgeschlossen! Du kannst die Sprache selbstständig verwenden[ — bereit für das {B1}]. Jetzt B2!",
    parabensB2: "🎓 Du hast B2 abgeschlossen! Du kannst auf {curso} studieren und arbeiten[ — bereit für das {B2}]. Jetzt C1!",
    parabensC1: "👑 Du hast C1 abgeschlossen! Du sprichst sehr gut {curso}[ — bereit für das {C1}]. Jetzt C2!",
    parabensC2: "🏆 Du hast den kompletten Kurs von A1 bis C2 abgeschlossen! Du beherrschst {curso} präzise und nuanciert[ — bereit für das {C2}]. {bravo}",
    boasVindas: "{ola} Ich bin deine Tutorin. Frag zum Beispiel: „Wie sagt man danke?“[ oder „Erkläre {exemplo}“].",
    sobre: "Originalinhalte. Audio mit der Stimme für {curso} deines Geräts.",
    rqPronta: "RAQUEL ist installiert. {ola}", rqOla: "{ola} {souRaquel} (Hallo! Ich bin Raquel). Wähle oben eine Option oder frag mich etwas zu Lektion {id}."
  },
  en: {
    sub: "Complete {curso} course, from A1 to C2 — 120 lessons with audio.",
    nivel_B1: "Intermediate — opinions, arguments and storytelling", nivel_B2: "Upper intermediate — nuance, style and authentic {curso}",
    nivel_C1: "Advanced — style, register and complex texts", nivel_C2: "Proficiency — precision and nuance",
    fimCurso: "You have reached the end of the C2 line. {bravo}",
    parabensA2: "🏆 You have finished A2![ You are ready for the {A2} exam.] Now, B1!",
    parabensB1: "🎓 You have finished B1! You are an independent user[ — ready for the {B1}]. Now, B2!",
    parabensB2: "🎓 You have finished B2! You can study and work in {curso}[ — ready for the {B2}]. Now, C1!",
    parabensC1: "👑 You have finished C1! You are a proficient user of {curso}[ — ready for the {C1}]. Now, C2!",
    parabensC2: "🏆 You have finished the complete course, from A1 to C2! You master {curso} with precision and nuance[ — ready for the {C2}]. {bravo}",
    boasVindas: "{ola} I'm your tutor. Ask me, for example: “how do you say thank you?”[ or “explain {exemplo}”].",
    sobre: "Original content. Audio generated by your device's {curso} voice.",
    rqPronta: "RAQUEL is installed. {ola}", rqOla: "{ola} {souRaquel} (Hello! I'm Raquel). Choose an option above or ask me something about lesson {id}."
  }
};

// ---------- RAQUEL (tutora com IA no celular) ----------
const RQ = {
  en: {
    tab: "RAQUEL", titulo: "Meet RAQUEL",
    intro: "A French teacher powered by AI that runs inside your phone, in the A1 and A2 lessons. She explains the grammar in a different way, corrects your sentences and chats with you.",
    baixarTxt: "She is downloaded once (about {mb} MB, use Wi-Fi) and then works without internet. Your messages never leave your device.",
    baixar: "Download RAQUEL", continuar: "Resume the download", cancelar: "Cancel", baixando: "Downloading RAQUEL…",
    ramPouca: "Your phone has {gb} GB of memory. RAQUEL needs a phone with 6 GB of memory or more.",
    ramJusta: "Your phone has {gb} GB of memory. RAQUEL may be slow.",
    semEspaco: "Not enough space: free up about {mb} MB on your phone.",
    pronta: "RAQUEL is installed. Bonjour !", erroBaixar: "The download stopped. Tap “Resume the download” to continue where it left off.",
    explicar: "Explain it differently", corrigir: "Correct my sentence", conversar: "Let's chat",
    pedeExplicar: "Please explain the grammar of this lesson in a different way.", pedeConversar: "Let's chat in French!",
    phLivre: "Ask about this lesson…", phCorrigir: "Write a sentence in French…", phConversar: "Answer in French…",
    ola: "Bonjour ! Je suis Raquel (Hello! I'm Raquel). Choose an option above or ask me something about lesson {id}.",
    acordando: "RAQUEL is waking up… (only the first time takes a few seconds)", pensando: "RAQUEL is thinking…",
    ocupada: "RAQUEL is still answering. Please wait a moment.",
    falhou: "RAQUEL couldn't answer right now. Offline answer:",
    aviso: "RAQUEL is an AI and can make mistakes. If in doubt, check the lesson.", errada: "Wrong answer?",
    limpar: "Delete chat", remover: "Remove RAQUEL from the phone", removerOk: "Tap again to remove",
    removida: "RAQUEL was removed from the phone.", licao: "Lesson", outraLicao: "Lesson for RAQUEL",
    offline: "Use the offline tutor (all lessons)", voltar: "Back to RAQUEL (A1–A2)",
    emBreve: "RAQUEL covers the A1 and A2 lessons. She is coming soon to levels B1–C2.",
    gemma: "Gemma 3n E2B model, by Google, used under the Gemma Terms of Use.",
    ouvir: "Listen to the French", soAndroid: "RAQUEL works in the EVANS Android app."
  },
  fr: {
    tab: "RAQUEL", titulo: "Découvrez RAQUEL",
    intro: "Une professeure de français avec IA qui fonctionne dans votre téléphone, pour les leçons A1 et A2. Elle explique la grammaire autrement, corrige vos phrases et discute avec vous.",
    baixarTxt: "Elle se télécharge une seule fois (environ {mb} Mo, utilisez le Wi-Fi), puis fonctionne sans internet. Vos messages ne quittent pas l'appareil.",
    baixar: "Télécharger RAQUEL", continuar: "Reprendre le téléchargement", cancelar: "Annuler", baixando: "Téléchargement de RAQUEL…",
    ramPouca: "Votre téléphone a {gb} Go de mémoire. RAQUEL a besoin d'un téléphone avec 6 Go de mémoire ou plus.",
    ramJusta: "Votre téléphone a {gb} Go de mémoire. RAQUEL peut être lente.",
    semEspaco: "Espace insuffisant : libérez environ {mb} Mo sur le téléphone.",
    pronta: "RAQUEL est installée. Bonjour !", erroBaixar: "Le téléchargement s'est arrêté. Touchez « Reprendre le téléchargement » pour continuer là où il s'est arrêté.",
    explicar: "Expliquez autrement", corrigir: "Corrigez ma phrase", conversar: "Discutons",
    pedeExplicar: "Expliquez la grammaire de cette leçon autrement, s'il vous plaît.", pedeConversar: "Discutons en français !",
    phLivre: "Posez une question sur cette leçon…", phCorrigir: "Écrivez une phrase en français…", phConversar: "Répondez en français…",
    ola: "Bonjour ! Je suis Raquel. Choisissez une option ci-dessus ou posez-moi une question sur la leçon {id}.",
    acordando: "RAQUEL se réveille… (seulement la première fois, cela prend quelques secondes)", pensando: "RAQUEL réfléchit…",
    ocupada: "RAQUEL est encore en train de répondre. Patientez un peu.",
    falhou: "RAQUEL n'a pas pu répondre pour l'instant. Réponse hors ligne :",
    aviso: "RAQUEL est une IA et peut se tromper. En cas de doute, vérifiez dans la leçon.", errada: "Mauvaise réponse ?",
    limpar: "Effacer la conversation", remover: "Supprimer RAQUEL du téléphone", removerOk: "Touchez encore pour supprimer",
    removida: "RAQUEL a été supprimée du téléphone.", licao: "Leçon", outraLicao: "Leçon pour RAQUEL",
    offline: "Utiliser la tutrice hors ligne (toutes les leçons)", voltar: "Revenir à RAQUEL (A1–A2)",
    emBreve: "RAQUEL couvre les leçons A1 et A2. Elle arrive bientôt aux niveaux B1–C2.",
    gemma: "Modèle Gemma 3n E2B, de Google, utilisé selon les conditions d'utilisation de Gemma.",
    ouvir: "Écouter le français", soAndroid: "RAQUEL fonctionne dans l'app Android d'EVANS."
  },
  de: {
    tab: "RAQUEL", titulo: "Lerne RAQUEL kennen",
    intro: "Eine KI-Lehrerin für Französisch, die direkt auf deinem Handy läuft, in den Lektionen A1 und A2. Sie erklärt die Grammatik auf andere Weise, korrigiert deine Sätze und unterhält sich mit dir.",
    baixarTxt: "Sie wird einmal heruntergeladen (etwa {mb} MB, nutze WLAN) und funktioniert danach ohne Internet. Deine Nachrichten verlassen das Gerät nicht.",
    baixar: "RAQUEL herunterladen", continuar: "Download fortsetzen", cancelar: "Abbrechen", baixando: "RAQUEL wird heruntergeladen…",
    ramPouca: "Dein Handy hat {gb} GB Arbeitsspeicher. RAQUEL braucht ein Handy mit 6 GB Arbeitsspeicher oder mehr.",
    ramJusta: "Dein Handy hat {gb} GB Arbeitsspeicher. RAQUEL kann langsam sein.",
    semEspaco: "Zu wenig Speicher: Gib etwa {mb} MB auf dem Handy frei.",
    pronta: "RAQUEL ist installiert. Bonjour !", erroBaixar: "Der Download wurde unterbrochen. Tippe auf „Download fortsetzen“, um dort weiterzumachen.",
    explicar: "Anders erklären", corrigir: "Meinen Satz korrigieren", conversar: "Lass uns reden",
    pedeExplicar: "Erkläre die Grammatik dieser Lektion bitte auf andere Weise.", pedeConversar: "Lass uns auf Französisch reden!",
    phLivre: "Frag etwas zu dieser Lektion…", phCorrigir: "Schreib einen Satz auf Französisch…", phConversar: "Antworte auf Französisch…",
    ola: "Bonjour ! Je suis Raquel (Hallo! Ich bin Raquel). Wähle oben eine Option oder frag mich etwas zu Lektion {id}.",
    acordando: "RAQUEL wacht auf… (nur beim ersten Mal dauert es ein paar Sekunden)", pensando: "RAQUEL denkt nach…",
    ocupada: "RAQUEL antwortet noch. Warte einen Moment.",
    falhou: "RAQUEL konnte gerade nicht antworten. Offline-Antwort:",
    aviso: "RAQUEL ist eine KI und kann sich irren. Im Zweifel prüfe es in der Lektion.", errada: "Falsche Antwort?",
    limpar: "Chat löschen", remover: "RAQUEL vom Handy entfernen", removerOk: "Zum Entfernen noch einmal tippen",
    removida: "RAQUEL wurde vom Handy entfernt.", licao: "Lektion", outraLicao: "Lektion für RAQUEL",
    offline: "Offline-Tutorin nutzen (alle Lektionen)", voltar: "Zurück zu RAQUEL (A1–A2)",
    emBreve: "RAQUEL betreut die Lektionen A1 und A2. Die Stufen B1–C2 folgen bald.",
    gemma: "Modell Gemma 3n E2B von Google, genutzt gemäß den Gemma-Nutzungsbedingungen.",
    ouvir: "Französisch anhören", soAndroid: "RAQUEL funktioniert in der Android-App von EVANS."
  }
};

// frases do pedido que o app monta para a RAQUEL (modelo pequeno: frases curtas e diretas)
const PROMPT = {
  pt: { so: "Responda SOMENTE em português do Brasil. Nunca responda em inglês.", insistir: "ATENÇÃO: sua resposta anterior saiu em inglês e está errada. Escreva em PORTUGUÊS.",
    voce: "Você é a RAQUEL, professora de {lingua} para iniciantes (nível {nivel}).", licao: "Lição", palavras: "Palavras da lição", regra: "Regra da lição",
    correcao: "Correção conferida (use esta): ", tarefa: "Tarefa", exemplo: "Exemplo do formato de resposta", conversa: "Conversa anterior", aluno: "Aluno", mensagem: "Mensagem do aluno",
    fim: "Agora responda em português do Brasil, em no máximo 4 frases curtas. O {lingua} vai entre « » com a tradução entre parênteses." },
  es: { so: "Responde SOLO en español. Nunca respondas en inglés.", insistir: "ATENCIÓN: tu respuesta anterior salió en inglés y está mal. Escribe en ESPAÑOL.",
    voce: "Eres RAQUEL, profesora de {lingua} para principiantes (nivel {nivel}).", licao: "Lección", palavras: "Palabras de la lección", regra: "Regla de la lección",
    correcao: "Corrección verificada (úsala): ", tarefa: "Tarea", exemplo: "Ejemplo del formato de respuesta", conversa: "Conversación anterior", aluno: "Alumno", mensagem: "Mensaje del alumno",
    fim: "Ahora responde en español, en 4 frases cortas como máximo. El {lingua} va entre « » con la traducción entre paréntesis." },
  fr: { so: "Réponds UNIQUEMENT en français. Ne réponds jamais en anglais.", insistir: "ATTENTION : ta réponse précédente était en anglais, c'est une erreur. Écris en FRANÇAIS.",
    voce: "Tu es RAQUEL, professeure de {lingua} pour débutants (niveau {nivel}).", licao: "Leçon", palavras: "Mots de la leçon", regra: "Règle de la leçon",
    correcao: "Correction vérifiée (utilise-la) : ", tarefa: "Tâche", exemplo: "Exemple du format de réponse", conversa: "Conversation précédente", aluno: "Élève", mensagem: "Message de l'élève",
    fim: "Maintenant, réponds en français, en 4 phrases courtes au maximum. Le {lingua} va entre « » avec la traduction entre parenthèses." },
  de: { so: "Antworte NUR auf Deutsch. Antworte nie auf Englisch.", insistir: "ACHTUNG: Deine letzte Antwort war auf Englisch und ist falsch. Schreib auf DEUTSCH.",
    voce: "Du bist RAQUEL, Lehrerin für {lingua} für Anfänger (Niveau {nivel}).", licao: "Lektion", palavras: "Wörter der Lektion", regra: "Regel der Lektion",
    correcao: "Geprüfte Korrektur (nutze sie): ", tarefa: "Aufgabe", exemplo: "Beispiel für das Antwortformat", conversa: "Bisheriges Gespräch", aluno: "Schüler", mensagem: "Nachricht des Schülers",
    fim: "Antworte jetzt auf Deutsch, in höchstens 4 kurzen Sätzen. Das {lingua} steht zwischen « » mit der Übersetzung in Klammern." },
  en: { so: "Answer ONLY in English.", insistir: "",
    voce: "You are RAQUEL, a {lingua} teacher for beginners (level {nivel}).", licao: "Lesson", palavras: "Words of the lesson", regra: "Rule of the lesson",
    correcao: "Checked correction (use it): ", tarefa: "Task", exemplo: "Example of the answer format", conversa: "Previous conversation", aluno: "Student", mensagem: "Student's message",
    fim: "Now answer in English, in 4 short sentences at most. The {lingua} goes between « » with the translation in parentheses." }
};
// tarefas da RAQUEL nas línguas novas ({lingua} = idioma estudado, {trad} = língua da tradução)
const MODOS = {
  fr: {
    explicar: ["Explique la règle de cette leçon autrement, avec des mots simples, et donne 2 nouveaux exemples en {lingua}."],
    corrigir: ["Corrige la phrase en {lingua} de l'élève. Si elle est juste, félicite-le. Si elle est fausse, écris « Correct : » avec la bonne phrase et explique l'erreur en 1 phrase."],
    conversar: ["Discute avec l'élève en {lingua} très simple sur le thème de la leçon. Pose UNE seule question courte, avec la traduction en français entre parenthèses. S'il se trompe, corrige-le gentiment."],
    livre: ["Réponds à la question de l'élève sur le {lingua}."]
  },
  de: {
    explicar: ["Erkläre die Regel dieser Lektion auf andere Weise, mit einfachen Worten, und gib 2 neue Beispiele auf {lingua}."],
    corrigir: ["Korrigiere den Satz des Schülers auf {lingua}. Wenn er richtig ist, lobe ihn. Wenn er falsch ist, schreib « Richtig: » mit dem richtigen Satz und erkläre den Fehler in 1 Satz."],
    conversar: ["Unterhalte dich mit dem Schüler in sehr einfachem {lingua} über das Thema der Lektion. Stell nur EINE kurze Frage, mit der deutschen Übersetzung in Klammern. Wenn er Fehler macht, korrigiere ihn freundlich."],
    livre: ["Beantworte die Frage des Schülers zu {lingua}."]
  },
  en: {
    explicar: ["Explain the rule of this lesson in a different way, with simple words, and give 2 new examples in {lingua}."],
    corrigir: ["Correct the student's sentence in {lingua}. If it is right, praise it. If it is wrong, write « Correct: » with the right sentence and explain the mistake in 1 sentence."],
    conversar: ["Chat with the student in very simple {lingua} about the topic of the lesson. Ask only ONE short question, with the English translation in parentheses. If they make a mistake, correct them kindly."],
    livre: ["Answer the student's question about {lingua}."]
  },
  pt: {
    explicar: ["Explique a regra desta lição de outro jeito, com palavras simples, e dê 2 exemplos novos em {lingua}."],
    corrigir: ["Corrija a frase em {lingua} do aluno. Se estiver certa, elogie. Se estiver errada, escreva « Correto: » com a frase certa e explique o erro em 1 frase."],
    conversar: ["Converse com o aluno em {lingua} bem simples sobre o tema da lição. Faça só UMA pergunta curta, com a tradução em português entre parênteses. Se ele errar, corrija com gentileza."],
    livre: ["Responda à pergunta do aluno sobre {lingua}."]
  },
  es: {
    explicar: ["Explica la regla de esta lección de otra forma, con palabras simples, y da 2 ejemplos nuevos en {lingua}."],
    corrigir: ["Corrige la frase en {lingua} del alumno. Si está bien, felicítalo. Si está mal, escribe « Correcto: » con la frase correcta y explica el error en 1 frase."],
    conversar: ["Conversa con el alumno en {lingua} muy sencillo sobre el tema de la lección. Haz solo UNA pregunta corta, con la traducción al español entre paréntesis. Si se equivoca, corrígelo con amabilidad."],
    livre: ["Responde a la pregunta del alumno sobre {lingua}."]
  }
};
// pedidos da tutora com servidor (Ollama)
const SISTEMA = {
  pt: "Você é uma professora de {lingua} simpática para falantes de português de todos os níveis, do iniciante ao domínio (A1–C2). Responda em português do Brasil, de forma curta e clara, com exemplos em {lingua}. Se o aluno escrever em {lingua}, responda em {lingua} simples e corrija os erros com gentileza.",
  es: "Eres una profesora de {lingua} amable para hispanohablantes de todos los niveles, de principiante a maestría (A1–C2). Responde en español, breve y claro, con ejemplos en {lingua}. Si el alumno escribe en {lingua}, contesta en {lingua} sencillo y corrige sus errores con amabilidad.",
  fr: "Tu es une professeure de {lingua} sympathique pour des francophones de tous niveaux, de débutant à maîtrise (A1–C2). Réponds en français, de façon courte et claire, avec des exemples en {lingua}. Si l'élève écrit en {lingua}, réponds en {lingua} simple et corrige ses erreurs avec gentillesse.",
  de: "Du bist eine freundliche Lehrerin für {lingua} für Deutschsprachige aller Stufen, vom Anfänger bis zur Kompetenz (A1–C2). Antworte auf Deutsch, kurz und klar, mit Beispielen auf {lingua}. Wenn der Schüler auf {lingua} schreibt, antworte in einfachem {lingua} und korrigiere seine Fehler freundlich.",
  en: "You are a friendly {lingua} teacher for English speakers of all levels, from beginner to proficiency (A1–C2). Answer in English, short and clear, with examples in {lingua}. If the student writes in {lingua}, answer in simple {lingua} and kindly correct their mistakes."
};

// ---------- contas, compras e anúncios (conta.js) ----------
const TX = {
  en: {
    bemvindo: "Welcome!", subtitulo: "Create your free account to start and save your progress.", criar: "Create account", entrar: "Sign in",
    nome: "Your name", email: "Email", senha: "Password", senha2: "Confirm password",
    dicaSenha: "At least 6 characters. You can use letters, numbers and symbols like ! @ # $ % & *.",
    mostrar: "Show password", ocultar: "Hide password", forca0: "Weak password", forca1: "Medium password", forca2: "Strong password",
    e_senhas: "The two passwords don't match.", e_resetEmail: "Type your email above to receive the link.",
    verifTit: "Confirm your email", verifTxt: "We sent a confirmation link to <b>{email}</b>. Open the email, tap the link and come back here.",
    verifSpam: "Didn't get it? Check your spam or promotions folder too.", jaConfirmei: "I've confirmed my email", reenviar: "Resend email",
    reenviarEm: "Resend in {s}s", reenviado: "Confirmation email resent.", aindaNao: "Not confirmed yet. Tap the link in the email and try again.",
    outroEmail: "Use another email", verifOk: "Email confirmed! Happy studying.", simVerif: "🧪 Simulate email confirmation (test)",
    verifDemo: "Demo mode: no real email is sent. Use the test button below.",
    e_semGoogle: "There is no Google account on this phone. Add one in Settings → Accounts and try again.",
    e_googleConfig: "Google sign-in is not set up in this app yet (SHA-1 fingerprint in Firebase).",
    e_popup: "The browser blocked the Google window. Allow pop-ups and try again.",
    e_moldura: "Google sign-in doesn't work in this preview. Open evanslanguages.com or use the app. Email and password work here.",
    googleEntrando: "Connecting to Google…", google: "Continue with Google", ou: "or", esqueci: "I forgot my password",
    jaTenho: "I already have an account", naoTenho: "I don't have an account yet", criarBt: "Create account and start", entrarBt: "Sign in",
    demo: "Demo mode: accounts stay on this device only. Google sign-in works after Firebase is set up.",
    googleDemo: "Google sign-in works after Firebase is set up (see the guide).", resetOk: "We sent you an email to create a new password.",
    resetDemo: "Password recovery is not available in demo mode.", preencha: "Fill in email and password.", nomeFalta: "Type your name.", aguarde: "Please wait…",
    e_uso: "This email already has an account. Tap “I already have an account”.", e_email: "Invalid email.", e_senhaFraca: "The password must have at least 6 characters.",
    e_cred: "Wrong email or password.", e_muitas: "Too many attempts. Wait a few minutes.", e_rede: "No internet connection.",
    e_recente: "For security, sign out and sign in again before deleting your account.", e_cancel: "Sign-in cancelled.", e_geral: "Something went wrong. Please try again.",
    premiumTit: "{niv} is Premium",
    premiumTxt: "Levels B1, B2, C1 and C2 of every language are unlocked with the yearly plan, the lifetime plan, or by watching a short ad per lesson.",
    verAnuncio: "Watch an ad and unlock this lesson", restaurar: "Restore purchase", comprarAnual: "Yearly plan: 1 year of access", comprarVital: "Lifetime: access forever",
    notaPlanos: "Yearly: 12 months of access, no automatic renewal — at the end, you decide whether to renew. Lifetime: one payment, access forever, including languages added later.",
    soApp: "Levels B1 to C2 are available in the Android app, with the yearly plan, lifetime plan or ads.", abrirPlay: "Get it on Google Play",
    simAnuncio: "Simulate ad (test)", simCompra: "Simulate purchase (test)", fechar: "Not now", anuncioOk: "Lesson unlocked! Happy studying.",
    compraOk: "Thank you! Levels B1 to C2 are unlocked.", premiumAnual: "Yearly Premium active until {data}", premiumVital: "Lifetime Premium: B1 to C2 unlocked forever",
    passarVital: "Switch to lifetime", venceu: "Your yearly plan has ended. Renew to keep studying levels B1 to C2.",
    semAnuncio: "No ad available right now. Try again in a few minutes.", compraErro: "The purchase was not completed.",
    restaurado: "Purchase restored. All levels unlocked!", nadaRestaurar: "No purchase found on this Google Play account.",
    anuncioTeste: "Test ad", anuncioSeg: "The ad ends in {s}s", conta: "My account", sair: "Sign out", excluir: "Delete my account",
    excluirOk: "Tap again to confirm: everything will be deleted.", excluido: "Your account has been deleted.",
    premiumAtivo: "Premium active: B1 to C2 unlocked", gratis: "Free plan: A1 and A2", licoesAnuncio: "lessons unlocked by ads",
    privAnuncios: "Ad privacy", sincronizado: "Progress saved in the cloud", local: "Account on this device (demo)", tag: "Premium"
  },
  fr: {
    bemvindo: "Bienvenue !", subtitulo: "Créez votre compte gratuit pour commencer et sauvegarder vos progrès.", criar: "Créer un compte", entrar: "Se connecter",
    nome: "Votre nom", email: "E-mail", senha: "Mot de passe", senha2: "Confirmez le mot de passe",
    dicaSenha: "6 caractères minimum. Vous pouvez utiliser des lettres, des chiffres et des symboles comme ! @ # $ % & *.",
    mostrar: "Afficher le mot de passe", ocultar: "Masquer le mot de passe", forca0: "Mot de passe faible", forca1: "Mot de passe moyen", forca2: "Mot de passe fort",
    e_senhas: "Les deux mots de passe ne sont pas identiques.", e_resetEmail: "Saisissez votre e-mail ci-dessus pour recevoir le lien.",
    verifTit: "Confirmez votre e-mail", verifTxt: "Nous avons envoyé un lien de confirmation à <b>{email}</b>. Ouvrez l'e-mail, touchez le lien et revenez ici.",
    verifSpam: "Rien reçu ? Regardez aussi dans les spams ou les promotions.", jaConfirmei: "J'ai confirmé mon e-mail", reenviar: "Renvoyer l'e-mail",
    reenviarEm: "Renvoyer dans {s} s", reenviado: "E-mail de confirmation renvoyé.", aindaNao: "Pas encore confirmé. Touchez le lien de l'e-mail et réessayez.",
    outroEmail: "Utiliser un autre e-mail", verifOk: "E-mail confirmé ! Bonnes études.", simVerif: "🧪 Simuler la confirmation de l'e-mail (test)",
    verifDemo: "Mode démonstration : aucun e-mail n'est vraiment envoyé. Utilisez le bouton de test ci-dessous.",
    e_semGoogle: "Il n'y a pas de compte Google sur ce téléphone. Ajoutez-en un dans Paramètres → Comptes et réessayez.",
    e_googleConfig: "La connexion avec Google n'est pas encore configurée dans cette app (empreinte SHA-1 dans Firebase).",
    e_popup: "Le navigateur a bloqué la fenêtre de Google. Autorisez les pop-ups et réessayez.",
    e_moldura: "La connexion avec Google ne fonctionne pas dans cet aperçu. Ouvrez evanslanguages.com ou utilisez l'app. E-mail et mot de passe fonctionnent ici.",
    googleEntrando: "Connexion à Google…", google: "Continuer avec Google", ou: "ou", esqueci: "Mot de passe oublié",
    jaTenho: "J'ai déjà un compte", naoTenho: "Je n'ai pas encore de compte", criarBt: "Créer un compte et commencer", entrarBt: "Se connecter",
    demo: "Mode démonstration : les comptes restent sur cet appareil. La connexion avec Google fonctionne après la configuration de Firebase.",
    googleDemo: "La connexion avec Google fonctionne après la configuration de Firebase (voir le guide).", resetOk: "Nous vous avons envoyé un e-mail pour créer un nouveau mot de passe.",
    resetDemo: "En mode démonstration, il n'est pas possible de récupérer le mot de passe.", preencha: "Remplissez l'e-mail et le mot de passe.", nomeFalta: "Saisissez votre nom.", aguarde: "Patientez…",
    e_uso: "Cet e-mail a déjà un compte. Touchez « J'ai déjà un compte ».", e_email: "E-mail invalide.", e_senhaFraca: "Le mot de passe doit avoir au moins 6 caractères.",
    e_cred: "E-mail ou mot de passe incorrect.", e_muitas: "Trop de tentatives. Attendez quelques minutes.", e_rede: "Pas de connexion internet.",
    e_recente: "Par sécurité, déconnectez-vous et reconnectez-vous avant de supprimer le compte.", e_cancel: "Connexion annulée.", e_geral: "Impossible de terminer. Réessayez.",
    premiumTit: "{niv} est Premium",
    premiumTxt: "Les niveaux B1, B2, C1 et C2 de toutes les langues sont débloqués avec le plan annuel, le plan à vie ou en regardant une courte publicité par leçon.",
    verAnuncio: "Regarder une pub et débloquer cette leçon", restaurar: "Restaurer l'achat", comprarAnual: "Plan annuel : 1 an d'accès", comprarVital: "À vie : accès pour toujours",
    notaPlanos: "Annuel : accès pendant 12 mois, sans renouvellement automatique — à la fin, vous décidez de renouveler. À vie : paiement unique, accès pour toujours, y compris aux langues à venir.",
    soApp: "Les niveaux B1 à C2 sont disponibles dans l'app Android, avec le plan annuel, à vie ou les publicités.", abrirPlay: "Disponible sur Google Play",
    simAnuncio: "Simuler une pub (test)", simCompra: "Simuler un achat (test)", fechar: "Pas maintenant", anuncioOk: "Leçon débloquée ! Bonnes études.",
    compraOk: "Merci ! Les niveaux B1 à C2 sont débloqués.", premiumAnual: "Premium annuel actif jusqu'au {data}", premiumVital: "Premium à vie : B1 à C2 débloqués pour toujours",
    passarVital: "Passer au plan à vie", venceu: "Votre plan annuel est terminé. Renouvelez-le pour continuer les niveaux B1 à C2.",
    semAnuncio: "Aucune publicité disponible pour l'instant. Réessayez dans quelques minutes.", compraErro: "L'achat n'a pas abouti.",
    restaurado: "Achat restauré. Tous les niveaux sont débloqués !", nadaRestaurar: "Aucun achat trouvé sur ce compte Google Play.",
    anuncioTeste: "Publicité de test", anuncioSeg: "La publicité se termine dans {s} s", conta: "Mon compte", sair: "Se déconnecter", excluir: "Supprimer mon compte",
    excluirOk: "Touchez encore pour confirmer : tout sera effacé.", excluido: "Votre compte a été supprimé.",
    premiumAtivo: "Premium actif : B1 à C2 débloqués", gratis: "Plan gratuit : A1 et A2", licoesAnuncio: "leçons débloquées par publicité",
    privAnuncios: "Confidentialité des publicités", sincronizado: "Progrès enregistrés dans le cloud", local: "Compte sur cet appareil (démonstration)", tag: "Premium"
  },
  de: {
    bemvindo: "Willkommen!", subtitulo: "Erstelle dein kostenloses Konto, um anzufangen und deinen Fortschritt zu speichern.", criar: "Konto erstellen", entrar: "Anmelden",
    nome: "Dein Name", email: "E-Mail", senha: "Passwort", senha2: "Passwort bestätigen",
    dicaSenha: "Mindestens 6 Zeichen. Du kannst Buchstaben, Zahlen und Zeichen wie ! @ # $ % & * verwenden.",
    mostrar: "Passwort anzeigen", ocultar: "Passwort verbergen", forca0: "Schwaches Passwort", forca1: "Mittleres Passwort", forca2: "Starkes Passwort",
    e_senhas: "Die beiden Passwörter stimmen nicht überein.", e_resetEmail: "Gib oben deine E-Mail ein, um den Link zu erhalten.",
    verifTit: "Bestätige deine E-Mail", verifTxt: "Wir haben einen Bestätigungslink an <b>{email}</b> geschickt. Öffne die E-Mail, tippe auf den Link und komm hierher zurück.",
    verifSpam: "Nichts angekommen? Schau auch im Spam- oder Werbeordner nach.", jaConfirmei: "Ich habe meine E-Mail bestätigt", reenviar: "E-Mail erneut senden",
    reenviarEm: "Erneut senden in {s} s", reenviado: "Bestätigungs-E-Mail erneut gesendet.", aindaNao: "Noch nicht bestätigt. Tippe auf den Link in der E-Mail und versuche es noch einmal.",
    outroEmail: "Andere E-Mail verwenden", verifOk: "E-Mail bestätigt! Viel Spaß beim Lernen.", simVerif: "🧪 E-Mail-Bestätigung simulieren (Test)",
    verifDemo: "Demo-Modus: Es wird keine echte E-Mail gesendet. Nutze den Test-Knopf unten.",
    e_semGoogle: "Auf diesem Handy gibt es kein Google-Konto. Füge eines unter Einstellungen → Konten hinzu und versuche es noch einmal.",
    e_googleConfig: "Die Anmeldung mit Google ist in dieser App noch nicht eingerichtet (SHA-1-Fingerabdruck in Firebase).",
    e_popup: "Der Browser hat das Google-Fenster blockiert. Erlaube Pop-ups und versuche es noch einmal.",
    e_moldura: "Die Anmeldung mit Google funktioniert in dieser Vorschau nicht. Öffne evanslanguages.com oder nutze die App. E-Mail und Passwort funktionieren hier.",
    googleEntrando: "Verbindung mit Google…", google: "Weiter mit Google", ou: "oder", esqueci: "Passwort vergessen",
    jaTenho: "Ich habe schon ein Konto", naoTenho: "Ich habe noch kein Konto", criarBt: "Konto erstellen und starten", entrarBt: "Anmelden",
    demo: "Demo-Modus: Die Konten bleiben nur auf diesem Gerät. Die Anmeldung mit Google funktioniert, sobald Firebase eingerichtet ist.",
    googleDemo: "Die Anmeldung mit Google funktioniert, sobald Firebase eingerichtet ist (siehe Anleitung).", resetOk: "Wir haben dir eine E-Mail geschickt, um ein neues Passwort zu erstellen.",
    resetDemo: "Im Demo-Modus kann das Passwort nicht zurückgesetzt werden.", preencha: "Gib E-Mail und Passwort ein.", nomeFalta: "Gib deinen Namen ein.", aguarde: "Bitte warten…",
    e_uso: "Für diese E-Mail gibt es schon ein Konto. Tippe auf „Ich habe schon ein Konto“.", e_email: "Ungültige E-Mail.", e_senhaFraca: "Das Passwort muss mindestens 6 Zeichen haben.",
    e_cred: "E-Mail oder Passwort falsch.", e_muitas: "Zu viele Versuche. Warte ein paar Minuten.", e_rede: "Keine Internetverbindung.",
    e_recente: "Melde dich aus Sicherheitsgründen ab und wieder an, bevor du das Konto löschst.", e_cancel: "Anmeldung abgebrochen.", e_geral: "Das hat nicht geklappt. Versuche es noch einmal.",
    premiumTit: "{niv} ist Premium",
    premiumTxt: "Die Stufen B1, B2, C1 und C2 aller Sprachen werden mit dem Jahresplan, dem Lebenslang-Plan oder durch eine kurze Werbung pro Lektion freigeschaltet.",
    verAnuncio: "Werbung ansehen und diese Lektion freischalten", restaurar: "Kauf wiederherstellen", comprarAnual: "Jahresplan: 1 Jahr Zugang", comprarVital: "Lebenslang: Zugang für immer",
    notaPlanos: "Jährlich: 12 Monate Zugang, ohne automatische Verlängerung — am Ende entscheidest du, ob du verlängerst. Lebenslang: einmalige Zahlung, Zugang für immer, auch zu neuen Sprachen.",
    soApp: "Die Stufen B1 bis C2 gibt es in der Android-App, mit Jahresplan, Lebenslang-Plan oder Werbung.", abrirPlay: "Bei Google Play herunterladen",
    simAnuncio: "Werbung simulieren (Test)", simCompra: "Kauf simulieren (Test)", fechar: "Jetzt nicht", anuncioOk: "Lektion freigeschaltet! Viel Spaß beim Lernen.",
    compraOk: "Danke! Die Stufen B1 bis C2 sind freigeschaltet.", premiumAnual: "Premium (Jahr) aktiv bis {data}", premiumVital: "Premium lebenslang: B1 bis C2 für immer freigeschaltet",
    passarVital: "Zu lebenslang wechseln", venceu: "Dein Jahresplan ist abgelaufen. Verlängere ihn, um mit den Stufen B1 bis C2 weiterzumachen.",
    semAnuncio: "Gerade ist keine Werbung verfügbar. Versuche es in ein paar Minuten noch einmal.", compraErro: "Der Kauf wurde nicht abgeschlossen.",
    restaurado: "Kauf wiederhergestellt. Alle Stufen freigeschaltet!", nadaRestaurar: "Kein Kauf in diesem Google-Play-Konto gefunden.",
    anuncioTeste: "Testwerbung", anuncioSeg: "Die Werbung endet in {s} s", conta: "Mein Konto", sair: "Abmelden", excluir: "Mein Konto löschen",
    excluirOk: "Zum Bestätigen noch einmal tippen: Alles wird gelöscht.", excluido: "Dein Konto wurde gelöscht.",
    premiumAtivo: "Premium aktiv: B1 bis C2 freigeschaltet", gratis: "Kostenloser Plan: A1 und A2", licoesAnuncio: "per Werbung freigeschaltete Lektionen",
    privAnuncios: "Datenschutz bei Werbung", sincronizado: "Fortschritt in der Cloud gespeichert", local: "Konto auf diesem Gerät (Demo)", tag: "Premium"
  }
};

// ---------- ajudantes ----------
// preenche {chaves}; uma parte entre [ ] some se alguma chave dela não tiver valor
function preencher(s, d) {
  if (typeof s !== "string") return s;
  const um = x => x.replace(/\{(\w+)\}/g, (m, k) => (d[k] == null ? m : d[k]));
  return um(s.replace(/\[([^\]]*)\]/g, (m, dentro) => {
    const ks = [...dentro.matchAll(/\{(\w+)\}/g)].map(x => x[1]);
    return ks.every(k => d[k] != null) ? dentro : "";
  }));
}
function linguaInicial() {
  const n = String((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
  return LINGUAS[n] ? n : "en";
}

window.EVANS_LINGUAS = { LINGUAS, RESERVA, LOCALE, T, T_NOVOS, NOMES, GEN, RQ, PROMPT, MODOS, SISTEMA, TX, preencher, linguaInicial };
})();
