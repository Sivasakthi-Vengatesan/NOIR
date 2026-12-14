import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="container mx-auto grid gap-8 px-4 py-8 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-12 md:py-14">
          <div className="flex flex-col items-start py-6 md:py-12">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">NOIR · Occasion dressing</p>
            <h1 className="mt-5 max-w-xl font-serif text-5xl leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">Formal, with a point of view.</h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">Considered tailoring and eveningwear for women and men. Made for the moments that ask for more.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/shop">Explore formalwear <ArrowRight className="ml-2 size-4" /></Link></Button>
              <Button asChild variant="outline" size="lg"><Link href="/collections">View collections</Link></Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Complimentary delivery on orders over ₹20,000</p>
          </div>
          <Link href="/shop?gender=Women" className="group relative block min-h-[430px] overflow-hidden bg-secondary sm:min-h-[560px]" aria-label="Explore women's formalwear">
            <Image src="/noir-womens-black-tuxedo.png" alt="Woman wearing a sculpted black designer tuxedo" fill priority className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 55vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/65 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-background sm:p-8">
              <div><p className="text-xs uppercase tracking-[0.22em]">The evening edit</p><h2 className="mt-2 font-serif text-3xl sm:text-4xl">Women’s formalwear</h2></div>
              <ArrowRight className="mb-1 size-5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </section>

        <section className="container mx-auto px-4 py-12 sm:px-6 md:py-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div><p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Tailored for every entrance</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">Shop the formal edit</h2></div>
            <Link href="/shop" className="hidden items-center gap-2 text-sm underline underline-offset-4 sm:flex">All formalwear <ArrowRight className="size-4" /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Link href="/shop?gender=Women" className="group relative min-h-[320px] overflow-hidden bg-secondary sm:min-h-[420px]">
              <Image src="/noir-womens-ivory-gown.png" alt="Woman in an ivory designer evening gown" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-background sm:p-8"><div><p className="text-xs uppercase tracking-[0.2em]">Sculptural silhouettes</p><h3 className="mt-2 font-serif text-3xl">For her</h3></div><ArrowRight className="size-5 transition-transform group-hover:translate-x-1" /></div>
            </Link>
            <Link href="/shop?gender=Men" className="group relative min-h-[320px] overflow-hidden bg-secondary sm:min-h-[420px]">
              <Image src="/thudarum-taupe-suit-hero.jpg" alt="Man wearing a tailored taupe formal suit" fill className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-0 flex w-full items-end justify-between p-6 text-background sm:p-8"><div><p className="text-xs uppercase tracking-[0.2em]">Modern occasion tailoring</p><h3 className="mt-2 font-serif text-3xl">For him</h3></div><ArrowRight className="size-5 transition-transform group-hover:translate-x-1" /></div>
            </Link>
          </div>
        </section>

        <section className="container mx-auto px-4 py-12 sm:px-6 md:py-20">
          <div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">The NOIR selection</p><h2 className="mt-3 font-serif text-3xl sm:text-4xl">Designed for the occasion</h2></div><Link href="/shop" className="text-sm underline underline-offset-4">Shop all</Link></div>
          <ProductGrid limit={4} />
        </section>
      </main>
    </div>
  )
}
