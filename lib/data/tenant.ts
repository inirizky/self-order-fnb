import type { TenantProfile, Category, MenuItem } from "@/types/tenant"

// ============================================================
// Mock Data Tenant
// ============================================================
export const mockTenant: TenantProfile = {
  id: "tenant-1",
  name: "Kopikenangan",
  slug: "kopikenangan",
  logo: "/tenant-logo.svg",
  description:
    "Nikmati setiap tegukan, kenang setiap momen. Kopi spesial dari barista terbaik.",
  address: "Jl. Kenangan No. 12, Bandung",
  phone: "0812-3456-7890",
  operatingHours: "Senin - Sabtu: 08.00 - 22.00 | Minggu: 10.00 - 20.00",
}

export const mockCategories: Category[] = [
  { id: "cat-1", name: "Kopi", slug: "kopi", emoji: "☕" },
  { id: "cat-2", name: "Non-Kopi", slug: "non-kopi", emoji: "🧋" },
  { id: "cat-3", name: "Makanan Ringan", slug: "makanan-ringan", emoji: "🥐" },
  { id: "cat-4", name: "Makanan Berat", slug: "makanan-berat", emoji: "🍛" },
  { id: "cat-5", name: "Dessert", slug: "dessert", emoji: "🍰" },
]

export const mockMenuItems: MenuItem[] = [
  // === KOPI ===
  {
    id: "menu-1",
    name: "Espresso",
    description:
      "Shot espresso murni dari biji pilihan Arabika dan Robusta, dengan crema kental dan rasa yang kuat.",
    price: 25000,
    image: "/placeholder.svg",
    categorySlug: "kopi",
    isAvailable: true,
    prepTime: 3,
    variants: [
      { id: "var-1a", name: "Single Shot", price: 25000 },
      { id: "var-1b", name: "Double Shot", price: 35000 },
    ],
  },
  {
    id: "menu-2",
    name: "Cappuccino",
    description:
      "Espresso dengan steamed milk foam tebal, taburan bubuk cokelat di atasnya. Classic Italian delight.",
    price: 35000,
    image: "/placeholder.svg",
    categorySlug: "kopi",
    isAvailable: true,
    prepTime: 5,
    variants: [
      { id: "var-2a", name: "Regular", price: 35000 },
      { id: "var-2b", name: "Large", price: 42000 },
    ],
  },
  {
    id: "menu-3",
    name: "Caramel Macchiato",
    description:
      "Layers of vanilla steamed milk, espresso, dan drizzle karamel yang manis. Minuman favorit para pecinta manis.",
    price: 45000,
    image: "/placeholder.svg",
    categorySlug: "kopi",
    isAvailable: true,
    prepTime: 6,
    variants: [
      { id: "var-3a", name: "Iced", price: 45000 },
      { id: "var-3b", name: "Hot", price: 43000 },
    ],
  },
  {
    id: "menu-4",
    name: "Vietnam Drip",
    description:
      "Kopi Vietnam asli yang diseduh dengan drip filter, dicampur susu kental manis. Kuat, manis, dan nikmat.",
    price: 30000,
    image: "/placeholder.svg",
    categorySlug: "kopi",
    isAvailable: true,
    prepTime: 7,
  },
  // === NON-KOPI ===
  {
    id: "menu-5",
    name: "Matcha Latte",
    description:
      "Matcha bubuk premium asli Jepang dicampur dengan steamed milk. Hijau alami, rasa yang smooth.",
    price: 40000,
    image: "/placeholder.svg",
    categorySlug: "non-kopi",
    isAvailable: true,
    prepTime: 5,
    variants: [
      { id: "var-5a", name: "Iced", price: 40000 },
      { id: "var-5b", name: "Hot", price: 38000 },
    ],
  },
  {
    id: "menu-6",
    name: "Chocolate Bliss",
    description:
      "Minuman cokelat Belgia dengan steamed milk dan whipped cream. Topping marshmallow dan meses.",
    price: 38000,
    image: "/placeholder.svg",
    categorySlug: "non-kopi",
    isAvailable: true,
    prepTime: 5,
  },
  {
    id: "menu-7",
    name: "Lemon Mint Squash",
    description:
      "Perasan lemon segar dengan daun mint dan soda. Minuman yang menyegarkan di cuaca panas.",
    price: 28000,
    image: "/placeholder.svg",
    categorySlug: "non-kopi",
    isAvailable: true,
    prepTime: 4,
  },
  {
    id: "menu-8",
    name: "Red Velvet Latte",
    description:
      "Minuman red velvet creamy dengan topping whipped cream dan red velvet crumbles. Instagenic!",
    price: 42000,
    image: "/placeholder.svg",
    categorySlug: "non-kopi",
    isAvailable: true,
    prepTime: 5,
  },
  // === MAKANAN RINGAN ===
  {
    id: "menu-9",
    name: "Croissant Ham & Cheese",
    description:
      "Croissant panggang yang renyah berisi smoked beef dan keju mozzarella meleleh. Disajikan hangat.",
    price: 32000,
    image: "/placeholder.svg",
    categorySlug: "makanan-ringan",
    isAvailable: true,
    prepTime: 8,
  },
  {
    id: "menu-10",
    name: "French Fries",
    description:
      "Kentang goreng crispy dengan pilihan saus: sambal, mayo, atau keju.",
    price: 25000,
    image: "/placeholder.svg",
    categorySlug: "makanan-ringan",
    isAvailable: true,
    prepTime: 7,
    variants: [
      { id: "var-10a", name: "Saus Sambal", price: 25000 },
      { id: "var-10b", name: "Saus Mayo", price: 25000 },
      { id: "var-10c", name: "Saus Keju", price: 30000 },
    ],
  },
  {
    id: "menu-11",
    name: "Chicken Wings",
    description:
      "Sayap ayam dengan pilihan saus: BBQ, Pedas Manis, atau Soy Garlic.",
    price: 35000,
    image: "/placeholder.svg",
    categorySlug: "makanan-ringan",
    isAvailable: true,
    prepTime: 12,
    variants: [
      { id: "var-11a", name: "BBQ", price: 35000 },
      { id: "var-11b", name: "Pedas Manis", price: 35000 },
      { id: "var-11c", name: "Soy Garlic", price: 35000 },
    ],
  },
  // === MAKANAN BERAT ===
  {
    id: "menu-12",
    name: "Nasi Goreng Kenangan",
    description:
      "Nasi goreng spesial dengan topping telur ceplok, ayam suwir, dan kerupuk. Resep rahasia chef!",
    price: 45000,
    image: "/placeholder.svg",
    categorySlug: "makanan-berat",
    isAvailable: true,
    prepTime: 15,
    variants: [
      { id: "var-12a", name: "Original", price: 45000 },
      { id: "var-12b", name: "Extra Pedas", price: 45000 },
      { id: "var-12c", name: "+ Telur Ganda", price: 52000 },
    ],
  },
  {
    id: "menu-13",
    name: "Mie Ayam Bakso",
    description:
      "Mie ayam dengan bakso sapi kenyal, pangsit, dan sayuran segar.",
    price: 40000,
    image: "/placeholder.svg",
    categorySlug: "makanan-berat",
    isAvailable: true,
    prepTime: 12,
  },
  {
    id: "menu-14",
    name: "Chicken Steak",
    description:
      "Ayam fillet panggang dengan saus mushroom, kentang tumbuk, dan sayuran rebus.",
    price: 55000,
    image: "/placeholder.svg",
    categorySlug: "makanan-berat",
    isAvailable: true,
    prepTime: 20,
    variants: [
      { id: "var-14a", name: "Saus Mushroom", price: 55000 },
      { id: "var-14b", name: "Saus BBQ", price: 55000 },
      { id: "var-14c", name: "Saus Lada Hitam", price: 55000 },
    ],
  },
  // === DESSERT ===
  {
    id: "menu-15",
    name: "Banana Pancake",
    description:
      "Pancake lembut dengan topping pisang karamel, madu, dan es krim vanila.",
    price: 35000,
    image: "/placeholder.svg",
    categorySlug: "dessert",
    isAvailable: true,
    prepTime: 12,
  },
  {
    id: "menu-16",
    name: "Tiramisu",
    description:
      "Classic Italian tiramisu dengan mascarpone, espresso, dan cokelat bubuk. Homemade!",
    price: 38000,
    image: "/placeholder.svg",
    categorySlug: "dessert",
    isAvailable: true,
    prepTime: 5,
  },
  {
    id: "menu-17",
    name: "Ice Cream Trio",
    description:
      "Tiga scoop es krim dengan pilihan rasa: Vanila, Cokelat, Strawberry. Topping wafer dan sirup.",
    price: 30000,
    image: "/placeholder.svg",
    categorySlug: "dessert",
    isAvailable: true,
    prepTime: 3,
    variants: [
      { id: "var-17a", name: "Vanila + Cokelat + Strawberry", price: 30000 },
      { id: "var-17b", name: "Matcha + Cokelat + Vanila", price: 35000 },
    ],
  },
]

// Helper functions
export function getMenuByCategory(slug: string): MenuItem[] {
  return mockMenuItems.filter((item) => item.categorySlug === slug)
}

export function getMenuItemById(id: string): MenuItem | undefined {
  return mockMenuItems.find((item) => item.id === id)
}
