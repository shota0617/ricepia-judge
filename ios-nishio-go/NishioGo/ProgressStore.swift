import Foundation

struct ProgressSnapshot {
    var savedAt: Double
    var keys: [String: String]

    static let empty = ProgressSnapshot(savedAt: 0, keys: [:])

    var jsonObject: [String: Any] {
        ["savedAt": savedAt, "keys": keys]
    }

    func embeddedJavaScript() -> String {
        guard JSONSerialization.isValidJSONObject(jsonObject),
              let data = try? JSONSerialization.data(withJSONObject: jsonObject, options: []),
              var text = String(data: data, encoding: .utf8) else {
            return "window.__NSG_IOS_PROGRESS__ = {\"savedAt\":0,\"keys\":{}};"
        }
        text = text.replacingOccurrences(of: "<", with: "\\u003c")
        return "window.__NSG_IOS_PROGRESS__ = \(text);"
    }

    static func load(from url: URL) -> ProgressSnapshot {
        guard let data = try? Data(contentsOf: url),
              let obj = try? JSONSerialization.jsonObject(with: data) as? [String: Any] else {
            return .empty
        }
        let savedAt = obj["savedAt"] as? Double ?? Double(obj["savedAt"] as? Int ?? 0)
        var keys: [String: String] = [:]
        if let raw = obj["keys"] as? [String: Any] {
            for (k, v) in raw where k.hasPrefix("nsg_") {
                keys[k] = String(describing: v)
            }
        }
        return ProgressSnapshot(savedAt: savedAt, keys: keys)
    }
}

final class ProgressStore {
    let fileURL: URL

    init() {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask).first
            ?? FileManager.default.temporaryDirectory
        let dir = base.appendingPathComponent("NishioGo", isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        fileURL = dir.appendingPathComponent("progress.json")
    }

    func load() -> ProgressSnapshot {
        ProgressSnapshot.load(from: fileURL)
    }

    func save(savedAt: Double, keys: [String: String]) {
        var kept: [String: String] = [:]
        for (k, v) in keys where k.hasPrefix("nsg_") {
            kept[k] = v
        }
        let snap = ProgressSnapshot(savedAt: savedAt, keys: kept)
        guard JSONSerialization.isValidJSONObject(snap.jsonObject),
              let data = try? JSONSerialization.data(withJSONObject: snap.jsonObject, options: []) else { return }
        if data.count > 8_000_000 { return }
        try? data.write(to: fileURL, options: .atomic)
    }
}
