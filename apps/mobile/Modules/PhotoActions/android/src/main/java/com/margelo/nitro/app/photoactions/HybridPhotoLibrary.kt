package com.margelo.nitro.app.photoactions

import com.margelo.nitro.core.Promise
import com.margelo.nitro.renderer.AndroidHost
import java.net.URL

class HybridPhotoLibrary : HybridPhotoLibrarySpec() {
  companion object : HybridPhotoLibrarySpec.Companion {
    override fun saveImage(url: String): Promise<Unit> {
      return Promise.parallel {
        val activity = AndroidHost.activity
        activity.requireImageWriteAccess()
        URL(url).withImageStream { mimeType, input ->
          activity.contentResolver.insertImage(mimeType, input)
        }
      }
    }
  }
}
