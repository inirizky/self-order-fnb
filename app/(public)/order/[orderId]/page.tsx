'use client'

import { useParams } from 'next/navigation'
import { useOrderStore } from '@/store/order-store'
import { OrderStatusCard } from '@/components/tenant/order-status-card'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function OrderStatusPage() {
  const params = useParams()
  const orderId = params.orderId as string

  const order = useOrderStore((s) => s.getOrder(orderId))
  const slug = order?.tenantSlug

  if (!order) {
    return (
      <div className='mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center'>
        <span className='text-6xl'>🔍</span>
        <h1 className='font-serif text-xl font-bold'>Pesanan Tidak Ditemukan</h1>
        <p className='text-sm text-muted-foreground'>
          Pesanan dengan ID {orderId} tidak ditemukan.
        </p>
      </div>
    )
  }

  return (
    <div className='mx-auto min-h-screen max-w-2xl px-5 pt-6 pb-12'>
      <div className='mb-6 flex items-center gap-2'>
        <Link
          href={`/menu/${slug}`}
          className='rounded-full p-1.5 text-muted-foreground hover:bg-secondary transition-colors'
        >
          <ArrowLeft className='size-5' />
        </Link>
        <h1 className='font-serif text-lg font-bold'>Status Pesanan</h1>
      </div>

      <OrderStatusCard order={order} />
    </div>
  )
}
