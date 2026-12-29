# Каменные армии

Трёхмерные шахматы, в которых при взятии фигуры сражаются. Четыре армии: Русь, Греция, Индия, Европа.

- `src/engine.js`: правила и компьютерный соперник (собственный код, без GPL)
- `src/figures.js`: фигуры армий и материал «камень с трещинами»
- `src/battle.js`: ходьба, защита и 24 боя (`SIG`)
- `src/fx.js`, `src/stage.js`, `src/sound.js`: эффекты, зал, звук. Сторонних картинок, моделей и звуков нет
- `index.src.html` → `index.html`, `src/main.js` → `app.js` (готовые файлы не правьте руками)

## Сборка
```
npm install && npm run build && npm test
npm run check                       # касания, все бои, партии целиком (нужен Playwright)
cd android && ./gradlew assembleDebug
```

## Реклама (РСЯ)
Баннер показывается в меню, полноэкранная реклама между партиями, не чаще раза в 3 минуты. В отладочной сборке стоят демо-блоки Яндекса.
Для выпуска создайте в РСЯ приложение `uz.robutpit.stonechess` и два блока, затем положите в `pitbut.github.io` файл `stonechess-ads.json`:
```
{ "banner": "R-M-…-1", "interstitial": "R-M-…-2" }
```
Пока файла нет, выпускная сборка работает без рекламы. Блоки других игр использовать нельзя.

## Выпуск в RuStore
1. Ключ подписи: `android/keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`), в git не попадает.
2. `./gradlew assembleRelease`, для обновлений увеличивайте `APP_VERSION_CODE` в `gradle.properties`.
3. Политика: `privacy.html`, её нужно опубликовать по постоянному адресу.

Лицензии: three.js (MIT), шрифт Forum (OFL).
