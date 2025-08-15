"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import type { CartItem } from "@/lib/cart"
import type { Product } from "@/lib/products"
import API from "@/lib/api"
import { useAuth } from "./auth-context"

interface CartState {
  items: CartItem[]
  isOpen: boolean
  isLoading: boolean
  error: string | null
}

type CartAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "ADD_ITEM"; payload: { product: Product; quantity?: number } }
  | { type: "REMOVE_ITEM"; payload: { id: number } }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART" }
  | { type: "OPEN_CART" }
  | { type: "CLOSE_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] }
  | { type: "SYNC_CART"; payload: CartItem[] }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }

    case "SET_ERROR":
      return { ...state, error: action.payload }

    case "ADD_ITEM": {
      const { product, quantity = 1 } = action.payload
      const existingItem = state.items.find((item) => item.id === product.id)

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
          ),
        }
      }

      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.images[0],
        quantity,
        sku: product.sku,
        inStock: product.inStock,
      }

      return {
        ...state,
        items: [...state.items, newItem],
      }
    }

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      }

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, quantity: Math.max(0, action.payload.quantity) } : item,
        ),
      }

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      }

    case "TOGGLE_CART":
      return {
        ...state,
        isOpen: !state.isOpen,
      }

    case "OPEN_CART":
      return {
        ...state,
        isOpen: true,
      }

    case "CLOSE_CART":
      return {
        ...state,
        isOpen: false,
      }

    case "LOAD_CART":
    case "SYNC_CART":
      return {
        ...state,
        items: action.payload,
      }

    default:
      return state
  }
}

interface CartContextType {
  state: CartState
  addItem: (product: Product, quantity?: number) => Promise<void>
  removeItem: (id: number) => Promise<void>
  updateQuantity: (id: number, quantity: number) => Promise<void>
  clearCart: () => void
  toggleCart: () => void
  openCart: () => void
  closeCart: () => void
  getTotalItems: () => number
  getSubtotal: () => number
  syncCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
    isLoading: false,
    error: null,
  })

  const { state: authState } = useAuth()

  // Load cart from localStorage on mount (fallback for offline)
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart)
        dispatch({ type: "LOAD_CART", payload: cartItems })
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error)
      }
    }
  }, [])

  useEffect(() => {
    if (authState.isAuthenticated && authState.accessToken) {
      syncCart()
    }
  }, [authState.isAuthenticated, authState.accessToken])

  // Save cart to localStorage whenever it changes (fallback for offline)
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items))
  }, [state.items])

  const syncCart = async () => {
    if (!authState.accessToken) return

    try {
      dispatch({ type: "SET_LOADING", payload: true })
      const response = await API.cart.getCart(authState.accessToken)

      if (response.success && response.data) {
        // Convert API cart items to local format
        const apiCartItems: CartItem[] = response.data.cartItems.map((item: any) => ({
          id: item.product.id,
          name: item.product.name,
          brand: item.product.brand,
          price: item.product.price,
          image: item.product.images[0],
          quantity: item.quantity,
          sku: item.product.sku,
          inStock: item.product.inStock,
        }))

        dispatch({ type: "SYNC_CART", payload: apiCartItems })
      }
    } catch (error) {
      console.error("Failed to sync cart:", error)
      dispatch({ type: "SET_ERROR", payload: API.utils.formatError(error) })
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  const addItem = async (product: Product, quantity = 1) => {
    // Optimistic update
    dispatch({ type: "ADD_ITEM", payload: { product, quantity } })

    if (authState.accessToken) {
      try {
        await API.cart.addToCart({ productId: product.id, quantity }, authState.accessToken)
      } catch (error) {
        console.error("Failed to add item to cart:", error)
        dispatch({ type: "SET_ERROR", payload: API.utils.formatError(error) })
        // Revert optimistic update on error
        dispatch({ type: "REMOVE_ITEM", payload: { id: product.id } })
      }
    }
  }

  const removeItem = async (id: number) => {
    // Find the cart item to get its API ID if needed
    const cartItem = state.items.find((item) => item.id === id)

    // Optimistic update
    dispatch({ type: "REMOVE_ITEM", payload: { id } })

    if (authState.accessToken && cartItem) {
      try {
        await API.cart.removeFromCart(id, authState.accessToken)
      } catch (error) {
        console.error("Failed to remove item from cart:", error)
        dispatch({ type: "SET_ERROR", payload: API.utils.formatError(error) })
        // Revert optimistic update on error
        if (cartItem) {
          dispatch({ type: "ADD_ITEM", payload: { product: cartItem as any, quantity: cartItem.quantity } })
        }
      }
    }
  }

  const updateQuantity = async (id: number, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(id)
      return
    }

    const oldQuantity = state.items.find((item) => item.id === id)?.quantity || 0

    // Optimistic update
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })

    if (authState.accessToken) {
      try {
        await API.cart.updateCartItem(id, quantity, authState.accessToken)
      } catch (error) {
        console.error("Failed to update cart item:", error)
        dispatch({ type: "SET_ERROR", payload: API.utils.formatError(error) })
        // Revert optimistic update on error
        dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity: oldQuantity } })
      }
    }
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  const toggleCart = () => {
    dispatch({ type: "TOGGLE_CART" })
  }

  const openCart = () => {
    dispatch({ type: "OPEN_CART" })
  }

  const closeCart = () => {
    dispatch({ type: "CLOSE_CART" })
  }

  const getTotalItems = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0)
  }

  const getSubtotal = () => {
    return state.items.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleCart,
        openCart,
        closeCart,
        getTotalItems,
        getSubtotal,
        syncCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
