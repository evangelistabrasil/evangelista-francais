# Configurar contas, pagamento e anúncios — Evans Languages

O código já está pronto. Faltam só as configurações que **dependem das suas contas** (Firebase, Google Play e AdMob). Enquanto elas não forem feitas, o app funciona em **modo demonstração**: as contas ficam só no aparelho, o login com Google fica desativado e, no site, o bloqueio Premium mostra botões “Simular anúncio / Simular compra”.

> ⚠️ **Importante:** o app Android **não abre** sem o arquivo `android/app/google-services.json` (passo 1.6). Para testar antes disso, use `./testar-android.sh`, que cria um provisório só durante a compilação.

---

## 1. Firebase (contas e progresso na nuvem) — grátis

1. Entre em <https://console.firebase.google.com> com a sua conta Google → **Criar projeto** → nome `Evans Languages` (o ID `curso-de-frances-evans` não muda) (o Google Analytics pode ficar desligado).
2. **Authentication → Começar → Método de login** e ative:
   - **E-mail/senha**
   - **Google** (escolha seu e-mail de suporte)
   Ainda em **Authentication**:
   - **Modelos → Verificação de endereço de e-mail**: troque o idioma do modelo para **português**, o nome do remetente para `Evans Languages` e salve. É o e-mail com o link que o aluno precisa tocar para confirmar a conta (o app só libera as lições depois disso).
   - Faça o mesmo no modelo **Redefinição de senha**.
   - **Configurações → Política de senha**: tamanho mínimo **6**, sem exigir tipos de caractere (o aluno pode usar símbolos à vontade). Modo **Exigir**.
   - **Configurações → Ações do usuário**: deixe **Proteção contra enumeração de e-mail** ligada.
3. **Firestore Database → Criar banco de dados** → modo **produção** → região `eur3 (europe-west)`.
   Depois, na aba **Regras**, apague tudo, cole o conteúdo do arquivo `firestore.rules` deste projeto e clique em **Publicar**.
4. **Configurações do projeto (engrenagem) → Seus apps → ícone `</>` (Web)** → apelido `site` → registrar.
   Copie os valores de `firebaseConfig` e cole em **`www/config.js`**, dentro de `firebase: { ... }`.
5. Ainda em **Seus apps → Adicionar app → Android**:
   - Nome do pacote: `com.evangelistapsilva.evans`
   - **SHA-1** da sua chave de assinatura. No terminal:
     ```bash
     keytool -list -v -keystore ~/CAMINHO/DA/SUA/francais.jks | grep SHA1
     # chave de depuração (para testar pelo Android Studio):
     keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey -storepass android | grep SHA1
     ```
     Adicione os dois SHA-1 (o botão “Adicionar impressão digital” aceita vários).
6. Baixe o **`google-services.json`** e coloque em `android/app/google-services.json`.
   (Ele já está no `.gitignore`, não vai para o GitHub.)
7. **Authentication → Configurações → Domínios autorizados → Adicionar domínio:** `evangelistabrasil.github.io` (para o login funcionar no site).
8. Para o GitHub Actions compilar o app, crie o segredo com o arquivo:
   ```bash
   base64 -w0 android/app/google-services.json | gh secret set GOOGLE_SERVICES_B64
   ```

**Depois de publicar na Play Store:** em Play Console → *Testar e lançar → Configuração → Integridade do app → Assinatura de apps*, copie o **SHA-1 da chave de assinatura do app** e adicione também no Firebase (passo 5). Baixe o `google-services.json` de novo. Sem isso, o login com Google falha na versão instalada pela loja.

---

## 2. Google Play (compra única B1–C2)

1. Play Console → **Configuração → Perfil de pagamentos**: crie o perfil de comerciante (necessário para vender).
2. Envie um AAB para o **Teste interno** (a biblioteca de cobrança já adiciona a permissão de compra).
3. **Monetizar com o Google Play → Produtos → Produtos únicos → Criar produto**:
   - ID do produto: **`evangelista_premium_b1_c2`** (exatamente igual ao `www/config.js`)
   - Nome: *Níveis B1 a C2 — acesso vitalício*
   - Defina o preço e **ative** o produto.
4. **Configuração → Teste de licença**: adicione os e-mails dos testadores. Para eles, a compra é de teste (não cobra de verdade).
5. **Conteúdo do app**:
   - *Anúncios*: marque **Sim, meu app contém anúncios**.
   - *Segurança dos dados*: declare **Informações pessoais (nome, e-mail)**, **Atividade no app (progresso)**, **Identificadores do dispositivo (anúncios)** e **Histórico de compras**; dados criptografados em trânsito; o usuário **pode pedir a exclusão** (link: a sua página `privacidade.html`).
   - *Exclusão de conta*: informe o link `https://evangelistabrasil.github.io/evans-languages/privacidade.html` (seção 6).

