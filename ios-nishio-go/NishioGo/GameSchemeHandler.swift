import Foundation
import WebKit

enum OfflinePaths {
    // WebBridge/nsg-ios-bridge.js の safeRelativePath / photodotFallback / parseByteRange と同じ規則。
    static func safeRelativePath(_ pathname: String) -> String? {
        if pathname.contains("\\") || pathname.contains("\0") { return nil }
        guard let decoded = pathname.removingPercentEncoding else { return nil }
        if decoded.contains("\\") || decoded.contains("\0") { return nil }
        if decoded.range(of: #"^[A-Za-z]:"#, options: .regularExpression) != nil { return nil }
        var out: [String] = []
        for part in decoded.split(separator: "/", omittingEmptySubsequences: false) {
            let p = String(part)
            if p.isEmpty || p == "." { continue }
            if p == ".." { return nil }
            out.append(p)
        }
        if out.isEmpty { return nil }
        return out.joined(separator: "/")
    }

    static func photodotFallback(_ relative: String) -> String? {
        guard let range = relative.range(of: #"^nishio-go/photodots/(.+)\.(png|jpe?g|webp)$"#, options: [.regularExpression, .caseInsensitive]) else {
            return nil
        }
        let whole = String(relative[range])
        guard let slash = whole.lastIndex(of: "/"), let dot = whole.lastIndex(of: ".") else { return nil }
        let name = whole[whole.index(after: slash)..<dot]
        return "nishio-go/photodots-s/\(name).webp"
    }

    static func parseByteRange(_ header: String, total: Int) -> Range<Int>? {
        guard total > 0 else { return nil }
        let h = header.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        guard h.hasPrefix("bytes=") else { return nil }
        let part = h.dropFirst(6).split(separator: ",", maxSplits: 1, omittingEmptySubsequences: false).first.map(String.init) ?? ""
        let bits = part.split(separator: "-", maxSplits: 1, omittingEmptySubsequences: false).map(String.init)
        guard bits.count == 2 else { return nil }
        let start: Int
        let end: Int
        if bits[0].isEmpty {
            guard let n = Int(bits[1]), n > 0 else { return nil }
            start = max(0, total - n)
            end = total
        } else {
            guard let s = Int(bits[0]), s >= 0, s < total else { return nil }
            start = s
            if bits[1].isEmpty {
                end = total
            } else if let e = Int(bits[1]) {
                end = min(total, e + 1)
            } else {
                return nil
            }
        }
        guard end > start else { return nil }
        return start..<end
    }

    static func mime(for relative: String) -> String {
        let ext = (relative as NSString).pathExtension.lowercased()
        switch ext {
        case "html", "htm": return "text/html; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "js": return "text/javascript; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "webmanifest": return "application/manifest+json"
        case "svg": return "image/svg+xml"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "webp": return "image/webp"
        case "gif": return "image/gif"
        case "mp3": return "audio/mpeg"
        case "mp4": return "video/mp4"
        case "wasm": return "application/wasm"
        case "txt", "md": return "text/plain; charset=utf-8"
        default: return "application/octet-stream"
        }
    }
}

enum HtmlRewrite {
    // JSON が読めないビルドでも、地図部品だけは同梱先へ向けてアプリが起動する。
    static let bundledFallback: [(String, String)] = [
        ("https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "vendor/leaflet/leaflet.css"),
        ("https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", "vendor/leaflet/leaflet.js")
    ]

    static func pairs(from url: URL) -> [(String, String)] {
        guard let data = try? Data(contentsOf: url),
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let raw = obj["replacements"] as? [Any] else { return bundledFallback }
        var out: [(String, String)] = []
        for item in raw {
            if let pair = item as? [String], pair.count >= 2 {
                out.append((pair[0], pair[1]))
            }
        }
        return out.isEmpty ? bundledFallback : out
    }

    static func apply(_ html: String, pairs: [(String, String)]) -> String {
        var s = html
        for pair in pairs {
            s = s.replacingOccurrences(of: pair.0, with: pair.1)
        }
        return s
    }
}

final class GameSchemeHandler: NSObject, WKURLSchemeHandler {
    static let otherTowns: Set<String> = [
        "hekinan-go.html", "okazaki-go.html", "anjo-go.html",
        "gamagori-go.html", "takahama-go.html", "kota-go.html"
    ]
    let webRoot: URL
    let rewritePairs: [(String, String)]
    private let lock = NSLock()
    private var stopped = Set<ObjectIdentifier>()

