"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, ShoppingBag, Star } from "lucide-react"
import Link from "next/link"

const featuredProducts = [
  {
    id: 1,
    name: "Rolex Submariner",
    brand: "Rolex",
    price: 12500,
    originalPrice: 13000,
    image: "/placeholder.svg?height=400&width=400",
    rating: 4.9,
    reviews: 127,
    isNew: false,
    isLimited: true,
  },
  {
    id: 2,
    name: "Omega Speedmaster",
    brand: "Omega",
    price: 6800,
    originalPrice: null,
    image: "/placeholder.svg?height=400&width=400",
    rating: 4.8,
    reviews: 89,
    isNew: true,
    isLimited: false,
  },
  {
    id: 3,
    name: "Patek Philippe Calatrava",
    brand: "Patek Philippe",
    price: 28500,
    originalPrice: null,
    image: "/placeholder.svg?height=400&width=400",
    rating: 5.0,
    reviews: 45,
    isNew: false,
    isLimited: true,
  },
  {
    id: 4,
    name: "Apple Watch Ultra",
    brand: "Apple",
    price: 799,
    originalPrice: 899,
    image: "/placeholder.svg?height=400&width=400",
    rating: 4.7,
    reviews: 234,
    isNew: true,
    isLimited: false,
  },
]

export function FeaturedProducts() {
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Featured Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked timepieces that represent the pinnacle of horological excellence
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <Card
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 watch-shadow border-0 bg-card/50 backdrop-blur"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isNew && <Badge className="bg-accent text-accent-foreground">New</Badge>}
                    {product.isLimited && (
                      <Badge variant="outline" className="border-accent text-accent">
                        Limited
                      </Badge>
                    )}
                  </div>

                  {/* Favorite Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.includes(product.id) ? "fill-accent text-accent" : "text-muted-foreground"
                      }`}
                    />
                  </Button>

                  {/* Quick Add to Cart */}
                  <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                      <ShoppingBag className="mr-2 h-4 w-4" />
                      Quick Add
                    </Button>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">{product.brand}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-accent text-accent" />
                      <span className="text-xs text-muted-foreground">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                  </div>

                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-semibold text-foreground hover:text-accent transition-colors mb-3 line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">${product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            asChild
          >
            <Link href="/products">View All Collections</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
