#!/usr/bin/env bash
# Evans Languages — publicar nova versão
# Uso:  bash atualizar.sh 1.0.1 "o que mudou"
# Faz: commit + tag no GitHub → a nuvem compila APK/AAB e atualiza o site →
#      baixa os arquivos para ./loja → envia ao Teste fechado da Play (se ENVIAR=1)
set -euo pipefail
cd "$(dirname "$0")"
REPO="evangelistabrasil/evans-languages"
PACOTE="com.evangelistapsilva.evans"
V="${1:?Informe a versão, ex.: bash atualizar.sh 1.0.1 \"notas\"}"
NOTAS="${2:-Melhorias}"

sed -i "s/const V = \"[a-z-]*-[0-9][^\"]*\"/const V = \"evans-languages-$V\"/" www/sw.js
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

mkdir -p loja && rm -f loja/*.apk loja/*.aab
gh run download "$RUN" -R "$REPO" -n evans-languages -D loja
ls -lh loja

# A PRIMEIRA versão de um app novo precisa ser enviada à mão no Play Console;
# a partir da segunda, rode com:  ENVIAR=1 bash atualizar.sh 1.0.1 "notas"
# Se o seu ~/enviar_play.py usa outros argumentos, ajuste a linha abaixo.
if [ "${ENVIAR:-0}" = 1 ]; then
  python3 "$HOME/enviar_play.py" --app "$PACOTE" --aab "loja/Evans-Languages-playstore.aab" --faixa alpha --notas "$NOTAS"
fi
echo "✓ v$V publicada."
