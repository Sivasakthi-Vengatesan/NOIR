"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { useCart } from "./cart-provider"
import { useToast } from "@/hooks/use-toast"
import { Lock } from "lucide-react"
import { formatINR } from "@/lib/currency"

interface CheckoutFormProps {
  total: number
}

export function CheckoutForm({ total }: CheckoutFormProps) {
  const router = useRouter()
  const { clearCart } = useCart()
  const { toast } = useToast()
  const [isProcessing, setIsProcessing] = useState(false)

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apartment: "",
    city: "",
    country: "India",
    state: "",
    zipCode: "",
    phone: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Save the preview order locally; this form does not process payments.
    const order = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      total,
      status: "processing",
      shipping: formData,
    }

    const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]")
    localStorage.setItem("orders", JSON.stringify([order, ...existingOrders]))

    clearCart()
    toast({
      title: "Demo order saved",
      description: `Preview only — no payment was processed. Order #${order.id}`,
    })

    router.push("/profile?tab=orders")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
      {/* Contact Information */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">Contact Information</h2>
        <div className="space-y-3 sm:space-y-4">
          <div>
            <Label htmlFor="email" className="text-sm">
              Email
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="mt-1.5"
            />
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">Shipping Address</h2>
        <div className="space-y-3 sm:space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <Label htmlFor="firstName" className="text-sm">
                First Name
              </Label>
              <Input
                id="firstName"
                name="firstName"
                required
                value={formData.firstName}
                onChange={handleChange}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="lastName" className="text-sm">
                Last Name
              </Label>
              <Input
                id="lastName"
                name="lastName"
                required
                value={formData.lastName}
                onChange={handleChange}
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="address" className="text-sm">
              Address
            </Label>
            <Input
              id="address"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="Street address"
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="apartment" className="text-sm">
              Apartment, suite, etc. (optional)
            </Label>
            <Input
              id="apartment"
              name="apartment"
              value={formData.apartment}
              onChange={handleChange}
              className="mt-1.5"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <Label htmlFor="city" className="text-sm">
                City
              </Label>
              <Input id="city" name="city" required value={formData.city} onChange={handleChange} className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="state" className="text-sm">
                State / Province
              </Label>
              <Input
                id="state"
                name="state"
                required
                value={formData.state}
                onChange={handleChange}
                className="mt-1.5"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <Label htmlFor="country" className="text-sm">
                Country
              </Label>
              <Input
                id="country"
                name="country"
                required
                value={formData.country}
                onChange={handleChange}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="zipCode" className="text-sm">
                PIN / Postal Code
              </Label>
              <Input
                id="zipCode"
                name="zipCode"
                required
                value={formData.zipCode}
                onChange={handleChange}
                className="mt-1.5"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="phone" className="text-sm">
              Phone
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              className="mt-1.5"
            />
          </div>
        </div>
      </div>

      <p role="note" className="border border-border p-4 text-sm text-muted-foreground">
        Demo checkout only. Payment processing is not connected, and no payment details are collected.
      </p>

      {/* Submit Button */}
      <div className="border-t border-border pt-4 sm:pt-6">
        <Button type="submit" size="lg" className="w-full h-12 sm:h-14 text-sm sm:text-base" disabled={isProcessing}>
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <span className="animate-spin">⏳</span>
              Saving demo order...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Lock className="h-4 w-4 sm:h-5 sm:w-5" />
              Save demo order - {formatINR(total)}
            </span>
          )}
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-3">
          Preview orders are saved in this browser only; no payment is taken.
        </p>
      </div>
    </form>
  )
}
