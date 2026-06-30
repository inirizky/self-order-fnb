'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cart-store'
import { useOrderStore } from '@/store/order-store'
import { useCreateOrder } from '@/hooks/use-tenant'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { OrderType } from '@/types/tenant'
import { toast } from 'sonner'
import { Coffee, ShoppingBag, Utensils, User, Phone, Mail } from 'lucide-react'

interface CheckoutFormProps {
  tenantSlug: string
}

export function CheckoutForm({ tenantSlug }: CheckoutFormProps) {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const totalPrice = useCartStore((s) => s.totalPrice)
  const clearCart = useCartStore((s) => s.clearCart)
  const addOrder = useOrderStore((s) => s.addOrder)

  const createOrderMutation = useCreateOrder()

  const [orderType, setOrderType] = useState<OrderType>('takeaway')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = 'Nama wajib diisi'
    if (!email.trim()) errs.email = 'Email wajib diisi'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Format email tidak valid'
    if (!phone.trim()) errs.phone = 'Nomor HP wajib diisi'
    else if (!/^[0-9+\-\s]{8,15}$/.test(phone)) errs.phone = 'Format nomor HP tidak valid'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setIsSubmitting(true)

    try {
      const order = await createOrderMutation.mutateAsync({
        tenantSlug,
        items: items.map((item) => ({
          menuItemId: item.menuItem.id,
          selectedVariants: item.selectedVariants,
          quantity: item.quantity,
          notes: item.notes,
        })),
        orderType,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
      })

      addOrder(order)
      clearCart()
      toast.success('Pesanan berhasil dibuat! 🎉')
      router.push(`/order/${order.id}`)
    } catch (error: any) {
      toast.error(error.message || 'Gagal membuat pesanan')
    } finally {
      setIsSubmitting(false)
    }
  }

  const subtotal = totalPrice()
  const ppn = Math.round(subtotal * 0.11)
  const grandTotal = subtotal + ppn

  return (
    <div className='flex flex-col gap-5'>
      {/* ── Order Type ── */}
      <section className='rounded-xl border border-border/60 bg-card p-4 shadow-xs'>
        <h2 className='mb-3 text-base font-bold'>Tipe Pesanan</h2>
        <div className='grid grid-cols-3 gap-2'>
          {[
            { value: 'self_service' as const, icon: Coffee, label: 'Self Service', desc: 'Ambil sendiri' },
            { value: 'dine_in' as const, icon: Utensils, label: 'Makan di Tempat', desc: 'Diantar ke meja' },
            { value: 'takeaway' as const, icon: ShoppingBag, label: 'Bungkus', desc: 'Dibungkus rapi' },
          ].map((opt) => (
            <button
              key={opt.value}
              type='button'
              onClick={() => setOrderType(opt.value)}
              className={`flex flex-col items-center gap-1.5 rounded-xl border-2 p-3 text-center transition-all ${
                orderType === opt.value
                  ? 'border-primary bg-primary/5'
                  : 'border-border/60 hover:border-primary/30'
              }`}
            >
              <opt.icon className={`size-5 ${orderType === opt.value ? 'text-primary' : 'text-muted-foreground'}`} />
              <span className={`text-xs font-semibold ${orderType === opt.value ? '' : 'text-muted-foreground'}`}>{opt.label}</span>
              <span className='text-[10px] text-muted-foreground/70'>{opt.desc}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Informasi Pelanggan ── */}
      <section className='rounded-xl border border-border/60 bg-card p-4 shadow-xs'>
        <h2 className='mb-4 text-base font-bold'>Informasi Pelanggan</h2>
        <div className='flex flex-col gap-4'>
          <div>
            <Label htmlFor='name' className='text-sm font-semibold'>Nama Lengkap</Label>
            <div className='relative mt-1.5'>
              <User className='pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
              <Input id='name' placeholder='Masukkan nama lengkap' value={name} onChange={(e) => setName(e.target.value)} className='rounded-xl pl-10' />
            </div>
            {errors.name && <p className='mt-1 text-xs text-destructive'>{errors.name}</p>}
          </div>

          <div>
            <Label htmlFor='phone' className='text-sm font-semibold'>Nomor HP Aktif</Label>
            <div className='flex mt-1.5'>
              <span className='inline-flex items-center gap-1 rounded-l-xl border border-r-0 border-input bg-muted/50 px-3 text-sm text-muted-foreground select-none'>
                <Phone className='size-3.5' />
                +62
              </span>
              <Input id='phone' type='tel' placeholder='812-3456-7890' value={phone} onChange={(e) => setPhone(e.target.value)} className='rounded-l-none rounded-r-xl flex-1' />
            </div>
            {errors.phone && <p className='mt-1 text-xs text-destructive'>{errors.phone}</p>}
          </div>

          <div>
            <Label htmlFor='email' className='text-sm font-semibold'>Email Aktif</Label>
            <div className='relative mt-1.5'>
              <Mail className='pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
              <Input id='email' type='email' placeholder='email@contoh.com' value={email} onChange={(e) => setEmail(e.target.value)} className='rounded-xl pl-10' />
            </div>
            {errors.email && <p className='mt-1 text-xs text-destructive'>{errors.email}</p>}
            <p className='mt-1 text-xs text-muted-foreground/70'>Bukti pembayaran akan dikirim ke email ini</p>
          </div>
        </div>

        <p className='mt-4 rounded-xl bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground/70 leading-relaxed'>
          🔒 Nomor HP dan email cuma dipakai buat kirim bukti bayar dan catatan transaksi, nggak dipakai buat hal lain.
        </p>
      </section>

      {/* ── Ringkasan Pesanan ── */}
      <section className='rounded-xl border border-border/60 bg-card p-4 shadow-xs'>
        <h2 className='mb-3 text-base font-bold'>Ringkasan Pesanan</h2>
        <div className='flex flex-col gap-2'>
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
              <div key={idx} className='flex items-center justify-between text-sm'>
                <span className='text-muted-foreground min-w-0 mr-2 truncate'>
                  {item.quantity}× <span className='font-semibold text-foreground'>{item.menuItem.name}</span>
                  {item.selectedVariants && item.menuItem.variantGroups && (
                    <span className='text-muted-foreground/70'>
                      {' '}({item.menuItem.variantGroups.map(g => {
                        const optId = item.selectedVariants?.[g.id]
                        if (!optId) return null
                        const opt = g.options.find(o => o.id === optId)
                        return opt?.name
                      }).filter(Boolean).join(', ')})
                    </span>
                  )}
                </span>
                <span className='font-bold tabular-nums shrink-0'>
                  Rp {(price * item.quantity).toLocaleString('id-ID')}
                </span>
              </div>
            )
          })}
        </div>

        <Separator className='my-3 bg-border/50' />

        <div className='flex flex-col gap-1.5'>
          <div className='flex items-center justify-between text-sm text-muted-foreground'>
            <span>Subtotal</span>
            <span className='tabular-nums'>Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className='flex items-center justify-between text-sm text-muted-foreground'>
            <span>PPN 11%</span>
            <span className='tabular-nums'>Rp {ppn.toLocaleString('id-ID')}</span>
          </div>
          <Separator className='my-1 bg-border/50' />
          <div className='flex items-center justify-between'>
            <span className='font-bold text-base'>Total</span>
            <span className='font-bold text-lg tabular-nums text-primary'>
              Rp {grandTotal.toLocaleString('id-ID')}
            </span>
          </div>
        </div>
      </section>

      {/* ── Sticky bottom CTA ── */}
      <div className='fixed bottom-0 left-0 right-0 z-20 bg-background/95 backdrop-blur-sm border-t border-border/50 px-5 py-4'>
        <div className='mx-auto max-w-2xl'>
          <Button size='lg' className='w-full rounded-xl text-base font-bold h-13' disabled={isSubmitting} onClick={handleSubmit}>
            {isSubmitting ? (
              <span className='flex items-center gap-2'>
                <svg className='animate-spin' xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                  <path d='M21 12a9 9 0 1 1-6.219-8.56' />
                </svg>
                Memproses...
              </span>
            ) : 'Buat Pesanan'}
          </Button>
        </div>
      </div>
    </div>
  )
}
