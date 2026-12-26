import UIKit
import WebKit

enum Haptics {
    private static let light = UIImpactFeedbackGenerator(style: .light)
    private static let medium = UIImpactFeedbackGenerator(style: .medium)
    private static let notice = UINotificationFeedbackGenerator()

    static func prepare() {
        light.prepare()
        medium.prepare()
        notice.prepare()
    }

    static func play(_ kind: String) {
        switch kind {
        case "success":
            notice.notificationOccurred(.success)
            notice.prepare()
        case "card":
            medium.impactOccurred()
            medium.prepare()
        default:
            light.impactOccurred()
            light.prepare()
        }
    }
}

enum ShareSheet {
    static func present(_ body: [String: Any], from webView: WKWebView?) {
        guard let webView, let host = webView.window?.rootViewController else { return }
        var items: [Any] = []
        var temporaryURL: URL?
        let text = (body["text"] as? String) ?? ""
        let urlString = (body["url"] as? String) ?? ""
        var message = text
        if !urlString.isEmpty {
            message = message.isEmpty ? urlString : message + "\n" + urlString
        }
        if !message.isEmpty { items.append(message) }
        if let files = body["files"] as? [[String: Any]] {
            for file in files.prefix(1) {
                guard let b64 = file["base64"] as? String, let data = Data(base64Encoded: b64), !data.isEmpty else { continue }
                let rawName = (file["name"] as? String) ?? "nishio-go.png"
                let name = rawName.replacingOccurrences(of: "/", with: "-")
                let url = FileManager.default.temporaryDirectory.appendingPathComponent("nsg-\(UUID().uuidString)-\(name)")
                do {
                    try data.write(to: url)
                    items.append(url)
                    temporaryURL = url
                } catch {
                    continue
                }
            }
        }
        if items.isEmpty { return }
        let sheet = UIActivityViewController(activityItems: items, applicationActivities: nil)
        sheet.completionWithItemsHandler = { [temporaryURL] _, _, _, _ in if let url = temporaryURL { try? FileManager.default.removeItem(at: url) } }
        if let pop = sheet.popoverPresentationController {
            pop.sourceView = webView
            pop.sourceRect = CGRect(x: webView.bounds.midX, y: webView.bounds.maxY - 40, width: 1, height: 1)
        }
        let presenter = host.presentedViewController ?? host
        presenter.present(sheet, animated: true)
    }
}
