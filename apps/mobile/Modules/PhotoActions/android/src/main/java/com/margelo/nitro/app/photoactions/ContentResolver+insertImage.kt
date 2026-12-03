package com.margelo.nitro.app.photoactions

import android.content.ContentResolver
import android.content.ContentValues
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.webkit.MimeTypeMap
import java.io.InputStream

internal fun ContentResolver.insertImage(mimeType: String, input: InputStream) {
  val extension = MimeTypeMap.getSingleton().getExtensionFromMimeType(mimeType) ?: "jpg"
  val values = ContentValues().apply {
    put(MediaStore.Images.Media.DISPLAY_NAME, "pexels-${System.currentTimeMillis()}.$extension")
    put(MediaStore.Images.Media.MIME_TYPE, mimeType)
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      put(MediaStore.Images.Media.RELATIVE_PATH, "${Environment.DIRECTORY_PICTURES}/Pexels")
      put(MediaStore.Images.Media.IS_PENDING, 1)
    }
  }
  val uri = checkNotNull(insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)) {
    "The image could not be added to the gallery."
  }
  try {
    val output = checkNotNull(openOutputStream(uri)) { "The image could not be written." }
    output.use { input.copyTo(it) }
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
      val published = ContentValues().apply { put(MediaStore.Images.Media.IS_PENDING, 0) }
      update(uri, published, null, null)
    }
  } catch (error: Throwable) {
    delete(uri, null, null)
    throw error
  }
}
