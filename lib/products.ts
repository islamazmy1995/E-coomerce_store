export interface Product {
  id: number
  name: string
  brand: string
  price: number
  originalPrice?: number
  description: string
  images: string[]
  category: "mens" | "womens" | "smart" | "luxury"
  sku: string
  rating: number
  reviews: number
  inStock: boolean
  features: string[]
  specifications: {
    movement: string
    caseMaterial: string
    caseSize: string
    waterResistance: string
    strapMaterial: string
  }
  isNew?: boolean
  isLimited?: boolean
  limitedQuantity?: number
}

// Mock product data
export const products: Product[] = [
  {
    id: 1,
    name: "Submariner Date",
    brand: "Rolex",
    price: 12500,
    originalPrice: 13000,
    description:
      "The Rolex Submariner Date is a legendary diving watch that combines exceptional functionality with timeless elegance. Crafted from the finest materials and featuring Rolex's proprietary Cerachrom bezel, this timepiece is built to withstand the depths while maintaining its sophisticated appearance.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Rolex+Submariner+1",
      "/placeholder.svg?height=600&width=600&text=Rolex+Submariner+2",
      "/placeholder.svg?height=600&width=600&text=Rolex+Submariner+3",
    ],
    category: "mens",
    sku: "ROL-SUB-001",
    rating: 4.9,
    reviews: 127,
    inStock: true,
    features: ["Waterproof to 300m", "Automatic movement", "Cerachrom bezel", "Oystersteel case"],
    specifications: {
      movement: "Perpetual, mechanical, self-winding",
      caseMaterial: "Oystersteel",
      caseSize: "41mm",
      waterResistance: "300m/1000ft",
      strapMaterial: "Oystersteel bracelet",
    },
    isLimited: true,
    limitedQuantity: 50,
  },
  {
    id: 2,
    name: "Speedmaster Professional",
    brand: "Omega",
    price: 6800,
    description:
      "The legendary Moonwatch that accompanied astronauts to the lunar surface. This iconic chronograph features the famous manual-winding movement and has remained virtually unchanged since its space-qualified design.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Omega+Speedmaster+1",
      "/placeholder.svg?height=600&width=600&text=Omega+Speedmaster+2",
      "/placeholder.svg?height=600&width=600&text=Omega+Speedmaster+3",
    ],
    category: "mens",
    sku: "OME-SPE-001",
    rating: 4.8,
    reviews: 89,
    inStock: true,
    features: ["Manual winding", "Chronograph", "Tachymeter scale", "Hesalite crystal"],
    specifications: {
      movement: "Manual winding chronograph",
      caseMaterial: "Stainless steel",
      caseSize: "42mm",
      waterResistance: "50m/165ft",
      strapMaterial: "Leather strap",
    },
    isNew: true,
  },
  {
    id: 3,
    name: "Calatrava",
    brand: "Patek Philippe",
    price: 28500,
    description:
      "The epitome of elegant simplicity, the Patek Philippe Calatrava represents the purest expression of the round watch. Hand-finished with meticulous attention to detail, this dress watch embodies timeless sophistication.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Patek+Philippe+1",
      "/placeholder.svg?height=600&width=600&text=Patek+Philippe+2",
      "/placeholder.svg?height=600&width=600&text=Patek+Philippe+3",
    ],
    category: "luxury",
    sku: "PAT-CAL-001",
    rating: 5.0,
    reviews: 45,
    inStock: true,
    features: ["Hand-wound movement", "18k gold case", "Alligator leather strap", "Small seconds"],
    specifications: {
      movement: "Manual winding",
      caseMaterial: "18k yellow gold",
      caseSize: "39mm",
      waterResistance: "30m/100ft",
      strapMaterial: "Alligator leather",
    },
    isLimited: true,
    limitedQuantity: 25,
  },
  {
    id: 4,
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    price: 799,
    originalPrice: 899,
    description:
      "The most rugged and capable Apple Watch ever, designed for endurance athletes and outdoor adventurers. Features the brightest Apple Watch display, precision dual-frequency GPS, and up to 36 hours of battery life.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Apple+Watch+Ultra+1",
      "/placeholder.svg?height=600&width=600&text=Apple+Watch+Ultra+2",
      "/placeholder.svg?height=600&width=600&text=Apple+Watch+Ultra+3",
    ],
    category: "smart",
    sku: "APP-ULT-001",
    rating: 4.7,
    reviews: 234,
    inStock: true,
    features: ["GPS + Cellular", "Always-On Retina display", "Water resistant to 100m", "Action Button"],
    specifications: {
      movement: "Digital",
      caseMaterial: "Titanium",
      caseSize: "49mm",
      waterResistance: "100m/330ft",
      strapMaterial: "Ocean Band",
    },
    isNew: true,
  },
  {
    id: 5,
    name: "Lady-Datejust",
    brand: "Rolex",
    price: 8900,
    description:
      "A symbol of elegance and precision, the Lady-Datejust combines the classic aesthetics of the Datejust with refined proportions perfect for the feminine wrist.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Rolex+Lady+Datejust+1",
      "/placeholder.svg?height=600&width=600&text=Rolex+Lady+Datejust+2",
      "/placeholder.svg?height=600&width=600&text=Rolex+Lady+Datejust+3",
    ],
    category: "womens",
    sku: "ROL-LAD-001",
    rating: 4.8,
    reviews: 156,
    inStock: true,
    features: ["Automatic movement", "Date display", "Oystersteel and gold", "Diamond hour markers"],
    specifications: {
      movement: "Perpetual, mechanical, self-winding",
      caseMaterial: "Oystersteel and yellow gold",
      caseSize: "28mm",
      waterResistance: "100m/330ft",
      strapMaterial: "Jubilee bracelet",
    },
  },
  {
    id: 6,
    name: "Constellation",
    brand: "Omega",
    price: 4200,
    description:
      "The Omega Constellation represents a perfect blend of luxury and precision, featuring the iconic 'claws' and a stunning mother-of-pearl dial with diamond hour markers.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Omega+Constellation+1",
      "/placeholder.svg?height=600&width=600&text=Omega+Constellation+2",
      "/placeholder.svg?height=600&width=600&text=Omega+Constellation+3",
    ],
    category: "womens",
    sku: "OME-CON-001",
    rating: 4.6,
    reviews: 78,
    inStock: true,
    features: [
      "Co-Axial movement",
      "Mother-of-pearl dial",
      "Diamond hour markers",
      "Scratch-resistant sapphire crystal",
    ],
    specifications: {
      movement: "Automatic Co-Axial",
      caseMaterial: "Stainless steel and gold",
      caseSize: "27mm",
      waterResistance: "100m/330ft",
      strapMaterial: "Integrated bracelet",
    },
  },
  {
    id: 7,
    name: "Galaxy Watch6 Classic",
    brand: "Samsung",
    price: 429,
    description:
      "Premium smartwatch with rotating bezel, comprehensive health tracking, and seamless integration with your Samsung ecosystem.",
    images: [
      "/placeholder.svg?height=600&width=600&text=Samsung+Galaxy+Watch+1",
      "/placeholder.svg?height=600&width=600&text=Samsung+Galaxy+Watch+2",
      "/placeholder.svg?height=600&width=600&text=Samsung+Galaxy+Watch+3",
    ],
    category: "smart",
    sku: "SAM-GAL-001",
    rating: 4.5,
    reviews: 189,
    inStock: true,
    features: ["Rotating bezel", "Sleep tracking", "GPS", "Water resistant"],
    specifications: {
      movement: "Digital",
      caseMaterial: "Stainless steel",
      caseSize: "43mm",
      waterResistance: "50m/165ft",
      strapMaterial: "Leather strap",
    },
  },
  {
    id: 8,
    name: "Royal Oak",
    brand: "Audemars Piguet",
    price: 32000,
    description:
      "The iconic Royal Oak revolutionized luxury sports watches with its distinctive octagonal bezel and integrated bracelet. A true masterpiece of horological design.",
    images: [
      "/placeholder.svg?height=600&width=600&text=AP+Royal+Oak+1",
      "/placeholder.svg?height=600&width=600&text=AP+Royal+Oak+2",
      "/placeholder.svg?height=600&width=600&text=AP+Royal+Oak+3",
    ],
    category: "luxury",
    sku: "AUD-ROY-001",
    rating: 4.9,
    reviews: 67,
    inStock: false,
    features: ["Automatic movement", "Octagonal bezel", "Integrated bracelet", "Tapisserie dial"],
    specifications: {
      movement: "Automatic",
      caseMaterial: "Stainless steel",
      caseSize: "41mm",
      waterResistance: "50m/165ft",
      strapMaterial: "Integrated steel bracelet",
    },
    isLimited: true,
    limitedQuantity: 100,
  },
]

