"use client"

import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { ShoppingBag } from "lucide-react"
import { Button } from "./ui/button"
import { useCart } from "./cart-provider"
import { useToast } from "@/hooks/use-toast"
import { formatINR } from "@/lib/currency"
import { useState } from "react"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  gender: string
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const { toast } = useToast()
  const [isAdding, setIsAdding] = useState(false)
  const [showCartAnimation, setShowCartAnimation] = useState(false)

  const handleQuickAdd = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setIsAdding(true)
    setShowCartAnimation(true)
    addItem({ id: product.id, name: product.name, price: product.price, image: product.image, size: "M" })
    toast({ title: "Added to cart", description: `${product.name} - Size M`, duration: 2000 })
    setTimeout(() => {
      setIsAdding(false)
      setShowCartAnimation(false)
    }, 2000)
  }

  return (
    <article className="group relative">
      <div className="relative mb-4 aspect-[3/4] overflow-hidden bg-secondary">
        <Link href={`/product/${product.id}`} aria-label={`View ${product.name}`} className="absolute inset-0 block">
          <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
        </Link>
        {showCartAnimation && <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-foreground p-2 text-background"><ShoppingBag className="size-4" /></div>}
        <Button onClick={handleQuickAdd} disabled={isAdding} className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-100 transition-all duration-300 sm:opacity-0 sm:group-hover:opacity-100" size="sm">
          <ShoppingBag className="mr-2 size-4" />{isAdding ? "Added" : "Quick Add"}
        </Button>
      </div>
      <Link href={`/product/${product.id}`} className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">{product.gender} · {product.category}</p>
        <h3 className="text-sm font-medium">{product.name}</h3>
        <p className="text-sm font-medium">{formatINR(product.price)}</p>
      </Link>
    </article>
  )
}
