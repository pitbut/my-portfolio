# Кровавый прилив — Android

Игра `../index.html` внутри полноэкранного WebView. Работает без интернета: шрифты лежат в `assets/fonts`.

Сборка (нужны JDK 17+ и Android SDK с `platforms;android-34` и `build-tools;34.0.0`):

```
ANDROID_HOME=/путь/к/sdk ./build.sh
```

Готовый файл: `kombat.apk`. Подпись — отладочным ключом `debug.keystore` (пароль `android`). Он годится для установки вручную, но не для Google Play. Новую версию можно ставить поверх старой, пока ключ тот же.

При изменении игры скопируйте `../index.html` в `assets/index.html`, заменив ссылку на Google Fonts на `<link rel="stylesheet" href="fonts.css">`, и увеличьте `versionCode` в `AndroidManifest.xml`.
