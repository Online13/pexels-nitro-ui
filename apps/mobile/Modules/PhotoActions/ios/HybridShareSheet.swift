internal import Foundation
internal import NitroModules
internal import UIKit

final class HybridShareSheet: HybridShareSheetSpec {
  static func shareURL(url: String) throws -> any Promise<Void> {
    guard let target = URL(string: url) else {
      throw RuntimeError("\(url) is not a valid URL.")
    }
    let promise: any Promise<Void> = .pending()
    DispatchQueue.main.async {
      guard let presenter = UIApplication.shared.topViewController else {
        promise.reject(error: RuntimeError("No screen is available to present the share sheet."))
        return
      }
      let sheet = UIActivityViewController(activityItems: [target], applicationActivities: nil)
      sheet.anchor(in: presenter.view)
      presenter.present(sheet, animated: true) {
        promise.resolve()
      }
    }
    return promise
  }
}
