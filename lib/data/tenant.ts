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
  { id: "cat-1", name: "Kopi", slug: "kopi" },
  { id: "cat-2", name: "Non-Kopi", slug: "non-kopi" },
  { id: "cat-3", name: "Makanan Ringan", slug: "makanan-ringan" },
  { id: "cat-4", name: "Makanan Berat", slug: "makanan-berat" },
  { id: "cat-5", name: "Dessert", slug: "dessert" },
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
    variantGroups: [
      {
        id: "vg-1-shot",
        name: "Ukuran Shot",
        options: [
          { id: "vo-1a", name: "Single Shot", priceOverride: 25000 },
          { id: "vo-1b", name: "Double Shot", priceOverride: 35000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-2-size",
        name: "Ukuran",
        options: [
          { id: "vo-2a", name: "Regular", priceOverride: 35000 },
          { id: "vo-2b", name: "Large", priceOverride: 42000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-3-temp",
        name: "Suhu",
        options: [
          { id: "vo-3a", name: "Iced", priceOverride: 45000 },
          { id: "vo-3b", name: "Hot", priceOverride: 43000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-5-temp",
        name: "Suhu",
        options: [
          { id: "vo-5a", name: "Iced", priceOverride: 40000 },
          { id: "vo-5b", name: "Hot", priceOverride: 38000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-10-sauce",
        name: "Pilih Saus",
        options: [
          { id: "vo-10a", name: "Saus Sambal", priceOverride: 25000 },
          { id: "vo-10b", name: "Saus Mayo", priceOverride: 25000 },
          { id: "vo-10c", name: "Saus Keju", priceOverride: 30000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-11-sauce",
        name: "Pilih Saus",
        options: [
          { id: "vo-11a", name: "BBQ", priceOverride: 35000 },
          { id: "vo-11b", name: "Pedas Manis", priceOverride: 35000 },
          { id: "vo-11c", name: "Soy Garlic", priceOverride: 35000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-12-level",
        name: "Level Pedas",
        options: [
          { id: "vo-12a", name: "Original", priceOverride: 45000 },
          { id: "vo-12b", name: "Extra Pedas", priceOverride: 45000 },
          { id: "vo-12c", name: "+ Telur Ganda", priceOverride: 52000 },
        ],
      },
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
      "Ayam fillet panggang dengan saus mushroom, kentang tumbik, dan sayuran rebus.",
    price: 55000,
    image: "/placeholder.svg",
    categorySlug: "makanan-berat",
    isAvailable: true,
    prepTime: 20,
    variantGroups: [
      {
        id: "vg-14-sauce",
        name: "Pilih Saus",
        options: [
          { id: "vo-14a", name: "Saus Mushroom", priceOverride: 55000 },
          { id: "vo-14b", name: "Saus BBQ", priceOverride: 55000 },
          { id: "vo-14c", name: "Saus Lada Hitam", priceOverride: 55000 },
        ],
      },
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
    variantGroups: [
      {
        id: "vg-17-combo",
        name: "Kombinasi Rasa",
        options: [
          { id: "vo-17a", name: "Vanila + Cokelat + Strawberry", priceOverride: 30000 },
          { id: "vo-17b", name: "Matcha + Cokelat + Vanila", priceOverride: 35000 },
        ],
      },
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
