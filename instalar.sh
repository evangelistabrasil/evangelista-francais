#!/usr/bin/env bash
# EVANS — Curso de Francês: primeira instalação no GitHub (rodar UMA vez, depois do iniciar.sh)
# Cria a chave de assinatura, o repositório no GitHub, os segredos e liga o GitHub Pages.
set -euo pipefail
cd "$(dirname "$0")"
REPO="evangelistabrasil/evangelista-francais"
CHAVES="$HOME/.evangelista-francais"

command -v gh >/dev/null || { echo "Instale o GitHub CLI: sudo apt install gh  e depois: gh auth login"; exit 1; }
command -v keytool >/dev/null || { echo "Instale o Java: sudo apt install openjdk-21-jdk-headless"; exit 1; }
gh auth status >/dev/null 2>&1 || gh auth login

mkdir -p "$CHAVES"; chmod 700 "$CHAVES"
if [ ! -f "$CHAVES/francais.jks" ]; then
  SENHA="$(openssl rand -base64 24 | tr -dc 'A-Za-z0-9' | head -c 24)"
  echo "$SENHA" > "$CHAVES/senha.txt"; chmod 600 "$CHAVES/senha.txt"
  keytool -genkeypair -v -keystore "$CHAVES/francais.jks" -alias francaishps -keyalg RSA -keysize 4096 \
    -validity 10000 -storepass "$SENHA" -keypass "$SENHA" -dname "CN=Evangelista P. Silva, C=BR"
  echo "✓ Chave criada em $CHAVES (faça backup!)"
fi

if [ ! -d .git ]; then git init -b main; fi
if ! git rev-parse HEAD >/dev/null 2>&1; then git add . && git commit -m "EVANS — Curso de Francês 1.0.0"; fi
gh repo view "$REPO" >/dev/null 2>&1 || gh repo create "$REPO" --public --source . --push \
  --description "EVANS — Curso de Francês do A1 ao C2, com áudio, exercícios e cartões. Made by Evangelista P. Silva"

base64 -w0 "$CHAVES/francais.jks" | gh secret set CHAVE_B64 -R "$REPO"
gh secret set CHAVE_SENHA -R "$REPO" < "$CHAVES/senha.txt"
if [ -f android/app/google-services.json ]; then
  base64 -w0 android/app/google-services.json | gh secret set GOOGLE_SERVICES_B64 -R "$REPO"
  echo "✓ google-services.json enviado como segredo"
else
  echo "⚠ Falta android/app/google-services.json (baixe do Firebase) — o app não compila sem ele"
fi

gh api -X POST "repos/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || \
gh api -X PUT  "repos/$REPO/pages" -f build_type=workflow >/dev/null 2>&1 || true

echo
echo "SHA-1 da chave de publicação (cole no Firebase → Configurações → app Android EVANS):"
keytool -exportcert -alias francaishps -keystore "$CHAVES/francais.jks" -storepass "$(cat "$CHAVES/senha.txt")" 2>/dev/null \
  | sha1sum | awk '{print toupper($1)}' | sed 's/../&:/g;s/:$//'
echo
echo "✓ Pronto! Agora publique a primeira versão:  bash atualizar.sh 1.0.0 \"Primeira versão\""
echo "  Site: https://evangelistabrasil.github.io/evangelista-francais/"
