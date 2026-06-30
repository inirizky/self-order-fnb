'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import { useTenantProfile, useCategories, useMenuItems } from '@/hooks/use-tenant'
import { CategoryNav } from '@/components/tenant/category-nav'
import { MenuCard } from '@/components/tenant/menu-card'
import { MenuDetailDrawer } from '@/components/tenant/menu-detail-drawer'
import { CartButton } from '@/components/tenant/cart-button'
import { CartDrawer } from '@/components/tenant/cart-drawer'
import type { MenuItem } from '@/types/tenant'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Clock, MapPin, Menu, Grid3X3 } from 'lucide-react'

export type LayoutMode = 'list' | 'grid'

export default function MenuPage() {
  const params = useParams()
  const slug = params.slug as string

  const { data: tenant, isLoading: tenantLoading } = useTenantProfile(slug)
  const { data: categories = [], isLoading: categoriesLoading } = useCategories()
  const [activeCategory, setActiveCategory] = useState('all')
  const { data: allItems = [], isLoading: menuLoading } = useMenuItems()
  const [layout, setLayout] = useState<LayoutMode>('list')

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const menuItems = useMemo(() => {
    if (activeCategory === 'all') return allItems
    return allItems.filter((item) => item.categorySlug === activeCategory)
  }, [allItems, activeCategory])

  const availableItems = menuItems.filter((i) => i.isAvailable)
  const unavailableItems = menuItems.filter((i) => !i.isAvailable)

  const handleShowDetail = (item: MenuItem) => {
    setSelectedItem(item)
    setDetailOpen(true)
  }

  return (
    <div className="mx-auto min-h-screen max-w-2xl pb-28">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-xl border-b border-border/50">
        {/* Tenant info */}
        <div className="px-5 pt-4 pb-3">
          {tenantLoading ? (
            <div className="flex flex-col gap-2">
              <Skeleton className="h-7 w-48 rounded-lg" />
              <Skeleton className="h-3 w-64 rounded-md" />
              <Skeleton className="h-3 w-40 rounded-md" />
            </div>
          ) : tenant ? (
            <>
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h1 className="font-sans text-xl font-bold">
                      {tenant.name}
                    </h1>
                    <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 border-0 text-[10px] px-2.5 py-0.5">
                      Buka
                    </Badge>
                  </div>
                  {tenant.description && (
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-1">
                      {tenant.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground/70">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3" />
                  {tenant.address}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3" />
                  {tenant.operatingHours}
                </span>
              </div>
            </>
          ) : null}
        </div>

        {/* Category nav + layout toggle */}
        <div className="flex items-center gap-2 px-5 pb-3">
          <div className="flex-1 min-w-0">
            <CategoryNav
              categories={categories}
              active={activeCategory}
              onChange={setActiveCategory}
              isLoading={categoriesLoading}
            />
          </div>

          <div className="flex shrink-0 items-center gap-0.5 rounded-lg border border-border/60 bg-secondary/30 p-0.5">
            <ToggleGroup type="single" value={layout} onValueChange={(v) => v && setLayout(v as LayoutMode)}>
              <ToggleGroupItem value="list" size="sm" aria-label="Tampilan list">
                <Menu className="size-3.5" />
              </ToggleGroupItem>
              <ToggleGroupItem value="grid" size="sm" aria-label="Tampilan grid">
                <Grid3X3 className="size-3.5" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </div>

      {/* Menu list / grid */}
      <div className='px-5 pt-4'>
        {menuLoading ? (
          <div className={cn('gap-3', layout === 'grid' ? 'grid grid-cols-2' : 'flex flex-col')}>
            {Array.from({ length: layout === 'grid' ? 6 : 5 }).map((_, i) => (
              <div key={i} className={cn(
                'rounded-xl border border-border/60 bg-card',
                layout === 'grid' ? 'flex flex-col p-3' : 'flex items-center gap-4 p-4'
              )}>
                {layout === 'grid' ? (
                  <>
                    <Skeleton className='h-28 w-full rounded-lg' />
                    <Skeleton className='h-4 w-full rounded-md' />
                    <Skeleton className='h-8 w-full rounded-lg' />
                  </>
                ) : (
                  <>
                    <Skeleton className='h-[76px] w-[76px] shrink-0 rounded-xl' />
                    <div className='flex flex-1 flex-col gap-2'>
                      <Skeleton className='h-4 w-36 rounded-md' />
                      <Skeleton className='h-3 w-full rounded-md' />
                      <Skeleton className='h-4 w-20 rounded-md' />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className={cn('gap-3', layout === 'grid' ? 'grid grid-cols-2' : 'flex flex-col')}>
              {availableItems.map((item) => (
                <MenuCard key={item.id} item={item} onShowDetail={handleShowDetail} layout={layout} />
              ))}
            </div>

            {unavailableItems.length > 0 && (
              <div className={cn('mt-8', layout === 'grid' && '')}>
                <div className='flex items-center gap-2 mb-3'>
                  <span className='text-xs font-bold uppercase tracking-widest text-muted-foreground/50'>
                    Lagi Kosong
                  </span>
                  <div className='flex-1 h-px bg-border/40' />
                </div>
                <div className={cn('gap-3 opacity-60', layout === 'grid' ? 'grid grid-cols-2' : 'flex flex-col')}>
                  {unavailableItems.map((item) => (
                    <MenuCard key={item.id} item={item} onShowDetail={handleShowDetail} layout={layout} />
                  ))}
                </div>
              </div>
            )}

            {availableItems.length === 0 && unavailableItems.length === 0 && (
              <div className='flex flex-col items-center gap-3 py-20 text-center'>
                <p className='text-sm text-muted-foreground'>
                  Belum ada menu di sini nih<span aria-hidden="true">~</span>
                </p>
              </div>
            )}
          </>
        )}
      </div>

      <CartButton onClick={() => setCartOpen(true)} />

      <MenuDetailDrawer item={selectedItem} open={detailOpen} onOpenChange={setDetailOpen} />
      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} tenantSlug={slug} />
    </div>
  )
}
