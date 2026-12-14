import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="container mx-auto grid gap-8 px-4 py-10 sm:px-6 md:grid-cols-2 md:items-center md:gap-14 md:py-20">
          <div className="flex flex-col items-start">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">A house of formalwear</p>
            <h1 className="mt-4 font-serif text-4xl tracking-tight text-balance sm:text-5xl">Dress for the moment you’ll remember.</h1>
            <p className="mt-6 leading-relaxed text-muted-foreground">NOIR brings together considered eveningwear and modern occasion tailoring for women and men. Each piece is chosen for its shape, finish, and the way it makes an entrance feel entirely your own.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">From a sharply cut tuxedo to a sculptural gown, we believe formal dressing should feel expressive, effortless, and unmistakably personal.</p>
            <Button asChild className="mt-8"><Link href="/shop">Discover the formal edit</Link></Button>
          </div>
          <div className="relative min-h-[420px] overflow-hidden bg-secondary sm:min-h-[560px]">
            <Image src="/noir-womens-emerald-suit.png" alt="Designer emerald formal suit with a sculpted silhouette" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
        </section>
        <section className="border-y border-border bg-secondary/40">
          <div className="container mx-auto grid gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 md:gap-12 md:py-16">
            <div><h2 className="font-serif text-2xl">A considered fit</h2><p className="mt-3 leading-relaxed text-muted-foreground">Clean lines and intentional proportions make each piece feel polished without feeling overdone.</p></div>
            <div><h2 className="font-serif text-2xl">For every invitation</h2><p className="mt-3 leading-relaxed text-muted-foreground">The edit moves from ceremonies and celebrations to late-night occasions, with pieces for women and men.</p></div>
            <div><h2 className="font-serif text-2xl">Made to be remembered</h2><p className="mt-3 leading-relaxed text-muted-foreground">Rich textures, precise details, and confident silhouettes give formal dressing its own point of view.</p></div>
          </div>
        </section>
      </main>
    </div>
  )
}
