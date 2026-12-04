package com.margelo.nitro.app.scrollobserver

import android.view.View
import android.view.ViewGroup
import android.view.ViewTreeObserver
import androidx.recyclerview.widget.RecyclerView
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.HybridViewSpec
import com.margelo.nitro.renderer.NativeView

class HybridScrollObserver : HybridScrollObserverSpec() {
  private var observer: ViewTreeObserver? = null
  private var listener: ViewTreeObserver.OnScrollChangedListener? = null

  override fun observe(
    container: HybridViewSpec,
    threshold: Double,
    onChange: Callback<(isPastThreshold: Boolean) -> Unit>,
  ) {
    stop()
    val view = checkNotNull(container as? NativeView) { "ScrollObserver needs a NitroUI view." }.nativeState.view
    val density = view.resources.displayMetrics.density
    var list: RecyclerView? = null
    var isPastThreshold = false
    val listener = ViewTreeObserver.OnScrollChangedListener {
      val current = list?.takeIf { it.isAttachedToWindow } ?: view.findScrollingList()
      list = current
      if (current == null) return@OnScrollChangedListener
      val next = current.computeVerticalScrollOffset() / density > threshold
      if (next == isPastThreshold) return@OnScrollChangedListener
      isPastThreshold = next
      onChange.callAndForget(next)
    }
    val observer = view.viewTreeObserver
    observer.addOnScrollChangedListener(listener)
    this.observer = observer
    this.listener = listener
  }

  override fun stop() {
    val listener = listener ?: return
    observer?.takeIf { it.isAlive }?.removeOnScrollChangedListener(listener)
    this.listener = null
    observer = null
  }

  override fun dispose() {
    stop()
    super.dispose()
  }

  companion object : HybridScrollObserverSpec.Companion {
    override fun constructor() = HybridScrollObserver()
  }
}

private fun View.findScrollingList(): RecyclerView? {
  if (this is RecyclerView) return this
  if (this !is ViewGroup) return null
  for (index in 0 until childCount) {
    val found = getChildAt(index).findScrollingList()
    if (found != null) return found
  }
  return null
}
