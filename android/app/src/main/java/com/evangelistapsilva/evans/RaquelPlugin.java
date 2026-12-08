package com.evangelistapsilva.evans;

import android.app.ActivityManager;
import android.content.Context;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.mediapipe.tasks.genai.llminference.LlmInference;
import com.google.mediapipe.tasks.genai.llminference.LlmInferenceSession;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * RAQUEL — tutora de francês que roda dentro do celular (Gemma 3n E2B int4, MediaPipe LLM Inference).
 * O modelo NÃO vai no APK: é baixado uma vez para a pasta interna do app e funciona offline.
 * A IA só ocupa a RAM enquanto o chat da RAQUEL está aberto (carregar / descarregar).
 * Made by Evangelista P. Silva
 */
@CapacitorPlugin(name = "Raquel")
public class RaquelPlugin extends Plugin {

    private static final long MINIMO_BYTES = 400L * 1024 * 1024; // um arquivo menor que isso está corrompido
    private static final int MAX_TOKENS = 1024;                   // contexto menor = bem menos RAM
    private volatile String arquivo = "gemma3-1b-it-int4.task";
    private volatile long ramMinLivre = 1800L * 1024 * 1024;      // RAM livre mínima para abrir o modelo

    private final ExecutorService ia = Executors.newSingleThreadExecutor();
    private volatile boolean baixando = false;
    private volatile boolean cancelar = false;
    private volatile boolean gerando = false;
    private LlmInference llm;
    private LlmInferenceSession sessao;

    private File pasta() {
        File d = new File(getContext().getFilesDir(), "raquel");
        if (!d.exists()) d.mkdirs();
        return d;
    }

    private File modelo() { return new File(pasta(), arquivo); }

    private File parcial() { return new File(pasta(), arquivo + ".part"); }

    /** Lê número grande do JS com segurança (getLong do Capacitor pode devolver o padrão). */
    private static long numero(PluginCall call, String nome) {
        return call.getData().optLong(nome, 0L);
    }

    /** O JS diz qual modelo usar e quanta RAM livre exigir; se o modelo mudou, fecha o antigo. */
    private void usar(PluginCall call) {
        long mb = numero(call, "ramMinLivreMB");
        if (mb > 0) ramMinLivre = mb * 1024 * 1024;
        String a = call.getString("arquivo");
        if (a == null || a.isEmpty() || a.contains("/") || a.equals(arquivo)) return;
        arquivo = a;
        fechar();
    }

    private ActivityManager.MemoryInfo memoria() {
        ActivityManager am = (ActivityManager) getContext().getSystemService(Context.ACTIVITY_SERVICE);
        ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
        am.getMemoryInfo(mi);
        return mi;
    }

    @PluginMethod
    public void estado(PluginCall call) {
        usar(call);
        ActivityManager.MemoryInfo mi = memoria();
        JSObject r = new JSObject();
        r.put("ram", mi.totalMem);
        r.put("ramLivre", mi.availMem);
        r.put("ramMinLivre", ramMinLivre);
        r.put("temModelo", modelo().exists() && modelo().length() > MINIMO_BYTES);
        r.put("bytes", modelo().exists() ? modelo().length() : 0);
        r.put("parcial", parcial().exists() ? parcial().length() : 0);
        r.put("livre", pasta().getUsableSpace());
        r.put("baixando", baixando);
        r.put("carregado", llm != null);
        call.resolve(r);
    }

