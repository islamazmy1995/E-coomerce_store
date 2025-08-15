export interface AdminUser {
  id: string
  email: string
  name: string
  role: "admin" | "super_admin"
  createdAt: string
}

export interface OrderStats {
  totalOrders: number
  totalRevenue: number
  pendingOrders: number
  completedOrders: number
}

export interface ProductStats {
  totalProducts: number
  lowStockProducts: number
  outOfStockProducts: number
  totalCategories: number
}

// Mock admin authentication
export const adminCredentials = {
  email: "admin@watchstore.com",
  password: "admin123",
}

export const mockAdminUser: AdminUser = {
  id: "admin-1",
  email: "admin@watchstore.com",
  name: "Admin User",
  role: "admin",
  createdAt: "2024-01-01",
}

export const mockOrderStats: OrderStats = {
  totalOrders: 1247,
  totalRevenue: 89650,
  pendingOrders: 23,
  completedOrders: 1224,
}

export const mockProductStats: ProductStats = {
  totalProducts: 156,
  lowStockProducts: 12,
  outOfStockProducts: 3,
  totalCategories: 8,
}

export function authenticateAdmin(email: string, password: string): AdminUser | null {
  if (email === adminCredentials.email && password === adminCredentials.password) {
    return mockAdminUser
  }
  return null
}
