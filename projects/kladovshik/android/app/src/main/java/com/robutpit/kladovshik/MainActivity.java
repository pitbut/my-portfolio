package com.robutpit.kladovshik;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import androidx.activity.ComponentActivity;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewAssetLoader;

/** Показывает игру из assets/www и связывает её с рекламой и сохранением. */
public class MainActivity extends ComponentActivity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String GAME = "https://" + HOST + "/assets/www/index.html";

    private FrameLayout root;
    private WebView web;
    private Ads ads;
    private SharedPreferences prefs;

    @SuppressLint("SetJavaScriptEnabled") // страницы только свои, из приложения
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        EdgeToEdge.enable(this);
        prefs = getSharedPreferences("game", MODE_PRIVATE);
        ads = new Ads(this);

        root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.bg));
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Native");
        WebViewAssetLoader files = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return files.shouldInterceptRequest(r.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                open(r.getUrl());
                return true;
            }
        });
        root.addView(web);
        setContentView(root);
        // Игра не залезает под вырез камеры и системные кнопки
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, in) -> {
            Insets i = in.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() {
                if (web.canGoBack()) { web.goBack(); return; }
                web.evaluateJavascript("!!(window.onBack && onBack())", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
            }
        });
        web.loadUrl(GAME);
    }

    private void open(Uri uri) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); } catch (ActivityNotFoundException e) { /* открыть нечем */ }
    }

    private void answer(String result) {
        if (web != null) web.evaluateJavascript("App.done('" + result + "')", null);
    }

    /** Методы, доступные игре как window.Native. Вызываются не из главного потока. */
    private final class Bridge {
        @JavascriptInterface public String load() { return prefs.getString("save", ""); }
        @JavascriptInterface public void save(String s) { prefs.edit().putString("save", s).apply(); }
        @JavascriptInterface public boolean interstitialReady() { return ads.interstitialReady(); }
        @JavascriptInterface public void interstitial() { runOnUiThread(() -> ads.showInterstitial(MainActivity.this::answer)); }
        @JavascriptInterface public void rewarded() { runOnUiThread(() -> ads.showRewarded(MainActivity.this::answer)); }
        @JavascriptInterface public void color(String c) {
            int v = Color.parseColor(c);
            runOnUiThread(() -> root.setBackgroundColor(v));
        }
    }

    @Override protected void onResume() { super.onResume(); web.onResume(); ads.refresh(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onDestroy() {
        ads.destroy();
        root.removeAllViews();
        web.destroy();
        web = null;
        super.onDestroy();
    }
}
