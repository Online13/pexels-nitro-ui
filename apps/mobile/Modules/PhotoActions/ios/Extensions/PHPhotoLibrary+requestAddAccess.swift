internal import NitroModules
internal import Photos

extension PHPhotoLibrary {
  static func requestAddAccess() async throws {
    let status = await requestAuthorization(for: .addOnly)
    guard status == .authorized || status == .limited else {
      throw RuntimeError("Allow Pexel Nitro UI to add photos in Settings, then try again.")
    }
  }
}
