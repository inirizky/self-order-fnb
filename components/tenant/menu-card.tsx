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

function getEmoji(categorySlug: string) {
  switch (categorySlug) {
    case 'kopi': return '☕'
    case 'non-kopi': return '🧋'
    case 'makanan-ringan': return '🥐'
    case 'makanan-berat': return '🍛'
    case 'dessert': return '🍰'
    default: return '🍽️'
  }
}

export function MenuCard({ item, onShowDetail, layout = 'list' }: MenuCardProps) {
  const addItem = useCartStore((s) => s.addItem)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(item)
    toast.success(`${item.name} ditambahkan ke keranjang`)
  }

  const isGrid = layout === 'grid'
  const minPrice = item.variants
    ? Math.min(...item.variants.map((v) => v.price))
    : item.price

  return (
    <button
      onClick={() => onShowDetail(item)}
      disabled={!item.isAvailable && !isGrid}
      className={cn(
        'group w-full rounded-xl bg-card text-left transition-all active:scale-[0.98]',
        'border border-border/60 shadow-xs hover:shadow-md hover:border-primary/30',
        isGrid ? 'flex flex-col p-3' : 'flex items-center gap-4 px-4 py-3.5',
      )}
    >
      <div
        className={cn(
          'relative shrink-0 flex items-center justify-center rounded-lg bg-secondary/50',
          isGrid ? 'mb-2.5 h-28 w-full rounded-lg' : 'h-[76px] w-[76px]',
        )}
      >
        <span className={cn('select-none', isGrid ? 'text-4xl' : 'text-3xl')}>
          {getEmoji(item.categorySlug)}
        </span>
        {!item.isAvailable && (
          <div className='absolute inset-0 flex items-center justify-center rounded-lg bg-background/70 backdrop-blur-[1px]'>
            <span className='rotate-[-18deg] text-[10px] font-bold uppercase tracking-widest text-muted-foreground'>
              Habis
            </span>
          </div>
        )}
      </div>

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
            {item.variants && <span className='text-xs font-normal text-muted-foreground'> +</span>}
          </span>

          {item.isAvailable && (
            isGrid ? (
              <Button
                size='sm'
                className='w-full rounded-lg text-xs font-semibold'
                onClick={item.variants ? (e) => { e.stopPropagation(); onShowDetail(item) } : handleQuickAdd}
              >
                + Tambah
              </Button>
            ) : (
              <Button
                size='sm'
                className='h-8 shrink-0 rounded-full px-3 text-xs font-semibold'
                onClick={item.variants ? (e) => { e.stopPropagation(); onShowDetail(item) } : handleQuickAdd}
              >
                + Tambah
              </Button>
            )
          )}
        </div>
      </div>
    </button>
  )
}
