package jp.ricepia.nishiogo

import org.json.JSONObject
import java.io.File

/**
 * nsg_ ではじまる、または nsg_ を含む localStorage の記録を、
 * アプリのファイルに書き出す。Android のバックアップはこのファイルを運ぶ。
 */
class ProgressStore(private val file: File) {
    private val lock = Any()

    fun read(): String {
        synchronized(lock) {
            if (!file.exists()) return ""
            return try {
                val text = file.readText(Charsets.UTF_8)
                if (text.length > MAX_CHARS) "" else text
            } catch (_: Exception) {
                ""
            }
        }
    }

    fun write(raw: String) {
        val clean = sanitize(raw) ?: return
        synchronized(lock) {
            val dir = file.parentFile ?: return
            if (!dir.exists()) dir.mkdirs()
            val tmp = File(dir, file.name + ".tmp")
            tmp.writeText(clean, Charsets.UTF_8)
            if (!tmp.renameTo(file)) {
                file.writeText(clean, Charsets.UTF_8)
                tmp.delete()
            }
        }
    }

    private fun sanitize(raw: String): String? {
        if (raw.length > MAX_CHARS || !raw.startsWith("{")) return null
        val parsed = try {
            JSONObject(raw)
        } catch (_: Exception) {
            return null
        }
        val out = JSONObject()
        val keys = parsed.keys()
        var count = 0
        while (keys.hasNext()) {
            if (count >= MAX_KEYS) break
            val key = keys.next()
            if (!KEY.matches(key) || !key.contains("nsg_")) continue
            val value = parsed.opt(key)
            if (value !is String || value.length > MAX_VALUE) continue
            out.put(key, value)
            count++
        }
        return out.toString()
    }

    companion object {
        private const val MAX_CHARS = 1_500_000
        private const val MAX_KEYS = 400
        private const val MAX_VALUE = 200_000
        private val KEY = Regex("^[A-Za-z0-9_.:-]{1,120}$")
    }
}
