import { ProductCard } from "./product-card"
import { cms } from "@/lib/cms"

export async function ProductGrid({ gender, limit }: { gender?: string; limit?: number }) {
  const entries = await cms.getEntries("products")
  const products = entries
    .filter((entry) => entry.data.status === "published")
    .filter((entry) => !gender || entry.data.gender === gender)
    .map((entry) => ({
      id: entry.slug,
      name: entry.title,
      price: entry.data.price,
      image: entry.data.image || entry.data.images[0],
      category: entry.data.category,
      gender: entry.data.gender,
    }))
  const displayedProducts = limit ? products.slice(0, limit) : products

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {displayedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
