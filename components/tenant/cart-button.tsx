'use client'

import { useCartStore } from '@/store/cart-store'
import { motion, AnimatePresence } from 'motion/react'

interface CartButtonProps {
  onClick: () => void
}

export function CartButton({ onClick }: CartButtonProps) {
  const items = useCartStore((s) => s.items)
  const totalItems = useCartStore((s) => s.totalItems)
  const totalPrice = useCartStore((s) => s.totalPrice)

  if (items.length === 0) return null

  return (
    <AnimatePresence>
      <motion.button
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        onClick={onClick}
        className='fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-full bg-primary px-5 py-3.5 text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-95'
        style={{ minWidth: '200px' }}
      >
        <div className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20'>
          <svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
            <circle cx='8' cy='21' r='1' />
            <circle cx='19' cy='21' r='1' />
            <path d='M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12' />
          </svg>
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
