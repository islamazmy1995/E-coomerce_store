"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Filter } from "lucide-react"
import { brands, categories, priceRanges } from "@/lib/products"

export function ProductFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isOpen, setIsOpen] = useState(false)

  const selectedCategory = searchParams.get("category") || ""
  const selectedBrands = searchParams.get("brands")?.split(",") || []
  const selectedPriceRange = searchParams.get("priceRange") || ""
  const inStockOnly = searchParams.get("inStock") === "true"

  const updateFilters = (key: string, value: string | string[] | boolean) => {
    const params = new URLSearchParams(searchParams.toString())

    if (key === "brands" && Array.isArray(value)) {
      if (value.length > 0) {
        params.set("brands", value.join(","))
      } else {
        params.delete("brands")
      }
    } else if (typeof value === "boolean") {
      if (value) {
        params.set(key, "true")
      } else {
        params.delete(key)
      }
    } else if (value) {
      params.set(key, value as string)
    } else {
      params.delete(key)
    }

    router.push(`/products?${params.toString()}`)
  }

  const clearAllFilters = () => {
    router.push("/products")
  }

  const toggleBrand = (brand: string) => {
    const newBrands = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand]
    updateFilters("brands", newBrands)
  }

  const activeFiltersCount = [selectedCategory, selectedBrands.length > 0, selectedPriceRange, inStockOnly].filter(
    Boolean,
  ).length

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button variant="outline" onClick={() => setIsOpen(!isOpen)} className="w-full justify-between">
          <span className="flex items-center">
            <Filter className="h-4 w-4 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </span>
        </Button>
      </div>

      <div className={`space-y-6 ${isOpen ? "block" : "hidden lg:block"}`}>
        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">Active Filters</CardTitle>
                <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                  Clear All
                </Button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                {selectedCategory && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {categories.find((c) => c.value === selectedCategory)?.label}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilters("category", "")} />
                  </Badge>
                )}
                {selectedBrands.map((brand) => (
                  <Badge key={brand} variant="secondary" className="flex items-center gap-1">
                    {brand}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => toggleBrand(brand)} />
                  </Badge>
                ))}
                {selectedPriceRange && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {priceRanges.find((p) => `${p.min}-${p.max}` === selectedPriceRange)?.label}
                    <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilters("priceRange", "")} />
                  </Badge>
                )}
                {inStockOnly && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    In Stock Only
                    <X className="h-3 w-3 cursor-pointer" onClick={() => updateFilters("inStock", false)} />
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Category Filter */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Category</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={category.value}
                    checked={selectedCategory === category.value}
                    onCheckedChange={(checked) => updateFilters("category", checked ? category.value : "")}
                  />
                  <label
                    htmlFor={category.value}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {category.label}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Brand Filter */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Brand</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {brands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox
                    id={brand}
                    checked={selectedBrands.includes(brand)}
                    onCheckedChange={() => toggleBrand(brand)}
                  />
                  <label
                    htmlFor={brand}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {brand}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Price Range Filter */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Price Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {priceRanges.map((range) => (
                <div key={`${range.min}-${range.max}`} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${range.min}-${range.max}`}
                    checked={selectedPriceRange === `${range.min}-${range.max}`}
                    onCheckedChange={(checked) =>
                      updateFilters("priceRange", checked ? `${range.min}-${range.max}` : "")
                    }
                  />
                  <label
                    htmlFor={`${range.min}-${range.max}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {range.label}
                  </label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Availability Filter */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Availability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="inStock"
                checked={inStockOnly}
                onCheckedChange={(checked) => updateFilters("inStock", checked as boolean)}
              />
              <label
                htmlFor="inStock"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                In Stock Only
              </label>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