    init(webRoot: URL, rewritePairs: [(String, String)]) {
        self.webRoot = webRoot
        self.rewritePairs = rewritePairs
    }

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url, url.host == "localhost" || url.host == nil,
              let requested = OfflinePaths.safeRelativePath(url.path) else {
            finish(urlSchemeTask, status: 400, body: Data(), mime: "text/plain")
            return
        }
        // ウェブ版の説明（広告の計測など）はアプリに合わない。どこから開いても iOS 版の説明を返す。
        let relative = requested == "nishio-go/privacy.html" ? "privacy-ios.html" : requested
        if GameSchemeHandler.otherTowns.contains(relative) {
            let page = Data("""
            <!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\
            <p style="font-family:sans-serif;padding:24px;line-height:1.7">このアプリは、西尾の「にしおさんぽGO」です。ほかのまちの版は入っていません。</p>\
            <p style="font-family:sans-serif;padding:0 24px"><a href="nsgapp://localhost/nishio-go.html">西尾にもどる</a></p>
            """.utf8)
            finish(urlSchemeTask, status: 200, body: page, mime: "text/html; charset=utf-8")
            return
        }
        let file = resolve(relative)
        guard let file, FileManager.default.fileExists(atPath: file.path),
              let data = try? Data(contentsOf: file) else {
            finish(urlSchemeTask, status: 404, body: Data(), mime: "text/plain")
            return
        }
        var body = data
        let mime = OfflinePaths.mime(for: file.lastPathComponent)
        if file.pathExtension.lowercased() == "html" || file.pathExtension.lowercased() == "htm" {
            let html = HtmlRewrite.apply(String(decoding: data, as: UTF8.self), pairs: rewritePairs)
            body = Data(html.utf8)
        }
        // 画像を 206 の断片で返すと、WebKit の ImageIO が webp を読めず画面の絵が欠ける。
        // 範囲は音と動画だけ。絵・脚本・地図の区画は全体を 200 で返す。
        if honorByteRange(file.pathExtension),
           let header = urlSchemeTask.request.value(forHTTPHeaderField: "Range"),
           let range = OfflinePaths.parseByteRange(header, total: body.count) {
            let slice = body.subdata(in: range)
            let headers = [
                "Content-Type": mime,
                "Content-Length": String(slice.count),
                "Content-Range": "bytes \(range.lowerBound)-\(range.upperBound - 1)/\(body.count)",
                "Accept-Ranges": "bytes",
                "Access-Control-Allow-Origin": "*",
                "Cache-Control": "no-cache"
            ]
            finish(urlSchemeTask, status: 206, body: slice, mime: mime, headers: headers)
            return
        }
        var headers = [
            "Content-Type": mime,
            "Content-Length": String(body.count),
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache"
        ]
        if honorByteRange(file.pathExtension) { headers["Accept-Ranges"] = "bytes" }
        finish(urlSchemeTask, status: 200, body: body, mime: mime, headers: headers)
    }

    private func honorByteRange(_ ext: String) -> Bool {
        switch ext.lowercased() {
        case "mp3", "mp4", "m4a", "aac", "wav", "ogg", "webm":
            return true
        default:
            return false
        }
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {
        lock.lock()
        stopped.insert(ObjectIdentifier(urlSchemeTask as AnyObject))
        lock.unlock()
    }

    private func fileURL(_ relative: String) -> URL? {
        var url = webRoot
        for part in relative.split(separator: "/") {
            url.appendPathComponent(String(part))
        }
        let rootPath = webRoot.standardizedFileURL.path
        let filePath = url.standardizedFileURL.path
        guard filePath == rootPath || filePath.hasPrefix(rootPath + "/") else { return nil }
        return url
    }

    private func resolve(_ relative: String) -> URL? {
        if let direct = fileURL(relative), FileManager.default.fileExists(atPath: direct.path) { return direct }
        if let fallback = OfflinePaths.photodotFallback(relative),
           let alt = fileURL(fallback), FileManager.default.fileExists(atPath: alt.path) { return alt }
        return fileURL(relative)
    }

    private func isStopped(_ task: WKURLSchemeTask) -> Bool {
        lock.lock()
        let dead = stopped.contains(ObjectIdentifier(task as AnyObject))
        lock.unlock()
        return dead
    }

    private func finish(_ task: WKURLSchemeTask, status: Int, body: Data, mime: String, headers: [String: String]? = nil) {
        if isStopped(task) { return }
        guard let url = task.request.url else { return }
        var fields = headers ?? [
            "Content-Type": mime,
            "Content-Length": String(body.count),
            "Access-Control-Allow-Origin": "*"
        ]
        if fields["Content-Type"] == nil { fields["Content-Type"] = mime }
        guard let response = HTTPURLResponse(url: url, statusCode: status, httpVersion: "HTTP/1.1", headerFields: fields) else { return }
        if isStopped(task) { return }
        task.didReceive(response)
        if isStopped(task) { return }
        task.didReceive(body)
        if isStopped(task) { return }
        task.didFinish()
    }
}
