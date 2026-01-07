import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'

import {
  getContentSafeAreaInset,
  getSafeAreaInset,
  getViewportHeight,
} from '@/shared/lib/utils/safeArea'
import { AuthLoadingScreen } from '@/shared/ui/AuthLoadingScreen'

import { useAuth } from '@/features/auth'

import { AppHeader } from '@/widgets/app-header'

/**
 * WebAppLayout - layout для основной части webapp
 *
 * Telegram Mini App Safe Areas:
 * - padding-top: для AppHeader (не перекрывается статус-баром)
 * - padding-bottom: для BottomNav (не перекрывается home-кнопкой)
 * - height: использует стабильную высоту viewport
 *
 * Handles auth initialization:
 * - Shows AuthLoadingScreen during initialization
 * - Renders content after initialization completes
 */
export const WebAppLayout = () => {
  const { isInitializing } = useAuth()

  // Показываем лоадер пока идет инициализация авторизации
  if (isInitializing) {
    return <AuthLoadingScreen />
  }

  return (
    <div
      className="webapp-layout flex flex-col"
      style={{
        height: getViewportHeight(true), // 👈 Чисто и понятно
        paddingTop: getSafeAreaInset('top'), // 👈 Type-safe
      }}
    >
      {/* Header */}
      <AppHeader />
      {/* Main content - прокручиваемая область */}
      <main
        className="webapp-content flex-1 overflow-y-auto"
        style={{
          paddingBottom: getContentSafeAreaInset('bottom'), // 👈 Для Telegram UI
        }}
      >
        {/* Suspense для lazy-loaded страниц - fallback невидим */}
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
      {/* Bottom Navigation */}
      <footer
        className="webapp-footer"
        style={{
          paddingBottom: getSafeAreaInset('bottom'), // 👈 Для home-индикатора
        }}
      >
        {/* Bottom nav content */}
      </footer>
    </div>
  )
}
