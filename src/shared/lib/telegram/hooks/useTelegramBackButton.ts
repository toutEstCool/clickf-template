import { backButton } from '@tma.js/sdk-react'
import { useEffect } from 'react'

/**
 * Hook для управления Telegram BackButton
 * Автоматически показывает кнопку при монтировании и скрывает при размонтировании
 *
 * @example
 * ```tsx
 * const ProductDetails = () => {
 *   useTelegramBackButton(() => {
 *     navigate(-1)
 *   })
 *
 *   return <div>Product details...</div>
 * }
 * ```
 */
export const useTelegramBackButton = (onClick?: () => void) => {
  useEffect(() => {
    if (!backButton.mount.isAvailable()) return

    // Mount and show button
    backButton.mount()
    if (!backButton.isVisible()) {
      backButton.show()
    }

    // Set up click handler
    if (onClick) {
      backButton.onClick(onClick)

      return () => {
        backButton.offClick(onClick)
        backButton.hide()
      }
    }

    return () => {
      backButton.hide()
    }
  }, [onClick])

  return backButton
}