export const brands = Array.from(new Set(products.map((p) => p.brand))).sort()
export const categories = [
  { value: "mens", label: "Men's Watches" },
  { value: "womens", label: "Women's Watches" },
  { value: "smart", label: "Smart Watches" },
  { value: "luxury", label: "Luxury Watches" },
]

export const priceRanges = [
  { min: 0, max: 1000, label: "Under $1,000" },
  { min: 1000, max: 5000, label: "$1,000 - $5,000" },
  { min: 5000, max: 15000, label: "$5,000 - $15,000" },
  { min: 15000, max: 50000, label: "$15,000 - $50,000" },
  { min: 50000, max: Number.POSITIVE_INFINITY, label: "Over $50,000" },
]

import API from "./api"

export const productService = {
  // Get products with API integration and fallback to mock data
  getProducts: async (filters: Record<string, any> = {}) => {
    try {
      const response = await API.products.getProducts(filters)
      if (response.success && response.data) {
        return {
          products: response.data.products,
          pagination: response.data.pagination,
        }
      }
    } catch (error) {
      console.warn("API call failed, using mock data:", error)
    }

    // Fallback to mock data with client-side filtering
    let filteredProducts = [...products]

    if (filters.category) {
      filteredProducts = filteredProducts.filter((p) => p.category === filters.category)
    }

    if (filters.brand) {
      filteredProducts = filteredProducts.filter((p) => p.brand === filters.brand)
    }

    if (filters.minPrice) {
      filteredProducts = filteredProducts.filter((p) => p.price >= filters.minPrice)
    }

    if (filters.maxPrice) {
      filteredProducts = filteredProducts.filter((p) => p.price <= filters.maxPrice)
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filteredProducts = filteredProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.brand.toLowerCase().includes(searchTerm) ||
          p.description.toLowerCase().includes(searchTerm),
      )
    }

    // Mock pagination
    const page = Number.parseInt(filters.page) || 1
    const limit = Number.parseInt(filters.limit) || 12
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit

    return {
      products: filteredProducts.slice(startIndex, endIndex),
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(filteredProducts.length / limit),
        totalProducts: filteredProducts.length,
      },
    }
  },

  // Get single product with API integration
  getProduct: async (id: string | number) => {
    try {
      const response = await API.products.getProduct(id)
      if (response.success && response.data) {
        return response.data.product
      }
    } catch (error) {
      console.warn("API call failed, using mock data:", error)
    }

    // Fallback to mock data
    return products.find((p) => p.id === Number.parseInt(id.toString()))
  },

  // Get featured products (first 4 products)
  getFeaturedProducts: async () => {
    const result = await productService.getProducts({ limit: 4 })
    return result.products
  },

  // Get products by category
  getProductsByCategory: async (category: string) => {
    return await productService.getProducts({ category })
  },
}
