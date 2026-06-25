import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, MenuItem, MenuVariant } from "@/types/tenant"

interface CartState {
  items: CartItem[]
  addItem: (menuItem: MenuItem, variant?: MenuVariant, notes?: string) => void
  removeItem: (index: number) => void
  updateQuantity: (index: number, quantity: number) => void
  updateNotes: (index: number, notes: string) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (menuItem, variant, notes = "") => {
        const items = get().items
        // Cari item yang same menu + same variant
        const existingIndex = items.findIndex(
          (item) =>
            item.menuItem.id === menuItem.id &&
            item.variant?.id === variant?.id
        )

        if (existingIndex >= 0) {
          const updated = [...items]
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + 1,
          }
          set({ items: updated })
        } else {
          set({
            items: [
              ...items,
              {
                menuItem,
                variant,
                quantity: 1,
                notes,
              },
            ],
          })
        }
      },

      removeItem: (index) => {
        const items = get().items
        set({ items: items.filter((_, i) => i !== index) })
      },

      updateQuantity: (index, quantity) => {
        if (quantity < 1) return
        const items = get().items
        const updated = [...items]
        updated[index] = { ...updated[index], quantity }
        set({ items: updated })
      },

      updateNotes: (index, notes) => {
        const items = get().items
        const updated = [...items]
        updated[index] = { ...updated[index], notes }
        set({ items: updated })
      },

      clearCart: () => set({ items: [] }),

      totalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0)
      },

      totalPrice: () => {
        return get().items.reduce((sum, item) => {
          const price = item.variant?.price ?? item.menuItem.price
          return sum + price * item.quantity
        }, 0)
      },
    }),
    {
      name: "pesenkuy-cart",
    }
  )
)
