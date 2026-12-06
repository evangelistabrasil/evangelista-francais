#!/usr/bin/env bash
# Evangelista Français — publicar nova versão
# Uso:  bash atualizar.sh 1.0.1 "o que mudou"
# Faz: commit + tag no GitHub → a nuvem compila APK/AAB e atualiza o site →
#      baixa os arquivos para ./loja → envia ao Teste fechado da Play (se ENVIAR=1)
set -euo pipefail
cd "$(dirname "$0")"
REPO="evangelistabrasil/evangelista-francais"
PACOTE="io.github.evangelistabrasil.francaishps"
V="${1:?Informe a versão, ex.: bash atualizar.sh 1.0.1 \"notas\"}"
NOTAS="${2:-Melhorias}"

sed -i "s/const V = \"evangelista-francais-[^\"]*\"/const V = \"evangelista-francais-$V\"/" www/sw.js
sed -i "s/\"version\": \"[^\"]*\"/\"version\": \"$V\"/" package.json
npx cap sync android

git add -A
if git diff --cached --quiet && git rev-parse "v$V" >/dev/null 2>&1; then echo "Nada mudou."; exit 0; fi
git commit -m "v$V: $NOTAS" || true
git tag -a "v$V" -m "$NOTAS"
git push origin main --tags

echo "⏳ Compilando na nuvem…"
sleep 8
RUN=$(gh run list -R "$REPO" --workflow compilar.yml --limit 1 --json databaseId -q '.[0].databaseId')
gh run watch "$RUN" -R "$REPO" --exit-status

mkdir -p loja && rm -f loja/*
gh run download "$RUN" -R "$REPO" -n evangelista-francais -D loja
ls -lh loja

# A PRIMEIRA versão de um app novo precisa ser enviada à mão no Play Console;
# a partir da segunda, rode com:  ENVIAR=1 bash atualizar.sh 1.0.1 "notas"
# Se o seu ~/enviar_play.py usa outros argumentos, ajuste a linha abaixo.
if [ "${ENVIAR:-0}" = 1 ]; then
  python3 "$HOME/enviar_play.py" "$PACOTE" "loja/Evangelista-Francais-playstore.aab" "$NOTAS"
fi
echo "✓ v$V publicada."
