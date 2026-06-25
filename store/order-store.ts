import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Order } from "@/types/tenant"

interface OrderState {
  orders: Order[]
  addOrder: (order: Order) => void
  getOrder: (orderId: string) => Order | undefined
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (order) => {
        set({ orders: [order, ...get().orders] })
      },

      getOrder: (orderId) => {
        return get().orders.find((o) => o.id === orderId)
      },
    }),
    {
      name: "pesenkuy-orders",
    }
  )
)
