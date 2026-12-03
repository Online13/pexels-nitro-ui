package com.example.pexelnitroui

import android.content.res.Configuration
import androidx.activity.enableEdgeToEdge
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitroui.runtime.NitroActivity

class MainActivity : NitroActivity() {
  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    enableEdgeToEdge()
    val reload = AndroidHost.reload ?: return
    AndroidHost.attach(this, reload)
  }
}
