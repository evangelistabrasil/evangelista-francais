// Evans Languages — Alemão, conteúdo original, lições 101–110 (C2)
// Made by Evangelista PS
window.LICOES_DE = window.LICOES_DE || [];
window.LICOES_DE.push(
{
  id: 101, tit: "Dies vorausgeschickt…", pt: "Construções condensadas e particípios absolutos",
  dlg: [
    ["Professorin", "Dies vorausgeschickt, möchte ich auf die Kernfrage eingehen.", "Feita esta ressalva, gostaria de abordar a questão central."],
    ["Professorin", "Genau genommen ist die Studie nicht repräsentativ.", "A rigor, o estudo não é representativo."],
    ["Lukas", "Abgesehen von der Stichprobe — sind die Ergebnisse brauchbar?", "Deixando de lado a amostra — os resultados são aproveitáveis?"],
    ["Professorin", "Streng genommen nein. Anders ausgedrückt: Man darf sie nicht verallgemeinern.", "A rigor, não. Dito de outra forma: não se pode generalizá-los."],
    ["Lena", "Die Daten einmal ausgewertet, ließe sich jedoch eine Tendenz erkennen.", "Uma vez analisados os dados, no entanto, seria possível reconhecer uma tendência."],
    ["Professorin", "Zugegeben. Kurz gefasst: eine interessante, aber vorläufige Untersuchung.", "Admito. Em resumo: uma investigação interessante, mas provisória."],
    ["Lukas", "Vom Umfang her wäre eine Folgestudie sinnvoll.", "Do ponto de vista da abrangência, um estudo posterior faria sentido."],
    ["Professorin", "Ganz recht. Dies vorausgesetzt, bewillige ich das Projekt.", "Exatamente. Partindo desse pressuposto, aprovo o projeto."],
    ["Lena", "Die Finanzierung gesichert, könnten wir im Frühjahr beginnen.", "Garantido o financiamento, poderíamos começar na primavera."],
    ["Professorin", "So sei es. Sitzung geschlossen.", "Assim seja. Sessão encerrada."]
  ],
  voc: [
    ["dies vorausgeschickt", "feita esta ressalva"],
    ["genau genommen / streng genommen", "a rigor"],
    ["abgesehen von", "deixando de lado / exceto"],
    ["anders ausgedrückt", "dito de outra forma"],
    ["kurz gefasst", "em resumo"],
    ["dies vorausgesetzt", "partindo desse pressuposto"],
    ["die Stichprobe", "a amostra"],
    ["repräsentativ", "representativo"],
    ["verallgemeinern", "generalizar"],
    ["auswerten", "analisar (dados)"],
    ["vorläufig", "provisório"],
    ["die Folgestudie", "o estudo posterior"],
    ["bewilligen", "aprovar / conceder"],
    ["gesichert", "garantido"],
    ["So sei es.", "Assim seja."]
  ],
  gram: {
    pt: "<b>Construções com particípio (Partizipialkonstruktionen)</b><br>Estilo condensado e elegante, típico do alemão escrito culto: um particípio substitui uma oração inteira.<br>• Expressões fixas com o verbo em 2º lugar depois: <i><b>Genau genommen</b> ist …</i> · <i><b>Streng genommen</b> …</i> · <i><b>Anders ausgedrückt</b>: …</i> · <i><b>Kurz gefasst</b>: …</i> · <i><b>Abgesehen davon</b> …</i><br>• Particípio “absoluto” (equivale a uma oração temporal/condicional):<br><i><b>Die Daten einmal ausgewertet</b>, ließe sich …</i> = Wenn/Nachdem die Daten ausgewertet sind, …<br><i><b>Die Finanzierung gesichert</b>, könnten wir …</i> = Wenn die Finanzierung gesichert ist, …<br><i><b>Dies vorausgeschickt</b> / <b>vorausgesetzt</b></i><br><br><b>Konjunktiv I de desejo</b> (fórmulas): <i>So <b>sei</b> es. · Es <b>lebe</b> die Freiheit! · Man <b>nehme</b> 200 g Mehl</i> (em receitas antigas)."
  },
  ex: [
    ["___ genommen ist die Studie nicht repräsentativ. (a rigor)", "Genau", ["Genau", "Recht", "Ganz"]],
    ["___ von der Stichprobe … (deixando de lado)", "Abgesehen", ["Abgesehen", "Angesehen", "Ausgesehen"]],
    ["Anders ___: … (dito de outra forma)", "ausgedrückt", ["ausgedrückt", "gedruckt aus", "gesagt anders"]],
    ["Kurz ___: … (em resumo)", "gefasst", ["gefasst", "gefasset", "fassend"]],
    ["Die Daten einmal ___, ließe sich … (analisados)", "ausgewertet", ["ausgewertet", "auswertend", "gewertet aus"]],
    ["Man darf die Ergebnisse nicht ___. (generalizar)", "verallgemeinern", ["verallgemeinern", "allgemeinern", "allgemein"]],
    ["Die Untersuchung ist ___. (provisória)", "vorläufig", ["vorläufig", "vorlaufend", "laufend"]],
    ["Die ___ ist nicht repräsentativ. (amostra)", "Stichprobe", ["Stichprobe", "Probestich", "Probe"]],
    ["Ich ___ das Projekt. (aprovo)", "bewillige", ["bewillige", "willige", "bewältige"]],
    ["So ___ es. (assim seja)", "sei", ["sei", "ist", "wäre"]]
  ]
},
{
  id: 102, tit: "Wer wagt, gewinnt", pt: "Relativas avançadas (wer, was, derjenige)",
  dlg: [
    ["Anna", "Wer nichts wagt, der nichts gewinnt — sagte meine Oma immer.", "Quem não arrisca não petisca — minha avó sempre dizia."],
    ["Lukas", "Und was sie sagte, galt in der Familie als Gesetz.", "E o que ela dizia valia como lei na família."],
    ["Anna", "Diejenigen, die nicht auf sie hörten, bereuten es meistens.", "Aqueles que não a escutavam geralmente se arrependiam."],
    ["Lukas", "Wem das Glück lacht, dem fliegt alles zu, oder?", "Para quem a sorte sorri, tudo vem fácil, não é?"],
    ["Anna", "Das ist dasselbe, was mein Opa behauptete.", "É o mesmo que meu avô afirmava."],
    ["Lukas", "Worüber haben die beiden eigentlich gestritten?", "Sobre o que os dois discutiam, afinal?"],
    ["Anna", "Über alles, worüber man streiten kann!", "Sobre tudo o que se pode discutir!"],
    ["Lukas", "Das Beste, was sie mir je geschenkt haben, war ihre Zeit.", "A melhor coisa que eles já me deram foi o tempo deles."],
    ["Anna", "Wessen Idee war das Familientreffen im Sommer?", "De quem foi a ideia do encontro de família no verão?"],
    ["Lukas", "Derjenigen, die immer alles organisiert: meiner Mutter.", "Daquela que sempre organiza tudo: a minha mãe."]
  ],
  voc: [
    ["wer …, (der) …", "quem …, (esse) …"],
    ["was …, (das) …", "o que …, (isso) …"],
    ["derjenige, der", "aquele que"],
    ["dasselbe / derselbe", "o mesmo"],
    ["worüber / wovon / womit", "sobre o que / de que / com que"],
    ["wessen", "de quem"],
    ["wagen", "arriscar / ousar"],
    ["gelten als", "valer como / ser considerado"],
    ["zufliegen (+ Dat.)", "vir fácil para alguém"],
    ["streiten über", "discutir sobre"],
    ["das Familientreffen", "o encontro de família"],
    ["je", "alguma vez"],
    ["bereuen", "arrepender-se"],
    ["das Glück lacht jemandem", "a sorte sorri para alguém"]
  ],
  gram: {
    pt: "<b>Relativas sem antecedente (freie Relativsätze)</b><br>• <b>wer</b> (quem) → a oração principal pode retomar com <i>der / dem / den</i> conforme o caso: <i><b>Wer</b> nichts wagt, <b>der</b> gewinnt nichts.</i> · <i><b>Wem</b> das Glück lacht, <b>dem</b> fliegt alles zu.</i> (quando os casos são iguais, a retomada pode cair: <i>Wer wagt, gewinnt.</i>)<br>• <b>was</b> (o que): <i><b>Was</b> sie sagte, galt als Gesetz.</i><br>• <b>was</b> depois de <i>alles, nichts, etwas, das Beste, dasselbe</i>: <i>das Beste, <b>was</b> …</i><br>• <b>wo(r) + preposição</b> referindo-se a <i>was</i>/frases inteiras: <i>alles, <b>worüber</b> man streiten kann</i><br>• <b>wessen</b> (genitivo de <i>wer</i>): <i><b>Wessen</b> Idee war das?</i><br><br><b>derjenige / diejenige / dasjenige</b> (aquele que) — declina nas duas partes: <i>der<b>jenige</b>, diejenig<b>en</b>, demjenig<b>en</b></i> → <i><b>Diejenigen, die</b> nicht hörten, …</i><br><b>derselbe</b> (o mesmo): também declina nas duas partes: <i>mit <b>demselben</b> Auto</i>."
  },
  ex: [
    ["___ nichts wagt, der nichts gewinnt.", "Wer", ["Wer", "Der", "Was"]],
    ["Wem das Glück lacht, ___ fliegt alles zu.", "dem", ["dem", "der", "den"]],
    ["___ sie sagte, galt als Gesetz.", "Was", ["Was", "Das", "Dass"]],
    ["___, die nicht hörten, bereuten es. (aqueles)", "Diejenigen", ["Diejenigen", "Derjenige", "Dieselben"]],
    ["Das ist ___, was mein Opa sagte. (o mesmo)", "dasselbe", ["dasselbe", "das gleiche selbe", "derselbe"]],
    ["Über alles, ___ man streiten kann.", "worüber", ["worüber", "über das", "darüber"]],
    ["Das Beste, ___ sie mir geschenkt haben.", "was", ["was", "das", "welches das"]],
    ["___ Idee war das? (de quem)", "Wessen", ["Wessen", "Wem", "Wer"]],
    ["Ihr Wort ___ als Gesetz. (valia)", "galt", ["galt", "geltete", "gilt"]],
    ["Wer nichts ___, gewinnt nichts. (arrisca)", "wagt", ["wagt", "wägt", "wag"]]
  ]
},
{
  id: 103, tit: "Sprichwörter", pt: "Provérbios",
  dlg: [
    ["Diego", "Gibt es im Deutschen ein Sprichwort wie „Deus ajuda quem cedo madruga“?", "Existe em alemão um provérbio como „Deus ajuda quem cedo madruga“?"],
    ["Anna", "Ja: „Morgenstund hat Gold im Mund.“", "Sim: „Morgenstund hat Gold im Mund.“"],
    ["Diego", "Und „Quem não tem cão caça com gato“?", "E „Quem não tem cão caça com gato“?"],
    ["Anna", "Ähnlich ist: „In der Not frisst der Teufel Fliegen.“", "Parecido é: „Na necessidade, o diabo come moscas.“"],
    ["Diego", "Haha! Und für Geduld?", "Haha! E para paciência?"],
    ["Anna", "„Gut Ding will Weile haben.“ Gute Dinge brauchen Zeit.", "„Coisa boa leva tempo.“ As coisas boas precisam de tempo."],
    ["Diego", "Mein Lieblingssprichwort ist: „Wer zuletzt lacht, lacht am besten.“", "Meu provérbio favorito é: „Quem ri por último ri melhor.“"],
    ["Anna", "Das gibt es fast wörtlich auch auf Portugiesisch, oder?", "Esse existe quase literalmente em português também, né?"],
    ["Diego", "Genau. Und „Aller Anfang ist schwer“ passt perfekt zum Deutschlernen.", "Exatamente. E „Todo começo é difícil“ combina perfeitamente com aprender alemão."],
    ["Anna", "Und „Übung macht den Meister“ auch!", "E „A prática leva à perfeição“ também!"]
  ],
  voc: [
    ["das Sprichwort", "o provérbio"],
    ["Morgenstund hat Gold im Mund.", "Deus ajuda quem cedo madruga."],
    ["In der Not frisst der Teufel Fliegen.", "Quem não tem cão caça com gato."],
    ["Gut Ding will Weile haben.", "Coisa boa leva tempo."],
    ["Wer zuletzt lacht, lacht am besten.", "Quem ri por último ri melhor."],
    ["Aller Anfang ist schwer.", "Todo começo é difícil."],
    ["Übung macht den Meister.", "A prática leva à perfeição."],
    ["Viele Köche verderben den Brei.", "Muitos cozinheiros estragam a sopa."],
    ["Der Apfel fällt nicht weit vom Stamm.", "Filho de peixe, peixinho é."],
    ["Lügen haben kurze Beine.", "A mentira tem perna curta."],
    ["Ende gut, alles gut.", "Tudo está bem quando acaba bem."],
    ["Wo ein Wille ist, ist auch ein Weg.", "Querer é poder."],
    ["wörtlich", "literalmente"],
    ["die Not", "a necessidade / o aperto"]
  ],
  gram: {
    pt: "<b>A gramática arcaica dos provérbios</b><br>Provérbios preservam formas antigas:<br>• <b>Apócope</b> (queda do -e): <i>Morgen<b>stund</b></i> (= Morgenstunde), <i>Gut <b>Ding</b></i> (= ein gutes Ding)<br>• <b>Adjetivo sem terminação</b>: <i><b>Gut</b> Ding</i>, <i><b>Aller</b> Anfang</i> (= jeder Anfang)<br>• <b>Estrutura wer … (der)</b>: <i>Wer zuletzt lacht, lacht am besten.</i><br>• <b>Paralelismo e rima</b>: <i>Ende gut, alles gut.</i><br><br><b>Como usar:</b> introduza com <i>Wie man so schön sagt: … · Wie das Sprichwort sagt, …</i>. Em textos, um provérbio pode abrir ou fechar um argumento.<br><br><b>Equivalências não literais:</b> muitos provérbios têm imagem diferente em cada língua — traduza a <b>ideia</b>, não as palavras. <i>Der Apfel fällt nicht weit vom Stamm</i> (a maçã não cai longe do tronco) = <i>filho de peixe, peixinho é</i>."
  },
  ex: [
    ["Morgenstund hat ___ im Mund.", "Gold", ["Gold", "Brot", "Geld"]],
    ["In der Not frisst der Teufel ___.", "Fliegen", ["Fliegen", "Fische", "Flöhe"]],
    ["Gut Ding will ___ haben.", "Weile", ["Weile", "Wille", "Zeit genug"]],
    ["Wer zuletzt lacht, lacht am ___.", "besten", ["besten", "meisten", "lautesten"]],
    ["Aller ___ ist schwer.", "Anfang", ["Anfang", "Anfänge", "Ende"]],
    ["Übung macht den ___.", "Meister", ["Meister", "Lehrer", "Mann"]],
    ["Der Apfel fällt nicht weit vom ___.", "Stamm", ["Stamm", "Baum weg", "Ast"]],
    ["Lügen haben kurze ___.", "Beine", ["Beine", "Arme", "Wege"]],
    ["Viele Köche verderben den ___.", "Brei", ["Brei", "Brot", "Braten"]],
    ["Wo ein Wille ist, ist auch ein ___.", "Weg", ["Weg", "Wille", "Wunsch"]]
  ]
},
{
  id: 104, tit: "Per se, Denglisch", pt: "Latinismos e anglicismos",
  dlg: [
    ["Professor", "Das Problem ist per se nicht neu, aber de facto gravierender geworden.", "O problema em si não é novo, mas de fato ficou mais grave."],
    ["Lena", "Sie meinen die vielen Anglizismen?", "O senhor se refere aos muitos anglicismos?"],
    ["Professor", "Genau. Im Büro hört man: „Wir müssen das Meeting canceln und den Workflow updaten.“", "Exatamente. No escritório se ouve: „Temos que cancelar a reunião e atualizar o fluxo de trabalho.“"],
    ["Diego", "Wie konjugiert man „updaten“ im Perfekt?", "Como se conjuga „updaten“ no Perfekt?"],
    ["Professor", "Gute Frage! Meist „upgedatet“ — sieht seltsam aus, ist aber üblich.", "Boa pergunta! Geralmente „upgedatet“ — parece estranho, mas é o comum."],
    ["Lena", "Und das „Handy“ ist gar kein englisches Wort!", "E „Handy“ nem é uma palavra inglesa!"],
    ["Professor", "Richtig, ein Scheinanglizismus. Wie „Beamer“ oder „Oldtimer“.", "Correto, um falso anglicismo. Como „Beamer“ (projetor) ou „Oldtimer“ (carro antigo)."],
    ["Diego", "Und Latinismen wie „ad hoc“ oder „in puncto“?", "E latinismos como „ad hoc“ ou „in puncto“?"],
    ["Professor", "Die gelten als bildungssprachlich. In puncto Stil sollte man sie sparsam einsetzen.", "Esses são considerados linguagem culta. Em termos de estilo, deve-se usá-los com moderação."],
    ["Lena", "Also: Ad hoc ein bisschen Latein, aber bitte kein Overkill!", "Então: um pouco de latim ad hoc, mas, por favor, nada de exagero!"]
  ],
  voc: [
    ["per se", "em si / por si só"],
    ["de facto", "de fato"],
    ["ad hoc", "improvisado / para este caso"],
    ["in puncto", "em termos de / quanto a"],
    ["quasi", "praticamente"],
    ["der Anglizismus", "o anglicismo"],
    ["der Scheinanglizismus", "o falso anglicismo"],
    ["das Denglisch", "a mistura de alemão e inglês"],
    ["der Beamer", "o projetor"],
    ["der Oldtimer", "o carro antigo"],
    ["gravierend", "grave"],
    ["seltsam", "estranho"],
    ["üblich", "comum / usual"],
    ["bildungssprachlich", "de linguagem culta"],
    ["sparsam", "com moderação / econômico"]
  ],
  gram: {
    pt: "<b>Palavras estrangeiras no alemão</b><br><b>Verbos do inglês</b> recebem conjugação alemã: <i>downloaden, updaten, chatten, liken</i><br>Particípio: <i>gechattet, gelikt, <b>upgedatet</b>, <b>downgeloadet</b></i> (ou <i>gedownloadet</i>) — formas variáveis e discutidas.<br><b>Gênero dos anglicismos:</b> geralmente pela palavra alemã equivalente: <i><b>das</b> Meeting</i> (das Treffen), <i><b>die</b> E-Mail</i> (die Post), <i><b>der</b> Computer</i> (der Rechner).<br><br><b>Falsos anglicismos</b> (não existem assim em inglês): <i>Handy</i> (celular), <i>Beamer</i> (projetor), <i>Oldtimer</i>, <i>Public Viewing</i> (telão público), <i>Homeoffice</i>.<br><br><b>Latinismos</b> (registro culto): <i>per se, de facto, ad hoc, in puncto, quasi, a priori, ex aequo, sine qua non</i>. Com moderação!<br><br><b>Purismo × uso:</b> instituições como o <i>Verein Deutsche Sprache</i> criticam o „Denglisch“, mas a língua viva o adota."
  },
  ex: [
    ["Das Problem ist ___ se nicht neu.", "per", ["per", "pro", "par"]],
    ["Es ist de ___ schlimmer geworden. (de fato)", "facto", ["facto", "fakt", "facta"]],
    ["Ich habe die App ___. (atualizei)", "upgedatet", ["upgedatet", "upgedated", "updatete"]],
    ["Ein „Handy“ ist ein ___. (falso anglicismo)", "Scheinanglizismus", ["Scheinanglizismus", "Anglizismus echt", "Latinismus"]],
    ["Der ___ projiziert die Folien. (projetor)", "Beamer", ["Beamer", "Handy", "Oldtimer"]],
    ["___ Stil: Weniger ist mehr. (em termos de)", "In puncto", ["In puncto", "Ad hoc", "Per se"]],
    ["Wir haben das ___ entschieden. (improvisado)", "ad hoc", ["ad hoc", "de facto", "a priori"]],
    ["Man sollte sie ___ einsetzen. (com moderação)", "sparsam", ["sparsam", "sparend", "spärlich zu"]],
    ["Das ist ___. (comum)", "üblich", ["üblich", "übel", "übrig"]],
    ["Das Problem ist ___ geworden. (grave)", "gravierend", ["gravierend", "graviert", "gravitär"]]
  ]
},
{
  id: 105, tit: "Erlebte Rede", pt: "Discurso indireto livre",
  dlg: [
    ["Dozentin", "Lesen Sie diesen Satz: „Sie stand am Fenster. Würde er heute anrufen? Sicher nicht. Er hatte es ja versprochen.“", "Leiam esta frase: „Ela estava à janela. Será que ele ligaria hoje? Claro que não. Ele tinha prometido, afinal.“"],
    ["Lukas", "Wer stellt die Frage „Würde er heute anrufen?“ — der Erzähler oder die Figur?", "Quem faz a pergunta „Será que ele ligaria hoje?“ — o narrador ou a personagem?"],
    ["Dozentin", "Beides zugleich. Das ist erlebte Rede.", "Os dois ao mesmo tempo. Isso é discurso indireto livre."],
    ["Lena", "Die Gedanken der Figur stehen in der dritten Person und im Präteritum.", "Os pensamentos da personagem estão na terceira pessoa e no Präteritum."],
    ["Dozentin", "Genau. Aber Ton und Wortwahl gehören der Figur: „Sicher nicht.“ „Ja.“", "Exatamente. Mas o tom e a escolha de palavras pertencem à personagem: „Claro que não.“ „Afinal.“"],
    ["Lukas", "Im inneren Monolog wäre es: „Ruft er heute an? Sicher nicht.“", "No monólogo interior seria: „Ele liga hoje? Claro que não.“"],
    ["Dozentin", "Richtig. Ich-Form und Präsens.", "Correto. Primeira pessoa e presente."],
    ["Lena", "Und welche Wirkung hat die erlebte Rede?", "E que efeito tem o discurso indireto livre?"],
    ["Dozentin", "Sie schafft Nähe. Der Leser schlüpft in den Kopf der Figur, ohne dass der Erzähler verschwindet.", "Ele cria proximidade. O leitor entra na cabeça da personagem, sem que o narrador desapareça."],
    ["Lukas", "Thomas Mann und Kafka benutzen das oft, oder?", "Thomas Mann e Kafka usam isso muito, não?"],
    ["Dozentin", "Meisterhaft sogar.", "Até de forma magistral."]
  ],
  voc: [
    ["die erlebte Rede", "o discurso indireto livre"],
    ["der innere Monolog", "o monólogo interior"],
    ["der Erzähler / die Erzählerin", "o narrador / a narradora"],
    ["die Figur", "a personagem"],
    ["die Wortwahl", "a escolha de palavras"],
    ["der Ton", "o tom"],
    ["die Nähe", "a proximidade"],
    ["schlüpfen in", "entrar em / vestir"],
    ["zugleich", "ao mesmo tempo"],
    ["die Ich-Form", "a primeira pessoa"],
    ["meisterhaft", "magistral"],
    ["die Erzählperspektive", "o ponto de vista narrativo"],
    ["der allwissende Erzähler", "o narrador onisciente"],
    ["verschwinden", "desaparecer"]
  ],
  gram: {
    pt: "<b>Quatro formas de reproduzir pensamentos</b><br>1) <b>Discurso direto</b>: <i>Sie dachte: „Ruft er heute an?“</i><br>2) <b>Discurso indireto</b>: <i>Sie fragte sich, ob er heute anrufen werde.</i> (Konjunktiv I)<br>3) <b>Discurso indireto livre (erlebte Rede)</b>: <i>Würde er heute anrufen? Sicher nicht.</i> — 3ª pessoa + Präteritum (ou <i>würde</i> para o futuro), <b>sem verbo introdutor</b>, com a sintaxe e as partículas da personagem (perguntas, exclamações, <i>ja, doch, sicher</i>).<br>4) <b>Monólogo interior</b>: <i>Ruft er heute an? Sicher nicht.</i> — 1ª pessoa + presente.<br><br><b>Como reconhecer:</b> perguntas retóricas, exclamações, partículas modais e advérbios dêiticos (<i>heute, morgen, hier</i>) dentro de uma narrativa no passado.<br><br><b>Para analisar:</b> <i>Die erlebte Rede <b>erzeugt</b> Nähe / <b>vermittelt</b> die Innensicht der Figur / <b>lässt</b> die Grenze zwischen Erzähler und Figur <b>verschwimmen</b>.</i>"
  },
  ex: [
    ["„Würde er anrufen? Sicher nicht.“ ist ___ Rede.", "erlebte", ["erlebte", "direkte", "indirekte"]],
    ["„Ruft er an? Sicher nicht.“ (Ich-Form) ist ein innerer ___.", "Monolog", ["Monolog", "Dialog", "Erzähler"]],
    ["Sie fragte sich, ob er anrufen ___. (KI)", "werde", ["werde", "wird", "würde werden"]],
    ["Die erlebte Rede schafft ___. (proximidade)", "Nähe", ["Nähe", "Nahe", "Ferne"]],
    ["Der Leser schlüpft ___ den Kopf der Figur.", "in", ["in", "an", "auf"]],
    ["Ton und ___ gehören der Figur. (escolha de palavras)", "Wortwahl", ["Wortwahl", "Wahlwort", "Wörter"]],
    ["Beides ___. (ao mesmo tempo)", "zugleich", ["zugleich", "gleich zu", "gleichfalls"]],
    ["Der ___ Erzähler weiß alles. (onisciente)", "allwissende", ["allwissende", "allwissend", "alleswissende"]],
    ["… ohne dass der Erzähler ___.", "verschwindet", ["verschwindet", "verschwinden", "schwindet ver"]],
    ["Kafka benutzt das ___. (magistralmente)", "meisterhaft", ["meisterhaft", "meisterlich haft", "meistens"]]
  ]
},
{
  id: 106, tit: "Wortspiele", pt: "Humor e trocadilhos",
  dlg: [
    ["Jonas", "Was ist orange und läuft durch den Wald? Eine Wanderine!", "O que é laranja e anda pela floresta? Uma „Wanderine“ (Mandarine + wandern)!"],
    ["Diego", "Haha, das verstehe ich: Mandarine plus wandern!", "Haha, essa eu entendo: Mandarine mais wandern (fazer trilha)!"],
    ["Jonas", "Und: Treffen sich zwei Jäger. Beide tot.", "E: dois caçadores se encontram. Os dois mortos."],
    ["Diego", "Wieso tot?", "Por que mortos?"],
    ["Jonas", "Weil „treffen“ auch „mit einem Schuss erwischen“ bedeutet!", "Porque „treffen“ também significa „acertar com um tiro“!"],
    ["Diego", "Ah, ein Doppelsinn! Der deutsche Humor ist ja doch nicht so trocken.", "Ah, um duplo sentido! O humor alemão afinal não é tão seco assim."],
    ["Jonas", "Gegen das Klischee! Kennst du Loriot?", "Contra o clichê! Você conhece o Loriot?"],
    ["Diego", "Nein. Wer ist das?", "Não. Quem é?"],
    ["Jonas", "Ein Komiker, der den Alltag mit Ironie zeigte. „Ein Leben ohne Mops ist möglich, aber sinnlos.“", "Um humorista que mostrava o cotidiano com ironia. „Uma vida sem pug é possível, mas sem sentido.“"],
    ["Diego", "Das muss ich mir merken. Und hoffentlich bringt mich das nicht aus dem Konzept!", "Isso eu tenho que guardar. E espero que não me tire do sério!"]
  ],
  voc: [
    ["das Wortspiel", "o trocadilho"],
    ["der Doppelsinn", "o duplo sentido"],
    ["der Witz", "a piada"],
    ["die Pointe", "o desfecho da piada"],
    ["trocken", "seco"],
    ["das Klischee", "o clichê"],
    ["der Komiker", "o humorista"],
    ["die Ironie", "a ironia"],
    ["der Alltag", "o cotidiano"],
    ["treffen", "encontrar / acertar (o alvo)"],
    ["der Jäger", "o caçador"],
    ["der Mops", "o pug"],
    ["sich etwas merken", "guardar algo na memória"],
    ["aus dem Konzept bringen", "desconcentrar / desestabilizar"],
    ["schlagfertig", "de resposta rápida / espirituoso"]
  ],
  gram: {
    pt: "<b>Mecanismos do humor verbal</b><br>• <b>Polissemia</b> (uma palavra, vários sentidos): <i>treffen</i> = encontrar / acertar; <i>Schloss</i> = castelo / fechadura; <i>Bank</i> = banco (assento) / banco (dinheiro); <i>Kater</i> = gato / ressaca<br>• <b>Mistura de palavras</b> (Kofferwort): <i>Mandarine + wandern = Wanderine</i>; <i>Denglisch = Deutsch + Englisch</i><br>• <b>Literalização</b> de expressões: tomar <i>Ich verstehe nur Bahnhof</i> ao pé da letra<br>• <b>Ironia</b>: dizer o contrário do que se pensa, muitas vezes com <i>ja</i> ou <i>natürlich</i>: <i>Na, das ist <b>ja</b> toll!</i> (quando algo deu errado)<br><br><b>Piadas tradicionais:</b> <i>Treffen sich zwei …</i> (Dois … se encontram), <i>Was ist … und …?</i>, <i>Fritzchen</i>-Witze (o Joãozinho alemão).<br><br><b>Para entender humor</b> é preciso cultura e muita língua — é um dos grandes marcadores do nível C2."
  },
  ex: [
    ["Ein Wort mit zwei Bedeutungen hat einen ___.", "Doppelsinn", ["Doppelsinn", "Zweisinn", "Unsinn"]],
    ["„Treffen“ kann auch „mit einem Schuss ___“ bedeuten.", "erwischen", ["erwischen", "wischen", "verpassen"]],
    ["Ein ___ macht Wortspiele. (humorista)", "Komiker", ["Komiker", "Komik", "Komödie"]],
    ["Der deutsche Humor ist nicht so ___. (seco)", "trocken", ["trocken", "trocknen", "nass"]],
    ["Das ist ein ___! (clichê)", "Klischee", ["Klischee", "Klische", "Kliché"]],
    ["Das muss ich mir ___. (guardar)", "merken", ["merken", "bemerken", "markieren"]],
    ["Das bringt mich aus dem ___.", "Konzept", ["Konzept", "Kontext", "Konzert"]],
    ["Ein Leben ohne Mops ist möglich, aber ___.", "sinnlos", ["sinnlos", "sinnvoll", "unsinnig los"]],
    ["Was ist das Lustige an einem Witz? Die ___.", "Pointe", ["Pointe", "Punkt", "Spitze"]],
    ["Sie antwortet immer sehr ___. (espirituosa)", "schlagfertig", ["schlagfertig", "fertig", "schlagkräftig"]]
  ]
},
{
  id: 107, tit: "Hiermit … / Ey, Alter!", pt: "Registros extremos",
  dlg: [
    ["Lena", "Schau mal diese zwei Nachrichten. Gleicher Inhalt, ganz anderer Stil.", "Olha essas duas mensagens. Mesmo conteúdo, estilo totalmente diferente."],
    ["Lena", "Erste: „Hiermit erlaube ich mir, Ihnen mitzuteilen, dass ich an der Sitzung nicht teilnehmen kann.“", "Primeira: „Por meio desta, tomo a liberdade de lhe comunicar que não poderei participar da sessão.“"],
    ["Lena", "Zweite: „Sorry, schaff's heut nicht. Bin raus.“", "Segunda: „Foi mal, não vou conseguir hoje. Tô fora.“"],
    ["Diego", "Die erste klingt wie aus dem 19. Jahrhundert!", "A primeira parece do século XIX!"],
    ["Lena", "Fast. In Rechtsschreiben ist das aber noch üblich.", "Quase. Mas em cartas jurídicas isso ainda é comum."],
    ["Diego", "Und dazwischen? Für eine Kollegin?", "E no meio-termo? Para uma colega?"],
    ["Lena", "„Liebe Frau Weber, leider kann ich heute nicht an der Sitzung teilnehmen. Viele Grüße“", "„Cara Sra. Weber, infelizmente não poderei participar da reunião hoje. Abraços“"],
    ["Diego", "Das heißt, ein guter Sprecher wechselt das Register je nach Situation.", "Ou seja, um bom falante troca de registro conforme a situação."],
    ["Lena", "Genau. Wer immer gleich spricht, wirkt entweder steif oder respektlos.", "Exatamente. Quem fala sempre do mesmo jeito parece ou rígido ou desrespeitoso."],
    ["Diego", "Dann beherrsche ich jetzt alle drei: förmlich, neutral und „Bin raus“!", "Então agora domino os três: formal, neutro e „Tô fora“!"]
  ],
  voc: [
    ["das Register", "o registro (de linguagem)"],
    ["förmlich / gehoben", "formal / elevado"],
    ["neutral / standardsprachlich", "neutro / padrão"],
    ["umgangssprachlich / salopp", "coloquial / informal"],
    ["vulgär", "vulgar"],
    ["sich erlauben, …", "tomar a liberdade de …"],
    ["mitteilen", "comunicar"],
    ["teilnehmen an", "participar de"],
    ["Bin raus.", "Tô fora. (coloquial)"],
    ["das Rechtsschreiben", "a carta jurídica"],
    ["wechseln", "trocar / mudar"],
    ["steif", "rígido / formal demais"],
    ["respektlos", "desrespeitoso"],
    ["beherrschen", "dominar (uma língua, uma técnica)"]
  ],
  gram: {
    pt: "<b>A escala de registros</b><br><b>Gehoben / förmlich</b>: <i>Hiermit erlaube ich mir, Ihnen mitzuteilen …</i> — Konjunktiv, Nominalstil, Funktionsverbgefüge, vocabulário latino.<br><b>Neutral</b>: <i>Leider kann ich heute nicht teilnehmen.</i><br><b>Umgangssprachlich</b>: <i>Ich schaff's heute nicht.</i> — elisões, partículas.<br><b>Salopp / jugendsprachlich</b>: <i>Bin raus. Sorry.</i> — sem sujeito, anglicismos.<br><br><b>Mesmo sentido, registros diferentes:</b><br><i>essen</i> (neutro) · <i>speisen</i> (formal) · <i>futtern</i> (coloquial) · <i>fressen</i> (animal / vulgar)<br><i>Geld</i> · <i>finanzielle Mittel</i> · <i>Kohle / Knete</i><br><i>sterben</i> · <i>entschlafen / verscheiden</i> (elevado) · <i>abkratzen</i> (vulgar)<br><i>Polizist</i> · <i>Polizeibeamter</i> · <i>Bulle</i> (pejorativo)<br><br><b>Dicionários</b> como o Duden marcam o registro: <i>gehoben, umgangssprachlich, salopp, derb</i>."
  },
  ex: [
    ["Hiermit ___ ich mir, Ihnen mitzuteilen … (tomo a liberdade)", "erlaube", ["erlaube", "glaube", "erlaubte mir"]],
    ["Ich kann an der Sitzung nicht ___. (participar)", "teilnehmen", ["teilnehmen", "nehmen teil", "mitnehmen"]],
    ["„Bin raus“ ist sehr ___. (informal)", "salopp", ["salopp", "gehoben", "förmlich"]],
    ["Ein guter Sprecher ___ das Register.", "wechselt", ["wechselt", "wechselte", "wächst"]],
    ["Wer immer gleich spricht, wirkt ___. (rígido)", "steif", ["steif", "stiff", "stief"]],
    ["„Speisen“ ist das ___ Wort für essen. (elevado)", "gehobene", ["gehobene", "gehoben", "hohe"]],
    ["„Kohle“ für Geld ist ___. (coloquial)", "umgangssprachlich", ["umgangssprachlich", "förmlich", "gehoben"]],
    ["Ich ___ drei Register. (domino)", "beherrsche", ["beherrsche", "herrsche", "beherberge"]],
    ["Ich möchte Ihnen ___, dass … (comunicar)", "mitteilen", ["mitteilen", "teilen mit", "austeilen"]],
    ["Das wirkt ___. (desrespeitoso)", "respektlos", ["respektlos", "respektvoll", "unrespekt"]]
  ]
},
{
  id: 108, tit: "Er hat aufgehört zu rauchen", pt: "O implícito: pressuposições",
  dlg: [
    ["Dozent", "Was sagt der Satz „Thomas hat aufgehört zu rauchen“ — ohne es direkt zu sagen?", "O que diz a frase „Thomas parou de fumar“ — sem dizer diretamente?"],
    ["Anna", "Dass Thomas früher geraucht hat.", "Que Thomas fumava antes."],
    ["Dozent", "Genau, das ist eine Präsupposition. Und „Selbst Anna hat die Prüfung bestanden“?", "Exatamente, isso é uma pressuposição. E „Até a Anna passou na prova“?"],
    ["Anna", "Hey! Das unterstellt, dass niemand es von mir erwartet hätte!", "Ei! Isso insinua que ninguém esperava isso de mim!"],
    ["Dozent", "Haha, so funktioniert Implikatur. Die Partikel „selbst“ trägt die Bewertung.", "Haha, é assim que funciona a implicatura. A partícula „selbst“ carrega a avaliação."],
    ["Lukas", "Und „Es ist kalt hier“ kann auch eine Bitte sein: Mach das Fenster zu!", "E „Está frio aqui“ também pode ser um pedido: feche a janela!"],
    ["Dozent", "Richtig. Ein indirekter Sprechakt. Das Gesagte und das Gemeinte sind verschieden.", "Correto. Um ato de fala indireto. O dito e o que se quis dizer são diferentes."],
    ["Anna", "Die Deutschen gelten aber als sehr direkt.", "Mas os alemães são considerados muito diretos."],
    ["Dozent", "Im Vergleich zu anderen Kulturen schon. Trotzdem lesen auch sie zwischen den Zeilen.", "Em comparação com outras culturas, sim. Mesmo assim, eles também leem nas entrelinhas."],
    ["Lukas", "Zum Beispiel in Arbeitszeugnissen!", "Por exemplo, nas cartas de referência de trabalho!"]
  ],
  voc: [
    ["die Präsupposition", "a pressuposição"],
    ["die Implikatur", "a implicatura"],
    ["unterstellen", "insinuar / atribuir"],
    ["andeuten", "dar a entender"],
    ["der Sprechakt", "o ato de fala"],
    ["das Gesagte / das Gemeinte", "o dito / o que se quis dizer"],
    ["zwischen den Zeilen lesen", "ler nas entrelinhas"],
    ["direkt / indirekt", "direto / indireto"],
    ["die Bewertung", "a avaliação"],
    ["erwarten", "esperar (expectativa)"],
    ["das Arbeitszeugnis", "a carta de referência de trabalho"],
    ["verschieden", "diferente"],
    ["selbst / sogar", "até mesmo"],
    ["aufhören zu", "parar de"]
  ],
  gram: {
    pt: "<b>O que não está escrito</b><br>• <b>Pressuposição</b>: informação dada como certa pela estrutura da frase: <i>Er hat <b>aufgehört</b> zu rauchen</i> → fumava antes. <i>Ich habe <b>wieder</b> verloren</i> → já tinha perdido. <i>Sein Bruder</i> → ele tem um irmão.<br>• <b>Implicatura</b>: inferência por contexto e partículas: <i><b>Selbst</b> Anna hat bestanden</i> → era improvável. <i>Er ist <b>ja</b> nett</i> (…mas). <i>Das Essen war <b>okay</b></i> → não foi bom.<br>• <b>Ato de fala indireto</b>: <i>Es ist kalt hier.</i> = pedido; <i>Kannst du das Salz reichen?</i> = pedido, não pergunta sobre capacidade.<br><br><b>Palavras-gatilho:</b> <i>aufhören, wieder, noch, schon, auch, selbst/sogar, nur, erst</i>.<br><hr class='gram-sep'><b>Cultura:</b> o <i>Arbeitszeugnis</i> alemão tem um código secreto: tudo soa positivo, mas <i>„Er bemühte sich, die Aufgaben zu erledigen“</i> significa que ele <b>não</b> conseguia! <i>„stets zu unserer vollsten Zufriedenheit“</i> = nota máxima."
  },
  ex: [
    ["„Er hat aufgehört zu rauchen“ setzt voraus, dass er früher ___ hat.", "geraucht", ["geraucht", "gerochen", "rauchen"]],
    ["„Selbst Anna hat bestanden“ ___, dass man es nicht erwartet hat. (insinua)", "unterstellt", ["unterstellt", "stellt unter", "vorstellt"]],
    ["Eine von der Satzstruktur vorausgesetzte Information ist eine ___.", "Präsupposition", ["Präsupposition", "Position", "Präposition"]],
    ["„Es ist kalt hier“ kann eine ___ sein. (pedido)", "Bitte", ["Bitte", "Bitten", "Biete"]],
    ["Das Gesagte und das ___ sind verschieden.", "Gemeinte", ["Gemeinte", "Meinung", "Gemeine"]],
    ["Man muss zwischen den ___ lesen.", "Zeilen", ["Zeilen", "Seiten", "Zeiten"]],
    ["Ein indirekter ___. (ato de fala)", "Sprechakt", ["Sprechakt", "Sprachakt", "Akt sprechen"]],
    ["Ich habe ___ verloren. (de novo — pressupõe antes)", "wieder", ["wieder", "wider", "weiter"]],
    ["„Zu unserer vollsten Zufriedenheit“ steht im ___.", "Arbeitszeugnis", ["Arbeitszeugnis", "Arbeitsvertrag", "Zeugenarbeit"]],
    ["Die Deutschen ___ als direkt. (são considerados)", "gelten", ["gelten", "halten", "gelingen"]]
  ]
},
{
  id: 109, tit: "Die meisten … ist / sind?", pt: "Concordâncias difíceis",
  dlg: [
    ["Lektorin", "In Ihrem Text steht: „Eine Gruppe von Studenten haben protestiert.“ Stimmt das?", "No seu texto está: „Um grupo de estudantes protestaram.“ Está certo?"],
    ["Diego", "Hm. Das Subjekt ist „eine Gruppe“, also Singular: „hat protestiert“.", "Hm. O sujeito é „um grupo“, então singular: „protestou“."],
    ["Lektorin", "Genau. Allerdings wird in der gesprochenen Sprache oft nach dem Sinn konjugiert.", "Exatamente. No entanto, na língua falada muitas vezes se conjuga pelo sentido."],
    ["Lena", "Und bei „Ich oder du — wer hat recht?“ Welches Verb nach „ich oder du“?", "E em „Eu ou você — quem tem razão?“ Que verbo depois de „eu ou você“?"],
    ["Lektorin", "Nach „oder“ richtet sich das Verb nach dem nächsten Subjekt: „Entweder ich oder du gehst.“", "Depois de „ou“, o verbo concorda com o sujeito mais próximo: „Ou eu ou você vai.“"],
    ["Diego", "Und „Mehr als die Hälfte der Teilnehmer“?", "E „Mais da metade dos participantes“?"],
    ["Lektorin", "Grammatisch „war“, aber „waren“ wird inzwischen auch akzeptiert.", "Gramaticalmente „era“ (singular), mas „eram“ hoje também é aceito."],
    ["Lena", "Und „Das Mädchen … sie“ oder „es“?", "E „Das Mädchen (a menina) … sie“ ou „es“?"],
    ["Lektorin", "Grammatisch „es“, doch bei größerem Abstand ist „sie“ üblich.", "Gramaticalmente „es“, mas com maior distância „sie“ é comum."],
    ["Diego", "Das Deutsche ist wirklich ein Feld voller Fallen!", "O alemão é realmente um campo cheio de armadilhas!"]
  ],
  voc: [
    ["die Kongruenz", "a concordância"],
    ["das Subjekt", "o sujeito"],
    ["konjugieren", "conjugar"],
    ["sich richten nach", "orientar-se por / concordar com"],
    ["die Hälfte", "a metade"],
    ["der Teilnehmer", "o participante"],
    ["die Gruppe", "o grupo"],
    ["der Abstand", "a distância"],
    ["akzeptieren", "aceitar"],
    ["die Falle", "a armadilha"],
    ["der Lektor / die Lektorin", "o revisor / a revisora (editora)"],
    ["nach dem Sinn", "pelo sentido"],
    ["die Mehrheit", "a maioria"],
    ["protestieren", "protestar"]
  ],
  gram: {
    pt: "<b>Casos difíceis de concordância</b><br>• <b>Substantivo coletivo no singular</b> (<i>Gruppe, Mehrheit, Hälfte, Reihe</i>) + genitivo/von plural: gramaticalmente <b>singular</b>: <i>Eine Gruppe von Studenten <b>hat</b> protestiert.</i> (o plural “pelo sentido” é frequente na fala e cada vez mais tolerado)<br>• <b>oder / entweder … oder / weder … noch</b>: o verbo concorda com o sujeito <b>mais próximo</b>: <i>Entweder ich oder du <b>gehst</b>.</i> · <i>Weder er noch seine Eltern <b>wussten</b> davon.</i><br>• <b>und</b>: sempre plural: <i>Er und ich <b>sind</b> …</i> (com <i>ich</i>: 1ª pessoa plural)<br>• <b>Nomes neutros para pessoas</b> (<i>das Mädchen, das Kind, das Mitglied</i>): o pronome gramatical é <i>es</i>, mas com distância usa-se o natural: <i>Das Mädchen … <b>sie</b></i>.<br>• <b>Quantidades com unidade</b>: <i>Zwei Kilo Äpfel <b>kosten</b> …</i> · <i>Ein Kilo Äpfel <b>kostet</b> …</i><br>• <b>Títulos e nomes de obras</b>: singular: <i>„Die Räuber“ <b>ist</b> ein Drama von Schiller.</i>"
  },
  ex: [
    ["Eine Gruppe von Studenten ___ protestiert. (norma)", "hat", ["hat", "haben", "habt"]],
    ["Entweder ich oder du ___.", "gehst", ["gehst", "gehe", "gehen"]],
    ["Weder er noch seine Eltern ___ davon. (sabiam)", "wussten", ["wussten", "wusste", "wisst"]],
    ["Er und ich ___ Freunde.", "sind", ["sind", "bin", "ist"]],
    ["Das Mädchen nahm ___ Tasche. (gramatical)", "seine", ["seine", "ihre", "sein"]],
    ["Ein Kilo Äpfel ___ zwei Euro.", "kostet", ["kostet", "kosten", "kostest"]],
    ["„Die Räuber“ ___ ein Drama von Schiller.", "ist", ["ist", "sind", "war sind"]],
    ["Das Verb richtet sich ___ dem Subjekt.", "nach", ["nach", "an", "mit"]],
    ["Mehr als die ___ der Teilnehmer war da.", "Hälfte", ["Hälfte", "Halbe", "Mitte"]],
    ["Das Deutsche ist voller ___. (armadilhas)", "Fallen", ["Fallen", "Falten", "Fälle"]]
  ]
},
{
  id: 110, tit: "Das oder dass?", pt: "Palavras que se confundem",
  dlg: [
    ["Lehrer", "Heute: die Klassiker der Rechtschreibfehler. Erstens: das oder dass?", "Hoje: os clássicos dos erros de ortografia. Primeiro: das ou dass?"],
    ["Lena", "„Das“ kann man durch „dieses“ oder „welches“ ersetzen. „Dass“ ist eine Konjunktion.", "„Das“ pode ser substituído por „dieses“ ou „welches“. „Dass“ é uma conjunção."],
    ["Lehrer", "Perfekt. Zweitens: seid oder seit?", "Perfeito. Segundo: seid ou seit?"],
    ["Diego", "„Seid“ ist das Verb: Ihr seid müde. „Seit“ ist zeitlich: seit gestern.", "„Seid“ é o verbo: vocês estão cansados. „Seit“ é temporal: desde ontem."],
    ["Lehrer", "Und wieder oder wider?", "E wieder ou wider?"],
    ["Lena", "„Wieder“ heißt noch einmal. „Wider“ heißt gegen, wie in „widersprechen“.", "„Wieder“ significa mais uma vez. „Wider“ significa contra, como em „widersprechen“ (contradizer)."],
    ["Lehrer", "Ausgezeichnet. Und scheinbar oder anscheinend?", "Excelente. E scheinbar ou anscheinend?"],
    ["Diego", "„Scheinbar“ bedeutet, es sieht nur so aus, ist aber nicht so. „Anscheinend“ heißt wahrscheinlich.", "„Scheinbar“ significa que só parece, mas não é. „Anscheinend“ quer dizer provavelmente."],
    ["Lehrer", "Selbst viele Muttersprachler verwechseln das!", "Até muitos falantes nativos confundem isso!"],
    ["Lena", "Und zum Schluss: „Ich weiß, dass das, was du sagst, stimmt.“", "E para terminar: „Sei que o que você diz está certo.“"]
  ],
  voc: [
    ["das / dass", "o, isso, que (pronome) / que (conjunção)"],
    ["seid / seit", "(vocês) são/estão / desde"],
    ["wieder / wider", "de novo / contra"],
    ["scheinbar / anscheinend", "aparentemente (só parece) / ao que tudo indica"],
    ["widersprechen", "contradizer"],
    ["der Widerstand", "a resistência"],
    ["das Wiedersehen", "o reencontro"],
    ["tot / tod-", "morto (adj.) / da morte (em compostos)"],
    ["der Tod", "a morte"],
    ["end- / ent-", "final / prefixo verbal"],
    ["verwechseln", "confundir"],
    ["der Muttersprachler", "o falante nativo"],
    ["die Rechtschreibung", "a ortografia"],
    ["ersetzen", "substituir"]
  ],
  gram: {
    pt: "<b>Pares que confundem até nativos</b><br>• <b>das</b> (artigo, pronome demonstrativo ou relativo — troque por <i>dieses/welches</i>) × <b>dass</b> (conjunção): <i>Ich weiß, <b>dass</b> <b>das</b> Buch gut ist.</i><br>• <b>seid</b> (verbo sein: <i>ihr seid</i>) × <b>seit</b> (desde)<br>• <b>wieder</b> (de novo: <i>Wiedersehen, wiederholen</i>) × <b>wider</b> (contra: <i>widersprechen, Widerstand, widerlich</i>)<br>• <b>scheinbar</b> (só na aparência — falso) × <b>anscheinend</b> (ao que parece — provável)<br>• <b>tot</b> (adjetivo: <i>totmüde</i>? não! → <i>todmüde</i>) × <b>Tod</b> (substantivo): compostos intensivos usam <b>tod</b>: <i>todmüde, todernst, todsicher</i>; ligados a morto: <i>Totschlag, totlachen</i><br>• <b>end</b> (fim: <i>endlich, Endung</i>) × <b>ent</b> (prefixo: <i>entdecken, entscheiden</i>)<br>• <b>Lid</b> (pálpebra) × <b>Lied</b> (canção) · <b>malen</b> (pintar) × <b>mahlen</b> (moer) · <b>Leere</b> (vazio) × <b>Lehre</b> (ensino)"
  },
  ex: [
    ["Ich weiß, ___ du recht hast.", "dass", ["dass", "das", "daß das"]],
    ["Das Buch, ___ ich lese, ist gut.", "das", ["das", "dass", "was"]],
    ["Ihr ___ müde.", "seid", ["seid", "seit", "seit ihr"]],
    ["___ gestern regnet es.", "Seit", ["Seit", "Seid", "Seitdem dass"]],
    ["Bis zum ___! (reencontro)", "Wiedersehen", ["Wiedersehen", "Widersehen", "Wiedersehn ver"]],
    ["Ich muss dir ___. (contradizer)", "widersprechen", ["widersprechen", "wiedersprechen", "sprechen wider"]],
    ["Er ist ___ krank — er hat Fieber. (ao que tudo indica)", "anscheinend", ["anscheinend", "scheinbar", "scheinlich"]],
    ["Er ist nur ___ ruhig; innerlich kocht er. (só na aparência)", "scheinbar", ["scheinbar", "anscheinend", "scheinend"]],
    ["Ich bin ___. (morto de cansado)", "todmüde", ["todmüde", "totmüde", "tödlichmüde"]],
    ["Viele Muttersprachler ___ das. (confundem)", "verwechseln", ["verwechseln", "wechseln", "verwickeln"]]
  ]
}
);