---

## 3. AdMob (anúncios premiados)

1. Entre em <https://admob.google.com> → **Apps → Adicionar app** → Android → (se ainda não estiver na loja, escolha “não está publicado”) → nome *EVANS — Curso de Francês*.
2. Copie o **ID do app** (`ca-app-pub-XXXXXXXX~YYYYYYYY`) e troque no arquivo
   `android/app/src/main/AndroidManifest.xml`, na linha `com.google.android.gms.ads.APPLICATION_ID`.
3. **Blocos de anúncios → Adicionar → Premiado** → nome `licao_premiada` → recompensa `1 lição`.
   Copie o ID do bloco (`ca-app-pub-XXXXXXXX/ZZZZZZZZ`) e cole em `www/config.js` → `admob.premiadoAndroid`.
4. **Privacidade e mensagens → RGPD (Europa)**: crie e **publique** a mensagem de consentimento. O app já mostra o formulário automaticamente para quem está na Europa.
5. Antes de publicar de verdade, em `www/config.js` mude `anunciosDeTeste: true` para `false`.
   **Nunca clique nos seus próprios anúncios reais** — o AdMob pode suspender a conta. Para testar, use os IDs de teste.
6. (Recomendado) Crie o arquivo `app-ads.txt` que o AdMob mostra e publique no seu site de desenvolvedor.

---

## 4. Ligar o bloqueio de verdade

Em `www/app.js`, linha 13:

```js
const MODO_TESTE = false;
```

Isso volta a exigir que o aluno conclua cada nível antes do próximo e tira os botões “Simular” do site.

---

## 5. Atualizar e testar no seu computador

```bash
cd ~/Projetos/evangelista-francais
source ~/.nvm/nvm.sh && nvm use 24
npm install
npx cap sync android
cd android && ./gradlew assembleDebug
adb install -r app/build/outputs/apk/debug/app-debug.apk
```

Teste num celular virtual **com Google Play** (o seu laboratório):
- criar conta com e-mail e entrar com Google;
- abrir uma lição do B1 → **Assistir anúncio** (aparece “Test Ad”) → a lição é liberada;
- **Liberar B1 a C2** com uma conta de teste de licença → compra de teste.

---

## 6. Publicar na Play Store — roteiro completo

1. **Configurar as contas** (partes 1 a 3 acima): Firebase, produto `evangelista_premium_b1_c2` e AdMob.
2. **Ligar o modo de verdade:** `MODO_TESTE = false` em `www/app.js` e `anunciosDeTeste: false` em `www/config.js`.
3. **Testar com Firebase real** no seu celular (`./testar-android.sh usb`): criar conta, receber o e-mail, confirmar, entrar com Google, fechar e abrir o app (o progresso volta da nuvem).
4. **Gerar o AAB assinado** pelo GitHub (tag `v1.0.0`) ou no terminal com a sua chave `francais.jks`.
5. **Play Console → Criar app** (se ainda não criou) e preencher **Conteúdo do app**: política de privacidade, anúncios, segurança dos dados, exclusão de conta, classificação de conteúdo (questionário IARC), público-alvo (a partir de 13 anos é o mais simples por causa dos anúncios), app de notícias: não.
6. **Página da loja:** nome (até 30 caracteres), descrição curta (80), descrição completa, ícone 512×512, imagem de destaque 1024×500 e pelo menos 2 capturas de tela do celular.
7. **Teste interno → Criar versão → enviar o AAB** (ou `~/enviar_play.py`). Os testadores convidados instalam pelo link.
8. Copie o **SHA-1 da chave de assinatura do app** (Integridade do app) para o Firebase e baixe o `google-services.json` de novo (sem isso o Google falha na versão da loja).
9. Contas pessoais novas precisam de **teste fechado com pelo menos 12 testadores por 14 dias** antes de pedir o acesso à produção.
10. **Produção → Criar versão → enviar para revisão.** A revisão costuma levar de alguns dias a uma semana.

---

## Como funciona (resumo)

| Item | Onde fica |
|---|---|
| Conta e login (e-mail, Google) | Firebase Authentication |
| Progresso na nuvem | Firestore `alunos/{uid}` (mescla aparelho + nuvem, mantendo o melhor de cada) |
| Compra B1–C2 | Google Play (conferida sempre que o app abre; reembolso tira o acesso) |
| Lições liberadas por anúncio | progresso do aluno (1 anúncio = 1 lição, para sempre) |
| Site (GitHub Pages) | A1 e A2 grátis; B1–C2 mostram o botão “Baixar na Google Play” |

**Segurança:** a compra é sempre conferida no Google Play, não na nuvem. Um próximo passo opcional é validar compras num servidor (Cloud Functions + API do Google Play), o que exige o plano pago do Firebase.
