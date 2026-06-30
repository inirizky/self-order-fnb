'use client'

import type { MenuItem } from '@/types/tenant'
import { useCartStore } from '@/store/cart-store'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

interface MenuCardProps {
  item: MenuItem
  onShowDetail: (item: MenuItem) => void
  layout?: 'list' | 'grid'
}

export function MenuCard({ item, onShowDetail, layout = 'list' }: MenuCardProps) {
  const addItem = useCartStore((s) => s.addItem)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(item)
    toast.success(`${item.name} ditambahin~`, {
      description: 'Tersimpan di keranjang'
    })
  }

  const isGrid = layout === 'grid'
  const minPrice = item.variantGroups && item.variantGroups.length > 0
    ? Math.min(
        ...item.variantGroups.flatMap(g =>
          g.options.map(o => o.priceOverride ?? item.price)
        )
      )
    : item.price

  const hasVariants = item.variantGroups && item.variantGroups.length > 0

  return (
    <button
      onClick={() => onShowDetail(item)}
      disabled={!item.isAvailable && !isGrid}
      className={cn(
        'group w-full rounded-xl bg-card text-left transition-all active:scale-[0.98]',
        'border border-border/60 shadow-xs hover:shadow-md hover:border-primary/30',
        isGrid ? 'flex flex-col p-3' : 'flex items-center gap-4 px-4 py-3.5',
        !item.isAvailable && 'opacity-60'
      )}
    >
      {/* Grid layout: placeholder area at top */}
      {isGrid && (
        <div className='relative w-full mb-2.5 h-28 rounded-lg bg-secondary/50 flex items-center justify-center'>
          {!item.isAvailable && (
            <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-background/80 backdrop-blur-[1px]'>
              <div className='text-center'>
                <p className='text-xs font-semibold text-muted-foreground'>Lagi kosong<span aria-hidden="true">~</span></p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* List layout: placeholder area on left */}
      {!isGrid && (
        <div className='relative shrink-0 h-[76px] w-[76px] rounded-lg bg-secondary/50 flex items-center justify-center'>
          {!item.isAvailable && (
            <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-background/80 backdrop-blur-[1px]'>
              <p className='text-[10px] font-semibold text-muted-foreground'>Lagi kosong<span aria-hidden="true">~</span></p>
            </div>
          )}
        </div>
      )}

      <div className={cn('flex min-w-0 flex-1 flex-col', isGrid ? 'gap-1' : 'gap-0.5')}>
        <h3 className={cn('font-semibold leading-snug', isGrid ? 'text-sm' : 'text-sm')}>
          {item.name}
        </h3>

        {!isGrid && item.description && (
          <p className='line-clamp-2 text-xs text-muted-foreground leading-relaxed'>
            {item.description}
          </p>
        )}

        <div className={cn('mt-auto flex items-center gap-2 pt-1.5', isGrid ? 'flex-col items-stretch gap-1.5' : 'justify-between')}>
          <span className='text-sm font-bold tabular-nums'>
            Rp {minPrice.toLocaleString('id-ID')}
            {hasVariants && <span className='text-xs font-normal text-muted-foreground'> +</span>}
          </span>

          {item.isAvailable && (
            isGrid ? (
              <Button
                size='sm'
                className='w-full rounded-lg text-xs font-semibold'
                onClick={hasVariants ? (e) => { e.stopPropagation(); onShowDetail(item) } : handleQuickAdd}
              >
                +
              </Button>
            ) : (
              <Button
                size='sm'
                className='h-8 shrink-0 rounded-full px-3 text-xs font-semibold'
                onClick={hasVariants ? (e) => { e.stopPropagation(); onShowDetail(item) } : handleQuickAdd}
              >
                +
              </Button>
            )
          )}
        </div>
      </div>
    </button>
  )
}
