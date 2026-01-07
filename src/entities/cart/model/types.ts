/**
 * Cart Store Types
 *
 * Types for shopping cart state management
 */

/**
 * Cart item with quantity
 */
export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  imageUrl?: string
  modifiers?: CartModifier[]
}

/**
 * Cart item modifier
 */
export interface CartModifier {
  id: string
  name: string
  price: number
}

/**
 * Cart store state
 */
export interface CartStore {
  items: CartItem[]

  // Actions
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void

  // Computed
  totalItems: number
  totalPrice: number
}
