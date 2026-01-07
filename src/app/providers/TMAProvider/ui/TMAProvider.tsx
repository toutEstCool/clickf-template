import { backButton, init as initSDK, miniApp, viewport } from '@tma.js/sdk-react'
import { type FC, type ReactNode, useEffect } from 'react'

/**
 * TMA Provider Component
 * Initializes Telegram Mini App SDK using low-level API
 */
export const TMAProvider: FC<{ children: ReactNode }> = ({ children }) => {
  useEffect(() => {
    try {
      // Initialize SDK
      initSDK()

      // Set mini app ready
      if (miniApp.mount.isAvailable()) {
        miniApp.mount()
        miniApp.ready()
        miniApp.setHeaderColor('#FFFFFF')
        miniApp.setBgColor('#F5F5F5')
      }

      // Expand viewport
      if (viewport.mount.isAvailable() && !viewport.isExpanded()) {
        viewport.mount()
        viewport.expand()
      }

      // Hide back button by default
      if (backButton.mount.isAvailable() && backButton.isVisible()) {
        backButton.mount()
        backButton.hide()
      }
    } catch (error) {
      console.error('TMA initialization error:', error)
    }
  }, [])

  return children
}
