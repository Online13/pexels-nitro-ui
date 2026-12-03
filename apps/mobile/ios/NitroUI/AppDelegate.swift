import NitroUIApp
import NitroUIDev
import NitroUIRuntime
import UIKit

@main
final class AppDelegate: NitroUIAppDelegate {
  override func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
  ) -> Bool {
    configureTabBarAppearance()
    nitroUIRegisterAppModules()
    registerDevLoader()
    return super.application(application, didFinishLaunchingWithOptions: launchOptions)
  }

  /// nitro-ui-navigation 0.3.0 has no tab bar color options, so the native
  /// tab bar is styled here. Colors mirror src/theme.ts.
  private func configureTabBarAppearance() {
    let background = UIColor(light: 0xffffff, dark: 0x111418)
    let border = UIColor(light: 0xe8eaed, dark: 0x2c323a)
    let selected = UIColor(light: 0x2c343e, dark: 0xeef0f2)
    let normal = UIColor(light: 0x5f6670, dark: 0x9aa1ab)

    let appearance = UITabBarAppearance()
    appearance.configureWithOpaqueBackground()
    appearance.backgroundColor = background
    appearance.shadowColor = border
    for item in [
      appearance.stackedLayoutAppearance,
      appearance.inlineLayoutAppearance,
      appearance.compactInlineLayoutAppearance,
    ] {
      item.normal.iconColor = normal
      item.normal.titleTextAttributes = [.foregroundColor: normal]
      item.selected.iconColor = selected
      item.selected.titleTextAttributes = [.foregroundColor: selected]
    }

    let tabBar = UITabBar.appearance()
    tabBar.standardAppearance = appearance
    tabBar.scrollEdgeAppearance = appearance
  }
}

private extension UIColor {
  convenience init(light: UInt32, dark: UInt32) {
    self.init { traits in
      UIColor(rgb: traits.userInterfaceStyle == .dark ? dark : light)
    }
  }

  convenience init(rgb: UInt32) {
    self.init(
      red: CGFloat((rgb >> 16) & 0xff) / 255,
      green: CGFloat((rgb >> 8) & 0xff) / 255,
      blue: CGFloat(rgb & 0xff) / 255,
      alpha: 1
    )
  }
}
