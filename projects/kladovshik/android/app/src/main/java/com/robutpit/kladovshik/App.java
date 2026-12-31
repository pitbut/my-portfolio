package com.robutpit.kladovshik;

import android.app.Application;
import com.yandex.mobile.ads.common.YandexAds;

public class App extends Application {
    @Override
    public void onCreate() {
        super.onCreate();
        // RuStore запрещает персональную рекламу в играх 0+ и 6+, поэтому включаем детский режим до запуска SDK.
        YandexAds.setAgeRestricted(true);
        YandexAds.setUserConsent(false);
        YandexAds.setLocationTracking(false);
        YandexAds.initialize(this, () -> { });
    }
}
