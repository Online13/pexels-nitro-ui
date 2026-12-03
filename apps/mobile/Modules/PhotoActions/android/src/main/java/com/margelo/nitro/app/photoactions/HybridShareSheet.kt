package com.margelo.nitro.app.photoactions

import android.content.Intent
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.resolved
import com.margelo.nitro.renderer.AndroidHost

class HybridShareSheet : HybridShareSheetSpec() {
  companion object : HybridShareSheetSpec.Companion {
    override fun shareURL(url: String): Promise<Unit> {
      val send = Intent(Intent.ACTION_SEND).apply {
        type = "text/plain"
        putExtra(Intent.EXTRA_TEXT, url)
      }
      return try {
        AndroidHost.activity.startActivity(Intent.createChooser(send, null))
        Promise.resolved()
      } catch (error: Exception) {
        Promise.rejected(error)
      }
    }
  }
}
