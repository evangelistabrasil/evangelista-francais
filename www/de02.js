// Evans Languages — Alemão, conteúdo original, lições 11–20 (A1)
// Made by Evangelista PS
window.LICOES_DE = window.LICOES_DE || [];
window.LICOES_DE.push(
{
  id: 11, tit: "Im Café", pt: "No café (möchten e acusativo)",
  dlg: [
    ["Kellner", "Guten Tag! Was möchten Sie?", "Boa tarde! O que o senhor deseja?"],
    ["Diego", "Ich möchte einen Kaffee, bitte.", "Eu queria um café, por favor."],
    ["Kellner", "Mit Milch und Zucker?", "Com leite e açúcar?"],
    ["Diego", "Nur mit Milch, bitte. Und ein Stück Apfelkuchen.", "Só com leite, por favor. E um pedaço de torta de maçã."],
    ["Kellner", "Mit Sahne?", "Com chantili?"],
    ["Diego", "Ja, gern! Und für meine Freundin ein Wasser.", "Sim, com prazer! E para a minha amiga uma água."],
    ["Lena", "Und einen Tee, bitte. Haben Sie Pfefferminztee?", "E um chá, por favor. O senhor tem chá de hortelã?"],
    ["Kellner", "Natürlich. Kommt sofort.", "Claro. Já vem."],
    ["Diego", "Entschuldigung, wir möchten bitte zahlen.", "Com licença, gostaríamos de pagar, por favor."],
    ["Kellner", "Zusammen oder getrennt?", "Junto ou separado?"],
    ["Diego", "Zusammen, bitte. Das macht…?", "Junto, por favor. Quanto dá…?"],
    ["Kellner", "Elf Euro achtzig.", "Onze euros e oitenta."],
    ["Diego", "Zwölf Euro. Stimmt so!", "Doze euros. Pode ficar com o troco!"]
  ],
  voc: [
    ["das Café", "o café (lugar)"],
    ["der Kaffee", "o café (bebida)"],
    ["der Tee", "o chá"],
    ["das Wasser", "a água"],
    ["die Milch", "o leite"],
    ["der Zucker", "o açúcar"],
    ["der Kuchen", "o bolo / a torta"],
    ["die Sahne", "o creme / o chantili"],
    ["das Stück", "o pedaço"],
    ["ich möchte", "eu gostaria / eu queria"],
    ["der Kellner / die Kellnerin", "o garçom / a garçonete"],
    ["zahlen", "pagar"],
    ["zusammen / getrennt", "junto / separado"],
    ["Das macht …", "Dá … (o total é …)"],
    ["Stimmt so!", "Pode ficar com o troco!"],
    ["natürlich", "claro / naturalmente"],
    ["sofort", "imediatamente"]
  ],
  gram: {
    pt: "<b>möchten (gostaria)</b><br><i>ich <b>möchte</b> · du <b>möchtest</b> · er/sie <b>möchte</b> · wir <b>möchten</b> · ihr <b>möchtet</b> · sie/Sie <b>möchten</b></i> — a forma educada de pedir.<br><br><b>O acusativo (objeto direto)</b><br>O que você pede, compra ou tem fica no acusativo. <b>Só o masculino muda:</b><br><i>der → <b>den</b> · ein → <b>einen</b> · kein → <b>keinen</b></i><br><i>Ich möchte <b>einen</b> Kaffee</i> (der Kaffee) · <i>eine Cola</i> (die) · <i>ein Wasser</i> (das).<br><br><b>Pedir com um infinitivo:</b> <i>Wir möchten <b>zahlen</b>.</i> — o segundo verbo vai para o fim.<hr class='gram-sep'><b>Cultura:</b> o <i>Kaffee und Kuchen</i> da tarde (por volta das 15–16h) é uma tradição alemã, sobretudo aos domingos. Na hora de pagar, o garçom vem à mesa e pergunta <i>zusammen oder getrennt?</i>: é normal cada um pagar o seu. A gorjeta (<i>Trinkgeld</i>) costuma ser de 5–10%, arredondando o valor."
  },
  ex: [
    ["Ich möchte ___ Kaffee. (um)", "einen", ["einen", "ein", "eine"]],
    ["Ich möchte ___ Wasser. (uma)", "ein", ["ein", "einen", "eine"]],
    ["___ Sie Pfefferminztee? (tem)", "Haben", ["Haben", "Hat", "Habt"]],
    ["Was ___ du? (gostaria)", "möchtest", ["möchtest", "möchte", "möchtet"]],
    ["Wir möchten bitte ___. (pagar)", "zahlen", ["zahlen", "zählen", "machen"]],
    ["Zusammen oder ___?", "getrennt", ["getrennt", "allein", "zwei"]],
    ["Ein ___ Apfelkuchen. (pedaço)", "Stück", ["Stück", "Glas", "Tasse"]],
    ["Kaffee mit Milch und ___. (açúcar)", "Zucker", ["Zucker", "Sahne", "Salz"]],
    ["Zwölf Euro. ___ so!", "Stimmt", ["Stimmt", "Macht", "Danke"]],
    ["Ich habe ___ Hunger. (nenhuma)", "keinen", ["keinen", "kein", "keine"]]
  ]
},
{
  id: 12, tit: "Auf dem Markt", pt: "Na feira: compras e plural",
  dlg: [
    ["Verkäuferin", "Guten Morgen! Was darf es sein?", "Bom dia! O que vai ser?"],
    ["Anna", "Ich hätte gern ein Kilo Tomaten.", "Eu queria um quilo de tomates."],
    ["Verkäuferin", "Gern. Sonst noch etwas?", "Claro. Mais alguma coisa?"],
    ["Anna", "Was kosten die Äpfel?", "Quanto custam as maçãs?"],
    ["Verkäuferin", "Zwei Euro fünfzig das Kilo. Sie sind ganz frisch.", "Dois euros e cinquenta o quilo. Estão bem fresquinhas."],
    ["Anna", "Dann nehme ich ein halbes Kilo. Und sechs Eier, bitte.", "Então levo meio quilo. E seis ovos, por favor."],
    ["Verkäuferin", "Möchten Sie auch Erdbeeren? Die sind heute im Angebot.", "A senhora quer morangos também? Estão em promoção hoje."],
    ["Anna", "Oh ja, eine Schale, bitte. Das ist alles.", "Ah, sim, uma caixinha, por favor. É tudo."],
    ["Verkäuferin", "Das macht zusammen acht Euro zehn.", "Dá oito euros e dez no total."],
    ["Anna", "Kann ich mit Karte zahlen?", "Posso pagar com cartão?"],
    ["Verkäuferin", "Leider nein, nur bar.", "Infelizmente não, só em dinheiro."]
  ],
  voc: [
    ["der Markt", "a feira / o mercado"],
    ["die Tomate / die Tomaten", "o tomate / os tomates"],
    ["der Apfel / die Äpfel", "a maçã / as maçãs"],
    ["die Banane", "a banana"],
    ["die Erdbeere", "o morango"],
    ["die Kartoffel", "a batata"],
    ["das Ei / die Eier", "o ovo / os ovos"],
    ["der Käse", "o queijo"],
    ["das Brot", "o pão"],
    ["das Kilo / das Gramm", "o quilo / o grama"],
    ["Was kostet …? / Was kosten …?", "Quanto custa …? / Quanto custam …?"],
    ["Ich hätte gern …", "Eu queria …"],
    ["Sonst noch etwas?", "Mais alguma coisa?"],
    ["nehmen", "pegar / levar"],
    ["frisch", "fresco"],
    ["im Angebot", "em promoção"],
    ["bar / mit Karte", "em dinheiro / com cartão"],
    ["leider", "infelizmente"]
  ],
  gram: {
    pt: "<b>O plural em alemão</b><br>O artigo plural é sempre <b>die</b>, mas a terminação varia. Aprenda com a palavra:<br><i>-e: der Tag → die Tag<b>e</b></i> · <i>-(e)n: die Tomate → die Tomate<b>n</b></i> · <i>-er + trema: das Buch → die B<b>ü</b>ch<b>er</b></i> · <i>trema: der Apfel → die <b>Ä</b>pfel</i> · <i>-s (palavras estrangeiras): das Auto → die Auto<b>s</b></i>.<br>No plural, <i>ein</i> desaparece: <i>ein Ei → Eier</i>.<br><br><b>nehmen (pegar, levar):</b> <i>ich nehme · du <b>nimmst</b> · er <b>nimmt</b></i><br><br><b>Quantidades sem preposição:</b> <i>ein Kilo Tomaten</i> (sem “de”!), <i>eine Flasche Wasser</i>, <i>ein Stück Käse</i>.<hr class='gram-sep'><b>Pronúncia:</b> <b>ä</b> soa como “é” aberto: <i>Äpfel</i> = “épfel”. <b>pf</b> pronuncia-se as duas letras juntas: “pf”.<br><br><b>Cultura:</b> na Alemanha, muitos lugares ainda só aceitam dinheiro (<i>nur bar</i>), principalmente feiras, padarias e restaurantes pequenos."
  },
  ex: [
    ["Ich hätte ___ ein Kilo Tomaten.", "gern", ["gern", "lieber", "möchte"]],
    ["Was ___ die Äpfel? (custam)", "kosten", ["kosten", "kostet", "macht"]],
    ["Was ___ der Käse? (custa)", "kostet", ["kostet", "kosten", "kostest"]],
    ["der Apfel → die ___", "Äpfel", ["Äpfel", "Apfeln", "Apfels"]],
    ["das Ei → die ___", "Eier", ["Eier", "Eis", "Eien"]],
    ["das Buch → die ___", "Bücher", ["Bücher", "Buchen", "Buchs"]],
    ["Ich ___ ein halbes Kilo. (levo)", "nehme", ["nehme", "nimmst", "nimmt"]],
    ["Er ___ die Erdbeeren. (leva)", "nimmt", ["nimmt", "nehmt", "nimmst"]],
    ["Sonst noch ___?", "etwas", ["etwas", "alles", "was"]],
    ["Nur ___, keine Karte. (dinheiro)", "bar", ["bar", "Geld", "Euro"]]
  ]
},
{
  id: 13, tit: "In der Stadt", pt: "Na cidade: lugares e direções",
  dlg: [
    ["Diego", "Entschuldigung, wo ist die Post?", "Com licença, onde fica o correio?"],
    ["Passantin", "Die Post? Gehen Sie hier geradeaus.", "O correio? Siga reto aqui."],
    ["Passantin", "Dann die zweite Straße links.", "Depois a segunda rua à esquerda."],
    ["Diego", "Ist das weit?", "É longe?"],
    ["Passantin", "Nein, nur fünf Minuten zu Fuß. Die Post ist neben der Bank.", "Não, só cinco minutos a pé. O correio fica ao lado do banco."],
    ["Diego", "Und gibt es hier auch eine Apotheke?", "E tem também uma farmácia aqui?"],
    ["Passantin", "Ja, gegenüber vom Bahnhof, an der Ecke.", "Sim, em frente à estação, na esquina."],
    ["Diego", "Und das Museum?", "E o museu?"],
    ["Passantin", "Das ist am Marktplatz, hinter der Kirche.", "Fica na praça do mercado, atrás da igreja."],
    ["Diego", "Vielen Dank für Ihre Hilfe!", "Muito obrigado pela sua ajuda!"],
    ["Passantin", "Gern geschehen!", "Não há de quê!"]
  ],
  voc: [
    ["die Stadt", "a cidade"],
    ["die Post", "o correio"],
    ["die Bank", "o banco"],
    ["die Apotheke", "a farmácia"],
    ["der Bahnhof", "a estação de trem"],
    ["das Museum", "o museu"],
    ["die Kirche", "a igreja"],
    ["der Marktplatz", "a praça do mercado"],
    ["das Rathaus", "a prefeitura"],
    ["geradeaus", "reto / em frente"],
    ["links / rechts", "à esquerda / à direita"],
    ["neben", "ao lado de"],
    ["hinter / vor", "atrás de / em frente de"],
    ["gegenüber", "em frente (do outro lado)"],
    ["die Ecke", "a esquina"],
    ["weit / nah", "longe / perto"],
    ["zu Fuß", "a pé"],
    ["Gern geschehen!", "Não há de quê!"]
  ],
  gram: {
    pt: "<b>Onde? → dativo</b><br>Depois de preposições de lugar que respondem a <i>Wo?</i>, o artigo vai para o <b>dativo</b>:<br><i>der → <b>dem</b> · die → <b>der</b> · das → <b>dem</b> · plural → <b>den</b></i><br><i>neben <b>der</b> Bank · hinter <b>der</b> Kirche · vor <b>dem</b> Museum</i><br><b>Contrações:</b> <i>an + dem = <b>am</b></i> (am Marktplatz) · <i>in + dem = <b>im</b></i> (im Park) · <i>von + dem = <b>vom</b></i> (gegenüber vom Bahnhof).<br><br><b>Imperativo formal (Sie):</b> verbo + Sie: <i><b>Gehen Sie</b> geradeaus!</i> · <i><b>Nehmen Sie</b> die zweite Straße.</i><br><br><b>es gibt</b> = há / existe (+ acusativo): <i>Gibt es hier <b>eine</b> Apotheke?</i> · <i>Es gibt <b>einen</b> Park.</i><hr class='gram-sep'><b>Cultura:</b> quase toda cidade alemã tem um <i>Marktplatz</i> com o <i>Rathaus</i> (prefeitura) e a igreja no centro histórico, a <i>Altstadt</i>. A <i>Apotheke</i> se reconhece pelo grande <b>A</b> vermelho."
  },
  ex: [
    ["Die Post ist neben ___ Bank.", "der", ["der", "die", "dem"]],
    ["Das Café ist vor ___ Museum.", "dem", ["dem", "der", "das"]],
    ["Das ist ___ Marktplatz. (an + dem)", "am", ["am", "im", "an"]],
    ["___ Sie geradeaus! (siga)", "Gehen", ["Gehen", "Geht", "Gehst"]],
    ["Gibt es hier ___ Apotheke?", "eine", ["eine", "ein", "einen"]],
    ["Die Post ist nicht weit, nur fünf Minuten zu ___.", "Fuß", ["Fuß", "Bus", "Hand"]],
    ["Die zweite Straße ___. (à esquerda)", "links", ["links", "rechts", "geradeaus"]],
    ["Die Apotheke ist an der ___. (esquina)", "Ecke", ["Ecke", "Kirche", "Straße"]],
    ["Vielen Dank! — Gern ___!", "geschehen", ["geschehen", "bitte", "danke"]],
    ["Das Museum ist ___ der Kirche. (atrás)", "hinter", ["hinter", "vor", "neben"]]
  ]
},
{
  id: 14, tit: "Mit dem Bus oder mit dem Rad?", pt: "Os transportes",
  dlg: [
    ["Lena", "Wie fährst du zur Uni?", "Como você vai para a faculdade?"],
    ["Jonas", "Meistens mit dem Fahrrad. Und du?", "Na maioria das vezes de bicicleta. E você?"],
    ["Lena", "Ich fahre mit der U-Bahn. Sie ist schnell.", "Vou de metrô. Ele é rápido."],
    ["Jonas", "Und am Wochenende?", "E no fim de semana?"],
    ["Lena", "Am Wochenende fahre ich mit dem Zug zu meinen Eltern nach Hamburg.", "No fim de semana vou de trem para a casa dos meus pais em Hamburgo."],
    ["Jonas", "Hast du kein Auto?", "Você não tem carro?"],
    ["Lena", "Nein, in Berlin brauche ich kein Auto.", "Não, em Berlim não preciso de carro."],
    ["Jonas", "Stimmt. Und das Ticket ist günstig.", "É verdade. E a passagem é barata."],
    ["Lena", "Ja, ich habe das Deutschlandticket. Damit fahre ich überall.", "Sim, tenho o Deutschlandticket. Com ele ando por todo lugar."],
    ["Jonas", "Ich gehe auch oft zu Fuß. Das ist gesund!", "Eu também ando muito a pé. É saudável!"]
  ],
  voc: [
    ["fahren", "ir (de veículo) / dirigir"],
    ["gehen", "ir (a pé) / andar"],
    ["das Auto", "o carro"],
    ["das Fahrrad / das Rad", "a bicicleta"],
    ["der Zug", "o trem"],
    ["die U-Bahn", "o metrô"],
    ["die S-Bahn", "o trem urbano"],
    ["die Straßenbahn", "o bonde"],
    ["das Flugzeug", "o avião"],
    ["das Ticket / die Fahrkarte", "a passagem / o bilhete"],
    ["schnell / langsam", "rápido / devagar"],
    ["günstig", "barato / em conta"],
    ["brauchen", "precisar de"],
    ["meistens", "na maioria das vezes"],
    ["das Wochenende", "o fim de semana"],
    ["nach Hamburg", "para Hamburgo (cidade/país)"],
    ["zu meinen Eltern", "para a casa dos meus pais"],
    ["die Uni", "a faculdade / universidade"]
  ],
  gram: {
    pt: "<b>mit + dativo</b><br><i>mit <b>dem</b> Bus / Zug / Auto / Fahrrad</i> (masc. e neutro) · <i>mit <b>der</b> U-Bahn / Straßenbahn</i> (fem.). Mas: <i><b>zu Fuß</b> gehen</i> (a pé).<br><br><b>fahren × gehen</b><br><i>fahren</i> = ir com um veículo (<i>Ich fahre mit dem Bus</i>) · <i>gehen</i> = ir a pé (<i>Ich gehe zur Arbeit</i>).<br><i>fahren: ich fahre · du <b>fährst</b> · er <b>fährt</b></i><br><br><b>Para onde?</b><br><i><b>nach</b></i> + cidade ou país sem artigo: <i>nach Hamburg, nach Brasilien</i> · <i><b>zu</b></i> + pessoas e lugares: <i>zu meinen Eltern, <b>zum</b> Bahnhof</i> (zu + dem), <i><b>zur</b> Uni</i> (zu + der) · <b>nach Hause</b> = para casa.<hr class='gram-sep'><b>Cultura:</b> o <i>Deutschlandticket</i> é um passe mensal que vale para todo o transporte público regional da Alemanha. Em muitas cidades, as ciclovias são enormes: andar de bicicleta é um jeito normal de ir ao trabalho."
  },
  ex: [
    ["Ich fahre mit ___ Bus.", "dem", ["dem", "der", "den"]],
    ["Ich fahre mit ___ U-Bahn.", "der", ["der", "dem", "die"]],
    ["Du ___ mit dem Auto. (vai)", "fährst", ["fährst", "fahrst", "fährt"]],
    ["Ich ___ zu Fuß. (vou a pé)", "gehe", ["gehe", "fahre", "laufe zu"]],
    ["Wir fahren ___ Hamburg.", "nach", ["nach", "zu", "in"]],
    ["Ich fahre ___ meinen Eltern.", "zu", ["zu", "nach", "bei"]],
    ["Wie kommst du ___ Uni? (zu + der)", "zur", ["zur", "zum", "nach"]],
    ["Ich gehe ___ Hause. (para casa)", "nach", ["nach", "zu", "in"]],
    ["In Berlin ___ ich kein Auto. (preciso)", "brauche", ["brauche", "habe", "fahre"]],
    ["Der Zug ist ___, das Rad ist langsam.", "schnell", ["schnell", "günstig", "teuer"]]
  ]
},
{
  id: 15, tit: "Wie ist das Wetter?", pt: "O tempo e as estações",
  dlg: [
    ["Anna", "Wie ist das Wetter heute in Berlin?", "Como está o tempo hoje em Berlim?"],
    ["Lukas", "Schrecklich! Es regnet und es ist kalt.", "Horrível! Está chovendo e está frio."],
    ["Anna", "Wie viel Grad sind es?", "Quantos graus está fazendo?"],
    ["Lukas", "Nur drei Grad. Und morgen soll es schneien.", "Só três graus. E amanhã dizem que vai nevar."],
    ["Anna", "Hier in München scheint die Sonne. Aber es ist windig.", "Aqui em Munique faz sol. Mas está ventando."],
    ["Lukas", "Ich vermisse den Sommer!", "Sinto falta do verão!"],
    ["Anna", "Ich nicht. Ich liebe den Winter. Im Dezember gibt es Weihnachtsmärkte.", "Eu não. Eu amo o inverno. Em dezembro há mercados de Natal."],
    ["Lukas", "Das stimmt. Glühwein ist super bei Kälte.", "É verdade. Vinho quente é ótimo no frio."],
    ["Anna", "Und im Frühling ist alles grün und bunt.", "E na primavera tudo fica verde e colorido."],
    ["Lukas", "Meine Lieblingsjahreszeit ist aber der Herbst. Die Blätter sind so schön!", "Mas minha estação favorita é o outono. As folhas são tão bonitas!"],
    ["Anna", "Da hast du recht. Im Oktober ist der Park wunderschön.", "Nisso você tem razão. Em outubro o parque fica lindo."]
  ],
  voc: [
    ["das Wetter", "o tempo (clima)"],
    ["Es regnet.", "Está chovendo."],
    ["Es schneit.", "Está nevando."],
    ["Die Sonne scheint.", "Faz sol."],
    ["Es ist kalt / warm / heiß.", "Está frio / quente / muito quente."],
    ["windig / bewölkt", "ventando / nublado"],
    ["der Grad", "o grau"],
    ["die Jahreszeit", "a estação do ano"],
    ["der Frühling", "a primavera"],
    ["der Sommer", "o verão"],
    ["der Herbst", "o outono"],
    ["der Winter", "o inverno"],
    ["Januar, Februar, März …", "janeiro, fevereiro, março …"],
    ["im Dezember", "em dezembro"],
    ["schrecklich", "horrível"],
    ["vermissen", "sentir falta de"],
    ["bunt", "colorido"]
  ],
  gram: {
    pt: "<b>O “es” impessoal</b><br>Para o tempo, o alemão sempre usa <b>es</b> como sujeito: <i><b>Es</b> regnet. <b>Es</b> schneit. <b>Es</b> ist kalt.</i> Nunca se omite o sujeito como no português (“chove”).<br><br><b>Estações e meses: im</b><br><i><b>im</b> Sommer, <b>im</b> Winter, <b>im</b> Januar, <b>im</b> Dezember</i> (in + dem). Todos são masculinos: <i>der Frühling, der Mai</i>.<br><br><b>Dias: am</b> → <i><b>am</b> Montag, <b>am</b> Wochenende</i>.<br><br><b>sollen para previsões:</b> <i>Morgen <b>soll</b> es schneien.</i> = Dizem que amanhã vai nevar.<hr class='gram-sep'><b>Meses:</b> Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember. Dica: <i>Juni</i> e <i>Juli</i> se confundem ao telefone, por isso muitos dizem <i>Juno</i> e <i>Julei</i>.<br><br><b>Cultura:</b> os <i>Weihnachtsmärkte</i> (mercados de Natal) abrem no fim de novembro em quase todas as cidades, com <i>Glühwein</i> (vinho quente com especiarias) e doces como o <i>Lebkuchen</i>."
  },
  ex: [
    ["___ regnet. (está chovendo)", "Es", ["Es", "Er", "Das"]],
    ["Die Sonne ___. (brilha)", "scheint", ["scheint", "regnet", "ist"]],
    ["Im Winter ___ es oft. (neva)", "schneit", ["schneit", "scheint", "regnet"]],
    ["___ Sommer ist es heiß.", "Im", ["Im", "Am", "In"]],
    ["___ Montag habe ich Deutsch.", "Am", ["Am", "Im", "Um"]],
    ["Wie viel ___ sind es? (graus)", "Grad", ["Grad", "Grade", "Uhr"]],
    ["Morgen ___ es schneien. (dizem que vai)", "soll", ["soll", "muss", "will"]],
    ["Ich ___ den Sommer. (sinto falta)", "vermisse", ["vermisse", "liebe nicht", "habe"]],
    ["Meine Lieblingsjahreszeit ist ___ Herbst.", "der", ["der", "die", "das"]],
    ["Es ist nicht warm, es ist ___.", "kalt", ["kalt", "heiß", "windig"]]
  ]
},
{
  id: 16, tit: "Kannst du schwimmen?", pt: "Lazer e o verbo können",
  dlg: [
    ["Jonas", "Was machst du am Samstag?", "O que você vai fazer no sábado?"],
    ["Diego", "Noch nichts. Hast du eine Idee?", "Nada ainda. Tem alguma ideia?"],
    ["Jonas", "Wir können zum See fahren und schwimmen.", "A gente pode ir até o lago e nadar."],
    ["Diego", "Gute Idee! Aber ich kann nicht so gut schwimmen.", "Boa ideia! Mas não sei nadar muito bem."],
    ["Jonas", "Kein Problem. Wir können auch Volleyball spielen.", "Sem problema. A gente também pode jogar vôlei."],
    ["Diego", "Das kann ich! In Brasilien spiele ich oft Beachvolleyball.", "Isso eu sei! No Brasil jogo vôlei de praia com frequência."],
    ["Jonas", "Super. Kann Lena auch mitkommen?", "Ótimo. A Lena pode vir também?"],
    ["Diego", "Sie kann leider nicht. Sie muss arbeiten.", "Infelizmente ela não pode. Ela tem que trabalhar."],
    ["Jonas", "Schade. Dann treffen wir uns um zehn am Bahnhof?", "Que pena. Então a gente se encontra às dez na estação?"],
    ["Diego", "Abgemacht! Ich bringe Obst und Getränke mit.", "Combinado! Eu levo fruta e bebidas."]
  ],
  voc: [
    ["können", "poder / saber (fazer)"],
    ["müssen", "ter que / precisar"],
    ["der See", "o lago"],
    ["das Meer", "o mar"],
    ["schwimmen", "nadar"],
    ["wandern", "fazer trilha / caminhar"],
    ["Fahrrad fahren", "andar de bicicleta"],
    ["ins Kino gehen", "ir ao cinema"],
    ["Freunde treffen", "encontrar amigos"],
    ["mitkommen", "vir junto"],
    ["mitbringen", "trazer / levar junto"],
    ["die Idee", "a ideia"],
    ["Schade!", "Que pena!"],
    ["Abgemacht!", "Combinado!"],
    ["das Obst", "as frutas"],
    ["das Getränk", "a bebida"],
    ["noch nichts", "nada ainda"]
  ],
  gram: {
    pt: "<b>Verbos modais: können e müssen</b><br><i>können: ich <b>kann</b> · du <b>kannst</b> · er <b>kann</b> · wir <b>können</b> · ihr <b>könnt</b> · sie <b>können</b></i><br><i>müssen: ich <b>muss</b> · du <b>musst</b> · er <b>muss</b> · wir <b>müssen</b> · ihr <b>müsst</b> · sie <b>müssen</b></i><br>Atenção: <b>ich</b> e <b>er</b> não têm terminação (<i>ich kann, er kann</i>).<br><br><b>A “moldura” da frase (Satzklammer)</b><br>O modal fica em 2º lugar e o outro verbo vai <b>no infinitivo, no fim</b>: <i>Wir <b>können</b> zum See <b>fahren</b>.</i> · <i>Sie <b>muss</b> heute <b>arbeiten</b>.</i><br><br><b>können = poder e saber:</b> <i>Ich kann schwimmen</i> = sei nadar. <i>Kannst du kommen?</i> = você pode vir?<br><br><b>Verbo separável com modal:</b> fica junto, no fim: <i>Kann Lena <b>mitkommen</b>?</i><hr class='gram-sep'><b>Cultura:</b> no verão, os alemães adoram nadar em lagos (<i>Badeseen</i>). <i>Wandern</i> (fazer trilhas) é um dos passatempos mais populares do país."
  },
  ex: [
    ["Ich ___ gut schwimmen. (sei)", "kann", ["kann", "kanne", "können"]],
    ["___ du Volleyball spielen? (sabe)", "Kannst", ["Kannst", "Kann", "Könnt"]],
    ["Sie ___ heute arbeiten. (tem que)", "muss", ["muss", "müsst", "musst"]],
    ["Wir können zum See ___. (ir)", "fahren", ["fahren", "fahre", "fährt"]],
    ["Kann Lena auch ___? (vir junto)", "mitkommen", ["mitkommen", "kommt mit", "kommen mit"]],
    ["Ihr ___ morgen kommen. (podem)", "könnt", ["könnt", "können", "kannst"]],
    ["Lena kann nicht? ___!", "Schade", ["Schade", "Abgemacht", "Super"]],
    ["Ich bringe Obst ___. (trago junto)", "mit", ["mit", "an", "auf"]],
    ["Wir treffen uns um zehn. — ___!", "Abgemacht", ["Abgemacht", "Schade", "Leider"]],
    ["Du ___ das nicht machen. (não precisa)", "musst", ["musst", "muss", "müssen"]]
  ]
},
{
  id: 17, tit: "Die Kleidung", pt: "Roupas e preços",
  dlg: [
    ["Verkäufer", "Kann ich Ihnen helfen?", "Posso ajudar a senhora?"],
    ["Lena", "Ja, ich suche eine Jacke für den Winter.", "Sim, estou procurando uma jaqueta para o inverno."],
    ["Verkäufer", "Welche Größe haben Sie?", "Qual é o seu tamanho?"],
    ["Lena", "Größe 38. Haben Sie diese Jacke in Schwarz?", "Tamanho 38. O senhor tem esta jaqueta em preto?"],
    ["Verkäufer", "Ja, hier bitte. Die Umkleidekabine ist dort hinten.", "Sim, aqui está. O provador fica lá no fundo."],
    ["Lena", "Hmm, sie ist zu klein. Haben Sie sie eine Nummer größer?", "Hmm, está pequena demais. O senhor tem um número maior?"],
    ["Verkäufer", "Moment… Hier, Größe 40. Passt sie?", "Um momento… Aqui, tamanho 40. Serve?"],
    ["Lena", "Ja, sie passt perfekt! Was kostet sie?", "Sim, serve perfeitamente! Quanto custa?"],
    ["Verkäufer", "Neunundachtzig Euro. Heute gibt es zwanzig Prozent Rabatt.", "Oitenta e nove euros. Hoje tem vinte por cento de desconto."],
    ["Lena", "Super! Dann nehme ich sie.", "Ótimo! Então vou levá-la."]
  ],
  voc: [
    ["die Kleidung", "a roupa (em geral)"],
    ["die Jacke", "a jaqueta"],
    ["der Mantel", "o casaco"],
    ["die Hose", "a calça"],
    ["das Hemd", "a camisa"],
    ["das T-Shirt", "a camiseta"],
    ["der Pullover", "o suéter / a blusa de frio"],
    ["das Kleid", "o vestido"],
    ["der Rock", "a saia"],
    ["die Schuhe", "os sapatos"],
    ["die Größe", "o tamanho"],
    ["passen", "servir (tamanho)"],
    ["suchen", "procurar"],
    ["helfen", "ajudar"],
    ["zu klein / zu groß", "pequeno / grande demais"],
    ["der Rabatt", "o desconto"],
    ["die Umkleidekabine", "o provador"],
    ["dieser / diese / dieses", "este / esta / este (neutro)"]
  ],
  gram: {
    pt: "<b>Pronomes no acusativo</b><br>Para não repetir o substantivo: <i>der Mantel → ich nehme <b>ihn</b></i> · <i>die Jacke → ich nehme <b>sie</b></i> · <i>das Kleid → ich nehme <b>es</b></i> · plural → <b>sie</b>.<br><br><b>dieser (este) e welcher (qual)</b> mudam como o artigo <i>der</i>:<br><i>dies<b>er</b> Mantel (der) · dies<b>e</b> Jacke (die) · dies<b>es</b> Kleid (das)</i> · acusativo masc.: <i>Ich nehme dies<b>en</b> Mantel.</i> · <i>Welch<b>e</b> Größe?</i><br><br><b>Verbos com dativo:</b> <i>helfen</i> e <i>passen</i> pedem dativo: <i>Kann ich <b>Ihnen</b> helfen?</i> · <i>Die Jacke passt <b>mir</b>.</i><br><br><b>zu</b> + adjetivo = demais: <i><b>zu</b> klein, <b>zu</b> teuer</i>.<hr class='gram-sep'><b>Pronúncia:</b> <b>-ung</b> no fim soa “ung” com o g quase mudo, nasal: <i>Kleidung</i>. <b>Cultura:</b> o tamanho europeu de roupa feminina (36, 38, 40) costuma ser 2 números acima do brasileiro (38 BR ≈ 36 DE)."
  },
  ex: [
    ["Die Jacke? Ich nehme ___.", "sie", ["sie", "ihn", "es"]],
    ["Der Mantel? Ich nehme ___.", "ihn", ["ihn", "er", "sie"]],
    ["Das Kleid? Ich kaufe ___.", "es", ["es", "ihn", "sie"]],
    ["Ich nehme ___ Mantel. (este)", "diesen", ["diesen", "dieser", "dieses"]],
    ["___ Größe haben Sie? (qual)", "Welche", ["Welche", "Welcher", "Was"]],
    ["Kann ich ___ helfen? (ao senhor)", "Ihnen", ["Ihnen", "Sie", "dich"]],
    ["Die Hose passt ___ nicht. (a mim)", "mir", ["mir", "mich", "ich"]],
    ["Sie ist ___ klein. (demais)", "zu", ["zu", "sehr", "so"]],
    ["Ich ___ eine Jacke. (procuro)", "suche", ["suche", "finde", "brauche zu"]],
    ["Heute gibt es zwanzig Prozent ___. (desconto)", "Rabatt", ["Rabatt", "Größe", "Preis"]]
  ]
},
{
  id: 18, tit: "Meine Wohnung", pt: "A casa",
  dlg: [
    ["Anna", "Willkommen in meiner neuen Wohnung!", "Bem-vinda ao meu apartamento novo!"],
    ["Lena", "Wow, sie ist so hell! Wie viele Zimmer hat sie?", "Uau, ele é tão claro! Quantos cômodos tem?"],
    ["Anna", "Drei Zimmer, Küche und Bad. Hier ist das Wohnzimmer.", "Três cômodos, cozinha e banheiro. Aqui é a sala."],
    ["Lena", "Das Sofa ist schön. Und wo ist dein Schlafzimmer?", "O sofá é bonito. E onde fica o seu quarto?"],
    ["Anna", "Rechts. Links ist mein Arbeitszimmer.", "À direita. À esquerda fica o meu escritório."],
    ["Lena", "Gibt es einen Balkon?", "Tem varanda?"],
    ["Anna", "Ja! Er ist klein, aber es gibt viele Pflanzen.", "Sim! É pequena, mas tem muitas plantas."],
    ["Lena", "Und wie hoch ist die Miete?", "E qual é o valor do aluguel?"],
    ["Anna", "Neunhundert Euro warm. Das ist teuer, aber die Lage ist super.", "Novecentos euros com as despesas. É caro, mas a localização é ótima."],
    ["Lena", "Stimmt, die U-Bahn ist direkt vor der Tür.", "É verdade, o metrô fica bem na porta."]
  ],
  voc: [
    ["die Wohnung", "o apartamento"],
    ["das Haus", "a casa"],
    ["das Zimmer", "o cômodo / o quarto"],
    ["das Wohnzimmer", "a sala de estar"],
    ["das Schlafzimmer", "o quarto (de dormir)"],
    ["die Küche", "a cozinha"],
    ["das Bad", "o banheiro"],
    ["der Balkon", "a varanda"],
    ["das Sofa", "o sofá"],
    ["das Bett", "a cama"],
    ["der Schrank", "o armário"],
    ["die Pflanze", "a planta"],
    ["die Miete", "o aluguel"],
    ["warm / kalt (Miete)", "com / sem despesas incluídas"],
    ["die Lage", "a localização"],
    ["die Tür", "a porta"],
    ["Wie viele …?", "Quantos/quantas …?"]
  ],
  gram: {
    pt: "<b>Compostos com Zimmer</b><br><i>Wohn- (morar) + Zimmer = das Wohnzimmer</i> · <i>Schlaf- (dormir) + Zimmer = das Schlafzimmer</i> · <i>Arbeits- + Zimmer = das Arbeitszimmer</i>. O gênero vem da última palavra: <i>das</i> Zimmer.<br><br><b>Possessivos no dativo:</b> <i>in mein<b>er</b> neuen Wohnung</i> (die Wohnung). Os possessivos seguem o artigo <i>ein</i>: <i>ein<b>er</b> / mein<b>er</b></i> (fem.), <i>ein<b>em</b> / mein<b>em</b></i> (masc./neutro).<br><br><b>Wie viel × Wie viele</b><br><i>Wie <b>viel</b></i> + incontável: <i>Wie viel Geld?</i> · <i>Wie <b>viele</b></i> + contável no plural: <i>Wie viele Zimmer?</i><hr class='gram-sep'><b>Cultura:</b> nos anúncios, <i>3-Zimmer-Wohnung</i> conta todos os cômodos exceto cozinha e banheiro. <i>Kaltmiete</i> é o aluguel sem despesas; <i>Warmmiete</i> já inclui aquecimento e taxas. Muitos apartamentos alemães são alugados sem cozinha montada!"
  },
  ex: [
    ["Ich schlafe im ___. (quarto)", "Schlafzimmer", ["Schlafzimmer", "Wohnzimmer", "Bad"]],
    ["Ich koche in der ___.", "Küche", ["Küche", "Kuchen", "Kirche"]],
    ["Wie ___ Zimmer hat die Wohnung?", "viele", ["viele", "viel", "vieles"]],
    ["Wie ___ kostet die Miete?", "viel", ["viel", "viele", "vieler"]],
    ["Willkommen in ___ Wohnung! (minha)", "meiner", ["meiner", "meine", "meinem"]],
    ["___ es einen Balkon? (há)", "Gibt", ["Gibt", "Hat", "Ist"]],
    ["Die ___ ist 900 Euro. (aluguel)", "Miete", ["Miete", "Lage", "Wohnung"]],
    ["Die U-Bahn ist vor der ___. (porta)", "Tür", ["Tür", "Tor", "Tisch"]],
    ["Die ___ ist super. (localização)", "Lage", ["Lage", "Miete", "Lampe"]],
    ["___ Wohnzimmer ist groß.", "Das", ["Das", "Der", "Die"]]
  ]
},
{
  id: 19, tit: "Morgen besuche ich…", pt: "Planos e dias da semana",
  dlg: [
    ["Lena", "Was hast du diese Woche vor?", "O que você tem planejado para esta semana?"],
    ["Diego", "Am Montag habe ich einen Termin beim Zahnarzt.", "Na segunda tenho consulta no dentista."],
    ["Diego", "Am Dienstag und Donnerstag gehe ich zum Deutschkurs.", "Na terça e na quinta vou ao curso de alemão."],
    ["Lena", "Und am Mittwoch?", "E na quarta?"],
    ["Diego", "Da arbeite ich bis spät. Und am Freitag besuche ich meine Tante.", "Aí trabalho até tarde. E na sexta visito minha tia."],
    ["Lena", "Hast du am Samstag Zeit? Ich habe Geburtstag!", "Você tem tempo no sábado? É meu aniversário!"],
    ["Diego", "Wirklich? Herzlichen Glückwunsch im Voraus!", "Sério? Parabéns antecipados!"],
    ["Lena", "Ich mache eine kleine Party. Kommst du?", "Vou fazer uma festinha. Você vem?"],
    ["Diego", "Natürlich! Um wie viel Uhr?", "Claro! A que horas?"],
    ["Lena", "Ab acht Uhr. Und am Sonntag schlafen wir aus!", "A partir das oito. E no domingo a gente dorme até tarde!"]
  ],
  voc: [
    ["der Montag", "a segunda-feira"],
    ["der Dienstag", "a terça-feira"],
    ["der Mittwoch", "a quarta-feira"],
    ["der Donnerstag", "a quinta-feira"],
    ["der Freitag", "a sexta-feira"],
    ["der Samstag", "o sábado"],
    ["der Sonntag", "o domingo"],
    ["die Woche", "a semana"],
    ["vorhaben", "planejar / ter em mente"],
    ["der Termin", "o compromisso / a consulta marcada"],
    ["besuchen", "visitar"],
    ["Zeit haben", "ter tempo"],
    ["der Geburtstag", "o aniversário"],
    ["Herzlichen Glückwunsch!", "Parabéns!"],
    ["die Party", "a festa"],
    ["ausschlafen", "dormir até tarde"],
    ["ab acht Uhr", "a partir das oito"],
    ["heute / morgen / übermorgen", "hoje / amanhã / depois de amanhã"]
  ],
  gram: {
    pt: "<b>Futuro com o presente</b><br>Em alemão, quando há uma expressão de tempo, usa-se o <b>presente</b> para falar do futuro: <i><b>Morgen besuche</b> ich meine Tante.</i> (Amanhã vou visitar minha tia.) · <i>Am Samstag <b>mache</b> ich eine Party.</i><br><br><b>Dias: am + dia</b> → <i>am Montag, am Wochenende</i>. Hábito: <i><b>montags</b></i> = às segundas.<br><br><b>Começar a frase pelo tempo</b> (inversão): <i><b>Am Freitag besuche ich</b> meine Tante.</i><br><br><b>beim / zum</b>: <i>Ich bin <b>beim</b> Zahnarzt</i> (bei + dem: no dentista) · <i>Ich gehe <b>zum</b> Zahnarzt</i> (para o dentista).<hr class='gram-sep'><b>Cultura:</b> na Alemanha dá azar dar parabéns <b>antes</b> do aniversário! Por isso Diego diz <i>im Voraus</i> — mas muitos alemães preferem esperar o dia. A semana começa na segunda-feira no calendário alemão."
  },
  ex: [
    ["___ Montag habe ich einen Termin.", "Am", ["Am", "Im", "Um"]],
    ["Morgen ___ ich meine Tante. (visito)", "besuche", ["besuche", "werde besuchen", "besuchst"]],
    ["Was hast du diese Woche ___? (planejado)", "vor", ["vor", "an", "auf"]],
    ["Hast du am Samstag ___? (tempo)", "Zeit", ["Zeit", "Uhr", "Stunde"]],
    ["Herzlichen ___!", "Glückwunsch", ["Glückwunsch", "Geburtstag", "Dank"]],
    ["Am Sonntag schlafen wir ___.", "aus", ["aus", "ein", "auf"]],
    ["Ich gehe ___ Zahnarzt. (zu + dem)", "zum", ["zum", "zur", "beim"]],
    ["Der Tag nach Mittwoch ist ___.", "Donnerstag", ["Donnerstag", "Dienstag", "Freitag"]],
    ["Die Party beginnt ___ acht Uhr. (a partir das)", "ab", ["ab", "am", "seit"]],
    ["Ich habe am Samstag ___. (aniversário)", "Geburtstag", ["Geburtstag", "Glückwunsch", "Party"]]
  ]
},
{
  id: 20, tit: "Ich habe Pizza gegessen", pt: "O passado (Perfekt com haben) — revisão do A1",
  dlg: [
    ["Jonas", "Hallo Lena! Wie war die Party?", "Oi, Lena! Como foi a festa?"],
    ["Lena", "Toll! Wir haben viel getanzt und gelacht.", "Demais! A gente dançou e riu muito."],
    ["Jonas", "Was habt ihr gegessen?", "O que vocês comeram?"],
    ["Lena", "Ich habe Pizza gemacht und Diego hat einen Kuchen gekauft.", "Eu fiz pizza e o Diego comprou um bolo."],
    ["Jonas", "Und was hast du zum Geburtstag bekommen?", "E o que você ganhou de aniversário?"],
    ["Lena", "Ein Buch und eine Pflanze. Meine Eltern haben angerufen.", "Um livro e uma planta. Meus pais ligaram."],
    ["Jonas", "Schön! Und heute?", "Que bom! E hoje?"],
    ["Lena", "Heute habe ich lange geschlafen und dann aufgeräumt.", "Hoje dormi até tarde e depois arrumei a casa."],
    ["Jonas", "Ich habe dir eine Nachricht geschrieben. Hast du sie gelesen?", "Eu te mandei uma mensagem. Você leu?"],
    ["Lena", "Oh nein, ich habe mein Handy nicht gesehen! Entschuldigung!", "Ah, não, não vi meu celular! Desculpa!"]
  ],
  voc: [
    ["machen → gemacht", "fazer → feito"],
    ["kaufen → gekauft", "comprar → comprado"],
    ["tanzen → getanzt", "dançar → dançado"],
    ["lachen → gelacht", "rir → rido"],
    ["spielen → gespielt", "jogar → jogado"],
    ["arbeiten → gearbeitet", "trabalhar → trabalhado"],
    ["essen → gegessen", "comer → comido"],
    ["trinken → getrunken", "beber → bebido"],
    ["schlafen → geschlafen", "dormir → dormido"],
    ["lesen → gelesen", "ler → lido"],
    ["schreiben → geschrieben", "escrever → escrito"],
    ["sehen → gesehen", "ver → visto"],
    ["anrufen → angerufen", "telefonar → telefonado"],
    ["aufräumen → aufgeräumt", "arrumar → arrumado"],
    ["bekommen → bekommen", "receber → recebido"],
    ["die Nachricht", "a mensagem / a notícia"],
    ["Wie war …?", "Como foi …?"]
  ],
  gram: {
    pt: "<b>O Perfekt: o passado falado</b><br>Na conversa, o alemão conta o passado com <b>haben + particípio</b> (no fim da frase): <i>Ich <b>habe</b> Pizza <b>gemacht</b>.</i> = Eu fiz pizza.<br><br><b>Particípio regular:</b> <b>ge- + radical + -t</b>: <i>machen → <b>ge</b>mach<b>t</b>, kaufen → <b>ge</b>kauf<b>t</b></i> (com -et após t/d: <i>gearbeitet</i>).<br><b>Irregular:</b> <b>ge- + … + -en</b>, muitas vezes com outra vogal: <i>essen → gegessen, trinken → getrunken, schreiben → geschrieben</i>. Aprenda de cor!<br><b>Separáveis:</b> o <i>ge</i> vai no meio: <i>an<b>ge</b>rufen, auf<b>ge</b>räumt</i>.<br><b>Sem ge-:</b> verbos em <i>-ieren</i> (<i>telefoniert</i>) e com prefixo inseparável <i>be-, ver-, er-</i> (<i>bekommen, verstanden</i>).<br><br><b>sein e haben no passado:</b> <i>Wie <b>war</b> die Party?</i> · <i>Ich <b>hatte</b> Zeit.</i><hr class='gram-sep'><b>🏁 Fim do A1!</b> Você já sabe se apresentar, contar, pedir, comprar, se orientar e falar do dia a dia. Esse é o nível do exame <b>Goethe-Zertifikat A1: Start Deutsch 1</b>."
  },
  ex: [
    ["Ich habe Pizza ___. (fiz)", "gemacht", ["gemacht", "macht", "gemachen"]],
    ["Wir ___ viel getanzt.", "haben", ["haben", "sind", "hat"]],
    ["Was hast du ___? (comeu)", "gegessen", ["gegessen", "geesst", "gegesst"]],
    ["Er hat einen Kuchen ___. (comprou)", "gekauft", ["gekauft", "gekaufen", "kauft"]],
    ["Meine Eltern haben ___. (ligaram)", "angerufen", ["angerufen", "geanrufen", "anruft"]],
    ["Ich habe eine Nachricht ___. (escrevi)", "geschrieben", ["geschrieben", "geschreibt", "schreibt"]],
    ["Hast du sie ___? (leu)", "gelesen", ["gelesen", "geliest", "lest"]],
    ["Ich habe ein Buch ___. (recebi)", "bekommen", ["bekommen", "gebekommen", "bekommt"]],
    ["Wie ___ die Party? (foi)", "war", ["war", "ist", "hat"]],
    ["Ich habe lange ___. (dormi)", "geschlafen", ["geschlafen", "geschlaft", "schlafen"]]
  ]
}
);
