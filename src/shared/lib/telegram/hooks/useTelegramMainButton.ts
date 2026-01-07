import { mainButton } from '@tma.js/sdk-react'
import { useEffect } from 'react'

export interface MainButtonConfig {
  text: string
  onClick: () => void
  isVisible?: boolean
  isEnabled?: boolean
  showProgress?: boolean
  backgroundColor?: string
  textColor?: string
}

/**
 * Hook для управления Telegram MainButton
 *
 * @example
 * ```tsx
 * const Checkout = () => {
 *   const { total } = useCart()
 *
 *   useTelegramMainButton({
 *     text: `Оплатить ${total}₽`,
 *     onClick: handleCheckout,
 *     isEnabled: total > 0,
 *   })
 *
 *   return <div>...</div>
 * }
 * ```
 */
export const useTelegramMainButton = (config: MainButtonConfig) => {
  useEffect(() => {
    if (!mainButton.mount.isAvailable()) return

    const {
      text,
      onClick,
      isVisible = true,
      isEnabled = true,
      showProgress = false,
      backgroundColor,
      textColor,
    } = config

    // Mount button
    mainButton.mount()

    // Configure button
    mainButton.setText(text)

    if (backgroundColor) {
      mainButton.setParams({ bgColor: backgroundColor as `#${string}` })
    }
    if (textColor) {
      mainButton.setParams({ textColor: textColor as `#${string}` })
    }

    // Manage visibility
    if (isVisible && !mainButton.isVisible()) {
      mainButton.show()
    } else if (!isVisible && mainButton.isVisible()) {
      mainButton.hide()
    }

    // Manage enabled state
    if (isEnabled && !mainButton.isEnabled()) {
      mainButton.enable()
    } else if (!isEnabled && mainButton.isEnabled()) {
      mainButton.disable()
    }

    // Manage progress
    if (showProgress && !mainButton.isLoaderVisible()) {
      mainButton.showLoader()
    } else if (!showProgress && mainButton.isLoaderVisible()) {
      mainButton.hideLoader()
    }

    // Set up click handler
    mainButton.onClick(onClick)

    return () => {
      mainButton.offClick(onClick)
      mainButton.hide()
      mainButton.hideLoader()
    }
  }, [config])

  return mainButton
}
