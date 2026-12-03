internal import UIKit

extension UIActivityViewController {
  func anchor(in view: UIView) {
    guard let popover = popoverPresentationController else {
      return
    }
    popover.sourceView = view
    popover.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.midY, width: 0, height: 0)
    popover.permittedArrowDirections = []
  }
}
