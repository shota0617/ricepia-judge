import AVFoundation
import SwiftUI

@main
struct NishioGoApp: App {
    init() {
        AudioSession.start()
    }

    var body: some Scene {
        WindowGroup {
            GameScreen()
                .ignoresSafeArea()
        }
    }
}

enum AudioSession {
    static func start() {
        let session = AVAudioSession.sharedInstance()
        do {
            try session.setCategory(.ambient, mode: .default, options: [])
            try session.setActive(true)
        } catch {
            // 音が始められなくても、画面の遊びは続ける
        }
    }
}
