import { hapticFeedback } from '@tma.js/sdk-react'

export type HapticStyle =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'rigid'
  | 'soft'
  | 'success'
  | 'warning'
  | 'error'

/**
 * Hook для Telegram haptic feedback
 *
 * @example
 * ```tsx
 * const Button = () => {
 *   const triggerHaptic = useTelegramHaptic()
 *
 *   return (
 *     <button onClick={() => {
 *       triggerHaptic('light')
 *       // handle click
 *     }}>
 *       Click me
 *     </button>
 *   )
 * }
 * ```
 */
export const useTelegramHaptic = () => {
  const triggerHaptic = (style: HapticStyle = 'light') => {
    if (!hapticFeedback.impactOccurred) return

    try {
      switch (style) {
        case 'light':
        case 'medium':
        case 'heavy':
        case 'rigid':
        case 'soft':
          hapticFeedback.impactOccurred(style)
          break
        case 'success':
        case 'warning':
        case 'error':
          hapticFeedback.notificationOccurred(style)
          break
      }
    } catch (error) {
      console.warn('Haptic feedback not supported:', error)
    }
  }

  return triggerHaptic
}
