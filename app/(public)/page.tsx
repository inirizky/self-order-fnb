import Link from "next/link"
import { ArrowRight, Search, Smartphone, ShoppingBag, ChefHat } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const tenants = [
  {
    name: "Kopikenangan",
    slug: "kopikenangan",
    emoji: "☕",
    desc: "Nikmati setiap tegukan, kenang setiap momen. Kopi spesial dari barista terbaik.",
    address: "Jl. Kenangan No. 12",
    hours: "08.00 - 22.00",
  },
]

const features = [
  { icon: Smartphone, title: "Pesan dari HP", desc: "Lihat menu & pesan langsung dari ponselmu" },
  { icon: ShoppingBag, title: "Ambil Sendiri", desc: "Pesan dulu, tinggal ambil" },
  { icon: ChefHat, title: "Chef Recomended", desc: "Rekomendasi menu terbaik dari chef" },
]

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-5 pb-20 pt-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-purple-100/30 p-8 md:p-10 dark:from-primary/20 dark:via-primary/10 dark:to-purple-950/30">
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-8 -left-8 size-32 rounded-full bg-purple-400/10 blur-2xl" />

        <div className="relative">
          <h1 className="font-serif text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            Pesen<span className="text-primary">Kuy</span>
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Pesan menu favoritmu langsung dari tempat makan kesayangan.
            Praktis, cepat, tanpa ribet.
          </p>

          <div className="mt-6">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Cari tempat makan..."
                className="rounded-xl border-border bg-background/80 pl-11 backdrop-blur"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mt-8 grid grid-cols-3 gap-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl border border-border/60 bg-card/50 p-4 text-center">
            <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <f.icon className="size-5" />
            </div>
            <h3 className="text-xs font-semibold">{f.title}</h3>
            <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Tenant list */}
      <section className="mt-10">
        <div className="mb-4 flex items-center gap-3">
          <h2 className="font-serif text-xl font-bold">Tempat Makan</h2>
          <div className="flex-1 border-t border-border/50" />
        </div>

        <div className="space-y-3">
          {tenants.map((t) => (
            <Link
              key={t.slug}
              href={`/menu/${t.slug}`}
              className="group flex items-start gap-4 rounded-xl border border-border/60 bg-card p-5 transition-all hover:shadow-md hover:border-primary/30 active:scale-[0.99]"
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-2xl text-primary">
                {t.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold">{t.name}</h3>
                  <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 border-0 text-[10px] px-2 py-0.5 leading-none">
                    Buka
                  </Badge>
                </div>
                <p className="mt-0.5 text-xs leading-snug text-muted-foreground line-clamp-2">{t.desc}</p>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground/70">
                  <span>📍 {t.address}</span>
                  <span>⏰ {t.hours}</span>
                </div>
              </div>
              <ArrowRight className="mt-2 size-5 shrink-0 text-muted-foreground/40 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-16 text-center text-xs text-muted-foreground/50">
        <p>© 2026 PesenKuy</p>
      </footer>
    </div>
  )
}
