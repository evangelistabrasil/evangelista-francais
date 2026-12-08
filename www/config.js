// EVANS — Curso de Francês: configuração de contas, pagamentos e anúncios.
// Projeto Firebase: curso-de-frances-evans (a chave web do Firebase é pública por natureza;
// a segurança vem das regras do Firestore e da confirmação de e-mail).
// Preencha com os dados do SEU projeto. Veja o guia CONFIGURAR-CONTAS-E-PAGAMENTOS.md.
// Enquanto "firebase.apiKey" estiver vazio, o app funciona em MODO DEMONSTRAÇÃO:
// as contas ficam só no aparelho e o login com Google fica desativado.
window.EF_CONFIG = {
  // Firebase → Configurações do projeto → Seus apps → App da Web → "firebaseConfig"
  firebase: {
    apiKey: "AIzaSyDihKDlBMbacsggv54Me1SFy6nPF5MkPoI",
    authDomain: "curso-de-frances-evans.firebaseapp.com",
    projectId: "curso-de-frances-evans",
    storageBucket: "curso-de-frances-evans.firebasestorage.app",
    messagingSenderId: "198610549598",
    appId: "1:198610549598:web:e89d0dd8e8e60d4ae6adcf"
  },
  firebaseVersao: "12.19.0",

  // Google Play Console → Monetizar → Produtos → Produtos únicos (vitalício, não consumível)
  produtoPremium: "evangelista_premium_b1_c2",
  // Google Play Console → Monetizar → Produtos → Assinaturas: plano anual PRÉ-PAGO (sem renovação automática)
  produtoAnual: "evans_premium_anual",
  planoAnual: "anual-prepago",
  // Função do Firebase que confere a compra no Google Play e libera o Premium também no site.
  // Só ligue (true) depois de publicar a função (precisa do plano Blaze).
  servidorPremium: false,
  verificarCompraUrl: "https://southamerica-east1-curso-de-frances-evans.cloudfunctions.net/verificarCompra",

  // AdMob → Apps → Evans Languages → bloco "Premiado - liberar licao" (rewarded).
  // Enquanto o app está em teste fechado, "anunciosDeTeste: true" mostra anúncios de TESTE
  // (nunca clique nos seus próprios anúncios reais). Mude para false só ao lançar em produção.
  admob: {
    premiadoAndroid: "ca-app-pub-6404729125968441/3743475208",
    anunciosDeTeste: true
  },

  // Primeira lição paga (B1 começa na 41)
  primeiraLicaoPaga: 41,

  // RAQUEL — IA dentro do celular (lições A1 e A2). O modelo fica num "release" do GitHub
  // e o app baixa uma vez. Para trocar o modelo, mude o endereço e o tamanho.
  raquel: {
    nome: "Gemma 3n E2B",
    arquivo: "gemma-3n-E2B-it-int4.task",
    partes: [
      "https://github.com/evangelistabrasil/evans-languages/releases/download/raquel-modelo-2/gemma-3n-E2B-it-int4.task.parte1",
      "https://github.com/evangelistabrasil/evans-languages/releases/download/raquel-modelo-2/gemma-3n-E2B-it-int4.task.parte2"
    ],
    parteBytes: 1992294400,
    bytes: 3136226711,
    ramMinGB: 5.3,   // abaixo disso avisa que pode ficar lenta
    ramBloqGB: 3.5,  // abaixo disso não deixa baixar
    ateLicao: 40
  },

  // Link da página do app na Play Store (usado no site)
  linkPlayStore: "https://play.google.com/store/apps/details?id=com.evangelistapsilva.evans"
};
