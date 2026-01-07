import { viewport } from '@tma.js/sdk-react'

/**
 * Hook для работы с Telegram viewport
 * Предоставляет информацию о размерах viewport и возможность expand
 *
 * @example
 * ```tsx
 * const Component = () => {
 *   const { height, isExpanded, expand } = useTelegramViewport()
 *
 *   return (
 *     <div style={{ minHeight: height }}>
 *       {!isExpanded && <button onClick={expand}>Expand</button>}
 *     </div>
 *   )
 * }
 * ```
 */
export const useTelegramViewport = () => {
  if (!viewport.mount.isAvailable()) {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      isExpanded: false,
      stableHeight: window.innerHeight,
      expand: () => {
        /* empty */
      },
    }
  }

  viewport.mount()

  const expand = () => {
    if (!viewport.isExpanded()) {
      viewport.expand()
    }
  }

  return {
    width: viewport.width(),
    height: viewport.height(),
    isExpanded: viewport.isExpanded(),
    stableHeight: viewport.stableHeight(),
    expand,
  }
}
