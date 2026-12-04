internal import NitroModules
internal import NitroUIRenderer
internal import UIKit

final class HybridScrollObserver: HybridScrollObserverSpec {
  private var observation: NSKeyValueObservation?

  func observe(container: any HybridViewSpec, threshold: Double, onChange: any Callback<Bool, Void>) throws {
    try stop()
    guard let view = (container as? any View)?.view else {
      throw RuntimeError("ScrollObserver needs a NitroUI view.")
    }
    guard let scrollView = view.firstScrollView() else {
      throw RuntimeError("ScrollObserver found no scrolling list in the view.")
    }
    var isPastThreshold = false
    observation = scrollView.observe(\.contentOffset) { scrollView, _ in
      let next = scrollView.contentOffset.y + scrollView.adjustedContentInset.top > threshold
      guard next != isPastThreshold else { return }
      isPastThreshold = next
      do {
        try onChange.callSync(next)
      } catch {
        UIErrorHandler.report(error)
      }
    }
  }

  func stop() throws {
    observation?.invalidate()
    observation = nil
  }

  deinit {
    observation?.invalidate()
  }
}

private extension UIView {
  func firstScrollView() -> UIScrollView? {
    if let scrollView = self as? UIScrollView {
      return scrollView
    }
    for subview in subviews {
      if let found = subview.firstScrollView() {
        return found
      }
    }
    return nil
  }
}
