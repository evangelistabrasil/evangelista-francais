// Evans Languages — função que confere no Google Play a compra feita no app
// e grava o direito ao Premium em /direitos/{uid} (o aluno só lê; só esta função escreve).
// Assim o site também libera B1–C2 para quem comprou no app.
// Made by Evangelista P. Silva
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { androidpublisher, auth } = require("@googleapis/androidpublisher");
const crypto = require("crypto");

initializeApp();
const PACOTE = "com.evangelistapsilva.evans";
const VITALICIO = "evangelista_premium_b1_c2";
const ANUAL = "evans_premium_anual";
const ATIVOS = ["SUBSCRIPTION_STATE_ACTIVE", "SUBSCRIPTION_STATE_IN_GRACE_PERIOD"];

let api = null;
const play = () => api || (api = androidpublisher({
  version: "v3",
  auth: new auth.GoogleAuth({ scopes: ["https://www.googleapis.com/auth/androidpublisher"] })
}));

async function conferir(tipo, token) {
  try {
    if (tipo === "vitalicio") {
      const r = await play().purchases.products.get({ packageName: PACOTE, productId: VITALICIO, token });
      if (r.data.purchaseState !== 0) return null;          // 0 = comprado (1 = cancelado, 2 = pendente)
      return { tipo: "vitalicio", ate: null };
    }
    if (tipo === "anual") {
      const r = await play().purchases.subscriptionsv2.get({ packageName: PACOTE, token });
      const item = (r.data.lineItems || []).find(l => l.productId === ANUAL);
      if (!item || !ATIVOS.includes(r.data.subscriptionState)) return null;
      return { tipo: "anual", ate: item.expiryTime };          // data real de vencimento, vinda do Google
    }
  } catch (e) {
    console.warn("play", tipo, e.code || "", e.message);
    if (e.code === 401 || e.code === 403) throw new HttpsError("internal", "Sem permissão para consultar o Google Play.");
    return null;
  }
  return null;
}

exports.verificarCompra = onCall({ region: "southamerica-east1", maxInstances: 5 }, async req => {
  if (!req.auth) throw new HttpsError("unauthenticated", "Entre na sua conta primeiro.");
  const { tipo, token } = req.data || {};
  if (!["vitalicio", "anual"].includes(tipo) || typeof token !== "string" || token.length < 10 || token.length > 4096) {
    throw new HttpsError("invalid-argument", "Compra inválida.");
  }
  const direito = await conferir(tipo, token);
  if (!direito) throw new HttpsError("failed-precondition", "O Google Play não confirmou esta compra.");

  const uid = req.auth.uid, db = getFirestore();
  const hash = crypto.createHash("sha256").update(token).digest("hex");
  const refCompra = db.doc(`compras/${hash}`), refDireito = db.doc(`direitos/${uid}`);

  return db.runTransaction(async tx => {
    const [compra, atual] = await Promise.all([tx.get(refCompra), tx.get(refDireito)]);
    // uma compra só pode liberar UMA conta do Evans
    if (compra.exists && compra.data().uid !== uid) {
      throw new HttpsError("permission-denied", "Esta compra já está ligada a outra conta do Evans Languages.");
    }
    const a = atual.exists ? atual.data() : null;
    let final = direito;
    if (a && a.tipo === "vitalicio") final = { tipo: "vitalicio", ate: null };
    else if (a && a.tipo === "anual" && direito.tipo === "anual" && a.ate && a.ate > direito.ate) final = { tipo: "anual", ate: a.ate };
    tx.set(refCompra, { uid, tipo, em: new Date().toISOString() });
    tx.set(refDireito, { tipo: final.tipo, ate: final.ate, atualizado: new Date().toISOString() });
    return final;
  });
});
