import type { TenantProfile, Category, MenuItem, Order, OrderStatus } from "@/types/tenant"
import { mockTenant, mockCategories, mockMenuItems } from "@/lib/data/tenant"

/**
 * API Tenant — untuk sekarang pakai mock data.
 * Nanti tinggal ganti implementasinya pake axios.
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Ambil profile tenant */
export async function fetchTenantProfile(slug: string): Promise<TenantProfile> {
  await delay(100)
  // Di masa depan: const res = await api.get(`/tenant/${slug}`)
  if (mockTenant.slug === slug) return mockTenant
  throw new Error("Tenant tidak ditemukan")
}

/** Ambil daftar kategori */
export async function fetchCategories(): Promise<Category[]> {
  await delay(50)
  return mockCategories
}

/** Ambil menu items (bisa filter by category) */
export async function fetchMenuItems(categorySlug?: string): Promise<MenuItem[]> {
  await delay(80)
  if (categorySlug) {
    return mockMenuItems.filter((item) => item.categorySlug === categorySlug)
  }
  return mockMenuItems
}

/** Buat order baru */
export async function createOrder(payload: {
  tenantSlug: string
  items: { menuItemId: string; selectedVariants?: Record<string, string>; quantity: number; notes: string }[]
  orderType: string
  customerName: string
  customerEmail: string
  customerPhone: string
}): Promise<Order> {
  await delay(500)

  // Hitung total
  let total = 0
  const orderItems = payload.items.map((item) => {
    const menuItem = mockMenuItems.find((m) => m.id === item.menuItemId)!

    // Calculate price with variant overrides
    let price = menuItem.price
    if (item.selectedVariants && menuItem.variantGroups) {
      for (const group of menuItem.variantGroups) {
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

    total += price * item.quantity
    return {
      menuItem: menuItem!,
      selectedVariants: item.selectedVariants,
      quantity: item.quantity,
      notes: item.notes,
    }
  })

  const estimatedPrepTime = Math.max(
    ...orderItems.map((i) => i.menuItem.prepTime),
    5
  )

  return {
    id: `ORD-${Date.now()}`,
    tenantSlug: payload.tenantSlug,
    items: orderItems,
    orderType: payload.orderType as any,
    customerName: payload.customerName,
    customerEmail: payload.customerEmail,
    customerPhone: payload.customerPhone,
    total,
    status: "pending_payment",
    qrCodeUrl: `order-${Date.now()}`, // akan diencode jadi QR
    estimatedPrepTime,
    createdAt: new Date().toISOString(),
  }
}

/** Polling status order */
export async function fetchOrderStatus(orderId: string): Promise<OrderStatus> {
  await delay(200)
  // Simulasi: order yg udah lewat 10 detik jadi "ready"
  const idNum = parseInt(orderId.replace("ORD-", ""))
  const age = Date.now() - idNum
  if (age > 30000) return "completed"
  if (age > 15000) return "ready"
  if (age > 7000) return "preparing"
  return "paid"
}
