// Evans Languages — Alemão, conteúdo original, lições 1–10 (A1)
// Formato: tit = título em alemão · pt = tema em português
//          dlg = [personagem, alemão, português]
//          voc = [alemão, português]
//          ex  = [frase com ___, resposta, [opções]]
// Made by Evangelista PS
window.LICOES_DE = window.LICOES_DE || [];
window.LICOES_DE.push(
{
  id: 1, tit: "Hallo!", pt: "Cumprimentos",
  dlg: [
    ["Anna", "Guten Morgen, Herr Becker!", "Bom dia, senhor Becker!"],
    ["Herr Becker", "Guten Morgen, Anna. Wie geht es Ihnen?", "Bom dia, Anna. Como a senhora está?"],
    ["Anna", "Sehr gut, danke. Und Ihnen?", "Muito bem, obrigada. E o senhor?"],
    ["Herr Becker", "Auch gut, danke. Einen schönen Tag noch!", "Bem também, obrigado. Tenha um bom dia!"],
    ["Anna", "Danke, gleichfalls. Auf Wiedersehen!", "Obrigada, igualmente. Até logo!"],
    ["Lukas", "Hallo, Anna! Wie geht's?", "Oi, Anna! Tudo bem?"],
    ["Anna", "Hallo, Lukas! Gut, und dir?", "Oi, Lukas! Bem, e você?"],
    ["Lukas", "Es geht… ich bin ein bisschen müde.", "Mais ou menos… estou um pouco cansado."],
    ["Anna", "Oh! Dann schlaf heute gut.", "Ah! Então durma bem hoje."],
    ["Lukas", "Ja, ja. Gute Nacht und bis morgen!", "Sim, sim. Boa noite e até amanhã!"],
    ["Anna", "Tschüss, Lukas! Bis morgen.", "Tchau, Lukas! Até amanhã."]
  ],
  voc: [
    ["hallo", "oi / olá"],
    ["guten Morgen", "bom dia (de manhã)"],
    ["guten Tag", "bom dia / boa tarde (durante o dia)"],
    ["guten Abend", "boa noite (ao chegar)"],
    ["gute Nacht", "boa noite (ao dormir / ir embora)"],
    ["Wie geht's?", "Tudo bem? (informal)"],
    ["Wie geht es Ihnen?", "Como o(a) senhor(a) está? (formal)"],
    ["gut", "bem / bom"],
    ["sehr gut", "muito bem"],
    ["es geht", "mais ou menos"],
    ["danke", "obrigado(a)"],
    ["bitte", "por favor / de nada"],
    ["auf Wiedersehen", "até logo (formal)"],
    ["tschüss", "tchau"],
    ["bis morgen", "até amanhã"],
    ["gleichfalls", "igualmente"],
    ["müde", "cansado(a)"]
  ],
  gram: {
    pt: "<b>Cumprimentos ao longo do dia</b><br><i>Guten Morgen</i> (até umas 10–11h) → <i>Guten Tag</i> (durante o dia) → <i>Guten Abend</i> (à noite, ao chegar) → <i>Gute Nacht</i> (antes de dormir ou ao se despedir à noite).<br><br><b>du e Sie</b><br><i>du</i> = você (amigos, família, crianças). <i>Sie</i> (sempre com S maiúsculo) = o senhor / a senhora. Por isso: <i>Wie geht es <b>dir</b>?</i> (informal) × <i>Wie geht es <b>Ihnen</b>?</i> (formal).<hr class='gram-sep'><b>Pronúncia:</b> o <b>ch</b> depois de a/o/u é raspado na garganta (<i>Nacht</i>); depois de e/i é um chiado suave, como gato bravo (<i>ich</i>). O <b>w</b> soa como “v”: <i>Wiedersehen</i> = “vídersêen”. O <b>ü</b> é um “i” com os lábios em bico: <i>tschüss</i>.<br><br><b>Cultura:</b> na Alemanha é comum apertar a mão ao cumprimentar em situações formais. No sul (Baviera, Áustria) você vai ouvir <i>Grüß Gott</i> e <i>Servus</i>; no norte, <i>Moin</i>."
  },
  ex: [
    ["Guten ___, Herr Becker. (bom dia — de manhã)", "Morgen", ["Morgen", "Abend", "Nacht"]],
    ["Wie geht es ___? (formal)", "Ihnen", ["Ihnen", "dir", "du"]],
    ["Wie geht es ___? (informal)", "dir", ["dir", "Ihnen", "Sie"]],
    ["Sehr gut, ___. (obrigado)", "danke", ["danke", "bitte", "tschüss"]],
    ["Bis ___! (até amanhã)", "morgen", ["morgen", "Morgen", "Nacht"]],
    ["Gute ___! (antes de dormir)", "Nacht", ["Nacht", "Abend", "Tag"]],
    ["— Danke! — ___. (de nada)", "Bitte", ["Bitte", "Danke", "Gut"]],
    ["Ich bin ein bisschen ___. (cansado)", "müde", ["müde", "gut", "sehr"]],
    ["Danke, ___. (igualmente)", "gleichfalls", ["gleichfalls", "auch", "sehr"]],
    ["Auf ___! (até logo — formal)", "Wiedersehen", ["Wiedersehen", "Tschüss", "Morgen"]]
  ]
},
{
  id: 2, tit: "Ich heiße…", pt: "Apresentar-se",
  dlg: [
    ["Lehrerin", "Hallo zusammen! Ich heiße Frau Schmidt. Ich bin die Lehrerin.", "Olá a todos! Eu me chamo senhora Schmidt. Sou a professora."],
    ["Lehrerin", "Wie heißt du?", "Como você se chama?"],
    ["Diego", "Ich heiße Diego. Ich komme aus Brasilien.", "Eu me chamo Diego. Sou do Brasil."],
    ["Lehrerin", "Freut mich, Diego. Und du?", "Prazer, Diego. E você?"],
    ["Lena", "Ich bin Lena. Ich bin Studentin.", "Eu sou a Lena. Sou estudante."],
    ["Diego", "Freut mich, Lena.", "Prazer, Lena."],
    ["Lena", "Mich auch. Wie ist dein Nachname?", "O prazer é meu. Qual é o seu sobrenome?"],
    ["Diego", "Mein Nachname ist Santos. Und deiner?", "Meu sobrenome é Santos. E o seu?"],
    ["Lena", "Wagner. Wie schreibt man Santos?", "Wagner. Como se escreve Santos?"],
    ["Diego", "S – A – N – T – O – S.", "S – A – N – T – O – S."],
    ["Lehrerin", "Sehr gut! Willkommen im Deutschkurs!", "Muito bem! Bem-vindos ao curso de alemão!"]
  ],
  voc: [
    ["ich heiße", "eu me chamo"],
    ["Wie heißt du?", "Como você se chama?"],
    ["Wie heißen Sie?", "Como o(a) senhor(a) se chama?"],
    ["der Name", "o nome"],
    ["der Vorname", "o primeiro nome"],
    ["der Nachname", "o sobrenome"],
    ["Freut mich.", "Prazer."],
    ["ich bin", "eu sou"],
    ["du bist", "você é"],
    ["er ist / sie ist", "ele é / ela é"],
    ["der Student / die Studentin", "o estudante / a estudante"],
    ["der Lehrer / die Lehrerin", "o professor / a professora"],
    ["willkommen", "bem-vindo(a)"],
    ["der Kurs", "o curso"],
    ["Wie schreibt man das?", "Como se escreve isso?"],
    ["ich / du / er / sie", "eu / você / ele / ela"],
    ["Sie", "o senhor / a senhora"]
  ],
  gram: {
    pt: "<b>Verbo sein (ser/estar)</b><br><i>ich <b>bin</b> · du <b>bist</b> · er/sie/es <b>ist</b> · wir <b>sind</b> · ihr <b>seid</b> · sie/Sie <b>sind</b></i><br><br><b>Verbo heißen (chamar-se)</b><br><i>ich heiß<b>e</b> · du heiß<b>t</b> · er/sie heiß<b>t</b> · wir heiß<b>en</b> · ihr heiß<b>t</b> · sie/Sie heiß<b>en</b></i><br>Em alemão, o verbo vem sempre em <b>2º lugar</b> na frase: <i>Ich <b>heiße</b> Diego.</i> · <i>Wie <b>heißt</b> du?</i><br><br><b>Profissões no feminino:</b> quase sempre se acrescenta <b>-in</b>: <i>der Lehrer → die Lehrer<b>in</b></i>, <i>der Student → die Student<b>in</b></i>.<hr class='gram-sep'><b>Pronúncia:</b> o <b>ß</b> (Eszett) soa como “ss”: <i>heißen</i> = “ráissen”. O <b>ei</b> soa “ai” e o <b>ie</b> soa “i” longo: <i>Wie heißt</i> = “vi ráisst”.<br><br><b>Ortografia:</b> em alemão, <b>todos os substantivos</b> começam com letra maiúscula: <i>der Name</i>, <i>der Kurs</i>."
  },
  ex: [
    ["Ich ___ Diego. (chamo-me)", "heiße", ["heiße", "heißt", "bin"]],
    ["Wie ___ du? (chama-se)", "heißt", ["heißt", "heiße", "heißen"]],
    ["Wie ___ Sie? (formal)", "heißen", ["heißen", "heißt", "heiße"]],
    ["Ich ___ Studentin. (sou)", "bin", ["bin", "bist", "ist"]],
    ["Du ___ Lehrer. (é)", "bist", ["bist", "bin", "sind"]],
    ["Mein ___ ist Santos. (sobrenome)", "Nachname", ["Nachname", "Vorname", "Kurs"]],
    ["___ mich, Lena. (prazer)", "Freut", ["Freut", "Danke", "Gut"]],
    ["Wie ___ man Santos? (escreve)", "schreibt", ["schreibt", "heißt", "ist"]],
    ["Sie ist die ___. (professora)", "Lehrerin", ["Lehrerin", "Lehrer", "Studentin"]],
    ["Wir ___ im Deutschkurs. (estamos)", "sind", ["sind", "seid", "ist"]]
  ]
},
{
  id: 3, tit: "Ich bin zwanzig Jahre alt", pt: "Números e idade",
  dlg: [
    ["Lukas", "Wie alt bist du, Anna?", "Quantos anos você tem, Anna?"],
    ["Anna", "Ich bin zweiundzwanzig. Und du?", "Tenho vinte e dois. E você?"],
    ["Lukas", "Ich bin neunzehn. Mein Bruder ist dreißig!", "Tenho dezenove. Meu irmão tem trinta!"],
    ["Anna", "Wie ist deine Telefonnummer?", "Qual é o seu número de telefone?"],
    ["Lukas", "Null – eins – sieben – sechs, vier – acht – drei – zwei – fünf.", "Zero – um – sete – seis, quatro – oito – três – dois – cinco."],
    ["Anna", "Langsam, bitte! Noch einmal?", "Devagar, por favor! Mais uma vez?"],
    ["Lukas", "Null eins sieben sechs, vier acht drei zwei fünf.", "Zero um sete seis, quatro oito três dois cinco."],
    ["Anna", "Danke! Und wie ist deine Adresse?", "Obrigada! E qual é o seu endereço?"],
    ["Lukas", "Bergstraße vierzehn, in Köln.", "Rua Berg, catorze, em Colônia."],
    ["Anna", "Super. Ich wohne Nummer einundvierzig!", "Ótimo. Eu moro no número quarenta e um!"]
  ],
  voc: [
    ["null, eins, zwei, drei", "zero, um, dois, três"],
    ["vier, fünf, sechs, sieben", "quatro, cinco, seis, sete"],
    ["acht, neun, zehn", "oito, nove, dez"],
    ["elf, zwölf", "onze, doze"],
    ["dreizehn, vierzehn", "treze, catorze"],
    ["zwanzig", "vinte"],
    ["einundzwanzig", "vinte e um"],
    ["dreißig", "trinta"],
    ["vierzig, fünfzig", "quarenta, cinquenta"],
    ["hundert", "cem"],
    ["Wie alt bist du?", "Quantos anos você tem?"],
    ["Ich bin … Jahre alt.", "Tenho … anos."],
    ["die Telefonnummer", "o número de telefone"],
    ["die Adresse", "o endereço"],
    ["die Straße", "a rua"],
    ["wohnen", "morar"],
    ["noch einmal", "mais uma vez"],
    ["langsam", "devagar"]
  ],
  gram: {
    pt: "<b>Idade: verbo sein, não “ter”!</b><br>Em alemão, a idade se diz com <b>sein</b>: <i>Ich <b>bin</b> 20 (Jahre alt).</i> = Tenho 20 anos. Nunca <i>ich habe 20</i>.<br><br><b>Números de 21 a 99: a unidade vem primeiro</b><br><i>21 = <b>ein</b>und<b>zwanzig</b></i> (“um e vinte”) · <i>35 = fünfunddreißig</i> · <i>99 = neunundneunzig</i>. Escreve-se tudo junto.<br><br><b>Atenção:</b> <i>sechs → sech<b>zehn</b>, sech<b>zig</b></i> (perde o s) · <i>sieben → sieb<b>zehn</b>, sieb<b>zig</b></i> (perde o en) · <i>drei<b>ß</b>ig</i> (com ß).<hr class='gram-sep'><b>Pronúncia:</b> o <b>z</b> soa como “ts”: <i>zwei</i> = “tsvai”, <i>zehn</i> = “tseen”. O <b>v</b> soa como “f”: <i>vier</i> = “fiar”. Ao telefone, muitos dizem <i>zwo</i> em vez de <i>zwei</i>, para não confundir com <i>drei</i>."
  },
  ex: [
    ["Ich ___ zwanzig Jahre alt. (tenho)", "bin", ["bin", "habe", "heiße"]],
    ["Wie ___ bist du?", "alt", ["alt", "viel", "Jahre"]],
    ["21 = ___", "einundzwanzig", ["einundzwanzig", "zwanzigeins", "zweiundzwanzig"]],
    ["16 = ___", "sechzehn", ["sechzehn", "sechszehn", "sechzig"]],
    ["30 = ___", "dreißig", ["dreißig", "dreizig", "dreizehn"]],
    ["70 = ___", "siebzig", ["siebzig", "siebenzig", "siebzehn"]],
    ["Wie ist deine ___? (endereço)", "Adresse", ["Adresse", "Straße", "Nummer"]],
    ["Ich ___ in Köln. (moro)", "wohne", ["wohne", "bin", "heiße"]],
    ["___, bitte! (devagar)", "Langsam", ["Langsam", "Noch", "Danke"]],
    ["Noch ___, bitte. (uma vez)", "einmal", ["einmal", "eins", "mal"]]
  ]
},
{
  id: 4, tit: "Woher kommst du?", pt: "Países e línguas",
  dlg: [
    ["Jonas", "Woher kommst du, Diego?", "De onde você é, Diego?"],
    ["Diego", "Ich komme aus Brasilien, aus São Paulo.", "Sou do Brasil, de São Paulo."],
    ["Jonas", "Cool! Und wo wohnst du jetzt?", "Legal! E onde você mora agora?"],
    ["Diego", "Jetzt wohne ich in Berlin. Und du?", "Agora moro em Berlim. E você?"],
    ["Jonas", "Ich komme aus Österreich, aus Wien.", "Sou da Áustria, de Viena."],
    ["Diego", "Welche Sprachen sprichst du?", "Que línguas você fala?"],
    ["Jonas", "Deutsch, Englisch und ein bisschen Italienisch.", "Alemão, inglês e um pouco de italiano."],
    ["Diego", "Ich spreche Portugiesisch, Spanisch und jetzt Deutsch!", "Eu falo português, espanhol e agora alemão!"],
    ["Jonas", "Dein Deutsch ist schon sehr gut.", "Seu alemão já está muito bom."],
    ["Diego", "Danke! Ich lerne jeden Tag.", "Obrigado! Eu estudo todo dia."]
  ],
  voc: [
    ["Woher kommst du?", "De onde você é?"],
    ["Ich komme aus …", "Sou de … / Venho de …"],
    ["Wo wohnst du?", "Onde você mora?"],
    ["Deutschland", "Alemanha"],
    ["Österreich", "Áustria"],
    ["die Schweiz", "a Suíça"],
    ["Brasilien", "Brasil"],
    ["Portugal", "Portugal"],
    ["Spanien", "Espanha"],
    ["die Sprache", "a língua / o idioma"],
    ["sprechen", "falar"],
    ["Deutsch", "alemão (língua)"],
    ["Portugiesisch", "português (língua)"],
    ["Englisch", "inglês (língua)"],
    ["lernen", "aprender / estudar"],
    ["jetzt", "agora"],
    ["ein bisschen", "um pouco"],
    ["jeden Tag", "todo dia"]
  ],
  gram: {
    pt: "<b>Verbos regulares no presente</b><br>Tira-se o <b>-en</b> do infinitivo e põe-se a terminação: <i>komm-en → ich komm<b>e</b> · du komm<b>st</b> · er komm<b>t</b> · wir komm<b>en</b> · ihr komm<b>t</b> · sie/Sie komm<b>en</b></i>.<br><br><b>Verbos com troca de vogal (e → i):</b> <i>sprechen → ich spreche, du <b>sprichst</b>, er <b>spricht</b></i>.<br><br><b>Perguntas com W:</b> <i>wer</i> (quem), <i>was</i> (o quê), <i>wo</i> (onde), <i>woher</i> (de onde), <i>wie</i> (como). O verbo vem logo depois: <i>Woher <b>kommst</b> du?</i><br><br><b>Países com artigo:</b> a maioria não tem artigo, mas alguns têm: <i><b>die</b> Schweiz, <b>die</b> Türkei, <b>die</b> USA</i> → <i>Ich komme aus <b>der</b> Schweiz.</i><hr class='gram-sep'><b>Pronúncia:</b> <b>sch</b> = “ch” de chave: <i>Englisch</i>. <b>sp</b> e <b>st</b> no início da palavra soam “chp” e “cht”: <i>sprechen</i> = “chpréchen”, <i>Straße</i> = “chtrásse”.<br><br><b>Cultura:</b> o alemão é língua oficial na Alemanha, Áustria, Suíça, Liechtenstein e em parte da Bélgica, de Luxemburgo e da Itália (Tirol do Sul)."
  },
  ex: [
    ["Ich ___ aus Brasilien. (venho)", "komme", ["komme", "kommst", "kommt"]],
    ["___ kommst du? (de onde)", "Woher", ["Woher", "Wo", "Wie"]],
    ["___ wohnst du? (onde)", "Wo", ["Wo", "Woher", "Was"]],
    ["Du ___ sehr gut Deutsch. (fala)", "sprichst", ["sprichst", "sprechst", "spricht"]],
    ["Er ___ Englisch. (fala)", "spricht", ["spricht", "sprecht", "sprichst"]],
    ["Ich komme aus ___ Schweiz.", "der", ["der", "die", "dem"]],
    ["Wir ___ in Berlin. (moramos)", "wohnen", ["wohnen", "wohnt", "wohne"]],
    ["Ich lerne ___ Tag. (todo)", "jeden", ["jeden", "jede", "alle"]],
    ["Ich spreche ein ___ Italienisch. (pouco)", "bisschen", ["bisschen", "wenig", "klein"]],
    ["Jonas kommt aus ___. (Áustria)", "Österreich", ["Österreich", "Australien", "Ostern"]]
  ]
},
{
  id: 5, tit: "Meine Familie", pt: "A família",
  dlg: [
    ["Lena", "Ist das ein Foto von deiner Familie?", "Isso é uma foto da sua família?"],
    ["Diego", "Ja! Das ist meine Mutter, und das ist mein Vater.", "Sim! Esta é minha mãe, e este é meu pai."],
    ["Lena", "Und wer ist das?", "E quem é este?"],
    ["Diego", "Das ist mein Bruder Pedro. Er ist fünfzehn.", "Este é meu irmão Pedro. Ele tem quinze anos."],
    ["Lena", "Hast du auch Schwestern?", "Você também tem irmãs?"],
    ["Diego", "Ja, eine Schwester. Sie heißt Clara und ist verheiratet.", "Sim, uma irmã. Ela se chama Clara e é casada."],
    ["Lena", "Hat sie Kinder?", "Ela tem filhos?"],
    ["Diego", "Ja, einen Sohn und eine Tochter. Ich bin Onkel!", "Sim, um filho e uma filha. Eu sou tio!"],
    ["Lena", "Wie süß! Ich habe keine Geschwister.", "Que fofo! Eu não tenho irmãos."],
    ["Diego", "Aber du hast einen Hund, oder?", "Mas você tem um cachorro, né?"],
    ["Lena", "Genau! Er heißt Bruno. Er ist auch Familie.", "Isso! Ele se chama Bruno. Ele também é família."]
  ],
  voc: [
    ["die Familie", "a família"],
    ["die Mutter", "a mãe"],
    ["der Vater", "o pai"],
    ["die Eltern", "os pais"],
    ["der Bruder", "o irmão"],
    ["die Schwester", "a irmã"],
    ["die Geschwister", "os irmãos (irmãos e irmãs)"],
    ["der Sohn", "o filho"],
    ["die Tochter", "a filha"],
    ["das Kind / die Kinder", "a criança, o filho / os filhos"],
    ["der Onkel / die Tante", "o tio / a tia"],
    ["die Oma / der Opa", "a vó / o vô"],
    ["verheiratet", "casado(a)"],
    ["ledig", "solteiro(a)"],
    ["haben", "ter"],
    ["der Hund", "o cachorro"],
    ["Wer ist das?", "Quem é?"]
  ],
  gram: {
    pt: "<b>Verbo haben (ter)</b><br><i>ich <b>habe</b> · du <b>hast</b> · er/sie <b>hat</b> · wir <b>haben</b> · ihr <b>habt</b> · sie/Sie <b>haben</b></i><br><br><b>Possessivos mein / dein</b><br>Com palavras masculinas e neutras: <i><b>mein</b> Vater, <b>mein</b> Kind</i>. Com femininas e plural: <i><b>meine</b> Mutter, <b>meine</b> Eltern</i>. O mesmo vale para <i>dein/deine</i> (seu, de você), <i>sein/seine</i> (dele) e <i>ihr/ihre</i> (dela).<br><br><b>Primeiro contato com o acusativo:</b> depois de <i>haben</i>, o artigo masculino muda: <i>ein Sohn → Ich habe <b>einen</b> Sohn</i>. Feminino e neutro não mudam: <i>eine Tochter, ein Kind</i>.<br><b>kein</b> = nenhum / não: <i>Ich habe <b>keine</b> Geschwister.</i><hr class='gram-sep'><b>Pronúncia:</b> o <b>r</b> no fim da palavra quase vira “a”: <i>Vater</i> = “fáta”, <i>Bruder</i> = “brúda”. O <b>v</b> de <i>Vater</i> soa “f”.<br><br><b>Cultura:</b> <i>Oma</i> e <i>Opa</i> são as formas carinhosas e mais usadas para avó e avô."
  },
  ex: [
    ["Das ist ___ Mutter. (minha)", "meine", ["meine", "mein", "meinen"]],
    ["Das ist ___ Vater. (meu)", "mein", ["mein", "meine", "meinen"]],
    ["Ich habe ___ Sohn. (um)", "einen", ["einen", "ein", "eine"]],
    ["___ du Geschwister? (tem)", "Hast", ["Hast", "Habe", "Hat"]],
    ["Sie ___ zwei Kinder. (ela tem)", "hat", ["hat", "habt", "hast"]],
    ["Ich habe ___ Geschwister. (nenhum)", "keine", ["keine", "kein", "nicht"]],
    ["Meine Schwester ist ___. (casada)", "verheiratet", ["verheiratet", "ledig", "Familie"]],
    ["Mein Vater und meine Mutter = meine ___", "Eltern", ["Eltern", "Geschwister", "Kinder"]],
    ["___ ist das? (quem)", "Wer", ["Wer", "Was", "Wie"]],
    ["Der Bruder von meiner Mutter ist mein ___.", "Onkel", ["Onkel", "Opa", "Sohn"]]
  ]
},
{
  id: 6, tit: "Was ist das?", pt: "Objetos e artigos",
  dlg: [
    ["Lehrerin", "Was ist das?", "O que é isso?"],
    ["Diego", "Das ist ein Kuli.", "Isso é uma caneta."],
    ["Lehrerin", "Richtig. Der Kuli ist blau. Und was ist das?", "Certo. A caneta é azul. E o que é isso?"],
    ["Lena", "Das ist eine Tasche. Die Tasche ist neu.", "Isso é uma bolsa. A bolsa é nova."],
    ["Lehrerin", "Sehr gut. Und das hier?", "Muito bem. E isto aqui?"],
    ["Diego", "Das ist ein Buch. Das Buch ist von Lena.", "Isso é um livro. O livro é da Lena."],
    ["Lena", "Nein, das ist nicht mein Buch. Das ist dein Buch!", "Não, esse não é o meu livro. É o seu livro!"],
    ["Diego", "Oh, stimmt. Entschuldigung!", "Ah, é verdade. Desculpa!"],
    ["Lehrerin", "Und wie heißt das auf Deutsch?", "E como se chama isso em alemão?"],
    ["Lena", "Das ist ein Handy! Das Wort ist fast gleich wie auf Englisch.", "Isso é um Handy (celular)! A palavra é quase igual ao inglês."]
  ],
  voc: [
    ["der Kuli", "a caneta"],
    ["der Bleistift", "o lápis"],
    ["der Tisch", "a mesa"],
    ["der Stuhl", "a cadeira"],
    ["die Tasche", "a bolsa"],
    ["die Lampe", "a luminária / a lâmpada"],
    ["die Brille", "os óculos"],
    ["das Buch", "o livro"],
    ["das Heft", "o caderno"],
    ["das Handy", "o celular"],
    ["das Fenster", "a janela"],
    ["der Schlüssel", "a chave"],
    ["die Uhr", "o relógio"],
    ["Was ist das?", "O que é isso?"],
    ["Wie heißt das auf Deutsch?", "Como se diz isso em alemão?"],
    ["Entschuldigung!", "Desculpa! / Com licença!"],
    ["richtig / falsch", "certo / errado"]
  ],
  gram: {
    pt: "<b>Os três gêneros: der, die, das</b><br>Em alemão há <b>masculino</b> (<i>der</i>), <b>feminino</b> (<i>die</i>) e <b>neutro</b> (<i>das</i>). O gênero muitas vezes não bate com o português: <i><b>der</b> Tisch</i> (a mesa), <i><b>die</b> Brille</i> (os óculos), <i><b>das</b> Fenster</i> (a janela). <b>Aprenda cada palavra com o artigo!</b><br><br><b>Artigo indefinido:</b> <i>der → <b>ein</b> Kuli · die → <b>eine</b> Tasche · das → <b>ein</b> Buch</i><br><b>Negação:</b> <i>kein / keine</i> nega o substantivo (<i>Das ist <b>kein</b> Buch</i>); <i>nicht</i> nega o resto (<i>Das ist <b>nicht</b> mein Buch</i>).<br><br><b>Dicas de gênero:</b> palavras em <b>-e</b> costumam ser femininas (<i>die Tasche, die Lampe</i>); em <b>-chen</b> e <b>-lein</b> são sempre neutras (<i>das Mädchen</i>).<hr class='gram-sep'><b>Pronúncia:</b> o <b>ü</b> de <i>Schlüssel</i> e o <b>u</b> de <i>Stuhl</i> são sons diferentes: <i>u</i> = “u” comum, <i>ü</i> = “i” com bico. <b>Dica de cores:</b> muitos estudantes pintam as palavras: azul para <i>der</i>, vermelho para <i>die</i>, verde para <i>das</i>."
  },
  ex: [
    ["Das ist ___ Kuli. (um)", "ein", ["ein", "eine", "einen"]],
    ["Das ist ___ Tasche. (uma)", "eine", ["eine", "ein", "der"]],
    ["___ Buch ist neu. (o)", "Das", ["Das", "Der", "Die"]],
    ["___ Tisch ist groß. (a mesa)", "Der", ["Der", "Die", "Das"]],
    ["___ Brille ist alt. (os óculos)", "Die", ["Die", "Der", "Das"]],
    ["Das ist ___ Heft. (não é um)", "kein", ["kein", "nicht", "keine"]],
    ["Das ist ___ mein Buch. (não)", "nicht", ["nicht", "kein", "keine"]],
    ["___ ist das? (o que)", "Was", ["Was", "Wer", "Wo"]],
    ["___! Das ist dein Buch. (desculpa)", "Entschuldigung", ["Entschuldigung", "Bitte", "Danke"]],
    ["Das ___ (a janela) ist offen.", "Fenster", ["Fenster", "Tisch", "Brille"]]
  ]
},
{
  id: 7, tit: "Die Farben", pt: "Cores e adjetivos",
  dlg: [
    ["Anna", "Wie findest du mein Kleid?", "O que você acha do meu vestido?"],
    ["Lena", "Es ist sehr schön! Rot steht dir gut.", "É muito bonito! Vermelho fica bem em você."],
    ["Anna", "Danke! Meine Lieblingsfarbe ist Rot. Und deine?", "Obrigada! Minha cor favorita é vermelho. E a sua?"],
    ["Lena", "Grün, wie die Natur.", "Verde, como a natureza."],
    ["Anna", "Ist dein Auto auch grün?", "Seu carro também é verde?"],
    ["Lena", "Nein, mein Auto ist alt und grau. Und sehr klein.", "Não, meu carro é velho e cinza. E muito pequeno."],
    ["Anna", "Mein Fahrrad ist gelb. Das ist praktisch und billig.", "Minha bicicleta é amarela. É prática e barata."],
    ["Lena", "Und dein Zimmer? Welche Farbe hat es?", "E seu quarto? De que cor ele é?"],
    ["Anna", "Die Wände sind weiß und das Sofa ist blau.", "As paredes são brancas e o sofá é azul."],
    ["Lena", "Klingt hell und gemütlich!", "Parece claro e aconchegante!"]
  ],
  voc: [
    ["rot", "vermelho"],
    ["blau", "azul"],
    ["grün", "verde"],
    ["gelb", "amarelo"],
    ["schwarz", "preto"],
    ["weiß", "branco"],
    ["grau", "cinza"],
    ["braun", "marrom"],
    ["rosa / lila", "rosa / roxo"],
    ["die Farbe", "a cor"],
    ["die Lieblingsfarbe", "a cor favorita"],
    ["schön", "bonito(a)"],
    ["groß / klein", "grande / pequeno"],
    ["neu / alt", "novo / velho"],
    ["billig / teuer", "barato / caro"],
    ["hell / dunkel", "claro / escuro"],
    ["gemütlich", "aconchegante"],
    ["Wie findest du …?", "O que você acha de …?"]
  ],
  gram: {
    pt: "<b>Adjetivo depois de sein: não muda!</b><br>Quando o adjetivo vem depois do verbo, ele fica <b>sem terminação</b>, seja masculino, feminino, neutro ou plural: <i>Der Tisch ist <b>rot</b>. Die Tasche ist <b>rot</b>. Die Wände sind <b>rot</b>.</i> (Antes do substantivo ele muda — veremos isso no A2.)<br><br><b>Pronomes para coisas:</b> em alemão, coisas também são “ele/ela” conforme o gênero: <i>der Tisch → <b>er</b> · die Tasche → <b>sie</b> · das Auto → <b>es</b></i>. <i>Das Auto? <b>Es</b> ist grau.</i><br><br><b>Palavras compostas:</b> o alemão junta palavras: <i>Lieblings- + Farbe = die Lieblingsfarbe</i>. O artigo é sempre o da <b>última</b> palavra.<br><br><b>Perguntar a cor:</b> <i>Welche Farbe hat das Auto?</i><hr class='gram-sep'><b>Pronúncia:</b> <b>au</b> = “au” (<i>blau, braun</i>); <b>äu</b> e <b>eu</b> = “ói” (<i>neu</i> = “nói”). O <b>-ig</b> no fim soa como “ich”: <i>billig</i> = “bílich”."
  },
  ex: [
    ["Das Kleid ist ___. (vermelho)", "rot", ["rot", "rote", "roten"]],
    ["Die Wände sind ___. (brancas)", "weiß", ["weiß", "weiße", "weißen"]],
    ["Das Auto ist alt. ___ ist grau.", "Es", ["Es", "Er", "Sie"]],
    ["Der Tisch ist neu. ___ ist braun.", "Er", ["Er", "Es", "Sie"]],
    ["___ Farbe hat das Sofa? (que)", "Welche", ["Welche", "Was", "Wie"]],
    ["Das Fahrrad ist nicht teuer, es ist ___.", "billig", ["billig", "klein", "hell"]],
    ["Das Gegenteil von hell ist ___.", "dunkel", ["dunkel", "schwarz", "alt"]],
    ["Wie ___ du mein Kleid? (acha)", "findest", ["findest", "finde", "findet"]],
    ["Meine ___ ist Grün. (cor favorita)", "Lieblingsfarbe", ["Lieblingsfarbe", "Farbelieblings", "Lieblingfarbe"]],
    ["Das Zimmer ist ___. (aconchegante)", "gemütlich", ["gemütlich", "billig", "teuer"]]
  ]
},
{
  id: 8, tit: "Wie spät ist es?", pt: "As horas",
  dlg: [
    ["Jonas", "Entschuldigung, wie spät ist es?", "Com licença, que horas são?"],
    ["Frau Schmidt", "Es ist Viertel nach zehn.", "São dez e quinze."],
    ["Jonas", "Oh nein! Mein Kurs beginnt um halb elf.", "Ah, não! Meu curso começa às dez e meia."],
    ["Frau Schmidt", "Keine Panik, Sie haben noch fünfzehn Minuten.", "Calma, o senhor ainda tem quinze minutos."],
    ["Jonas", "Und wann fährt der Bus?", "E quando sai o ônibus?"],
    ["Frau Schmidt", "Um zehn Uhr zwanzig. Da ist die Haltestelle.", "Às dez e vinte. Ali fica o ponto."],
    ["Jonas", "Danke! Wie lange dauert die Fahrt?", "Obrigado! Quanto tempo dura a viagem?"],
    ["Frau Schmidt", "Ungefähr zehn Minuten.", "Uns dez minutos."],
    ["Jonas", "Perfekt. Dann bin ich um fünf vor halb elf da.", "Perfeito. Então chego às dez e vinte e cinco."],
    ["Frau Schmidt", "Viel Erfolg!", "Boa sorte!"]
  ],
  voc: [
    ["Wie spät ist es?", "Que horas são?"],
    ["Wie viel Uhr ist es?", "Que horas são?"],
    ["Es ist drei Uhr.", "São três horas."],
    ["Viertel nach", "e quinze"],
    ["Viertel vor", "quinze para"],
    ["halb", "meia (para a próxima hora)"],
    ["um … Uhr", "às … horas"],
    ["die Uhr", "o relógio / a hora (horário)"],
    ["die Stunde", "a hora (duração)"],
    ["die Minute", "o minuto"],
    ["wann?", "quando?"],
    ["beginnen", "começar"],
    ["dauern", "durar"],
    ["der Bus", "o ônibus"],
    ["die Haltestelle", "o ponto de ônibus"],
    ["ungefähr", "mais ou menos / cerca de"],
    ["Viel Erfolg!", "Boa sorte! / Sucesso!"]
  ],
  gram: {
    pt: "<b>A armadilha do “halb”</b><br><i>halb elf</i> <b>não</b> é onze e meia: é <b>dez e meia</b> (“metade do caminho para as onze”). <i>halb drei</i> = 2h30.<br><br><b>Horário informal</b><br><i>10:15 = Viertel nach zehn · 10:45 = Viertel vor elf · 10:30 = halb elf · 10:25 = fünf vor halb elf · 10:05 = fünf nach zehn</i><br><b>Horário oficial</b> (trem, rádio): <i>22:15 = zweiundzwanzig Uhr fünfzehn</i>.<br><br><b>Inversão:</b> quando a frase começa com outra coisa, o verbo continua em 2º lugar e o sujeito vai depois: <i><b>Dann bin ich</b> um zehn da.</i> · <i><b>Um halb elf beginnt</b> mein Kurs.</i><br><br><b>Uhr × Stunde:</b> <i>Es ist drei <b>Uhr</b></i> (hora do relógio) × <i>Ich lerne drei <b>Stunden</b></i> (duração).<hr class='gram-sep'><b>Pronúncia:</b> <i>Uhr</i> = “úa”, <i>Viertel</i> = “fírtel” (v = f).<br><br><b>Cultura:</b> pontualidade é levada a sério na Alemanha: chegar 5 minutos antes é o normal."
  },
  ex: [
    ["10:30 = halb ___", "elf", ["elf", "zehn", "zwölf"]],
    ["9:15 = Viertel ___ neun", "nach", ["nach", "vor", "halb"]],
    ["8:45 = Viertel vor ___", "neun", ["neun", "acht", "zehn"]],
    ["Wie ___ ist es? (que horas)", "spät", ["spät", "viel", "lange"]],
    ["Der Kurs beginnt ___ zehn Uhr. (às)", "um", ["um", "am", "im"]],
    ["___ fährt der Bus? (quando)", "Wann", ["Wann", "Wie", "Wo"]],
    ["Wie lange ___ die Fahrt? (dura)", "dauert", ["dauert", "beginnt", "fährt"]],
    ["Ich lerne zwei ___. (horas — duração)", "Stunden", ["Stunden", "Uhr", "Uhren"]],
    ["Dann ___ ich um zehn da. (estou)", "bin", ["bin", "ich bin", "ist"]],
    ["Da ist die ___. (ponto de ônibus)", "Haltestelle", ["Haltestelle", "Stunde", "Straße"]]
  ]
},
{
  id: 9, tit: "Mein Tag", pt: "A rotina e verbos separáveis",
  dlg: [
    ["Lena", "Diego, wie sieht dein Tag aus?", "Diego, como é o seu dia?"],
    ["Diego", "Ich stehe um sieben Uhr auf.", "Eu me levanto às sete."],
    ["Lena", "So früh! Und dann?", "Tão cedo! E depois?"],
    ["Diego", "Dann dusche ich und frühstücke.", "Depois tomo banho e tomo café da manhã."],
    ["Diego", "Um acht fängt die Arbeit an.", "Às oito começa o trabalho."],
    ["Lena", "Und wann hast du Feierabend?", "E quando você sai do trabalho?"],
    ["Diego", "Um fünf. Dann kaufe ich ein und koche.", "Às cinco. Depois faço compras e cozinho."],
    ["Lena", "Siehst du abends fern?", "Você vê televisão à noite?"],
    ["Diego", "Selten. Ich rufe meine Familie an und lerne Deutsch.", "Raramente. Ligo para minha família e estudo alemão."],
    ["Lena", "Und wann gehst du ins Bett?", "E quando você vai para a cama?"],
    ["Diego", "Um elf. Ich schlafe sofort ein!", "Às onze. Pego no sono na hora!"]
  ],
  voc: [
    ["aufstehen", "levantar-se"],
    ["duschen", "tomar banho (de chuveiro)"],
    ["frühstücken", "tomar café da manhã"],
    ["anfangen", "começar"],
    ["arbeiten", "trabalhar"],
    ["der Feierabend", "o fim do expediente"],
    ["einkaufen", "fazer compras"],
    ["kochen", "cozinhar"],
    ["fernsehen", "ver televisão"],
    ["anrufen", "telefonar, ligar para"],
    ["ins Bett gehen", "ir para a cama"],
    ["einschlafen", "pegar no sono"],
    ["morgens / abends", "de manhã / à noite"],
    ["früh / spät", "cedo / tarde"],
    ["dann", "depois / então"],
    ["immer / oft / selten / nie", "sempre / frequentemente / raramente / nunca"]
  ],
  gram: {
    pt: "<b>Verbos separáveis</b><br>Muitos verbos têm um prefixo que <b>se separa</b> e vai para o <b>fim da frase</b>: <i><b>auf</b>stehen → Ich stehe um sieben Uhr <b>auf</b>.</i> · <i><b>an</b>rufen → Ich rufe meine Familie <b>an</b>.</i> · <i><b>fern</b>sehen → Siehst du <b>fern</b>?</i><br>Prefixos separáveis comuns: <b>an, auf, aus, ein, mit, zu, fern, vor</b>. Na pronúncia, o prefixo leva o acento: <i><b>AUF</b>stehen</i>.<br><br><b>Ordem da frase</b> (o verbo sempre em 2º lugar): <i>Um acht <b>fängt</b> die Arbeit <b>an</b>.</i><br><br><b>Troca de vogal:</b> <i>fernsehen → du siehst fern, er sieht fern</i> · <i>anfangen → er fängt an</i> · <i>einschlafen → er schläft ein</i>.<hr class='gram-sep'><b>Cultura:</b> <i>Feierabend</i> é uma palavra muito querida pelos alemães: o momento em que o trabalho termina e começa o tempo livre. <i>Schönen Feierabend!</i> = “Bom descanso!”. Muitos alemães almoçam cedo (12h) e jantam algo frio às 18–19h: o <i>Abendbrot</i>."
  },
  ex: [
    ["Ich stehe um sieben Uhr ___.", "auf", ["auf", "an", "ein"]],
    ["Ich rufe meine Mutter ___.", "an", ["an", "auf", "ein"]],
    ["Die Arbeit ___ um acht an. (começa)", "fängt", ["fängt", "fangt", "anfängt"]],
    ["___ du abends fern? (vê)", "Siehst", ["Siehst", "Sehst", "Fernsiehst"]],
    ["Dann kaufe ich ___. (faço compras)", "ein", ["ein", "an", "aus"]],
    ["Um fünf habe ich ___. (fim do expediente)", "Feierabend", ["Feierabend", "Frühstück", "Abend"]],
    ["Er ___ sofort ein. (dorme)", "schläft", ["schläft", "schlaft", "schlafen"]],
    ["Dann ___ ich. (tomo banho)", "dusche", ["dusche", "ich dusche", "duschen"]],
    ["Ich sehe ___ fern. (raramente)", "selten", ["selten", "immer", "früh"]],
    ["Wann gehst du ins ___? (cama)", "Bett", ["Bett", "Haus", "Zimmer"]]
  ]
},
{
  id: 10, tit: "Ich mag Musik", pt: "Gostos e preferências",
  dlg: [
    ["Jonas", "Was machst du gern in deiner Freizeit?", "O que você gosta de fazer no tempo livre?"],
    ["Anna", "Ich lese gern und ich höre gern Musik.", "Gosto de ler e gosto de ouvir música."],
    ["Jonas", "Welche Musik magst du?", "De que música você gosta?"],
    ["Anna", "Ich mag Jazz und Pop. Rock mag ich nicht so.", "Gosto de jazz e pop. De rock não gosto muito."],
    ["Jonas", "Spielst du ein Instrument?", "Você toca algum instrumento?"],
    ["Anna", "Ja, ich spiele Gitarre. Und du?", "Sim, toco violão. E você?"],
    ["Jonas", "Ich spiele lieber Fußball! Am liebsten schaue ich Spiele im Stadion.", "Prefiro jogar futebol! O que mais gosto é ver jogos no estádio."],
    ["Anna", "Kochst du gern?", "Você gosta de cozinhar?"],
    ["Jonas", "Nein, gar nicht. Aber ich esse sehr gern!", "Não, nada. Mas adoro comer!"],
    ["Anna", "Haha! Dann koche ich und du spülst ab.", "Haha! Então eu cozinho e você lava a louça."]
  ],
  voc: [
    ["gern", "com gosto (gostar de fazer)"],
    ["lieber", "preferir (mais gosto)"],
    ["am liebsten", "o que mais gosto"],
    ["mögen", "gostar de (algo)"],
    ["die Freizeit", "o tempo livre"],
    ["lesen", "ler"],
    ["Musik hören", "ouvir música"],
    ["spielen", "jogar / tocar"],
    ["die Gitarre", "o violão / a guitarra"],
    ["der Fußball", "o futebol"],
    ["das Spiel", "o jogo"],
    ["schwimmen", "nadar"],
    ["tanzen", "dançar"],
    ["reisen", "viajar"],
    ["essen", "comer"],
    ["abspülen", "lavar a louça"],
    ["gar nicht", "nem um pouco"]
  ],
  gram: {
    pt: "<b>Gostar de FAZER algo: verbo + gern</b><br>Em alemão, “gostar de fazer” se diz com o advérbio <b>gern</b>: <i>Ich lese <b>gern</b>.</i> (Gosto de ler.) · <i>Ich lese <b>nicht gern</b>.</i> (Não gosto de ler.)<br><b>Graus:</b> <i>gern → <b>lieber</b> → <b>am liebsten</b></i>: <i>Ich spiele gern Tennis, <b>lieber</b> Fußball, und <b>am liebsten</b> schwimme ich.</i><br><br><b>Gostar de ALGO: mögen</b><br><i>ich <b>mag</b> · du <b>magst</b> · er/sie <b>mag</b> · wir <b>mögen</b> · ihr <b>mögt</b> · sie <b>mögen</b></i> → <i>Ich mag Jazz.</i><br><br><b>Troca de vogal:</b> <i>lesen → du liest, er liest</i> · <i>essen → du isst, er isst</i>.<hr class='gram-sep'><b>Pronúncia:</b> o <b>ö</b> (<i>mögen, hören</i>) é um “ê” com os lábios em bico. Dica: diga “ê” e arredonde a boca como para “ô”.<br><br><b>Cultura:</b> o futebol é paixão nacional (a Bundesliga é uma das ligas com maior público do mundo) e quase todo alemão pertence a algum <i>Verein</i> (clube/associação)."
  },
  ex: [
    ["Ich lese ___. (gosto de ler)", "gern", ["gern", "mag", "lieber"]],
    ["Ich ___ Jazz. (gosto de)", "mag", ["mag", "mage", "gern"]],
    ["___ du Rockmusik? (gosta de)", "Magst", ["Magst", "Mögst", "Mag"]],
    ["Ich spiele Tennis, aber ___ Fußball. (prefiro)", "lieber", ["lieber", "gern", "liebsten"]],
    ["Am ___ schwimme ich.", "liebsten", ["liebsten", "lieber", "gern"]],
    ["Er ___ ein Buch. (lê)", "liest", ["liest", "lest", "lesen"]],
    ["Du ___ sehr gern. (come)", "isst", ["isst", "esst", "ist"]],
    ["Ich ___ Gitarre. (toco)", "spiele", ["spiele", "mache", "höre"]],
    ["Kochst du gern? — Nein, ___ nicht.", "gar", ["gar", "sehr", "kein"]],
    ["Was machst du in deiner ___? (tempo livre)", "Freizeit", ["Freizeit", "Feierabend", "Musik"]]
  ]
}
);
