'use client'

import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import type { Order, OrderStatus } from '@/types/tenant'
import { fetchOrderStatus } from '@/lib/api/tenant'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { toast } from 'sonner'
import QRCode from 'qrcode'
import { Coffee } from 'lucide-react'

interface OrderStatusCardProps {
  order: Order
}

const statusConfig: Record<OrderStatus, { label: string; progress: number }> = {
  pending_payment: { label: 'Menunggu Pembayaran', progress: 0 },
  paid: { label: 'Pembayaran Diterima', progress: 25 },
  preparing: { label: 'Sedang Disiapkan', progress: 50 },
  ready: { label: 'Siap Diambil!', progress: 75 },
  completed: { label: 'Pesanan Selesai', progress: 100 },
  cancelled: { label: 'Dibatalkan', progress: 0 },
}

export function OrderStatusCard({ order }: OrderStatusCardProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(order.status)
  const [qrDataUrl, setQrDataUrl] = useState<string>('')
  const [isPolling, setIsPolling] = useState(true)

  useEffect(() => {
    QRCode.toDataURL(
      JSON.stringify({ orderId: order.id, tenantSlug: order.tenantSlug, action: 'pickup' }),
      { width: 200, margin: 2, color: { dark: '#333', light: '#fff' } },
    ).then(setQrDataUrl)
  }, [order.id, order.tenantSlug])

  const pollStatus = useCallback(async () => {
    try {
      const status = await fetchOrderStatus(order.id)
      setCurrentStatus(status)
      if (status === 'completed' || status === 'cancelled' || status === 'ready') setIsPolling(false)
      if (currentStatus !== 'ready' && status === 'ready') {
        toast.success('Pesanan siap diambil! 🎉', { duration: 6000 })
      }
    } catch { /* silent */ }
  }, [order.id, currentStatus])

  useEffect(() => {
    if (!isPolling) return
    const interval = setInterval(pollStatus, 5000)
    return () => clearInterval(interval)
  }, [pollStatus, isPolling])

  const config = statusConfig[currentStatus]
  const isCancelled = currentStatus === 'cancelled'
  const isCompleted = currentStatus === 'completed'
  const isReady = currentStatus === 'ready'

  return (
    <div className='flex flex-col gap-6'>
      <div className='rounded-xl border border-border/60 bg-card p-6 text-center shadow-xs'>
        <h2 className='text-xl font-bold'>{config.label}</h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          {currentStatus === 'ready' && 'Tunjukkan QR code di bawah ke kasir untuk mengambil pesanan'}
          {currentStatus === 'preparing' && 'Koki sedang menyiapkan pesananmu dengan penuh cinta'}
          {currentStatus === 'paid' && 'Pesananmu sudah masuk dan akan segera diproses'}
          {currentStatus === 'pending_payment' && 'Menunggu konfirmasi pembayaran...'}
          {currentStatus === 'completed' && 'Terima kasih! Nikmati pesananmu'}
          {currentStatus === 'cancelled' && 'Pesanan telah dibatalkan'}
        </p>

        {!isCancelled && !isCompleted && (
          <>
            <div className='mt-4'>
              <Progress value={config.progress} className='h-2' />
            </div>
            <div className='mt-3 inline-flex items-center gap-1 rounded-full bg-secondary/70 px-3 py-1 text-xs font-medium text-muted-foreground'>
              <Coffee className='size-3' />
              Estimasi ~{order.estimatedPrepTime} menit
            </div>
          </>
        )}

        <p className='mt-3 text-xs text-muted-foreground/60'>
          No. Pesanan: <span className='font-mono font-bold text-foreground'>{order.id}</span>
        </p>
      </div>

      {isReady && qrDataUrl && (
        <div className='rounded-xl border-2 border-dashed border-primary/30 bg-card p-6 text-center shadow-xs'>
          <h3 className='mb-3 text-base font-bold text-primary'>Scan QR untuk Mengambil Pesanan</h3>
          <div className='mx-auto flex items-center justify-center'>
            <div className='rounded-xl bg-background p-3 shadow-xs'>
              <Image src={qrDataUrl} alt='QR Code Pesanan' width={180} height={180} className='h-auto w-auto' priority />
            </div>
          </div>
          <p className='mt-3 text-xs text-muted-foreground'>Scan QR ini di kasir untuk mengonfirmasi pengambilan pesanan.</p>
        </div>
      )}

      {!isReady && !isCompleted && !isCancelled && (
        <div className='rounded-xl border border-border/60 bg-card p-5 shadow-xs'>
          <h3 className='mb-3 text-sm font-semibold'>Detail Pesanan</h3>
          <div className='flex flex-col gap-2'>
            {order.items.map((item, idx) => {
              let price = item.menuItem.price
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

              return (
                <div key={idx} className='flex items-center justify-between text-sm'>
                  <span className='text-muted-foreground'>
                    {item.quantity}x <span className='font-semibold text-foreground'>{item.menuItem.name}</span>
                    {item.selectedVariants && item.menuItem.variantGroups && (
                      <span className='text-xs'>
                        ({item.menuItem.variantGroups.map(g => {
                          const optId = item.selectedVariants?.[g.id]
                          if (!optId) return null
                          const opt = g.options.find(o => o.id === optId)
                          return opt?.name
                        }).filter(Boolean).join(', ')})
                      </span>
                    )}
                  </span>
                  <span className='font-bold tabular-nums'>
                    Rp {(price * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              )
            })}
          </div>
          <Separator className='my-3 bg-border/50' />
          <div className='flex items-center justify-between text-sm font-bold'>
            <span>Total</span>
            <span className='text-primary'>Rp {order.total.toLocaleString('id-ID')}</span>
          </div>
        </div>
      )}

      <Button
        variant='outline'
        className='rounded-xl'
        onClick={() => window.location.assign(`/menu/${order.tenantSlug}`)}
      >
        Kembali ke Menu
      </Button>
    </div>
  )
}
