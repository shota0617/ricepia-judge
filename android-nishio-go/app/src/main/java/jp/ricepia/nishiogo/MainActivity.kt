package jp.ricepia.nishiogo

import android.Manifest
import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import android.view.HapticFeedbackConstants
import android.webkit.GeolocationPermissions
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import java.io.ByteArrayInputStream
import java.nio.charset.StandardCharsets

class MainActivity : AppCompatActivity() {
    private lateinit var webView: WebView
    private lateinit var progress: ProgressStore
    private lateinit var assetLoader: WebViewAssetLoader
    private var bridgeJs: String = ""
    private var backBusy = false
    private var geoOrigin: String? = null
    private var geoCallback: GeolocationPermissions.Callback? = null

    private val geoPermission = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions(),
    ) { result ->
        val granted = result[Manifest.permission.ACCESS_FINE_LOCATION] == true ||
            result[Manifest.permission.ACCESS_COARSE_LOCATION] == true
        finishGeo(granted)
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT),
        )
        setContentView(R.layout.activity_main)
        applyInsets()

        progress = ProgressStore(getFileStreamPath(PROGRESS_FILE))
        bridgeJs = assets.open(BRIDGE_ASSET).bufferedReader(StandardCharsets.UTF_8).use { it.readText() }
        assetLoader = WebViewAssetLoader.Builder()
            .setDomain(APP_HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = findViewById(R.id.web)
        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.mediaPlaybackRequiresUserGesture = true
        settings.allowFileAccess = false
        settings.allowContentAccess = false
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
        settings.blockNetworkLoads = true
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        settings.userAgentString = settings.userAgentString + " NishiogoAndroid/" + BuildConfig.VERSION_NAME
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.safeBrowsingEnabled = true
        }
        webView.addJavascriptInterface(NishiogoBridge(this, progress), "Nishiogo")
        webView.webViewClient = AppWebViewClient()
        webView.webChromeClient = AppChromeClient()
        WebView.setWebContentsDebuggingEnabled(BuildConfig.DEBUG)

        val restored = savedInstanceState?.let { webView.restoreState(it) } != null
        if (!restored) {
            webView.loadUrl(START_URL)
        }

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() = onBack()
        })
    }

    private fun applyInsets() {
        val root = findViewById<android.view.View>(R.id.root)
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime(),
            )
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }
    }

    private fun onBack() {
        if (backBusy) return
        if (webView.canGoBack()) {
            webView.goBack()
            return
        }
        backBusy = true
        webView.evaluateJavascript(
            "(function(){try{return !!(window.__nishiogoOnBack&&window.__nishiogoOnBack());}catch(e){return false;}})()",
        ) { raw ->
            backBusy = false
            if (raw != "true") moveTaskToBack(true)
        }
    }

    override fun onPause() {
        webView.evaluateJavascript("window.__nishiogoDumpProgress&&window.__nishiogoDumpProgress()", null)
        super.onPause()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    override fun onDestroy() {
        finishGeo(false)
        webView.apply {
            stopLoading()
            webChromeClient = null
            destroy()
        }
        super.onDestroy()
    }

    fun shareText(text: String) {
        val body = text.trim().take(4000)
        if (body.isEmpty()) return
        val send = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, body)
            putExtra(Intent.EXTRA_SUBJECT, getString(R.string.share_subject))
        }
        try {
            startActivity(Intent.createChooser(send, getString(R.string.share_chooser)))
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(this, getString(R.string.share_chooser), Toast.LENGTH_SHORT).show()
        }
    }

    fun openExternal(url: String) {
        val uri = try {
            Uri.parse(url)
        } catch (_: Exception) {
            return
        }
        val scheme = uri.scheme?.lowercase()
        if (scheme != "https" && scheme != "http") return
        try {
            startActivity(Intent(Intent.ACTION_VIEW, uri))
        } catch (_: ActivityNotFoundException) {
            /* 開くアプリが無い */
        }
    }

    fun vibrateSpec(spec: String) {
        val parts = spec.split(',').mapNotNull { it.trim().toLongOrNull() }.map { it.coerceIn(0, 200) }
        if (parts.isEmpty() || parts.sum() <= 0) return
        val vibrator = vibrator()
        if (vibrator == null || !vibrator.hasVibrator()) {
            webView.performHapticFeedback(HapticFeedbackConstants.KEYBOARD_TAP)
            return
        }
        val effect = if (parts.size == 1) {
            VibrationEffect.createOneShot(parts[0].coerceAtLeast(1), VibrationEffect.DEFAULT_AMPLITUDE)
        } else {
            val timings = LongArray(parts.size + 1)
            val amps = IntArray(parts.size + 1)
            for (i in parts.indices) {
                timings[i + 1] = parts[i]
                val pulse = i % 2 == 0 && parts[i] > 0
                amps[i + 1] = if (pulse) VibrationEffect.DEFAULT_AMPLITUDE else 0
            }
            VibrationEffect.createWaveform(timings, amps, -1)
        }
        vibrator.vibrate(effect)
    }

    private fun vibrator(): Vibrator? {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            getSystemService(VibratorManager::class.java)?.defaultVibrator
        } else {
            @Suppress("DEPRECATION")
            getSystemService(VIBRATOR_SERVICE) as? Vibrator
        }
    }

    private fun finishGeo(granted: Boolean) {
        val origin = geoOrigin
        val callback = geoCallback
        geoOrigin = null
        geoCallback = null
        if (origin != null && callback != null) callback.invoke(origin, granted, false)
    }

    private inner class AppWebViewClient : android.webkit.WebViewClient() {
        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
            val uri = request.url ?: return true
            if (!request.isForMainFrame) return false
            if (isAppHost(uri) || isLeaflet(uri)) return false
            val scheme = uri.scheme?.lowercase()
            if (scheme == "https" || scheme == "http") {
                openExternal(uri.toString())
                return true
            }
            return true
        }

        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
            val uri = request.url ?: return null
            val scheme = uri.scheme?.lowercase() ?: return null
            if (scheme == "data" || scheme == "blob" || scheme == "about") return null
            if (isLeaflet(uri)) return leafletResponse(uri)
            if (isAppHost(uri)) {
                if (isGameDocument(uri)) return gameDocument()
                // ウェブ版の説明（広告の計測など）はアプリに合わない。どこから開いても Android 版の説明を返す。
                if (isWebPrivacy(uri)) return privacyDocument()
                return assetLoader.shouldInterceptRequest(uri) ?: emptyNotFound()
            }
            // このコールバックに届いたその他のリソース要求には空の404を返す。外部ナビゲーション等は別経路。
            return emptyNotFound()
        }
    }

    private inner class AppChromeClient : WebChromeClient() {
        override fun onGeolocationPermissionsShowPrompt(origin: String?, callback: GeolocationPermissions.Callback?) {
            if (origin == null || callback == null) return
            val originUri = Uri.parse(origin)
            if (!isAppHost(originUri) || (originUri.port != -1 && originUri.port != 443)) {
                callback.invoke(origin, false, false)
                return
            }
            val fine = ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.ACCESS_FINE_LOCATION)
            val coarse = ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.ACCESS_COARSE_LOCATION)
            if (fine == PackageManager.PERMISSION_GRANTED || coarse == PackageManager.PERMISSION_GRANTED) {
                callback.invoke(origin, true, false)
                return
            }
            finishGeo(false)
            geoOrigin = origin
            geoCallback = callback
            geoPermission.launch(
                arrayOf(
                    Manifest.permission.ACCESS_FINE_LOCATION,
                    Manifest.permission.ACCESS_COARSE_LOCATION,
                ),
            )
        }
    }

    private fun gameDocument(): WebResourceResponse {
        val html = assets.open(GAME_ASSET).bufferedReader(StandardCharsets.UTF_8).use { it.readText() }
        val injected = injectBridge(html)
        return textResponse("text/html", injected.toByteArray(StandardCharsets.UTF_8))
    }

    private fun privacyDocument(): WebResourceResponse = try {
        textResponse("text/html", assets.open(PRIVACY_ASSET).use { it.readBytes() })
    } catch (_: java.io.IOException) {
        emptyNotFound()
    }

    private fun injectBridge(html: String): String {
        val tag = "<script>" + bridgeJs + "</script>"
        val head = "<head>"
        val at = html.indexOf(head)
        if (at < 0) return tag + html
        val end = at + head.length
        return html.substring(0, end) + tag + html.substring(end)
    }

    private fun leafletResponse(uri: Uri): WebResourceResponse? {
        val path = uri.path ?: return emptyNotFound()
        val marker = "/leaflet@1.9.4/dist/"
        val at = path.indexOf(marker)
        if (at < 0) return emptyNotFound()
        val rel = path.substring(at + marker.length)
        if (rel.isEmpty() || rel.contains("..") || rel.contains('\\')) return emptyNotFound()
        val assetPath = "www/vendor/leaflet/$rel"
        return try {
            val bytes = assets.open(assetPath).use { it.readBytes() }
            val mime = mimeOf(rel)
            val headers = linkedMapOf(
                "Access-Control-Allow-Origin" to "*",
                "Cache-Control" to "no-cache",
                "Content-Type" to mime,
            )
            WebResourceResponse(mime, null, 200, "OK", headers, ByteArrayInputStream(bytes))
        } catch (_: Exception) {
            emptyNotFound()
        }
    }

    private fun textResponse(mime: String, bytes: ByteArray): WebResourceResponse {
        val headers = linkedMapOf(
            "Content-Type" to "$mime; charset=utf-8",
            "Cache-Control" to "no-cache",
        )
        return WebResourceResponse(mime, "utf-8", 200, "OK", headers, ByteArrayInputStream(bytes))
    }

    private fun emptyNotFound(): WebResourceResponse {
        val headers = linkedMapOf(
            "Access-Control-Allow-Origin" to "*",
            "Cache-Control" to "no-store",
        )
        return WebResourceResponse("text/plain", "utf-8", 404, "Not Found", headers, ByteArrayInputStream(ByteArray(0)))
    }

    private fun isAppHost(uri: Uri): Boolean = uri.scheme == "https" && uri.host == APP_HOST

    private fun isGameDocument(uri: Uri): Boolean {
        val path = uri.path ?: return false
        return path.endsWith("/nishio-go.html")
    }

    private fun isWebPrivacy(uri: Uri): Boolean = uri.path?.endsWith("/nishio-go/privacy.html") == true

    private fun isLeaflet(uri: Uri): Boolean {
        if (uri.scheme != "https" || uri.host != "unpkg.com") return false
        val path = uri.path ?: return false
        return path.startsWith("/leaflet@1.9.4/dist/")
    }

    private fun mimeOf(name: String): String {
        val lower = name.substringBefore('?').lowercase()
        return when {
            lower.endsWith(".js") -> "application/javascript"
            lower.endsWith(".css") -> "text/css"
            lower.endsWith(".html") -> "text/html"
            lower.endsWith(".json") -> "application/json"
            lower.endsWith(".svg") -> "image/svg+xml"
            lower.endsWith(".png") -> "image/png"
            lower.endsWith(".jpg") || lower.endsWith(".jpeg") -> "image/jpeg"
            lower.endsWith(".webp") -> "image/webp"
            lower.endsWith(".gif") -> "image/gif"
            lower.endsWith(".mp3") -> "audio/mpeg"
            lower.endsWith(".wasm") -> "application/wasm"
            lower.endsWith(".woff2") -> "font/woff2"
            else -> "application/octet-stream"
        }
    }

    companion object {
        private const val APP_HOST = "appassets.androidplatform.net"
        private const val START_URL = "https://appassets.androidplatform.net/assets/www/nishio-go.html"
        private const val BRIDGE_ASSET = "nishiogo-bridge.js"
        private const val GAME_ASSET = "www/nishio-go.html"
        private const val PRIVACY_ASSET = "www/privacy-android.html"
        private const val PROGRESS_FILE = "nsg-progress.json"
    }
}
