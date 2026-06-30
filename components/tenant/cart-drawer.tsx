'use client'

import { useCartStore } from '@/store/cart-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { X, Minus, Plus } from 'lucide-react'
import Link from 'next/link'

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  tenantSlug: string
}

export function CartDrawer({ open, onOpenChange, tenantSlug }: CartDrawerProps) {
  const items = useCartStore((s) => s.items)
  const totalPrice = useCartStore((s) => s.totalPrice)
  const totalItems = useCartStore((s) => s.totalItems)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const updateNotes = useCartStore((s) => s.updateNotes)
  const removeItem = useCartStore((s) => s.removeItem)

  if (items.length === 0) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader className='text-center pb-2'>
            <DrawerTitle className='text-lg font-bold'>Keranjang Kamu</DrawerTitle>
          </DrawerHeader>
          <div className='flex flex-col items-center gap-3 py-10 text-center px-6'>
            <p className='text-sm text-muted-foreground'>Belum ada menu yang dipilih</p>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant='outline' className='rounded-xl w-full'>Tutup</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className='max-h-[88vh]'>
        <DrawerHeader className='pb-3 border-b border-border/50'>
          <div className='flex items-center justify-between'>
            <DrawerTitle className='text-lg font-bold'>Keranjang Kamu</DrawerTitle>
            <span className='rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary'>
              {totalItems()} item
            </span>
          </div>
        </DrawerHeader>

        <div className='flex flex-col gap-3 overflow-y-auto px-4 py-4'>
          {items.map((item, idx) => {
            // Calculate price with variant overrides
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
              <div key={`${item.menuItem.id}-${JSON.stringify(item.selectedVariants || {})}-${idx}`} className='rounded-xl border border-border/60 bg-card p-3.5 shadow-xs'>
                <div className='flex items-start justify-between gap-2'>
                  <div className='min-w-0 flex-1'>
                    <h4 className='font-semibold text-sm leading-snug truncate'>{item.menuItem.name}</h4>
                    {item.selectedVariants && item.menuItem.variantGroups && (
                      <div className='mt-0.5 text-xs text-muted-foreground space-y-0.5'>
                        {item.menuItem.variantGroups.map(group => {
                          const selectedId = item.selectedVariants?.[group.id]
                          if (!selectedId) return null
                          const option = group.options.find(o => o.id === selectedId)
                          return (
                            <div key={group.id}>
                              <span className='font-medium'>{group.name}:</span> {option?.name}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(idx)}
                    className='shrink-0 rounded-full p-1.5 text-muted-foreground/50 hover:bg-destructive/10 hover:text-destructive transition-colors'
                    aria-label='Hapus item'
                  >
                    <X className='h-3.5 w-3.5' />
                  </button>
                </div>

                <Input
                  placeholder='Catatan (misal: kurang manis)...'
                  value={item.notes}
                  onChange={(e) => updateNotes(idx, e.target.value)}
                  className='mt-2.5 h-8 rounded-lg text-xs bg-muted/30 border-border/50 placeholder:text-muted-foreground/50'
                />

                <div className='mt-3 flex items-center justify-between'>
                  <div className='flex items-center rounded-full border border-border/60 bg-background'>
                    <button
                      className='flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30'
                      disabled={item.quantity <= 1}
                      onClick={() => updateQuantity(idx, item.quantity - 1)}
                      aria-label='Kurang jumlah'
                    >
                      <Minus className='h-3 w-3' />
                    </button>
                    <span className='w-7 text-center text-sm font-semibold tabular-nums'>{item.quantity}</span>
                    <button
                      className='flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors'
                      onClick={() => updateQuantity(idx, item.quantity + 1)}
                      aria-label='Tambah jumlah'
                    >
                      <Plus className='h-3 w-3' />
                    </button>
                  </div>
                  <span className='text-sm font-bold tabular-nums'>
                    Rp {(price * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        <div className='border-t border-border/50 px-4 pt-4 pb-6 bg-background'>
          <div className='flex items-center justify-between mb-4'>
            <span className='text-sm text-muted-foreground'>Total Pesanan</span>
            <span className='text-xl font-bold tabular-nums'>Rp {totalPrice().toLocaleString('id-ID')}</span>
          </div>
          <Link href={`/checkout/${tenantSlug}`} onClick={() => onOpenChange(false)}>
            <Button size='lg' className='w-full rounded-xl text-sm font-bold'>
              Lanjut ke Pembayaran →
            </Button>
          </Link>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
