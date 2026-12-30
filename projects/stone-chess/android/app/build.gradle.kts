import java.util.Properties
plugins { id("com.android.application"); id("org.jetbrains.kotlin.android") }
fun prop(n: String) = providers.gradleProperty(n).get()
// Подпись: keystore.properties (в .gitignore) или переменные окружения
val ks = Properties().apply { rootProject.file("keystore.properties").takeIf { it.exists() }?.inputStream()?.use { load(it) } }
fun sign(k: String, e: String): String? = ks.getProperty(k) ?: System.getenv(e)

android {
    namespace = "uz.robutpit.stonechess"
    compileSdk = 36
    defaultConfig {
        applicationId = prop("APP_ID"); minSdk = 26; targetSdk = 36
        versionCode = prop("APP_VERSION_CODE").toInt(); versionName = prop("APP_VERSION_NAME")
        buildConfigField("String", "ADS_URL", "\"${prop("ADS_URL")}\"")
    }
    signingConfigs { create("release") { sign("storeFile", "CHESS_KEYSTORE_PATH")?.let { storeFile = file(it); storePassword = sign("storePassword", "CHESS_KEYSTORE_PASSWORD"); keyAlias = sign("keyAlias", "CHESS_KEY_ALIAS"); keyPassword = sign("keyPassword", "CHESS_KEY_PASSWORD") } } }
    buildTypes {
        debug { applicationIdSuffix = ".debug" }
        release { isMinifyEnabled = true; isShrinkResources = true; proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro"); signingConfigs.getByName("release").takeIf { it.storeFile != null }?.let { signingConfig = it } }
    }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    kotlinOptions { jvmTarget = "17" }
    buildFeatures { buildConfig = true }
}
// Игра (index.html + app.js) берётся из папки уровнем выше
val copyWeb = tasks.register<Copy>("copyWeb") { from(rootProject.file("..")) { include("index.html", "app.js", "models.js", "privacy.html") }; into(layout.projectDirectory.dir("src/main/assets/www")) }
tasks.named("preBuild") { dependsOn(copyWeb) }
dependencies {
    implementation("androidx.activity:activity-ktx:1.10.1")
    implementation("androidx.webkit:webkit:1.13.0")
    implementation("com.yandex.android:mobileads:8.6.0")
}
