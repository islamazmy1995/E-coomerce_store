import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Men's Watches",
    description: "Bold designs for the modern gentleman",
    image: "/placeholder.svg?height=300&width=400",
    href: "/products?category=mens",
    count: "250+ Watches",
  },
  {
    name: "Women's Watches",
    description: "Elegant timepieces with refined sophistication",
    image: "/placeholder.svg?height=300&width=400",
    href: "/products?category=womens",
    count: "180+ Watches",
  },
  {
    name: "Smart Watches",
    description: "Technology meets traditional craftsmanship",
    image: "/placeholder.svg?height=300&width=400",
    href: "/products?category=smart",
    count: "75+ Watches",
  },
  {
    name: "Limited Edition",
    description: "Exclusive pieces for discerning collectors",
    image: "/placeholder.svg?height=300&width=400",
    href: "/products?category=luxury",
    count: "25+ Watches",
  },
]

export function CategoriesGrid() {
  return (
    <section className="py-16 md:py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">Explore Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Swiss Precision. Japanese Innovation. Timeless Craft.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, index) => (
            <Link key={category.name} href={category.href}>
              <Card
                className={`group hover:shadow-xl transition-all duration-300 overflow-hidden border-0 ${
                  index === 0 || index === 3 ? "md:col-span-1" : "md:col-span-1"
                }`}
              >
                <CardContent className="p-0 relative">
                  <div className="relative overflow-hidden">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm opacity-80">{category.count}</span>
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold font-display mb-2">{category.name}</h3>
                    <p className="text-sm opacity-90 leading-relaxed">{category.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
