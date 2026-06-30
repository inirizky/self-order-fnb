// ============================================================
// Types untuk Catalog Tenant / Restoran
// ============================================================

/** Kategori menu — text-only labels, no emoji */
export interface Category {
  id: string
  name: string
  slug: string
}

/** Varian option — satu pilihan dalam variant group (misal: "Small", "Medium", "Large") */
export interface VariantOption {
  id: string
  name: string
  /** Price override for this option; if null, use MenuItem.price */
  priceOverride?: number
}

/** Varian group — grouping of related options (misal: "Ukuran", "Level Pedas") */
export interface VariantGroup {
  id: string
  name: string
  options: VariantOption[]
}

/** Item menu */
export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  categorySlug: string
  variantGroups?: VariantGroup[]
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
  /** Selected variant options by group ID: { groupId: optionId } */
  selectedVariants?: Record<string, string>
  quantity: number
  notes: string
}

/** Data order yang dikirim ke "server" */
export interface CreateOrderPayload {
  tenantSlug: string
  items: {
    menuItemId: string
    selectedVariants?: Record<string, string>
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

/** Order status enum — matches backend definition */
export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "preparing"
  | "ready"
  | "completed"
  | "cancelled"