    /**
     * Baixa o modelo. Aceita várias partes (o GitHub limita cada arquivo a 2 GB):
     * todas são gravadas em sequência no mesmo arquivo, e o download continua de onde parou.
     * Parâmetros: urls (lista), parte (bytes de cada parte, menos a última), total (bytes do modelo).
     */
    @PluginMethod
    public void baixar(PluginCall call) {
        usar(call);
        java.util.List<String> urls = new java.util.ArrayList<>();
        try {
            com.getcapacitor.JSArray a = call.getArray("urls");
            if (a != null) for (int i = 0; i < a.length(); i++) urls.add(a.getString(i));
        } catch (Exception ignored) { }
        if (urls.isEmpty() && call.getString("url") != null) urls.add(call.getString("url"));
        if (urls.isEmpty()) { call.reject("sem url"); return; }
        // CORREÇÃO: antes call.getLong("parte") voltava 0 e a parte 2 nunca era baixada
        final long parte = numero(call, "parte");
        final long total = numero(call, "total");
        if (urls.size() > 1 && parte <= 0) { call.reject("tamanho da parte inválido"); return; }
        if (baixando) { call.reject("já está baixando"); return; }
        baixando = true;
        cancelar = false;
        new Thread(() -> {
            try {
                File part = parcial();
                long feito = part.exists() ? part.length() : 0;
                if (total > 0 && feito > total) { part.delete(); feito = 0; }
                for (int i = 0; i < urls.size(); i++) {
                    long inicio = urls.size() == 1 ? 0 : i * parte;
                    long fimParte = (i == urls.size() - 1) ? Long.MAX_VALUE : inicio + parte;
                    if (feito >= fimParte) continue;            // esta parte já veio
                    feito = baixarParte(urls.get(i), part, feito, feito - inicio, total);
                    if (fimParte != Long.MAX_VALUE && feito != fimParte) throw new Exception("parte " + (i + 1) + " incompleta");
                }
                if (part.length() < MINIMO_BYTES) throw new Exception("arquivo incompleto");
                if (total > 0 && part.length() != total) throw new Exception("tamanho errado: " + part.length());
                fechar();
                File fim = modelo();
                if (fim.exists()) fim.delete();
                if (!part.renameTo(fim)) throw new Exception("não foi possível salvar o modelo");
                // apaga modelos antigos para liberar espaço
                File[] outros = pasta().listFiles();
                if (outros != null) for (File f : outros) if (!f.getName().equals(arquivo)) f.delete();
                JSObject r = new JSObject();
                r.put("bytes", fim.length());
                call.resolve(r);
            } catch (Exception e) {
                call.reject(String.valueOf(e.getMessage()));
            } finally {
                baixando = false;
            }
        }).start();
    }

    /** Baixa uma parte a partir de "desde" bytes dela, acrescentando no arquivo. Devolve o total gravado. */
    private long baixarParte(String endereco, File part, long feito, long desde, long total) throws Exception {
        HttpURLConnection con = null;
        try {
            String atual = endereco;
            for (int i = 0; i < 6; i++) {   // o GitHub redireciona para outro servidor
                con = (HttpURLConnection) new URL(atual).openConnection();
                con.setInstanceFollowRedirects(false);
                con.setConnectTimeout(20000);
                con.setReadTimeout(30000);
                if (desde > 0) con.setRequestProperty("Range", "bytes=" + desde + "-");
                int c = con.getResponseCode();
                if (c >= 300 && c < 400) {
                    String prox = con.getHeaderField("Location");
                    con.disconnect();
                    if (prox == null) throw new Exception("redirecionamento sem destino");
                    atual = new URL(new URL(atual), prox).toString();
                    continue;
                }
                break;
            }
            int codigo = con.getResponseCode();
            if (codigo == 416) return feito;                       // parte já completa
            if (codigo != 200 && codigo != 206) throw new Exception("HTTP " + codigo);
            if (codigo == 200 && desde > 0) throw new Exception("o servidor não aceitou continuar o download");
            long avisado = 0;
            try (InputStream in = con.getInputStream(); FileOutputStream out = new FileOutputStream(part, true)) {
                byte[] buf = new byte[256 * 1024];
                int n;
                while ((n = in.read(buf)) > 0) {
                    if (cancelar) throw new Exception("cancelado");
                    out.write(buf, 0, n);
                    feito += n;
                    if (feito - avisado > 4L * 1024 * 1024) {
                        avisado = feito;
                        JSObject p = new JSObject();
                        p.put("baixado", feito);
                        p.put("total", total);
                        notifyListeners("progresso", p);
                    }
                }
            }
            return feito;
        } finally {
            if (con != null) con.disconnect();
        }
    }

