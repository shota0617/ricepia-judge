import SwiftUI
import UIKit
import WebKit

struct GameScreen: UIViewRepresentable {
    func makeCoordinator() -> GameCoordinator {
        GameCoordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        context.coordinator.makeWebView()
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

final class ScriptProxy: NSObject, WKScriptMessageHandler {
    weak var coordinator: GameCoordinator?

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        coordinator?.receive(message)
    }
}

final class GameCoordinator: NSObject, WKNavigationDelegate, WKUIDelegate {
    private let progress = ProgressStore()
    private let proxy = ScriptProxy()
    private weak var webView: WKWebView?
    private var didStart = false

    func makeWebView() -> WKWebView {
        proxy.coordinator = self
        Haptics.prepare()
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        let controller = config.userContentController
        controller.add(proxy, name: "nsg")
        let snapshot = progress.load().embeddedJavaScript()
        let bridge = loadText(named: "nsg-ios-bridge", ext: "js") ?? ""
        let userScript = WKUserScript(source: snapshot + "\n" + bridge, injectionTime: .atDocumentStart, forMainFrameOnly: true)
        controller.addUserScript(userScript)

        let webRoot = Bundle.main.resourceURL?.appendingPathComponent("Web", isDirectory: true)
        let index = webRoot?.appendingPathComponent("nishio-go.html")
        if let webRoot, let index, FileManager.default.fileExists(atPath: index.path) {
            let pairs = HtmlRewrite.pairs(from: resourceURL(named: "offline-rewrite", ext: "json") ?? index)
            config.setURLSchemeHandler(GameSchemeHandler(webRoot: webRoot, rewritePairs: pairs), forURLScheme: "nsgapp")
        }

        let web = WKWebView(frame: .zero, configuration: config)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = true
        web.backgroundColor = UIColor(red: 246 / 255, green: 244 / 255, blue: 236 / 255, alpha: 1)
        web.scrollView.backgroundColor = web.backgroundColor
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.scrollView.contentInset = .zero
        web.allowsBackForwardNavigationGestures = false
        if #available(iOS 16.4, *) {
            #if DEBUG
            web.isInspectable = true
            #endif
        }
        webView = web
        start(web)
        return web
    }

    private func start(_ web: WKWebView) {
        guard !didStart else { return }
        didStart = true
        guard let root = Bundle.main.resourceURL?.appendingPathComponent("Web", isDirectory: true),
              FileManager.default.fileExists(atPath: root.appendingPathComponent("nishio-go.html").path) else {
            web.loadHTMLString("<meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><p style='font-family:sans-serif;padding:24px'>ゲームのファイルがアプリに入っていません。Xcode のビルドスクリプト stage-web.sh を確認してください。</p>", baseURL: nil)
            return
        }
        let rules = loadText(named: "offline-rules", ext: "json") ?? #"[{"trigger":{"url-filter":"^https?://"},"action":{"type":"block"}},{"trigger":{"url-filter":"^wss?://"},"action":{"type":"block"}}]"#
        WKContentRuleListStore.default().compileContentRuleList(forIdentifier: "nsg-offline-v1", encodedContentRuleList: rules) { [weak web] list, _ in
            DispatchQueue.main.async {
                guard let list, let web else {
                    web?.loadHTMLString("<meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><p style='font-family:sans-serif;padding:80px 24px 24px'>起動の準備ができませんでした。アプリを再起動してください。</p>", baseURL: nil)
                    return
                }
                web.configuration.userContentController.add(list)
                if let url = URL(string: "nsgapp://localhost/nishio-go.html") {
                    web.load(URLRequest(url: url))
                }
            }
        }
    }

    func receive(_ message: WKScriptMessage) {
        guard message.name == "nsg", let body = message.body as? [String: Any], let type = body["type"] as? String else { return }
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            switch type {
            case "haptic":
                Haptics.play(body["kind"] as? String ?? "flip")
            case "share":
                ShareSheet.present(body, from: self.webView)
            case "progress":
                let savedAt = body["savedAt"] as? Double ?? Double(body["savedAt"] as? Int ?? 0)
                var keys: [String: String] = [:]
                if let raw = body["keys"] as? [String: Any] {
                    for (k, v) in raw { keys[k] = String(describing: v) }
                }
                self.progress.save(savedAt: savedAt, keys: keys)
            default:
                break
            }
        }
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.allow)
            return
        }
        if url.scheme == "http" || url.scheme == "https" {
            if navigationAction.navigationType == .linkActivated {
                UIApplication.shared.open(url)
            }
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = navigationAction.request.url, url.scheme == "http" || url.scheme == "https" {
            UIApplication.shared.open(url)
        } else if navigationAction.targetFrame == nil {
            webView.load(navigationAction.request)
        }
        return nil
    }

    private func resourceURL(named name: String, ext: String) -> URL? {
        let urls = [
            Bundle.main.url(forResource: name, withExtension: ext),
            Bundle.main.url(forResource: name, withExtension: ext, subdirectory: "NishioGo"),
            Bundle.main.url(forResource: name, withExtension: ext, subdirectory: "WebBridge")
        ]
        return urls.compactMap { $0 }.first
    }

    private func loadText(named name: String, ext: String) -> String? {
        guard let url = resourceURL(named: name, ext: ext) else { return nil }
        return try? String(contentsOf: url, encoding: .utf8)
    }
}
