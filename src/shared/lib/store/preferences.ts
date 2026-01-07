/**
 * Preferences Store
 *
 * User preferences with localStorage persistence
 * Language, currency, theme, etc.
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Language = 'ru' | 'kg' | 'en'
type Currency = 'KGS' | 'USD' | 'RUB'

interface PreferencesStore {
  language: Language
  currency: Currency

  setLanguage: (language: Language) => void
  setCurrency: (currency: Currency) => void
}

export const usePreferencesStore = create<PreferencesStore>()(
  persist(
    (set) => ({
      // Defaults
      language: 'ru',
      currency: 'KGS',

      // Actions
      setLanguage: (language) => set({ language }),
      setCurrency: (currency) => set({ currency }),
    }),
    {
      name: 'user-preferences', // localStorage key
    }
  )
)
