'use client'

import { cn } from '@/lib/utils'

interface Category {
  id: string
  name: string
  slug: string
  emoji: string
}

interface CategoryNavProps {
  categories: Category[]
  active: string
  onChange: (slug: string) => void
}

export function CategoryNav({ categories, active, onChange }: CategoryNavProps) {
  return (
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
            'snap-start shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all flex items-center gap-1.5',
            active === cat.slug
              ? 'bg-primary text-primary-foreground shadow-xs'
              : 'bg-secondary/70 text-secondary-foreground hover:bg-secondary',
          )}
        >
          <span className='text-sm leading-none'>{cat.emoji}</span>
          <span>{cat.name}</span>
        </button>
      ))}
    </div>
  )
}
