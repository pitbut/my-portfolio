package com.robutpit.kladovshik;

import android.app.Activity;
import android.os.Handler;
import android.os.Looper;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import com.yandex.mobile.ads.common.AdError;
import com.yandex.mobile.ads.common.AdRequest;
import com.yandex.mobile.ads.common.AdRequestError;
import com.yandex.mobile.ads.common.ImpressionData;
import com.yandex.mobile.ads.interstitial.InterstitialAd;
import com.yandex.mobile.ads.interstitial.InterstitialAdEventListener;
import com.yandex.mobile.ads.interstitial.InterstitialAdLoadListener;
import com.yandex.mobile.ads.interstitial.InterstitialAdLoader;
import com.yandex.mobile.ads.rewarded.Reward;
import com.yandex.mobile.ads.rewarded.RewardedAd;
import com.yandex.mobile.ads.rewarded.RewardedAdEventListener;
import com.yandex.mobile.ads.rewarded.RewardedAdLoadListener;
import com.yandex.mobile.ads.rewarded.RewardedAdLoader;
import java.util.function.Consumer;

/** Реклама Яндекса: межстраничная между уровнями и с вознаграждением за подсказки. Всё — в главном потоке. */
final class Ads {
    private static final long WAIT = 12_000; // сколько игрок ждёт загрузки рекламы за подсказку

    private final Activity activity;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final InterstitialAdLoader interLoader;
    private final RewardedAdLoader rewardLoader;
    private volatile InterstitialAd inter;
    private RewardedAd reward;
    private boolean interLoading, rewardLoading;
    private Reply waiting; // игрок нажал «Смотреть рекламу», а она ещё грузится

    /** Ответ игре. Срабатывает только один раз. */
    private static final class Reply {
        private Consumer<String> to;
        Reply(Consumer<String> to) { this.to = to; }
        void send(String s) { if (to != null) { Consumer<String> t = to; to = null; t.accept(s); } }
    }

    Ads(Activity a) {
        activity = a;
        interLoader = new InterstitialAdLoader(a);
        rewardLoader = new RewardedAdLoader(a);
        loadInterstitial();
        loadRewarded();
    }

    boolean interstitialReady() { return inter != null; }

    /** Если реклама раньше не загрузилась (не было сети), пробуем снова, когда игрок вернулся в игру. */
    void refresh() { loadInterstitial(); loadRewarded(); }

    private void loadInterstitial() {
        if (interLoading || inter != null) return;
        interLoading = true;
        interLoader.loadAd(new AdRequest.Builder(BuildConfig.AD_INTERSTITIAL).build(), new InterstitialAdLoadListener() {
            @Override public void onAdLoaded(@NonNull InterstitialAd ad) { interLoading = false; inter = ad; }
            @Override public void onAdFailedToLoad(@NonNull AdRequestError e) { interLoading = false; }
        });
    }

    void showInterstitial(Consumer<String> to) {
        Reply reply = new Reply(to);
        InterstitialAd ad = inter;
        inter = null;
        if (ad == null) { reply.send("none"); loadInterstitial(); return; }
        ad.setAdEventListener(new InterstitialAdEventListener() {
            @Override public void onAdShown() { }
            @Override public void onAdFailedToShow(@NonNull AdError e) { finish("none"); }
            @Override public void onAdDismissed() { finish("ok"); }
            @Override public void onAdClicked() { }
            @Override public void onAdImpression(@Nullable ImpressionData d) { }
            private void finish(String s) { ad.setAdEventListener(null); reply.send(s); loadInterstitial(); }
        });
        ad.show(activity);
    }

    private void loadRewarded() {
        if (rewardLoading || reward != null) return;
        rewardLoading = true;
        rewardLoader.loadAd(new AdRequest.Builder(BuildConfig.AD_REWARDED).build(), new RewardedAdLoadListener() {
            @Override public void onAdLoaded(@NonNull RewardedAd ad) {
                rewardLoading = false; reward = ad;
                if (waiting != null) { Reply r = waiting; waiting = null; play(r); }
            }
            @Override public void onAdFailedToLoad(@NonNull AdRequestError e) {
                rewardLoading = false;
                if (waiting != null) { Reply r = waiting; waiting = null; r.send("none"); }
            }
        });
    }

    void showRewarded(Consumer<String> to) {
        Reply reply = new Reply(to);
        if (reward != null) { play(reply); return; }
        waiting = reply;
        loadRewarded();
        main.postDelayed(() -> { if (waiting == reply) { waiting = null; reply.send("none"); } }, WAIT);
    }

    private void play(Reply reply) {
        RewardedAd ad = reward;
        reward = null;
        ad.setAdEventListener(new RewardedAdEventListener() {
            private boolean earned;
            @Override public void onAdShown() { }
            @Override public void onAdFailedToShow(@NonNull AdError e) { finish("none"); }
            @Override public void onAdDismissed() { finish(earned ? "ok" : "closed"); }
            @Override public void onAdClicked() { }
            @Override public void onAdImpression(@Nullable ImpressionData d) { }
            @Override public void onRewarded(@NonNull Reward r) { earned = true; }
            private void finish(String s) { ad.setAdEventListener(null); reply.send(s); loadRewarded(); }
        });
        ad.show(activity);
    }

    void destroy() {
        waiting = null;
        main.removeCallbacksAndMessages(null);
        interLoader.cancelLoading();
        rewardLoader.cancelLoading();
        if (inter != null) inter.setAdEventListener(null);
        if (reward != null) reward.setAdEventListener(null);
    }
}
