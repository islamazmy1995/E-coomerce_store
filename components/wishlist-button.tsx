"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

interface WishlistButtonProps {
  productId: string
  productName: string
  className?: string
  size?: "sm" | "md" | "lg"
}

export function WishlistButton({ productId, productName, className, size = "md" }: WishlistButtonProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]")
    setIsWishlisted(wishlist.includes(productId))
  }, [productId])

  const toggleWishlist = async () => {
    setIsLoading(true)

    try {
      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]")
      let newWishlist

      if (isWishlisted) {
        newWishlist = wishlist.filter((id: string) => id !== productId)
        toast({
          title: "Removed from wishlist",
          description: `${productName} has been removed from your wishlist.`,
        })
      } else {
        newWishlist = [...wishlist, productId]
        toast({
          title: "Added to wishlist",
          description: `${productName} has been added to your wishlist.`,
        })
      }

      localStorage.setItem("wishlist", JSON.stringify(newWishlist))
      setIsWishlisted(!isWishlisted)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update wishlist. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  }

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  }

  return (
    <Button
      variant="outline"
      size="icon"
      className={cn(
        sizeClasses[size],
        "rounded-full transition-all duration-200 hover:scale-105",
        isWishlisted &&
          "bg-red-50 border-red-200 text-red-600 hover:bg-red-100 dark:bg-red-950 dark:border-red-800 dark:text-red-400",
        className,
      )}
      onClick={toggleWishlist}
      disabled={isLoading}
    >
      <Heart className={cn(iconSizes[size], "transition-all duration-200", isWishlisted && "fill-current")} />
    </Button>
  )
}
