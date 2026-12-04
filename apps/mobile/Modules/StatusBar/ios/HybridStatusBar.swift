internal import NitroModules
internal import UIKit

final class HybridStatusBar: HybridStatusBarSpec {
  func setStyle(style: StatusBarStyle) throws {
    UIApplication.shared.setStatusBarStyle(style == .dark ? .darkContent : .lightContent, animated: true)
  }
}
