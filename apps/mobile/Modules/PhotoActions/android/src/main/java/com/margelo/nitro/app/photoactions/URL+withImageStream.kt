package com.margelo.nitro.app.photoactions

import java.io.InputStream
import java.net.HttpURLConnection
import java.net.URL

internal fun <T> URL.withImageStream(read: (mimeType: String, input: InputStream) -> T): T {
  val connection = openConnection() as HttpURLConnection
  try {
    connection.connectTimeout = 15_000
    connection.readTimeout = 30_000
    val status = connection.responseCode
    check(status in 200..299) { "The image could not be downloaded ($status)." }
    val mimeType = connection.contentType
      ?.substringBefore(';')
      ?.trim()
      ?.takeIf { it.startsWith("image/") }
      ?: "image/jpeg"
    return connection.inputStream.use { read(mimeType, it) }
  } finally {
    connection.disconnect()
  }
}
