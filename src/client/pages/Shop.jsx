import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ShoppingCart, SlidersHorizontal, X } from 'lucide-react'
import { categories, products } from '../data/products'
import useCartStore from '../store/cartStore'

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState('all')
  const [addedId, setAddedId] = useState(null)
  const addItem = useCartStore(state => state.addItem)

  // Sync category from URL param
  useEffect(() => {
    const cat = searchParams.get('category')
    setActiveCategory(cat || 'all')
  }, [searchParams])

  const handleCategoryClick = (id) => {
    setActiveCategory(id)
    if (id === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ category: id })
    }
  }

  const handleAddToCart = (product) => {
    addItem(product)
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Page Header ── */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-heading text-dark">Shop</h1>
          <p className="text-muted text-sm mt-1">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* ── Category Filter ── */}
        <div className="flex items-center gap-2 flex-wrap mb-10">
          <div className="flex items-center gap-1 text-muted mr-2">
            <SlidersHorizontal size={15} />
            <span className="text-xs font-medium">Filter:</span>
          </div>

          {/* All */}
          <button
            onClick={() => handleCategoryClick('all')}
            className={`text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer border transition-colors duration-200 ${
              activeCategory === 'all'
                ? 'bg-gold text-white border-gold'
                : 'bg-white text-muted border-border hover:border-gold hover:text-gold'
            }`}
          >
            All
          </button>

          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`text-xs cursor-pointer font-semibold px-4 py-2 rounded-lg border transition-colors duration-200 ${
                activeCategory === cat.id
                  ? 'bg-gold text-white border-gold'
                  : 'bg-white text-muted border-border hover:border-gold hover:text-gold'
              }`}
            >
              {cat.label}
            </button>
          ))}

          {/* Clear filter */}
          {activeCategory !== 'all' && (
            <button
              onClick={() => handleCategoryClick('all')}
              className="flex items-center gap-1 text-xs text-muted hover:text-gold ml-2 transition-colors cursor-pointer"
            >
              <X size={13} /> Clear
            </button>
          )}
        </div>

        {/* ── Product Grid ── */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
            <ShoppingCart size={40} className="text-border" />
            <p className="text-muted text-sm">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-200 group"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-gold text-white text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wide">
                    {categories.find(c => c.id === product.category)?.label}
                  </span>
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-dark">{product.name}</h3>
                    <p className="text-xs text-muted mt-1 line-clamp-2">{product.description}</p>
                  </div>

                  {/* Sizes */}
                  {/* <div className="flex flex-wrap gap-1">
                    {product.sizes.map(size => (
                      <span
                        key={size}
                        className="text-[10px] font-medium border border-border text-muted px-2 py-0.5 rounded-md"
                      >
                        {size}
                      </span>
                    ))}
                  </div> */}

                  {/* Price + CTA */}
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-base font-bold text-gold">
                      ₦{product.price.toLocaleString()}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`text-xs cursor-pointer font-semibold px-4 py-2 rounded-lg transition-colors duration-200 ${
                        addedId === product.id
                          ? 'bg-green-500 text-white'
                          : 'bg-dark hover:bg-gold text-white'
                      }`}
                    >
                      {addedId === product.id ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Shop
