import { Header } from "@/components/header"
import { ProductGrid } from "@/components/product-grid"
import Link from "next/link"

const filters = [
  { label: "All formalwear", value: "" },
  { label: "Women", value: "Women" },
  { label: "Men", value: "Men" },
]

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ gender?: string }> }) {
  const { gender } = await searchParams
  const activeGender = gender === "Women" || gender === "Men" ? gender : ""

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-10 sm:px-6 md:py-16">
        <p className="mb-3 text-xs uppercase tracking-[0.24em] text-muted-foreground">NOIR · Occasion dressing</p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Formalwear, considered.</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">Designer tailoring and eveningwear for women and men. Explore the collection by fit.</p>
        <nav aria-label="Filter products by collection" className="mt-8 flex flex-wrap gap-3 border-b border-border pb-4">
          {filters.map((filter) => {
            const isActive = activeGender === filter.value
            const href = filter.value ? `/shop?gender=${filter.value}` : "/shop"
            return <Link key={filter.label} href={href} aria-current={isActive ? "page" : undefined} className={`border-b pb-2 text-sm transition-colors ${isActive ? "border-foreground font-medium" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{filter.label}</Link>
          })}
        </nav>
        <div className="pt-8"><ProductGrid gender={activeGender || undefined} /></div>
      </main>
    </div>
  )
}
