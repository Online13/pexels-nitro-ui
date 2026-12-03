internal import Foundation
internal import NitroModules

extension URLSession {
  func imageData(from url: URL) async throws -> Data {
    let (data, response) = try await data(from: url)
    guard let http = response as? HTTPURLResponse, (200..<300).contains(http.statusCode) else {
      throw RuntimeError("The image could not be downloaded.")
    }
    return data
  }
}
