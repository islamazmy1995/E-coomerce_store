export interface CartItem {
  id: number
  name: string
  brand: string
  price: number
  image: string
  quantity: number
  sku: string
  inStock: boolean
}

export interface ShippingMethod {
  id: string
  name: string
  price: number
  estimatedDays: string
}

export interface PaymentMethod {
  id: string
  name: string
  description: string
}

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    name: "Standard Shipping",
    price: 0,
    estimatedDays: "5-7 business days",
  },
  {
    id: "express",
    name: "Express Shipping",
    price: 25,
    estimatedDays: "2-3 business days",
  },
  {
    id: "overnight",
    name: "Overnight Shipping",
    price: 50,
    estimatedDays: "1 business day",
  },
]

export const paymentMethods: PaymentMethod[] = [
  {
    id: "card",
    name: "Credit/Debit Card",
    description: "Visa, Mastercard, American Express",
  },
  {
    id: "paypal",
    name: "PayPal",
    description: "Pay with your PayPal account",
  },
  {
    id: "apple-pay",
    name: "Apple Pay",
    description: "Pay with Touch ID or Face ID",
  },
]

export const calculateSubtotal = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0)
}

export const calculateTax = (subtotal: number, taxRate = 0.08): number => {
  return subtotal * taxRate
}

export const calculateTotal = (subtotal: number, shipping: number, tax: number): number => {
  return subtotal + shipping + tax
}
