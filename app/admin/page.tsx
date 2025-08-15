import AdminLayout from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, ShoppingCart, Users, TrendingUp, AlertTriangle } from "lucide-react"

const stats = [
  {
    title: "Total Revenue",
    value: "$89,650",
    change: "+12.5%",
    icon: DollarSign,
    color: "text-green-600",
  },
  {
    title: "Total Orders",
    value: "1,247",
    change: "+8.2%",
    icon: ShoppingCart,
    color: "text-blue-600",
  },
  {
    title: "Products",
    value: "156",
    change: "+3 new",
    icon: Package,
    color: "text-purple-600",
  },
  {
    title: "Customers",
    value: "892",
    change: "+15.3%",
    icon: Users,
    color: "text-orange-600",
  },
]

const recentOrders = [
  { id: "ORD-001", customer: "John Doe", amount: "$1,299", status: "Completed", date: "2024-01-15" },
  { id: "ORD-002", customer: "Jane Smith", amount: "$899", status: "Processing", date: "2024-01-15" },
  { id: "ORD-003", customer: "Mike Johnson", amount: "$2,199", status: "Shipped", date: "2024-01-14" },
  { id: "ORD-004", customer: "Sarah Wilson", amount: "$599", status: "Pending", date: "2024-01-14" },
  { id: "ORD-005", customer: "Tom Brown", amount: "$1,799", status: "Completed", date: "2024-01-13" },
]

const lowStockProducts = [
  { name: "Rolex Submariner", stock: 2, sku: "ROL-SUB-001" },
  { name: "Omega Speedmaster", stock: 1, sku: "OME-SPE-002" },
  { name: "TAG Heuer Carrera", stock: 3, sku: "TAG-CAR-003" },
]

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400">Welcome back! Here's what's happening with your store.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Latest customer orders</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{order.id}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{order.amount}</p>
                      <p
                        className={`text-xs px-2 py-1 rounded-full ${
                          order.status === "Completed"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : order.status === "Processing"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                              : order.status === "Shipped"
                                ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                        }`}
                      >
                        {order.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Low Stock Alert */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
                Low Stock Alert
              </CardTitle>
              <CardDescription>Products running low on inventory</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {lowStockProducts.map((product) => (
                  <div key={product.sku} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{product.sku}</p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-medium ${
                          product.stock <= 1
                            ? "text-red-600"
                            : product.stock <= 3
                              ? "text-orange-600"
                              : "text-green-600"
                        }`}
                      >
                        {product.stock} left
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
