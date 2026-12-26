import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val keystorePropertiesFile = rootProject.file("keystore.properties")
val keystoreProperties = Properties()
if (keystorePropertiesFile.exists()) {
    keystorePropertiesFile.inputStream().use { keystoreProperties.load(it) }
}

fun signingValue(envName: String, propName: String): String? {
    val fromEnv = System.getenv(envName)
    if (!fromEnv.isNullOrBlank()) return fromEnv
    val fromFile = keystoreProperties.getProperty(propName)
    if (!fromFile.isNullOrBlank()) return fromFile
    return null
}

val releaseStoreFile = signingValue("NISHIOGO_KEYSTORE_FILE", "storeFile")?.let { file(it) }
val releaseStorePassword = signingValue("NISHIOGO_KEYSTORE_PASSWORD", "storePassword")
val releaseKeyAlias = signingValue("NISHIOGO_KEY_ALIAS", "keyAlias")
val releaseKeyPassword = signingValue("NISHIOGO_KEY_PASSWORD", "keyPassword")
val hasReleaseSigning = releaseStoreFile != null &&
    releaseStoreFile.exists() &&
    !releaseStorePassword.isNullOrEmpty() &&
    !releaseKeyAlias.isNullOrEmpty() &&
    !releaseKeyPassword.isNullOrEmpty()

android {
    namespace = "jp.ricepia.nishiogo"
    compileSdk = 36

    defaultConfig {
        applicationId = "jp.ricepia.nishiogo"
        // targetSdk 36 は Google Play が新しいアプリに求める Android 16（2026-12 時点）。
        // AGP 8.7.3 は compileSdk 35 までしか検証されておらず、ビルド時に「newer Android Gradle plugin」の警告が出る。抑止せず、README に限界を書いた。
        // minSdk 26（Android 8.0）は、それより古い端末を切り捨てすぎないため。
        // VibrationEffect がそのまま使える下限でもある。
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0"
    }

    signingConfigs {
        if (hasReleaseSigning) {
            create("release") {
                storeFile = releaseStoreFile
                storePassword = releaseStorePassword
                keyAlias = releaseKeyAlias
                keyPassword = releaseKeyPassword
            }
        }
    }

    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
            isDebuggable = true
        }
        release {
            isMinifyEnabled = false
            isShrinkResources = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )
            if (hasReleaseSigning) {
                signingConfig = signingConfigs.getByName("release")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        buildConfig = true
    }

    packaging {
        resources {
            excludes += setOf(
                "META-INF/DEPENDENCIES",
                "META-INF/LICENSE",
                "META-INF/LICENSE.txt",
                "META-INF/NOTICE",
                "META-INF/NOTICE.txt",
            )
        }
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.webkit:webkit:1.12.1")
}

val syncWebAssets = tasks.register<Exec>("syncWebAssets") {
    group = "build"
    description = "nishio-go と shared をアプリの assets へコピーする"
    workingDir(rootProject.projectDir)
    // Android Studio から組み立てると PATH に node が無いことがある。よくある置き場を先に見る。
    val nodeExecutable = providers.gradleProperty("nodeExecutable").orNull
        ?: listOf("/opt/homebrew/bin/node", "/usr/local/bin/node").firstOrNull { file(it).canExecute() }
        ?: "node"
    commandLine(nodeExecutable, "scripts/sync-assets.js")
}

tasks.named("preBuild").configure {
    dependsOn(syncWebAssets)
}

tasks.register<Exec>("checkAndroidProject") {
    group = "verification"
    description = "プロジェクトの形、同期、マニフェスト、アイコンを確かめる"
    workingDir(rootProject.projectDir)
    commandLine("node", "scripts/check-android.js")
}
