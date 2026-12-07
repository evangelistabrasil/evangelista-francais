#!/usr/bin/env bash
# EVANS — Curso de Francês: compila o app de TESTE e instala num celular virtual do laboratório.
# Uso:  ./testar-android.sh            (usa o celular que já estiver ligado, ou liga o primeiro da lista)
#       ./testar-android.sh cel05      (liga e usa o celular virtual cel05)
#       ./testar-android.sh usb        (instala no SEU celular, ligado no cabo USB ou pareado pelo Wi-Fi)
#       ./testar-android.sh apk        (só gera o APK, para instalar à mão)
#
# Sem o google-services.json de verdade, o script cria um provisório só durante a compilação
# e apaga no fim. O app abre em modo demonstração: contas locais, anúncio e compra simulados.
set -euo pipefail
cd "$(dirname "$0")"

PACOTE="com.evangelistapsilva.evans"
CEL="${1:-}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/android-lab/sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
[ -d "$HOME/android-lab/avd" ] && export ANDROID_AVD_HOME="${ANDROID_AVD_HOME:-$HOME/android-lab/avd}"
ADB="$ANDROID_HOME/platform-tools/adb"
EMU="$ANDROID_HOME/emulator/emulator"

ok()   { printf '\e[32m✔\e[0m %s\n' "$*"; }
info() { printf '\e[36m›\e[0m %s\n' "$*"; }
erro() { printf '\e[31m✘ %s\e[0m\n' "$*"; exit 1; }

# ---------- 1. ferramentas ----------
info "Verificando ferramentas"
[ -x "$ADB" ] || erro "Não achei o SDK em $ANDROID_HOME (defina ANDROID_HOME=/caminho/do/sdk)"
command -v node >/dev/null || erro "Falta o Node.js 24+"
NODE_V=$(node -p 'process.versions.node.split(".")[0]')
[ "$NODE_V" -ge 24 ] || erro "O Capacitor 9 precisa do Node 24+ (você tem o $(node -v)). Instale com: nvm install 24"
command -v java >/dev/null || erro "Falta o Java 21: sudo apt install openjdk-21-jdk"
JAVA_V=$(java -version 2>&1 | sed -n 's/.*version "\([0-9]*\).*/\1/p' | head -1)
[ "${JAVA_V:-0}" -ge 21 ] || erro "Precisa do Java 21+ (você tem o $JAVA_V): sudo apt install openjdk-21-jdk"
echo "sdk.dir=$ANDROID_HOME" > android/local.properties
ok "Node $(node -v), Java $JAVA_V, SDK em $ANDROID_HOME"

# ---------- 2. Firebase provisório (só se faltar o de verdade) ----------
GS="android/app/google-services.json"
PROVISORIO=0
if [ ! -f "$GS" ]; then
  PROVISORIO=1
  cat > "$GS" <<EOF
{"project_info":{"project_number":"000000000000","project_id":"evans-teste-local","storage_bucket":"evans-teste-local.appspot.com"},
 "client":[{"client_info":{"mobilesdk_app_id":"1:000000000000:android:0000000000000000","android_client_info":{"package_name":"$PACOTE"}},
 "oauth_client":[],"api_key":[{"current_key":"AIzaSy-TESTE-LOCAL-NAO-PUBLICAR-0000000"}],
 "services":{"appinvite_service":{"other_platform_oauth_client":[]}}}],"configuration_version":"1"}
EOF
  trap '[ "$PROVISORIO" = 1 ] && rm -f "$GS"' EXIT
  info "Usando um Firebase provisório só para este teste (será apagado no fim)"
fi

# ---------- 3. compilar ----------
# a tela de abertura virou .jpg; um splash.png antigo ao lado causaria "recurso duplicado"
find android/app/src/main/res -name splash.png -exec sh -c 'for f; do [ -f "${f%.png}.jpg" ] && rm -f "$f"; done' sh {} +
info "Instalando dependências"
if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi
info "Copiando o site para o app"
npx cap sync android
info "Compilando o APK de teste (a primeira vez demora alguns minutos)"
(cd android && chmod +x gradlew && ./gradlew assembleDebug --console=plain -q)
APK="android/app/build/outputs/apk/debug/app-debug.apk"
[ -f "$APK" ] || erro "O APK não foi gerado"
mkdir -p saida && cp "$APK" saida/EVANS-teste.apk
ok "APK pronto: saida/EVANS-teste.apk ($(du -h "$APK" | cut -f1))"

# ---------- 4. aparelho ----------
if [ "$CEL" = apk ]; then
  ok "Pronto. Mande saida/EVANS-teste.apk para o celular e toque nele para instalar."
  exit 0
