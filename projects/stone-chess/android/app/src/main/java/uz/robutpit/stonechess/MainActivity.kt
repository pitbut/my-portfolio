package uz.robutpit.stonechess

import android.annotation.SuppressLint
import android.content.Intent
import android.os.Bundle
import android.view.View
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.widget.FrameLayout
import android.widget.LinearLayout
import androidx.activity.ComponentActivity
import androidx.activity.addCallback
import androidx.activity.enableEdgeToEdge
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat

/** Игра работает в WebView из файлов внутри приложения; интернет нужен только рекламе. */
class MainActivity : ComponentActivity() {
    private lateinit var web: WebView
    private lateinit var ads: Ads

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        enableEdgeToEdge()
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        web = WebView(this).apply { setBackgroundColor(0xFF0D0F16.toInt()); overScrollMode = View.OVER_SCROLL_NEVER }
        val slot = FrameLayout(this).apply { visibility = View.GONE }
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            addView(web, LinearLayout.LayoutParams(-1, 0, 1f)); addView(slot, LinearLayout.LayoutParams(-1, -2))
        }
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, w ->
            val i = w.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
            v.setPadding(i.left, i.top, i.right, i.bottom); WindowInsetsCompat.CONSUMED
        }
        setContentView(root)
        ads = Ads(this, slot) { paused -> js("onPauseGame&&onPauseGame($paused)") }

        val loader = WebViewAssetLoader.Builder().addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this)).build()
        web.settings.apply { javaScriptEnabled = true; domStorageEnabled = true; mediaPlaybackRequiresUserGesture = false; allowFileAccess = false; allowContentAccess = false; textZoom = 100 }
        web.webViewClient = object : WebViewClientCompat() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) = loader.shouldInterceptRequest(request.url)
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (request.url.host == HOST) return false
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, request.url)) }; return true
            }
            // Системе не хватило памяти: перезапускаем экран, партия сохранена
            override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean { recreate(); return true }
        }
        web.addJavascriptInterface(Bridge(), "AndroidGame")
        web.loadUrl("https://$HOST/assets/www/index.html")
        onBackPressedDispatcher.addCallback(this) { web.evaluateJavascript("window.onBack?onBack():false") { if (it != "true") finish() } }
        ads.start()
    }

    private fun js(s: String) = web.evaluateJavascript("window.$s", null)

    inner class Bridge {
        @JavascriptInterface fun pause() = runOnUiThread { ads.onBreak() }
        @JavascriptInterface fun banner(on: Boolean) = runOnUiThread { ads.showBanner(on) }
    }

    override fun onPause() { super.onPause(); web.onPause() }
    override fun onResume() { super.onResume(); web.onResume() }
    override fun onDestroy() { ads.destroy(); (web.parent as? LinearLayout)?.removeView(web); web.destroy(); super.onDestroy() }

    private companion object { const val HOST = "appassets.androidplatform.net" }
}