    @PluginMethod
    public void cancelarDownload(PluginCall call) {
        cancelar = true;
        call.resolve();
    }

    @PluginMethod
    public void apagar(PluginCall call) {
        cancelar = true;
        ia.execute(() -> {
            fechar();
            File[] todos = pasta().listFiles();
            if (todos != null) for (File f : todos) f.delete();
            call.resolve();
        });
    }

    /** Chamar quando o aluno ABRE o chat da RAQUEL. */
    @PluginMethod
    public void carregar(PluginCall call) {
        usar(call);
        ia.execute(() -> {
            try {
                abrir();
                call.resolve();
            } catch (Exception e) {
                call.reject(String.valueOf(e.getMessage()));
            }
        });
    }

    /** Chamar quando o aluno FECHA o chat da RAQUEL: devolve a RAM ao celular. */
    @PluginMethod
    public void descarregar(PluginCall call) {
        ia.execute(() -> {
            fechar();
            call.resolve();
        });
    }

    /** Gera uma resposta. Os pedaços chegam no evento "parcial"; a promessa termina com o texto todo. */
    @PluginMethod
    public void gerar(PluginCall call) {
        final String prompt = call.getString("prompt", "");
        final float temperatura = call.getFloat("temperatura", 0.3f);
        final String id = call.getString("id", "");
        if (gerando) { call.reject("ocupada"); return; }
        usar(call);
        gerando = true;
        ia.execute(() -> {
            try {
                abrir();
                if (sessao != null) { try { sessao.close(); } catch (Exception ignored) { } sessao = null; }
                LlmInferenceSession.LlmInferenceSessionOptions op = LlmInferenceSession.LlmInferenceSessionOptions.builder()
                        .setTopK(40)
                        .setTemperature(temperatura)
                        .build();
                sessao = LlmInferenceSession.createFromOptions(llm, op);
                sessao.addQueryChunk(prompt);
                final StringBuilder tudo = new StringBuilder();
                sessao.generateResponseAsync((pedaco, fim) -> {
                    if (pedaco != null && !pedaco.isEmpty()) {
                        tudo.append(pedaco);
                        JSObject p = new JSObject();
                        p.put("id", id);
                        p.put("t", pedaco);
                        notifyListeners("parcial", p);
                    }
                    if (fim) {
                        gerando = false;
                        JSObject r = new JSObject();
                        r.put("texto", tudo.toString());
                        call.resolve(r);
                    }
                });
            } catch (Exception e) {
                gerando = false;
                call.reject(String.valueOf(e.getMessage()));
            }
        });
    }

    private void abrir() throws Exception {
        if (llm != null) return;
        File m = modelo();
        if (!m.exists()) throw new Exception("modelo não baixado");
        // Verifica a RAM livre ANTES de carregar, para avisar em vez de o Android fechar o app
        ActivityManager.MemoryInfo mi = memoria();
        if (mi.availMem < ramMinLivre) {
            throw new Exception("pouca memória: " + (mi.availMem / 1048576) + " MB livres, precisa de "
                    + (ramMinLivre / 1048576) + " MB");
        }
        LlmInference.LlmInferenceOptions op = LlmInference.LlmInferenceOptions.builder()
                .setModelPath(m.getAbsolutePath())
                .setMaxTokens(MAX_TOKENS)
                .setMaxTopK(40)
                .build();
        llm = LlmInference.createFromOptions(getContext(), op);
    }

    private void fechar() {
        try { if (sessao != null) sessao.close(); } catch (Exception ignored) { }
        try { if (llm != null) llm.close(); } catch (Exception ignored) { }
        sessao = null;
        llm = null;
    }

    @Override
    protected void handleOnDestroy() {
        ia.execute(this::fechar);
        super.handleOnDestroy();
    }
}
