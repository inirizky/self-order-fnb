// ============================================================
// Types untuk Catalog Tenant / Restoran
// ============================================================

/** Kategori menu */
export interface Category {
  id: string
  name: string
  slug: string
  emoji: string
}

/** Varian dari satu menu (misal: ukuran, level pedas) */
export interface MenuVariant {
  id: string
  name: string
  price: number
}

/** Item menu */
export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  categorySlug: string
  variants?: MenuVariant[]
  isAvailable: boolean
  /** estimated preparation time in minutes */
  prepTime: number
}

/** Profile / informasi tenant */
export interface TenantProfile {
  id: string
  name: string
  slug: string
  logo: string
  description: string
  address: string
  phone: string
  operatingHours: string
}

/** Tipe transaksi */
export type OrderType = "dine_in" | "takeaway" | "self_service"

/** Item dalam keranjang (sudah dipilih variannya) */
export interface CartItem {
  menuItem: MenuItem
  variant?: MenuVariant
  quantity: number
  notes: string
}

/** Data order yang dikirim ke "server" */
export interface CreateOrderPayload {
  tenantSlug: string
  items: {
    menuItemId: string
    variantId?: string
    quantity: number
    notes: string
  }[]
  orderType: OrderType
  customerName: string
  customerEmail: string
  customerPhone: string
}

/** Response setelah create order */
export interface Order {
  id: string
  tenantSlug: string
  items: CartItem[]
  orderType: OrderType
  customerName: string
  customerEmail: string
  customerPhone: string
  total: number
  status: OrderStatus
  qrCodeUrl: string
  estimatedPrepTime: number
  createdAt: string
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled"
