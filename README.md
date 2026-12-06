# Evangelista Français 🇫🇷

Curso de francês níveis **A1 e A2** — 40 lições, explicações em **português e espanhol**.
Site (funciona offline) + app Android. Made by Evangelista P. Silva.

## Começar (no terminal)

```bash
cd ~/Projetos
unzip ~/Downloads/evangelista-francais.zip
cd evangelista-francais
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
| `www/privacidade.html` | política de privacidade (exigida pela Play Store) |
| `android/` | projeto Android (Capacitor 9), pacote `io.github.evangelistabrasil.francaishps` |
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
- **Pontos**: melhor nota de cada lição (até 100) + 50 por lição concluída + 30 por 3 estrelas + 25 se feita no prazo do plano + 200 por nível completo + 2 por cartão (máx. 50/dia) + 10 por dia de estudo. Ranking: Débutant → Bronze → Argent → Or → Diamant → Maître.
- **Bloqueio**: o A2 só abre quando as 20 lições do A1 estão concluídas (nota de 50% ou mais).

## Tutora IA com a RAQUEL IA
No app: Tutora → ⚙️ Servidor da IA → endereço do seu Ollama (`/api/chat`).
O Ollama precisa de `OLLAMA_ORIGINS=*` no serviço.

## Adicionar lições
Copie um bloco `{ id: …, fr: …, dlg: […], voc: […], gram: {…}, ex: […] }` em `licoes4.js`
(ou crie `licoes5.js` e inclua no `index.html` e no `sw.js`).
Os níveis ficam na constante `NIVEIS` no início do `app.js` (A1 = 1–20, A2 = 21–40).
Para um nível B1, acrescente `{ cod: "B1", nome: "Intermédiaire", de: 41, ate: 60 }`.
