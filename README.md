# Evangelista Français 🇫🇷

Curso de francês nível A1 — 20 lições, explicações em **português e espanhol**.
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
| `www/licoes2.js` | lições 11 a 20 |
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

## Tutora IA com a RAQUEL IA
No app: Tutora → ⚙️ Servidor da IA → endereço do seu Ollama (`/api/chat`).
O Ollama precisa de `OLLAMA_ORIGINS=*` no serviço.

## Adicionar lições
Copie um bloco `{ id: …, fr: …, dlg: […], voc: […], gram: {…}, ex: […] }` em `licoes2.js`
(ou crie `licoes3.js` e inclua no `index.html` e no `sw.js`).
