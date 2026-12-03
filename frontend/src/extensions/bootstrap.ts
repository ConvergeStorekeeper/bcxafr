// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { FrontendExtensionModule } from './types'
import { loadFrontendExtensions } from './registry'

const modules = import.meta.glob<FrontendExtensionModule>(
  '../custom/*/extension.tsx',
)

export async function initializeFrontendExtensions() {
  await loadFrontendExtensions(modules)
}
