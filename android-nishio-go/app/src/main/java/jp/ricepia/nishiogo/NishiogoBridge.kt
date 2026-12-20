package jp.ricepia.nishiogo

import android.webkit.JavascriptInterface
import androidx.annotation.Keep

/** ページから呼ぶ窓口。記録・共有・振動・外のリンク。 */
@Keep
class NishiogoBridge(
    private val activity: MainActivity,
    private val progress: ProgressStore,
) {
    @JavascriptInterface
    fun loadProgress(): String = progress.read()

    @JavascriptInterface
    fun saveProgress(json: String?) {
        if (json.isNullOrEmpty()) return
        progress.write(json)
    }

    @JavascriptInterface
    fun share(text: String?) {
        activity.runOnUiThread { activity.shareText(text ?: "") }
    }

    @JavascriptInterface
    fun vibrate(spec: String?) {
        val text = spec ?: ""
        activity.runOnUiThread { activity.vibrateSpec(text) }
    }

    @JavascriptInterface
    fun openExternal(url: String?) {
        activity.runOnUiThread { activity.openExternal(url ?: "") }
    }
}
