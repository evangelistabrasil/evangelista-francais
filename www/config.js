// Evangelista Français — configuração de contas, pagamentos e anúncios.
// Preencha com os dados do SEU projeto. Veja o guia CONFIGURAR-CONTAS-E-PAGAMENTOS.md.
// Enquanto "firebase.apiKey" estiver vazio, o app funciona em MODO DEMONSTRAÇÃO:
// as contas ficam só no aparelho e o login com Google fica desativado.
window.EF_CONFIG = {
  // Firebase → Configurações do projeto → Seus apps → App da Web → "firebaseConfig"
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  firebaseVersao: "12.19.0",

  // Google Play Console → Monetizar → Produtos → Produtos no app (produto único, não consumível)
  produtoPremium: "evangelista_premium_b1_c2",

  // AdMob → Apps → Blocos de anúncios → "Premiado" (rewarded).
  // O ID abaixo é o bloco de TESTE oficial do Google. Troque pelo seu antes de publicar
  // e mude "anunciosDeTeste" para false.
  admob: {
    premiadoAndroid: "ca-app-pub-3940256099942544/5224354917",
    anunciosDeTeste: true
  },

  // Primeira lição paga (B1 começa na 41)
  primeiraLicaoPaga: 41,

  // Link da página do app na Play Store (usado no site)
  linkPlayStore: "https://play.google.com/store/apps/details?id=io.github.evangelistabrasil.francaishps"
};
