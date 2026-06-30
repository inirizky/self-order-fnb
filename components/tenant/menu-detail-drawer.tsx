'use client'

import { useState } from 'react'
import type { MenuItem, VariantGroup } from '@/types/tenant'
import { useCartStore } from '@/store/cart-store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { toast } from 'sonner'
import { Clock, X } from 'lucide-react'

interface MenuDetailDrawerProps {
  item: MenuItem | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MenuDetailDrawer({ item, open, onOpenChange }: MenuDetailDrawerProps) {
  const addItem = useCartStore((s) => s.addItem)
  const itemInCart = useCartStore((s) => s.itemInCart)
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [notes, setNotes] = useState('')
  const [qty, setQty] = useState(1)

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      setTimeout(() => {
        setSelectedVariants({})
        setNotes('')
        setQty(1)
      }, 300)
    }
    onOpenChange(open)
  }

  if (!item) return null

  // Calculate price based on selected variants
  let currentPrice = item.price
  if (item.variantGroups) {
    for (const group of item.variantGroups) {
      const selectedOptionId = selectedVariants[group.id]
      if (selectedOptionId) {
        const option = group.options.find(o => o.id === selectedOptionId)
        if (option && option.priceOverride !== undefined) {
          currentPrice = option.priceOverride
          break
        }
      }
    }
  }

  const cartCount = itemInCart(item.id, selectedVariants)

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem(item, selectedVariants, notes)
    }
    toast.success(`${item.name} ditambahin~`, {
      description: 'Tersimpan di keranjang'
    })
    handleOpenChange(false)
  }

  return (
    <Drawer open={open} onOpenChange={handleOpenChange}>
      <DrawerContent className='max-h-[92vh]'>
        <div className='relative'>
          <DrawerClose className='absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-secondary transition-colors'>
            <X className='h-4 w-4' />
          </DrawerClose>
        </div>

        <div className='flex flex-col items-center pt-6 pb-2 px-6'>
          {/* No decorative image/icon area — removed */}
        </div>

        <DrawerHeader className='text-center pt-0 pb-2'>
          <DrawerTitle className='text-xl font-bold leading-snug'>{item.name}</DrawerTitle>
          {cartCount && cartCount > 0 && (
            <p className='mt-1 text-xs text-primary font-medium'>
              (sudah ada {cartCount} di keranjang)
            </p>
          )}
          {item.description && (
            <DrawerDescription className='mt-1 text-sm leading-relaxed text-muted-foreground px-2'>
              {item.description}
            </DrawerDescription>
          )}
        </DrawerHeader>

        <div className='flex justify-center px-6 pb-3'>
          <span className='inline-flex items-center gap-1.5 rounded-full bg-secondary/70 px-3 py-1 text-xs text-muted-foreground font-medium'>
            <Clock className='size-3' />
            ~{item.prepTime} menit
          </span>
        </div>

        <div className='flex flex-col gap-4 px-5 pb-4 overflow-y-auto'>
          {/* Variant groups */}
          {item.variantGroups && item.variantGroups.length > 0 && (
            <div>
              <Label className='mb-2.5 block text-sm font-semibold'>Pilih Varian</Label>
              <div className='flex flex-col gap-3'>
                {item.variantGroups.map((group) => (
                  <div key={group.id}>
                    <p className='text-xs font-medium text-muted-foreground mb-1.5'>{group.name}</p>
                    <div className='grid grid-cols-2 gap-2'>
                      {group.options.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => setSelectedVariants({ ...selectedVariants, [group.id]: option.id })}
                          className={`rounded-lg border px-3 py-2.5 text-left text-sm transition-all ${
                            selectedVariants[group.id] === option.id
                              ? 'border-primary bg-primary/10 text-primary font-medium'
                              : 'border-border/60 bg-card hover:border-primary/40 hover:bg-secondary/50'
                          }`}
                        >
                          <div className='font-medium text-sm'>{option.name}</div>
                          {option.priceOverride && option.priceOverride !== item.price && (
                            <div className='text-xs text-muted-foreground mt-0.5 tabular-nums'>
                              Rp {option.priceOverride.toLocaleString('id-ID')}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes input */}
          <div>
            <Label htmlFor='detail-notes' className='mb-1.5 block text-sm font-semibold'>
              Catatan <span className='font-normal text-muted-foreground/70'>(opsional)</span>
            </Label>
            <Input
              id='detail-notes'
              placeholder='Catatan untuk dapur...'
              value={notes}
              onChange={(e) => setNotes(e.target.value.slice(0, 200))}
              maxLength={200}
              className='rounded-xl bg-muted/30'
            />
            <p className='text-xs text-muted-foreground/60 mt-1 text-right'>{notes.length}/200</p>
          </div>
        </div>

        <DrawerFooter className='border-t border-border/50 pt-4 pb-6 bg-background'>
          <div className='flex items-center justify-between mb-3'>
            <span className='text-sm text-muted-foreground'>Total harga</span>
            <span className='text-lg font-bold tabular-nums'>
              Rp {(currentPrice * qty).toLocaleString('id-ID')}
            </span>
          </div>

          <div className='flex items-center gap-3'>
            <div className='flex items-center rounded-full border border-border/60 bg-background shrink-0'>
              <button
                className='flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30'
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label='Kurang jumlah'
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12h14' /></svg>
              </button>
              <span className='w-8 text-center text-base font-bold tabular-nums'>{Math.min(qty, 99)}</span>
              <button
                className='flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30'
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label='Tambah jumlah'
                disabled={qty >= 99}
              >
                <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12h14' /><path d='M12 5v14' /></svg>
              </button>
            </div>

            <Button size='lg' className='flex-1 rounded-xl font-bold text-sm' onClick={handleAdd}>
              Tambahin — Rp {(currentPrice * qty).toLocaleString('id-ID')}
            </Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