fi
"$ADB" start-server >/dev/null
if [ "$CEL" = usb ]; then
  LIGADO=$("$ADB" devices | awk 'NR>1 && $2=="device" && $1 !~ /^emulator-/{print $1; exit}')
  if [ -z "$LIGADO" ]; then
    "$ADB" devices | grep -q "no permissions" && erro "O Linux não deu permissão ao adb. Rode: echo 'SUBSYSTEM==\"usb\", ATTR{idVendor}==\"2717\", MODE=\"0666\", GROUP=\"plugdev\"' | sudo tee /etc/udev/rules.d/51-android.rules && sudo udevadm control --reload-rules && sudo udevadm trigger; depois tire e coloque o cabo."
    "$ADB" devices | grep -q unauthorized && erro "Desbloqueie o celular e toque em PERMITIR na mensagem \"Permitir depuração USB?\", depois rode de novo."
    erro "Celular não encontrado. Ligue o cabo USB e ative: Configurações → Opções do desenvolvedor → Depuração USB."
  fi
else
  LIGADO=$("$ADB" devices | awk 'NR>1 && $2=="device"{print $1; exit}')
  if [ -z "$LIGADO" ] || [ -n "$CEL" ]; then
    [ -n "$CEL" ] || CEL=$("$EMU" -list-avds | head -1)
    [ -n "$CEL" ] || erro "Nenhum celular virtual encontrado"
    info "Ligando o celular virtual $CEL"
    nohup "$EMU" -avd "$CEL" -no-snapshot-save >/tmp/emulador-$CEL.log 2>&1 &
    "$ADB" wait-for-device
    until [ "$("$ADB" shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]; do sleep 2; done
    LIGADO=$("$ADB" devices | awk 'NR>1 && $2=="device"{print $1; exit}')
  fi
fi
A=("$ADB" -s "$LIGADO")
ok "Aparelho: $("${A[@]}" shell getprop ro.product.model | tr -d '\r') (Android $("${A[@]}" shell getprop ro.build.version.release | tr -d '\r'))"

# ---------- 5. instalar, abrir e conferir ----------
info "Instalando e abrindo o app"
if ! SAIDA=$("${A[@]}" install -r saida/EVANS-teste.apk 2>&1); then
  case "$SAIDA" in
    *INSTALL_FAILED_UPDATE_INCOMPATIBLE*|*signatures*)
      info "Já existe outra versão do app (da Play Store) com outra assinatura. Removendo para instalar a de teste."
      "${A[@]}" uninstall "$PACOTE" >/dev/null; "${A[@]}" install saida/EVANS-teste.apk >/dev/null ;;
    *USER_RESTRICTED*|*canceled*)
      erro "O celular bloqueou a instalação. Na Xiaomi: Opções do desenvolvedor → ative \"Instalar via USB\" (e confirme na tela do celular), depois rode de novo." ;;
    *) echo "$SAIDA"; erro "Não consegui instalar" ;;
  esac
fi
"${A[@]}" logcat -c
"${A[@]}" shell am start -n "$PACOTE/.MainActivity" >/dev/null
sleep 10
if "${A[@]}" shell pidof "$PACOTE" >/dev/null; then
  ok "O app abriu e continua rodando"
else
  printf '\e[31m✘ O app fechou. Erro:\e[0m\n'
  "${A[@]}" logcat -d -s AndroidRuntime:E | tail -40
  exit 1
fi
ERROS_JS=$("${A[@]}" logcat -d -s Capacitor/Console:E chromium:E | grep -v "^-" | tail -15 || true)
[ -z "$ERROS_JS" ] && ok "Nenhum erro de JavaScript" || { info "Mensagens de erro do JavaScript:"; echo "$ERROS_JS"; }
"${A[@]}" exec-out screencap -p > saida/tela-inicial.png && ok "Captura de tela: saida/tela-inicial.png"

cat <<'TXT'

Roteiro de teste no celular:
  1. Criar conta (e-mail e senha). Em modo demonstração a conta fica só no aparelho.
  2. Abrir a lição 1, ouvir o diálogo (voz em francês) e fazer os exercícios.
  3. Errar e acertar de propósito: o peixinho fica triste e feliz.
  4. Abrir uma lição do B1 (41+): "ver anúncio" mostra um anúncio de TESTE do Google
     (pode tocar nele, é de teste); "comprar" é simulado, porque o app ainda não está na Play Store.
  5. Fechar o app, abrir de novo e conferir se o progresso ficou salvo.
  6. Girar a tela e testar o botão Voltar do Android.
Para ver o console do app: Chrome no notebook → chrome://inspect
TXT
