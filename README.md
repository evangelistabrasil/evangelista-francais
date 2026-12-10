# Evans Languages 🇧🇷 🇫🇷 🇪🇸 🇩🇪 🇬🇧

**Comunicação sem fronteiras.** Cursos **completos** de **português do Brasil, francês, espanhol, alemão e inglês**, do **A1 ao C2** (os 6 níveis do Quadro Europeu), e a tutora de IA **RAQUEL**.

**O app fala 5 línguas:** português, espanhol, francês, alemão e inglês (botão da língua, ao lado da bandeira). Qualquer curso pode ser feito por quem fala qualquer uma delas. Menus e textos ficam em `www/linguas.js`. As explicações das lições aparecem na língua do aluno quando existem; senão, na língua de reserva (inglês → espanhol → português), com um aviso. Traduções novas de explicações entram com `window.EVANS_TRAD.push({ curso, lingua, licoes: { id: { t, d, v, g } } })`.
Site: <https://evanslanguages.com> (funciona offline) + app Android na Google Play. Made by Evangelista PS.

## Começar (no terminal)

```bash
cd ~/Projetos
unzip ~/Downloads/evans-languages.zip
cd evans-languages
bash iniciar.sh
```

O `iniciar.sh` instala o Node 24 (se faltar), as dependências, prepara o Android,
cria o git local, instala as extensões do VS Code e abre o projeto no VS Code.

## Onde editar

| Pasta / arquivo | O que é |
|---|---|
| `www/index.html` | estrutura da página |
| `www/style.css` | cores e visual |
| `www/app.js` | funcionamento (abas, exercícios, cartões, tutora, progresso) |
| `www/licoes1.js` | lições 1 a 10 |
| `www/licoes2.js` | lições 11 a 20 (fim do A1) |
| `www/licoes3.js` | A2 — lições 21 a 30 |
| `www/licoes4.js` | A2 — lições 31 a 40 |
| `www/licoes5.js` | B1 — lições 41 a 50 |
| `www/licoes6.js` | B1 — lições 51 a 60 |
| `www/licoes7.js` | B2 — lições 61 a 70 |
| `www/licoes8.js` | B2 — lições 71 a 80 |
| `www/licoes9.js` | C1 — lições 81 a 90 |
| `www/licoes10.js` | C1 — lições 91 a 100 |
| `www/licoes11.js` | C2 — lições 101 a 110 |
| `www/licoes12.js` | C2 — lições 111 a 120 |
| `www/privacidade.html` | política de privacidade (exigida pela Play Store) |
| `android/` | projeto Android (Capacitor 9), pacote `com.evangelistapsilva.evans` |
| `.github/workflows/compilar.yml` | compila APK + AAB na nuvem e publica o site |

## Comandos do dia a dia

```bash
npm run site
```
Abre o site em http://localhost:8080 para ver as mudanças (ou use o **Go Live** do VS Code).

```bash
npm run sync
```
Copia a pasta `www` para o Android depois de editar.

```bash
bash instalar.sh
```
Só na primeira vez: chave de assinatura, repositório no GitHub, segredos e GitHub Pages.

```bash
bash atualizar.sh 1.0.1 "o que mudou"
```
Publica nova versão: a nuvem compila e os arquivos chegam em `./loja`.

```bash
ENVIAR=1 bash atualizar.sh 1.0.2 "o que mudou"
```
A partir da 2ª versão: também envia ao Teste fechado da Play Store.

No VS Code, as mesmas ações estão em **Terminal → Executar Tarefa**.

## Plano, pontos e níveis
- **Plano** (aba 📅): o aluno escolhe 2, 3, 5 ou 7 lições por semana e o app calcula a data de término, a meta do dia e se está em dia ou atrasado.
- **Pontos**: melhor nota de cada lição (até 100) + 50 por lição concluída + 30 por 3 estrelas + 25 se feita no prazo do plano + 200 por nível completo + 2 por cartão (máx. 50/dia) + 10 por dia de estudo. Ranking: Débutant → Bronze (500) → Argent (3.500) → Or (9.000) → Diamant (16.000) → Maître (23.000).
- **Bloqueio**: cada nível só abre quando todas as lições do nível anterior estão concluídas (nota de 50% ou mais): A1 → A2 → B1 → B2 → C1 → C2.

## Tutora IA com a RAQUEL IA
No app: Tutora → ⚙️ Servidor da IA → endereço do seu Ollama (`/api/chat`).
O Ollama precisa de `OLLAMA_ORIGINS=*` no serviço.

## Adicionar lições
Copie um bloco `{ id: …, fr: …, dlg: […], voc: […], gram: {…}, ex: […] }` em `licoes12.js`
(ou crie `licoes13.js` e inclua no `index.html` e no `sw.js`).
Os níveis ficam na constante `NIVEIS` no início do `app.js` (A1 = 1–20, A2 = 21–40, B1 = 41–60, B2 = 61–80, C1 = 81–100, C2 = 101–120).
Para criar um módulo extra (ex.: preparação DELF/DALF), acrescente um item em `NIVEIS` com os textos `nivel_XX` e `parabensXX`.

## Conteúdo ampliado (todas as lições)

Cada lição tem 12 falas no diálogo, 18 palavras, 10 frases de completar e um quadro extra de gramática com dica cultural.
O conteúdo extra fica em arquivos separados, um por nível, fáceis de revisar:

- `www/licoes-a1-mais.js` (lições 1–20)
- `www/licoes-a2-mais.js` (21–40)
- `www/licoes-b1-mais.js` (41–60)
- `www/licoes-b2-mais.js` (61–80)
- `www/licoes-c1-mais.js` (81–100)
- `www/licoes-c2-mais.js` (101–120)

Os exercícios são sorteados a cada vez (cerca de 20 questões por lição).

## Contas, compra e anúncios

- Cadastro com e-mail/senha ou conta Google (Firebase); progresso salvo na nuvem.
- A1 e A2 grátis. B1 a C2: compra única no Google Play **ou** 1 anúncio premiado (AdMob) por lição — só no app Android.
- Configuração passo a passo: **CONFIGURAR-CONTAS-E-PAGAMENTOS.md** (dados em `www/config.js`, regras em `firestore.rules`).

## Testar no Android (laboratório de celulares virtuais)

```bash
./testar-android.sh          # usa o celular ligado ou liga o primeiro da lista
./testar-android.sh cel05    # liga e usa o cel05
```

O script confere Node 24 e Java 21, compila o APK de teste (`saida/EVANS-teste.apk`),
instala no celular virtual, abre o app, verifica se ele não fechou e tira uma foto da tela.
Sem o `google-services.json` de verdade, ele usa um provisório só durante a compilação:
o app abre em modo demonstração (contas locais, compra simulada, anúncio de teste do Google).
