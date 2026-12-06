#!/usr/bin/env bash
# Evangelista Français — prepara o projeto no seu computador e abre no VS Code.
# Uso (dentro da pasta do projeto):  bash iniciar.sh
# Pode rodar quantas vezes quiser: só faz o que ainda falta.
set -euo pipefail
cd "$(dirname "$0")"

ok()   { printf '\033[32m✓\033[0m %s\n' "$*"; }
info() { printf '\033[36m→\033[0m %s\n' "$*"; }
erro() { printf '\033[31m✗\033[0m %s\n' "$*"; exit 1; }

info "Conferindo as ferramentas..."
command -v git >/dev/null || erro "Falta o git. Rode:  sudo apt install git"
command -v curl >/dev/null || erro "Falta o curl. Rode:  sudo apt install curl"

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
NODE_MAIOR="$(node -v 2>/dev/null | sed 's/v//; s/\..*//' || true)"
if [ -z "$NODE_MAIOR" ] || [ "$NODE_MAIOR" -lt 24 ]; then
  info "O Capacitor 9 precisa do Node 24 ou mais novo. Instalando pelo nvm (sem sudo)..."
  if [ ! -s "$NVM_DIR/nvm.sh" ]; then
    curl -fsSL https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
  fi
  . "$NVM_DIR/nvm.sh"
  nvm install 24
  nvm alias default 24
fi
ok "Node $(node -v)"

info "Instalando as dependências (npm)..."
if [ -f package-lock.json ]; then npm ci --no-fund --no-audit; else npm install --no-fund --no-audit; fi
ok "Dependências instaladas"

info "Copiando o site (www) para o projeto Android..."
npx cap sync android
ok "Android sincronizado"

chmod +x iniciar.sh instalar.sh atualizar.sh android/gradlew 2>/dev/null || true

if [ ! -d .git ]; then
  git init -q -b main
  if [ -n "$(git config user.email || true)" ]; then
    git add . && git commit -qm "Evangelista Français 1.0.0"
    ok "Repositório git local criado"
  else
    info "Git criado, mas falta seu nome e e-mail no git. Configure com git config --global user.name e user.email e rode de novo."
  fi
else
  ok "Repositório git já existe"
fi

if command -v code >/dev/null; then
  for ext in ritwickdey.LiveServer esbenp.prettier-vscode github.vscode-github-actions timonwong.shellcheck; do
    code --install-extension "$ext" >/dev/null 2>&1 || true
  done
  ok "Extensões do VS Code instaladas"
  info "Abrindo no VS Code..."
  code .
else
  info "Não achei o comando 'code'. Abra o VS Code e use Arquivo → Abrir Pasta → $(pwd)"
fi

echo
ok "Tudo pronto!"
echo "   Ver o site enquanto edita:  npm run site   e abra http://localhost:8080"
echo "   Depois de editar a pasta www:  npm run sync"
echo "   Primeira publicação no GitHub:  bash instalar.sh"
