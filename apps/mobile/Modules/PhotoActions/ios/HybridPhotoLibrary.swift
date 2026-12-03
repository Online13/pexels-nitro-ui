internal import Foundation
internal import NitroModules
internal import Photos

final class HybridPhotoLibrary: HybridPhotoLibrarySpec {
  static func saveImage(url: String) throws -> any Promise<Void> {
    guard let source = URL(string: url) else {
      throw RuntimeError("\(url) is not a valid URL.")
    }
    return .async {
      let data = try await URLSession.shared.imageData(from: source)
      try await PHPhotoLibrary.requestAddAccess()
      try await PHPhotoLibrary.shared().performChanges {
        PHAssetCreationRequest.forAsset().addResource(with: .photo, data: data, options: nil)
      }
    }
  }
}
