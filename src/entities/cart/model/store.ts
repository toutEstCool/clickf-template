/**
 * Cart Store
 *
 * Global shopping cart state with localStorage persistence
 * Following Zustand best practices for client-side state
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { CartItem, CartStore } from './types'

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      // Add item to cart or increment quantity if exists
      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id)

          if (existingItem) {
            // Increment quantity
            return {
              items: state.items.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            }
          }

          // Add new item
          return {
            items: [...state.items, { ...item, quantity: 1 }],
          }
        })
      },

      // Remove item from cart
      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }))
      },

      // Update item quantity
      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }

        set((state) => ({
          items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        }))
      },

      // Clear all items
      clearCart: () => {
        set({ items: [] })
      },

      // Computed: total number of items
      get totalItems() {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },

      // Computed: total price
      get totalPrice() {
        return get().items.reduce((sum, item) => {
          const modifiersPrice = item.modifiers?.reduce((mSum, m) => mSum + m.price, 0) || 0
          return sum + (item.price + modifiersPrice) * item.quantity
        }, 0)
      },
    }),
    {
      name: 'cart-storage', // localStorage key
      partialize: (state) => ({ items: state.items }), // Only persist items
    }
  )
)
