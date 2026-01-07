/**
 * UI Store
 *
 * Global UI state for modals, sidebars, drawers
 * No persistence - resets on page reload
 */
import { create } from 'zustand'

interface UIStore {
  // Modals
  isCartOpen: boolean
  isMenuOpen: boolean
  isSearchOpen: boolean

  // Actions
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void

  openMenu: () => void
  closeMenu: () => void
  toggleMenu: () => void

  openSearch: () => void
  closeSearch: () => void
  toggleSearch: () => void

  closeAll: () => void
}

export const useUIStore = create<UIStore>((set) => ({
  // Initial state
  isCartOpen: false,
  isMenuOpen: false,
  isSearchOpen: false,

  // Cart actions
  openCart: () =>
    set({
      isCartOpen: true,
      isMenuOpen: false,
      isSearchOpen: false,
    }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () =>
    set((state) => ({
      isCartOpen: !state.isCartOpen,
      isMenuOpen: false,
    })),

  // Menu actions
  openMenu: () =>
    set({
      isMenuOpen: true,
      isCartOpen: false,
      isSearchOpen: false,
    }),
  closeMenu: () => set({ isMenuOpen: false }),
  toggleMenu: () =>
    set((state) => ({
      isMenuOpen: !state.isMenuOpen,
      isCartOpen: false,
    })),

  // Search actions
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleSearch: () => set((state) => ({ isSearchOpen: !state.isSearchOpen })),

  // Close all modals
  closeAll: () =>
    set({
      isCartOpen: false,
      isMenuOpen: false,
      isSearchOpen: false,
    }),
}))
