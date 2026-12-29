package uz.robutpit.stonechess

import android.app.Activity
import android.os.SystemClock
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import com.yandex.mobile.ads.banner.BannerAdEventListener
import com.yandex.mobile.ads.banner.BannerAdSize
import com.yandex.mobile.ads.banner.BannerAdView
import com.yandex.mobile.ads.common.AdError
import com.yandex.mobile.ads.common.AdRequest
import com.yandex.mobile.ads.common.AdRequestError
import com.yandex.mobile.ads.common.ImpressionData
import com.yandex.mobile.ads.common.YandexAds
import com.yandex.mobile.ads.interstitial.InterstitialAd
import com.yandex.mobile.ads.interstitial.InterstitialAdEventListener
import com.yandex.mobile.ads.interstitial.InterstitialAdLoadListener
import com.yandex.mobile.ads.interstitial.InterstitialAdLoader
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import kotlin.concurrent.thread

/**
 * Реклама РСЯ: баннер в меню и полноэкранная между партиями, не чаще раза в 3 минуты.
 * Во время партии и боёв рекламы нет. Номера блоков — в JSON по ADS_URL, в отладке демо-блоки Яндекса.
 */
class Ads(private val a: Activity, private val slot: FrameLayout, private val onPause: (Boolean) -> Unit) {
    private val prefs = a.getSharedPreferences("ads", 0)
    private var bannerId: String? = null
    private var interId: String? = null
    private var ready = false
    private var wantBanner = false
    private var banner: BannerAdView? = null
    private var inter: InterstitialAd? = null
    private var loader: InterstitialAdLoader? = null
    private var loading = false
    private var lastShown = SystemClock.elapsedRealtime() - GAP / 2

    fun start() {
        YandexAds.setLocationTracking(false)
        YandexAds.initialize(a) { a.runOnUiThread { ready = true; refresh() } }
        if (BuildConfig.DEBUG) { bannerId = "demo-banner-yandex"; interId = "demo-interstitial-yandex"; return }
        apply(prefs.getString("json", null))
        thread {
            runCatching {
                val c = URL(BuildConfig.ADS_URL).openConnection() as HttpURLConnection
                c.connectTimeout = 8000; c.readTimeout = 8000
                try { if (c.responseCode == 200) c.inputStream.bufferedReader().readText() else null } finally { c.disconnect() }
            }.getOrNull()?.let { t -> a.runOnUiThread { if (!a.isDestroyed && apply(t)) { prefs.edit().putString("json", t).apply(); refresh() } } }
        }
    }

    private fun apply(t: String?): Boolean = runCatching {
        val j = JSONObject(t ?: return false)
        fun id(k: String) = if (j.isNull(k)) null else j.getString(k).takeIf { it.startsWith("R-M-") }
        bannerId = id("banner"); interId = id("interstitial"); true
    }.getOrDefault(false)

    private fun refresh() { showBanner(wantBanner); loadInter() }

    fun showBanner(on: Boolean) {
        wantBanner = on
        val id = bannerId
        if (!on || !ready || id == null) { slot.visibility = View.GONE; return }
        slot.visibility = View.VISIBLE
        if (banner != null) return
        val dp = a.resources.displayMetrics.let { (it.widthPixels / it.density).toInt() }
        val v = BannerAdView(a); banner = v
        v.setAdSize(BannerAdSize.sticky(a, dp))
        v.setBannerAdEventListener(object : BannerAdEventListener {
            override fun onAdLoaded() { if (a.isDestroyed) v.destroy() }
            override fun onAdFailedToLoad(error: AdRequestError) { slot.removeView(v); v.destroy(); if (banner === v) banner = null }
            override fun onAdClicked() {}
            override fun onImpression(data: ImpressionData?) {}
        })
        slot.addView(v, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
        v.loadAd(AdRequest.Builder(id).build())
    }

    private fun loadInter() {
        val id = interId
        if (!ready || id == null || inter != null || loading) return
        loading = true
        val l = loader ?: InterstitialAdLoader(a).also { loader = it }
        l.loadAd(AdRequest.Builder(id).build(), object : InterstitialAdLoadListener {
            override fun onAdLoaded(ad: InterstitialAd) { loading = false; inter = ad }
            override fun onAdFailedToLoad(error: AdRequestError) { loading = false }
        })
    }

    /** Перерыв между партиями. */
    fun onBreak() {
        val ad = inter
        if (ad == null) { loadInter(); return }
        if (SystemClock.elapsedRealtime() - lastShown < GAP) return
        inter = null
        fun done() { ad.setAdEventListener(null); onPause(false); loadInter() }
        ad.setAdEventListener(object : InterstitialAdEventListener {
            override fun onAdShown() { lastShown = SystemClock.elapsedRealtime(); onPause(true) }
            override fun onAdFailedToShow(error: AdError) = done()
            override fun onAdDismissed() = done()
            override fun onAdClicked() {}
            override fun onAdImpression(data: ImpressionData?) {}
        })
        ad.show(a)
    }

    fun destroy() { banner?.destroy(); banner = null; inter?.setAdEventListener(null); inter = null; loader?.cancelLoading() }

    private companion object { const val GAP = 180_000L }
}
