# PesenKuy Self-Order

Frontend self-ordering platform untuk F&B — pelanggan bisa pesan menu langsung dari meja mereka via QR code.

## Introduction

**PesenKuy Self-Order** adalah aplikasi frontend untuk sistem pemesanan mandiri (self-ordering) di restoran/kafe. Pelanggan cukup scan QR code di meja, lihat menu, dan langsung pesan tanpa perlu menunggu pelayan. Dilengkapi dengan dashboard admin untuk manajemen menu, payroll, karyawan, dan absensi.

## Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (Radix UI) |
| **State & Data Fetching** | [TanStack Query](https://tanstack.com/query/latest) |
| **Forms & Validation** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **HTTP Client** | [Axios](https://axios-http.com/) |
| **State Management** | [Zustand](https://zustand-demo.pmnd.rs/) |
| **Charts** | [Recharts](https://recharts.org/) |
| **Icons** | [Lucide React](https://lucide.dev/) & [Tabler Icons](https://tabler.io/icons) |
| **Auth** | Server-side session |
| **Utilities** | `clsx`, `tailwind-merge`, `sonner` (Toast), `vaul` (Drawers), `@dnd-kit` (Drag & Drop), `next-themes`, `qrcode` |

## Main Features

### Pelanggan (Self-Order)
- **Menu Digital:** Lihat menu lengkap dengan kategori, gambar, dan harga.
- **Keranjang Belanja:** Tambah/hapus item sebelum checkout.
- **Checkout:** Isi data pemesan dan kirim pesanan langsung ke dapur.
- **Status Pesanan:** Pantau status pesanan secara real-time.

### Admin Dashboard
- **Dashboard:** Overview penjualan, pesanan aktif, dan statistik.
- **Manajemen Karyawan:** Data karyawan, jabatan, dan golongan.
- **Payroll:** Generate slip gaji, komponen tetap, dan histori penggajian.
- **Absensi:** Rekap kehadiran karyawan per bulan.
- **Master Data:** Atur golongan, jabatan, dan komponen gaji default.

## Installation & Setup

### 1. Clone repository

```bash
git clone https://github.com/inirizky/self-order-fnb.git
cd self-order-fnb
```

### 2. Install dependencies

```bash
npm install
# atau
yarn install
# atau
pnpm install
# atau
bun install
```

### 3. Configure Environment Variables

Buat file `.env.local` di root project:

```env
# Backend API URL
NEXT_PUBLIC_BASE_URL=

# Frontend URL
NEXT_PUBLIC_FE_URL=
```

### 4. Jalankan development server

```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
# atau
bun dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

### 5. Build untuk production

```bash
npm run build
npm run start
```

## Project Structure

```
self-order/
├── app/                    # App Router pages & layouts
│   ├── (auth)/             # Login, Signup, Reset Password
│   ├── (public)/           # Landing, Menu, Checkout, Order Status
│   └── (authenticated)/dashboard/
│       ├── admin/          # Admin: karyawan, payroll, absensi, master
│       └── user/           # User: profile
├── components/             # Reusable UI components
│   ├── ui/                 # shadcn/ui primitives
│   ├── tenant/             # Self-order components (cart, menu, etc.)
│   └── ...                 # Dashboard components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities, API config, session
├── store/                  # Zustand stores (cart, order)
├── public/                 # Static assets
└── types/                  # TypeScript interfaces
```

## Usage Example

1. **Scan QR Code** — pelanggan scan QR code di meja.
2. **Lihat Menu** — browsing menu berdasarkan kategori.
3. **Pesan** — tambah item ke keranjang, lalu checkout.
4. **Konfirmasi** — pesanan masuk ke dapur, status bisa dipantau.
5. **Admin** — login ke dashboard untuk manage karyawan, payroll, dan absensi.

## License

This project is licensed under the **MIT License**.
