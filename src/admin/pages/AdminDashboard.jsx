import React from 'react'
import { Package, ShoppingBag, Tag, TrendingUp } from 'lucide-react'
import { products, categories } from '../../client/data/products'

const AdminDashboard = () => {
  const totalProducts = products.length
  const totalCategories = categories.length
  const avgPrice = Math.round(products.reduce((acc, p) => acc + p.price, 0) / products.length)
  const highestPrice = Math.max(...products.map(p => p.price))

  const stats = [
    {
      label: 'Total Products',
      value: totalProducts,
      icon: Package,
      color: 'bg-blue-50 text-blue-500',
    },
    {
      label: 'Categories',
      value: totalCategories,
      icon: Tag,
      color: 'bg-purple-50 text-purple-500',
    },
    {
      label: 'Avg. Price',
      value: `₦${avgPrice.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-green-50 text-green-500',
    },
    {
      label: 'Highest Price',
      value: `₦${highestPrice.toLocaleString()}`,
      icon: ShoppingBag,
      color: 'bg-amber-50 text-amber-500',
    },
  ]

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold font-heading text-dark">Dashboard</h1>
        <p className="text-muted text-sm mt-1">Overview of your store</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white border border-border rounded-2xl p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
              <Icon size={22} />
            </div>
            <div>
              <p className="text-xs text-muted">{label}</p>
              <p className="text-xl font-bold font-heading text-dark mt-0.5">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Products */}
      <div className="bg-white border border-border rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="text-base font-bold font-heading text-dark">Recent Products</h2>
        </div>
        <div className="divide-y divide-border">
          {products.slice(0, 5).map(product => (
            <div key={product.id} className="flex items-center gap-4 px-6 py-4">
              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded-xl object-cover border border-border shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark truncate">{product.name}</p>
                <p className="text-xs text-muted mt-0.5">
                  {categories.find(c => c.id === product.category)?.label}
                </p>
              </div>
              <span className="text-sm font-bold text-gold shrink-0">
                ₦{product.price.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default AdminDashboard
