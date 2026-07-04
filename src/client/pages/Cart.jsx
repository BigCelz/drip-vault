import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react'
import useCartStore from '../store/cartStore'

const Cart = () => {
  const { items, removeItem, updateQuantity, getTotalPrice, getTotalItems } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-5 text-center px-4">
        <ShoppingBag size={52} className="text-border" />
        <h2 className="text-xl font-bold font-heading text-dark">Your cart is empty</h2>
        <p className="text-muted text-sm">Looks like you haven't added anything yet.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
        >
          <ArrowLeft size={16} /> Back to Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-4"
          >
            <ArrowLeft size={15} /> Continue Shopping
          </Link>
          <h1 className="text-3xl font-bold font-heading text-dark">
            Your Cart
            <span className="text-muted text-lg font-normal ml-3">
              ({getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'})
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Cart Items ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {items.map(item => (
              <div
                key={item.id}
                className="bg-white border border-border rounded-2xl p-4 flex items-center gap-4"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover border border-border shrink-0"
                />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-dark truncate">{item.name}</h3>
                  <p className="text-xs text-muted mt-0.5">₦{item.price.toLocaleString()} each</p>

                  {/* Qty Controls */}
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity === 1}
                      className="w-7 h-7  cursor-pointer rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-sm font-bold text-dark w-4 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 cursor-pointer rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                {/* Price + Remove */}
                <div className="flex flex-col items-end justify-between gap-4 shrink-0">
                  <p className="text-base font-bold text-gold">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-muted hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-border rounded-2xl p-6 flex flex-col gap-5 sticky top-24">
              <h2 className="text-base font-bold font-heading text-dark">Order Summary</h2>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal ({getTotalItems()} items)</span>
                  <span className="font-semibold text-dark">₦{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Delivery</span>
                  <span className="font-semibold text-green-500">Free</span>
                </div>
                <div className="border-t border-border pt-3 flex items-center justify-between">
                  <span className="text-base font-bold text-dark">Total</span>
                  <span className="text-lg font-bold text-gold">₦{getTotalPrice().toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-gold hover:bg-gold-dark text-white text-sm font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </Link>

              <p className="text-[11px] text-muted text-center">
                🔒 Secured and encrypted by Paystack
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Cart