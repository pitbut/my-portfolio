# Каменные армии

Трёхмерные шахматы, в которых при взятии фигуры сражаются. Четыре армии: Русь, Греция, Индия, Европа.

- `src/engine.js`: правила и компьютерный соперник (собственный код, без GPL)
- `tools/sculpt/`: лепка всех 24 фигур на Python + Blender (анатомия, одежда с симуляцией ткани, доспехи, кони) → `models.js`
- `src/figures.js`: загрузка фигур (лёгкая сетка для доски, подробная для боя) и материалы: камень с трещинами, металл, кольчуга, ткань, дерево
- `src/battle.js`: ходьба, защита и 24 боя (`SIG`)
- `src/fx.js`, `src/stage.js`, `src/sound.js`: эффекты, зал, звук. Сторонних картинок и звуков нет
- `index.src.html` → `index.html`, `src/main.js` → `app.js` (готовые файлы не правьте руками)

## Сборка
```
npm install && npm run build && npm test
npm run check                       # касания, все бои, партии целиком (нужен Playwright)
cd android && ./gradlew assembleDebug
```

## Лепка фигур
Нужны Python с `bpy`, `scipy`, `numpy`; данные тела MakeHuman из расширения MPFB (`MPFB`) и модели Poly Haven в glTF (`PH`: horse_head, lion_head, ornate_medieval_mace).
```
PY=python MPFB=<данные MPFB> PH=<модели> OUT=/tmp/figs sh tools/sculpt/all.sh          # все; или имена: rusP indiaB
node test/figs.mjs out.png "a=rus&side=0&hi=1&z=3.4&x=-1.75"                         # посмотреть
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
3. Тексты, иконка, обложка и скриншоты: `store/`, порядок публикации: `store/RUSTORE_PUBLISH.md`. Скриншоты снимает `node test/store.mjs`.

Лицензии: three.js (MIT), шрифт Forum (OFL), тело человека MakeHuman (CC0), голова коня, голова льва и булава Poly Haven (CC0).
