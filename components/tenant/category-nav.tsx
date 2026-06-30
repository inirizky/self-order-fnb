'use client'

import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

interface Category {
  id: string
  name: string
  slug: string
}

interface CategoryNavProps {
  categories: Category[]
  active: string
  onChange: (slug: string) => void
  isLoading?: boolean
}

export function CategoryNav({ categories, active, onChange, isLoading = false }: CategoryNavProps) {
  if (isLoading) {
    return (
      <div className='flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory'>
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className='h-8 w-20 shrink-0 rounded-full' />
        ))}
      </div>
    )
  }

  return (
    <div className='relative'>
      {/* Fade edge gradient — hints at scrollable content */}
      <div className='pointer-events-none absolute right-0 top-0 z-10 h-full w-12 bg-gradient-to-l from-background to-transparent' />

      <div className='flex gap-2 overflow-x-auto pb-1 scrollbar-none snap-x snap-mandatory'>
        <button
          onClick={() => onChange('all')}
          className={cn(
            'snap-start shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all',
            active === 'all'
              ? 'bg-primary text-primary-foreground shadow-xs'
              : 'bg-secondary/70 text-secondary-foreground hover:bg-secondary',
          )}
        >
          Semua
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onChange(cat.slug)}
            className={cn(
              'snap-start shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all',
              active === cat.slug
                ? 'bg-primary text-primary-foreground shadow-xs'
                : 'bg-secondary/70 text-secondary-foreground hover:bg-secondary',
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  )
}
