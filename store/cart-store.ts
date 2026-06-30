import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, MenuItem } from "@/types/tenant"

interface CartState {
  items: CartItem[]
  addItem: (menuItem: MenuItem, selectedVariants?: Record<string, string>, notes?: string) => void
  removeItem: (index: number) => void
  updateQuantity: (index: number, quantity: number) => void
  updateNotes: (index: number, notes: string) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
  itemInCart: (menuItemId: string, selectedVariants?: Record<string, string>) => number | null
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (menuItem, selectedVariants = {}, notes = "") => {
        const items = get().items
        // Cari item yang same menu + same variants
        const existingIndex = items.findIndex(
          (item) =>
            item.menuItem.id === menuItem.id &&
            JSON.stringify(item.selectedVariants || {}) === JSON.stringify(selectedVariants)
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
                selectedVariants: Object.keys(selectedVariants).length > 0 ? selectedVariants : undefined,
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
          let price = item.menuItem.price

          // Calculate price with variant overrides
          if (item.selectedVariants && item.menuItem.variantGroups) {
            for (const group of item.menuItem.variantGroups) {
              const selectedOptionId = item.selectedVariants[group.id]
              if (selectedOptionId) {
                const option = group.options.find(o => o.id === selectedOptionId)
                if (option && option.priceOverride !== undefined) {
                  price = option.priceOverride
                  break
                }
              }
            }
          }

          return sum + price * item.quantity
        }, 0)
      },

      itemInCart: (menuItemId, selectedVariants = {}) => {
        const items = get().items
        const index = items.findIndex(
          (item) =>
            item.menuItem.id === menuItemId &&
            JSON.stringify(item.selectedVariants || {}) === JSON.stringify(selectedVariants)
        )
        return index >= 0 ? items[index].quantity : null
      },
    }),
    {
      name: "pesenkuy-cart",
    }
  )
)
