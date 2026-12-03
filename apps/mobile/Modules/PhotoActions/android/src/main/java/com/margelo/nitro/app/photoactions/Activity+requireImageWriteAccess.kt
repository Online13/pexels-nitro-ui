package com.margelo.nitro.app.photoactions

import android.Manifest
import android.app.Activity
import android.content.pm.PackageManager
import android.os.Build

internal fun Activity.requireImageWriteAccess() {
  if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) return
  val permission = Manifest.permission.WRITE_EXTERNAL_STORAGE
  if (checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED) return
  runOnUiThread { requestPermissions(arrayOf(permission), 0) }
  throw IllegalStateException("Allow storage access, then try again.")
}
