import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"

const collections = [
  { title: "Women’s formalwear", label: "Eveningwear · Tailoring", href: "/shop?gender=Women", image: "/noir-womens-ivory-gown.png", alt: "Woman in a refined ivory evening gown" },
  { title: "Women’s tuxedos", label: "Sharp lines · Satin lapels", href: "/shop?gender=Women", image: "/noir-womens-black-tuxedo.png", alt: "Woman wearing a black designer tuxedo" },
  { title: "Men’s occasionwear", label: "Suits · Blazers", href: "/shop?gender=Men", image: "/thudarum-taupe-suit-hero.png", alt: "Man in a tailored taupe formal suit" },
  { title: "The statement edit", label: "Color · Texture · Detail", href: "/shop", image: "/noir-womens-emerald-suit.png", alt: "Woman wearing an emerald tailored suit" },
]

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 sm:px-6 md:py-20">
        <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">NOIR · The edits</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Collections for every entrance.</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">Explore designer formalwear, from sculptural evening gowns and women’s tuxedos to modern suits and occasion blazers for men.</p>
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((collection) => (
            <Link key={collection.title} href={collection.href} className="group">
              <div className="relative mb-4 aspect-[4/5] overflow-hidden bg-secondary">
                <Image src={collection.image} alt={collection.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 25vw" />
              </div>
              <div className="flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-muted-foreground">{collection.label}</p><h2 className="mt-2 font-serif text-xl">{collection.title}</h2></div><ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
