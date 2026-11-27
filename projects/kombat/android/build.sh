#!/bin/bash
# Сборка APK без Gradle: aapt2 -> javac -> d8 -> zipalign -> apksigner
# Нужны: JDK 17+, Android SDK (platforms;android-34, build-tools;34.0.0) в $ANDROID_HOME
set -e
cd "$(dirname "$0")"
BT=$ANDROID_HOME/build-tools/34.0.0; PJ=$ANDROID_HOME/platforms/android-34/android.jar
rm -rf build && mkdir -p build/res build/gen build/classes build/dex
$BT/aapt2 compile --dir res -o build/res/
$BT/aapt2 link -o build/base.apk -I $PJ --manifest AndroidManifest.xml -A assets --java build/gen build/res/*.flat
javac -source 8 -target 8 -nowarn -encoding UTF-8 -classpath $PJ -d build/classes $(find src build/gen -name '*.java') 2>&1 | grep -v "bootstrap\|^1 warning\|obsolete\|suppress" || true
$BT/d8 --min-api 24 --lib $PJ --output build/dex $(find build/classes -name '*.class')
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f -p 4 build/unsigned.apk build/aligned.apk
[ -f debug.keystore ] || keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"
$BT/apksigner sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android --out kombat.apk build/aligned.apk
$BT/apksigner verify kombat.apk && echo "Готово: $(pwd)/kombat.apk"
