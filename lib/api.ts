// Complete API Functions for E-commerce Platform
// Optimized for Next.js frontend with comprehensive error handling

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

// Helper function to get auth headers
const getAuthHeaders = (token?: string) => ({
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
})

// Helper function for form data headers
const getFormDataHeaders = (token?: string) => ({
  ...(token && { Authorization: `Bearer ${token}` }),
})

// Generic API request handler
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  try {
    const url = `${API_BASE_URL}${endpoint}`
    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
      },
    })

    // Handle non-JSON responses (like CSV downloads)
    const contentType = response.headers.get("content-type")
    if (contentType && !contentType.includes("application/json")) {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      return response // Return raw response for file downloads
    }

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`)
    }

    return data
  } catch (error) {
    console.error("API Request Error:", error)
    throw error
  }
}

// =============================================================================
// AUTHENTICATION FUNCTIONS
// =============================================================================

export const authAPI = {
  // Register new user
  register: async (userData: { name: string; email: string; password: string }) => {
    return apiRequest("/auth/register", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(userData),
    })
  },

  // User login
  login: async (credentials: { email: string; password: string; twoFactorToken?: string }) => {
    return apiRequest("/auth/login", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(credentials),
    })
  },

  // Refresh access token
  refreshToken: async (refreshToken: string) => {
    return apiRequest("/auth/refresh", {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({ refreshToken }),
    })
  },

  // User logout
  logout: async (refreshToken: string, token: string) => {
    return apiRequest("/auth/logout", {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify({ refreshToken }),
    })
  },

  // Get current user profile
  getProfile: async (token: string) => {
    return apiRequest("/auth/me", {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },
}

// =============================================================================
// PRODUCT FUNCTIONS
// =============================================================================

export const productAPI = {
  // Get all products with filters
  getProducts: async (filters: Record<string, any> = {}) => {
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value)
      }
    })
    const queryString = queryParams.toString()
    return apiRequest(`/products${queryString ? `?${queryString}` : ""}`)
  },

  // Get single product
  getProduct: async (id: string | number) => {
    return apiRequest(`/products/${id}`)
  },

  // Get recently viewed products
  getRecentlyViewed: async (token: string) => {
    return apiRequest("/products/user/recently-viewed", {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Create product (Admin only)
  createProduct: async (productData: FormData, token: string) => {
    return apiRequest("/products", {
      method: "POST",
      headers: getFormDataHeaders(token),
      body: productData,
    })
  },

  // Update product (Admin only)
  updateProduct: async (id: string | number, productData: FormData, token: string) => {
    return apiRequest(`/products/${id}`, {
      method: "PUT",
      headers: getFormDataHeaders(token),
      body: productData,
    })
  },

  // Delete product (Admin only)
  deleteProduct: async (id: string | number, token: string) => {
    return apiRequest(`/products/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
    })
  },
}

// =============================================================================
// CART FUNCTIONS
// =============================================================================

export const cartAPI = {
  // Add product to cart
  addToCart: async (cartData: { productId: number; quantity?: number }, token: string) => {
    return apiRequest("/cart", {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify(cartData),
    })
  },

  // Get user's cart
  getCart: async (token: string) => {
    return apiRequest("/cart", {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Update cart item
  updateCartItem: async (id: string | number, quantity: number, token: string) => {
    return apiRequest(`/cart/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      body: JSON.stringify({ quantity }),
    })
  },

  // Remove item from cart
  removeFromCart: async (id: string | number, token: string) => {
    return apiRequest(`/cart/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
    })
  },
}

// =============================================================================
// ORDER FUNCTIONS
// =============================================================================

export const orderAPI = {
  // Create new order
  createOrder: async (orderData: { shippingAddress: string; paymentMethod: string }, token: string) => {
    return apiRequest("/orders", {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify(orderData),
    })
  },

  // Get user's orders
  getUserOrders: async (token: string) => {
    return apiRequest("/orders", {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Get all orders (Admin only)
  getAllOrders: async (filters: Record<string, any> = {}, token: string) => {
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value)
      }
    })
    const queryString = queryParams.toString()
    return apiRequest(`/orders/all${queryString ? `?${queryString}` : ""}`, {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Update order status (Admin only)
  updateOrderStatus: async (id: string | number, status: string, token: string) => {
    return apiRequest(`/orders/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      body: JSON.stringify({ status }),
    })
  },
}

// =============================================================================
// WISHLIST FUNCTIONS
// =============================================================================

export const wishlistAPI = {
  // Add product to wishlist
  addToWishlist: async (productId: number, token: string) => {
    return apiRequest("/wishlist", {
      method: "POST",
      headers: getAuthHeaders(token),
      body: JSON.stringify({ productId }),
    })
  },

  // Get user's wishlist
  getWishlist: async (token: string) => {
    return apiRequest("/wishlist", {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Remove from wishlist
  removeFromWishlist: async (id: string | number, token: string) => {
    return apiRequest(`/wishlist/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(token),
    })
  },
}

// =============================================================================
// DASHBOARD FUNCTIONS (Admin Only)
// =============================================================================

export const dashboardAPI = {
  // Get dashboard statistics
  getStats: async (period = 30, token: string) => {
    return apiRequest(`/dashboard/stats?period=${period}`, {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Get analytics data
  getAnalytics: async (filters: Record<string, any> = {}, token: string) => {
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value)
      }
    })
    const queryString = queryParams.toString()
    return apiRequest(`/dashboard/analytics${queryString ? `?${queryString}` : ""}`, {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Get inventory data
  getInventory: async (token: string) => {
    return apiRequest("/dashboard/inventory", {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },

  // Get customer data
  getCustomers: async (filters: Record<string, any> = {}, token: string) => {
    const queryParams = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value)
      }
    })
    const queryString = queryParams.toString()
    return apiRequest(`/dashboard/customers${queryString ? `?${queryString}` : ""}`, {
      method: "GET",
      headers: getAuthHeaders(token),
    })
  },
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

export const utils = {
  // Format error messages for UI display
  formatError: (error: any) => {
    if (typeof error === "string") {
      return error
    }
    if (error.message) {
      return error.message
    }
    if (error.error) {
      return error.error
    }
    return "An unexpected error occurred"
  },

  // Build query string from object
  buildQueryString: (params: Record<string, any>) => {
    const queryParams = new URLSearchParams()
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        queryParams.append(key, value)
      }
    })
    return queryParams.toString()
  },
}

// =============================================================================
// DEFAULT EXPORT - ALL API FUNCTIONS GROUPED
// =============================================================================

const API = {
  auth: authAPI,
  products: productAPI,
  cart: cartAPI,
  orders: orderAPI,
  wishlist: wishlistAPI,
  dashboard: dashboardAPI,
  utils,
}

export default API
