import { themeParams } from '@tma.js/sdk-react'

/**
 * Hook для получения Telegram theme параметров
 * Возвращает цвета темы пользователя
 *
 * @example
 * ```tsx
 * const Component = () => {
 *   const theme = useTelegramTheme()
 *
 *   return (
 *     <div style={{ backgroundColor: theme.bgColor }}>
 *       <p style={{ color: theme.textColor }}>Text</p>
 *     </div>
 *   )
 * }
 * ```
 */
export const useTelegramTheme = () => {
  if (!themeParams.mount.isAvailable()) {
    return getDefaultTheme()
  }

  themeParams.mount()
  return parseThemeParams(themeParams)
}

function parseThemeParams(params: typeof themeParams) {
  return {
    bgColor: params.bgColor() || '#ffffff',
    textColor: params.textColor() || '#000000',
    hintColor: params.hintColor() || '#999999',
    linkColor: params.linkColor() || '#168acd',
    buttonColor: params.buttonColor() || '#40a7e3',
    buttonTextColor: params.buttonTextColor() || '#ffffff',
    secondaryBgColor: params.secondaryBgColor() || '#f4f4f5',
    headerBgColor: params.headerBgColor() || '#ffffff',
    accentTextColor: params.accentTextColor() || '#168acd',
    sectionBgColor: params.sectionBgColor() || '#ffffff',
    sectionHeaderTextColor: params.sectionHeaderTextColor() || '#6d6d72',
    subtitleTextColor: params.subtitleTextColor() || '#999999',
    destructiveTextColor: params.destructiveTextColor() || '#ff3b30',
  }
}

function getDefaultTheme() {
  return {
    bgColor: '#ffffff',
    textColor: '#000000',
    hintColor: '#999999',
    linkColor: '#168acd',
    buttonColor: '#40a7e3',
    buttonTextColor: '#ffffff',
    secondaryBgColor: '#f4f4f5',
    headerBgColor: '#ffffff',
    accentTextColor: '#168acd',
    sectionBgColor: '#ffffff',
    sectionHeaderTextColor: '#6d6d72',
    subtitleTextColor: '#999999',
    destructiveTextColor: '#ff3b30',
  }
}
