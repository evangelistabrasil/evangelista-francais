#!/usr/bin/env bash
# Evans Languages — publica a função verificarCompra e as regras do Firestore.
# Só funciona com o plano Blaze ativo no Firebase.
# Uso: bash publicar_servidor.sh
set -euo pipefail
cd "$(dirname "$0")"
command -v firebase >/dev/null || { echo "✗ Instale antes: npm install -g firebase-tools   (sem sudo)"; exit 1; }
(cd functions && npm ci --no-audit --no-fund)
firebase deploy --only functions,firestore:rules --project curso-de-frances-evans
echo ""
echo "✔ Função publicada. Agora:"
echo "  1) peça ao Claude para dar à função acesso de leitura aos pedidos no Play Console;"
echo "  2) mude servidorPremium para true em www/config.js e gere uma versão nova do app."
