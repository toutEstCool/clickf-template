/**
 * Telegram Mini App Safe Areas utilities
 *
 * Provides helper functions and constants for working with
 * Telegram safe areas in React components
 */

/**
 * CSS variable names for Telegram safe areas
 */
export const TG_SAFE_AREA = {
  // System safe areas (device notches, home indicator)
  TOP: '--tg-safe-area-inset-top',
  BOTTOM: '--tg-safe-area-inset-bottom',
  LEFT: '--tg-safe-area-inset-left',
  RIGHT: '--tg-safe-area-inset-right',

  // Content safe areas (Telegram UI elements)
  CONTENT_TOP: '--tg-content-safe-area-inset-top',
  CONTENT_BOTTOM: '--tg-content-safe-area-inset-bottom',
  CONTENT_LEFT: '--tg-content-safe-area-inset-left',
  CONTENT_RIGHT: '--tg-content-safe-area-inset-right',

  // Viewport
  VIEWPORT_HEIGHT: '--tg-viewport-height',
  VIEWPORT_STABLE_HEIGHT: '--tg-viewport-stable-height',
} as const

/**
 * Helper to create CSS var() with fallback
 * @example
 * cssVar('--tg-safe-area-inset-top', '0px') // "var(--tg-safe-area-inset-top, 0px)"
 */
export const cssVar = (variable: string, fallback = '0px'): string => {
  return `var(${variable}, ${fallback})`
}

/**
 * Get safe area inset value for inline styles
 * @example
 * <div style={{ paddingTop: getSafeAreaInset('top') }}>
 */
export const getSafeAreaInset = (
  side: 'top' | 'bottom' | 'left' | 'right',
  fallback = '0px'
): string => {
  const variable = {
    top: TG_SAFE_AREA.TOP,
    bottom: TG_SAFE_AREA.BOTTOM,
    left: TG_SAFE_AREA.LEFT,
    right: TG_SAFE_AREA.RIGHT,
  }[side]

  return cssVar(variable, fallback)
}

/**
 * Get content safe area inset value for inline styles
 * @example
 * <div style={{ paddingBottom: getContentSafeAreaInset('bottom') }}>
 */
export const getContentSafeAreaInset = (
  side: 'top' | 'bottom' | 'left' | 'right',
  fallback = '0px'
): string => {
  const variable = {
    top: TG_SAFE_AREA.CONTENT_TOP,
    bottom: TG_SAFE_AREA.CONTENT_BOTTOM,
    left: TG_SAFE_AREA.CONTENT_LEFT,
    right: TG_SAFE_AREA.CONTENT_RIGHT,
  }[side]

  return cssVar(variable, fallback)
}

/**
 * Get viewport height value
 * @param stable - use stable height (recommended for layouts)
 * @example
 * <div style={{ height: getViewportHeight(true) }}>
 */
export const getViewportHeight = (stable = true, fallback = '100vh'): string => {
  const variable = stable ? TG_SAFE_AREA.VIEWPORT_STABLE_HEIGHT : TG_SAFE_AREA.VIEWPORT_HEIGHT

  return cssVar(variable, fallback)
}

/**
 * Helper to combine safe area padding with minimum value
 * Useful for ensuring minimum padding even without safe areas
 * @example
 * paddingLeft: safeAreaWithMin('left', '1rem')
 */
export const safeAreaWithMin = (
  side: 'top' | 'bottom' | 'left' | 'right',
  minValue: string,
): string => {
  return `max(${minValue}, ${getSafeAreaInset(side, '0px')})`
}

/**
 * Create safe area padding object for all sides
 * @example
 * <div style={createSafeAreaPadding({ top: true, bottom: true })}>
 */
export const createSafeAreaPadding = (config: {
  top?: boolean | string
  bottom?: boolean | string
  left?: boolean | string
  right?: boolean | string
  content?: boolean // use content safe areas instead
}) => {
  const { top, bottom, left, right, content = false } = config
  const getInset = content ? getContentSafeAreaInset : getSafeAreaInset

  return {
    ...(top && { paddingTop: typeof top === 'string' ? top : getInset('top') }),
    ...(bottom && { paddingBottom: typeof bottom === 'string' ? bottom : getInset('bottom') }),
    ...(left && { paddingLeft: typeof left === 'string' ? left : getInset('left') }),
    ...(right && { paddingRight: typeof right === 'string' ? right : getInset('right') }),
  }
}
