import { Header } from "@/components/header"
import { ProductDetail } from "@/components/product-detail"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { cms } from "@/lib/cms"

export async function generateStaticParams() {
  const products = await cms.getEntries("products")
  return products.filter((product) => product.data.status === "published").map((product) => ({ id: product.slug }))
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const entry = await cms.getEntry("products", id)
  if (!entry || entry.data.status !== "published") notFound()

  const product = {
    id: entry.slug,
    name: entry.title,
    price: entry.data.price,
    images: entry.data.images.length ? entry.data.images : [entry.data.image || ""],
    category: `${entry.data.gender} · ${entry.data.category}`,
    description: entry.data.description || "", 
    details: entry.data.details,
    sizes: entry.data.sizes,
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-4 sm:px-6">
        <Button variant="ghost" asChild><Link href="/shop"><ArrowLeft className="mr-2 size-4" />Back to Formalwear</Link></Button>
      </div>
      <ProductDetail product={product} />
    </div>
  )
}
