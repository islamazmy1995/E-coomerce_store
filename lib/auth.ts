export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  address?: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  createdAt: string
  isAdmin?: boolean
}

export interface Order {
  id: string
  userId: string
  items: Array<{
    id: number
    name: string
    brand: string
    price: number
    quantity: number
    image: string
  }>
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shippingAddress: {
    firstName: string
    lastName: string
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  paymentMethod: string
  createdAt: string
  estimatedDelivery?: string
}

// Mock user data
export const mockUsers: User[] = [
  {
    id: "1",
    email: "john.doe@example.com",
    firstName: "John",
    lastName: "Doe",
    phone: "+1 (555) 123-4567",
    address: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    createdAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "admin",
    email: "admin@chronos.com",
    firstName: "Admin",
    lastName: "User",
    createdAt: "2024-01-01T00:00:00Z",
    isAdmin: true,
  },
]

// Mock orders data
export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "1",
    items: [
      {
        id: 1,
        name: "Submariner Date",
        brand: "Rolex",
        price: 12500,
        quantity: 1,
        image: "/placeholder.svg?height=400&width=400&text=Rolex+Submariner",
      },
    ],
    total: 12500,
    status: "delivered",
    shippingAddress: {
      firstName: "John",
      lastName: "Doe",
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    paymentMethod: "Credit Card",
    createdAt: "2024-01-20T14:30:00Z",
    estimatedDelivery: "2024-01-25T00:00:00Z",
  },
  {
    id: "ORD-002",
    userId: "1",
    items: [
      {
        id: 2,
        name: "Speedmaster Professional",
        brand: "Omega",
        price: 6800,
        quantity: 1,
        image: "/placeholder.svg?height=400&width=400&text=Omega+Speedmaster",
      },
    ],
    total: 6800,
    status: "shipped",
    shippingAddress: {
      firstName: "John",
      lastName: "Doe",
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "United States",
    },
    paymentMethod: "PayPal",
    createdAt: "2024-02-01T09:15:00Z",
    estimatedDelivery: "2024-02-05T00:00:00Z",
  },
]

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long")
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter")
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter")
  }
  if (!/\d/.test(password)) {
    errors.push("Password must contain at least one number")
  }

  return {
    isValid: errors.length === 0,
    errors,
  }
}
