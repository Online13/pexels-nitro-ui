package com.margelo.nitro.app.statusbar

import androidx.core.view.WindowInsetsControllerCompat
import com.margelo.nitro.renderer.AndroidHost

class HybridStatusBar : HybridStatusBarSpec() {
    override fun setStyle(style: StatusBarStyle) {
        val window = AndroidHost.activity.window
        val controller = WindowInsetsControllerCompat(window, window.decorView)
        val wanted = (style == StatusBarStyle.DARK)

        val activity = AndroidHost.activity
        android.util.Log.d(
            "NitroStatusBar",
            "$style | activity=${activity.hashCode()} détruite=${activity.isDestroyed} attachée=${activity.window.decorView.isAttachedToWindow} avant=${controller.isAppearanceLightStatusBars}"
        )

        controller.isAppearanceLightStatusBars = wanted
    }

    companion object : HybridStatusBarSpec.Companion {
        override fun constructor() = HybridStatusBar()
    }
}