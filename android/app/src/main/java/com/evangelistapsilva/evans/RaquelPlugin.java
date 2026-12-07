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
 * RAQUEL — tutora de francês que roda dentro do celular (Gemma 3 1B, MediaPipe LLM Inference).
 * O modelo NÃO vai no APK: é baixado uma vez para a pasta interna do app e funciona offline.
 */
@CapacitorPlugin(name = "Raquel")
public class RaquelPlugin extends Plugin {

    private static final String ARQUIVO = "gemma3-1b-it-int4.task";
    private static final long MINIMO_BYTES = 400L * 1024 * 1024; // um arquivo menor que isso está corrompido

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

    private File modelo() { return new File(pasta(), ARQUIVO); }

    private File parcial() { return new File(pasta(), ARQUIVO + ".part"); }

    @PluginMethod
    public void estado(PluginCall call) {
        ActivityManager am = (ActivityManager) getContext().getSystemService(Context.ACTIVITY_SERVICE);
        ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
        am.getMemoryInfo(mi);
        JSObject r = new JSObject();
        r.put("ram", mi.totalMem);
        r.put("temModelo", modelo().exists() && modelo().length() > MINIMO_BYTES);
        r.put("bytes", modelo().exists() ? modelo().length() : 0);
        r.put("parcial", parcial().exists() ? parcial().length() : 0);
        r.put("livre", pasta().getUsableSpace());
        r.put("baixando", baixando);
        r.put("carregado", llm != null);
        call.resolve(r);
    }

    @PluginMethod
    public void baixar(PluginCall call) {
        final String endereco = call.getString("url");
        if (endereco == null || endereco.isEmpty()) { call.reject("sem url"); return; }
        if (baixando) { call.reject("já está baixando"); return; }
        baixando = true;
        cancelar = false;
        new Thread(() -> {
            HttpURLConnection con = null;
            try {
                File part = parcial();
                long ja = part.exists() ? part.length() : 0;
                String atual = endereco;
                // segue redirecionamentos manualmente (o GitHub manda para outro servidor)
                for (int i = 0; i < 6; i++) {
                    con = (HttpURLConnection) new URL(atual).openConnection();
                    con.setInstanceFollowRedirects(false);
                    con.setConnectTimeout(20000);
                    con.setReadTimeout(30000);
                    if (ja > 0) con.setRequestProperty("Range", "bytes=" + ja + "-");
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
                boolean continuar = codigo == 206;
                if (codigo != 200 && codigo != 206) throw new Exception("HTTP " + codigo);
                if (!continuar) ja = 0;
                long total = con.getContentLengthLong();
                if (total > 0) total += ja;
                try (InputStream in = con.getInputStream(); FileOutputStream out = new FileOutputStream(part, continuar)) {
                    byte[] buf = new byte[256 * 1024];
                    long feito = ja, avisado = 0;
                    int n;
                    while ((n = in.read(buf)) > 0) {
                        if (cancelar) throw new Exception("cancelado");
                        out.write(buf, 0, n);
                        feito += n;
                        if (feito - avisado > 2L * 1024 * 1024) {
                            avisado = feito;
                            JSObject p = new JSObject();
                            p.put("baixado", feito);
                            p.put("total", total);
                            notifyListeners("progresso", p);
                        }
                    }
                }
                if (part.length() < MINIMO_BYTES) throw new Exception("arquivo incompleto");
                File fim = modelo();
                if (fim.exists()) fim.delete();
                if (!part.renameTo(fim)) throw new Exception("não foi possível salvar o modelo");
                JSObject r = new JSObject();
                r.put("bytes", fim.length());
                call.resolve(r);
            } catch (Exception e) {
                call.reject(String.valueOf(e.getMessage()));
            } finally {
                if (con != null) con.disconnect();
                baixando = false;
            }
        }).start();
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
            modelo().delete();
            parcial().delete();
            call.resolve();
        });
    }

    @PluginMethod
    public void carregar(PluginCall call) {
        ia.execute(() -> {
            try {
                abrir();
                call.resolve();
            } catch (Exception e) {
                call.reject(String.valueOf(e.getMessage()));
            }
        });
    }

    /** Gera uma resposta. Os pedaços chegam no evento "parcial"; a promessa termina com o texto todo. */
    @PluginMethod
    public void gerar(PluginCall call) {
        final String prompt = call.getString("prompt", "");
        final float temperatura = call.getFloat("temperatura", 0.3f);
        final String id = call.getString("id", "");
        if (gerando) { call.reject("ocupada"); return; }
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
        LlmInference.LlmInferenceOptions op = LlmInference.LlmInferenceOptions.builder()
                .setModelPath(m.getAbsolutePath())
                .setMaxTokens(1536)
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
