'use client'

import { useParams } from 'next/navigation'
import { useCartStore } from '@/store/cart-store'
import { CheckoutForm } from '@/components/tenant/checkout-form'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function CheckoutPage() {
  const params = useParams()
  const slug = params.slug as string
  const items = useCartStore((s) => s.items)

  if (items.length === 0) {
    return (
      <div className='mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center'>
        <span className='text-6xl'>🛒</span>
        <h1 className='font-serif text-xl font-bold'>Keranjang Kosong</h1>
        <p className='text-sm text-muted-foreground'>Tambahkan menu dulu ya sebelum checkout!</p>
        <Link href={`/menu/${slug}`}>
          <Button className='rounded-full'>Lihat Menu</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className='mx-auto min-h-screen max-w-2xl'>
      <div className='sticky top-0 z-10 flex items-center gap-3 border-b border-border/50 bg-background/80 backdrop-blur-xl px-5 py-4'>
        <Link
          href={`/menu/${slug}`}
          className='flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/60 bg-card hover:bg-secondary transition-colors'
          aria-label='Kembali ke menu'
        >
          <ArrowLeft className='size-4 text-muted-foreground' />
        </Link>
        <h1 className='text-base font-bold'>Konfirmasi Pesanan</h1>
      </div>

      <div className='px-5 pt-5 pb-32'>
        <CheckoutForm tenantSlug={slug} />
      </div>
    </div>
  )
}
