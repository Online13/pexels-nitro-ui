import { registerApp } from 'nitro-ui-renderer'
import { App } from './App'
import { applyThemePreference } from './services/storage/theme-storage'

applyThemePreference()
registerApp(App)
