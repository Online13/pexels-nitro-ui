import { registerApp } from 'nitro-ui-renderer'
import { App } from './App'
import { applyThemePreference } from './services/themePreference'

applyThemePreference()
registerApp(App)
