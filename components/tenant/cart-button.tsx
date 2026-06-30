'use client'

import { useCartStore } from '@/store/cart-store'
import { motion, AnimatePresence } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'

interface CartButtonProps {
  onClick: () => void
}

export function CartButton({ onClick }: CartButtonProps) {
  const items = useCartStore((s) => s.items)
  const totalItems = useCartStore((s) => s.totalItems)
  const totalPrice = useCartStore((s) => s.totalPrice)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mediaQuery.matches)

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  if (items.length === 0) return null

  const displayCount = totalItems() > 99 ? '99+' : totalItems()

  return (
    <AnimatePresence>
      <motion.button
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 28 }}
        onClick={onClick}
        className='fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-full bg-primary px-5 py-3.5 text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-95'
        style={{
          minWidth: '200px',
          paddingBottom: 'calc(env(safe-area-inset-bottom) + 14px)',
        }}
      >
        <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 relative'>
          <motion.div
            key={displayCount}
            animate={prefersReducedMotion ? {} : { scale: [1, 1.15, 1] }}
            transition={prefersReducedMotion ? {} : { type: 'spring', stiffness: 400, damping: 25 }}
          >
            <ShoppingBag className='h-4.5 w-4.5' strokeWidth={2.5} />
          </motion.div>
          {/* Badge for count */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 500, damping: 30 }}
            className='absolute -top-1 -right-1 flex items-center justify-center h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold'
          >
            {displayCount}
          </motion.div>
        </div>
        <div className='flex flex-1 flex-col items-start leading-tight'>
          <span className='text-xs font-medium opacity-80'>{totalItems()} item</span>
          <span className='text-sm font-bold tabular-nums'>Rp {totalPrice().toLocaleString('id-ID')}</span>
        </div>
        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' className='opacity-70'>
          <path d='m9 18 6-6-6-6' />
        </svg>
      </motion.button>
    </AnimatePresence>
  )
}
