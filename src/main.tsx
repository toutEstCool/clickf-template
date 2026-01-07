import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import { App } from './app/App'
import { AuthProvider } from './app/providers/AuthProvider'
import { ErrorBoundary } from './app/providers/ErrorBoundary'
import { TMAProvider } from './app/providers/TMAProvider'

/**
 * Main entry point для Telegram Mini App
 * TMAProvider инициализирует Telegram SDK
 * Авторизация происходит автоматически в AuthProvider
 */

// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TMAProvider>
      <BrowserRouter>
        <AuthProvider>
          <ErrorBoundary>
            <App />
          </ErrorBoundary>
        </AuthProvider>
      </BrowserRouter>
    </TMAProvider>
  </StrictMode>
)
