import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CheckCircle, ShoppingBag, Home } from 'lucide-react'

const OrderConfirmation = () => {
  const { state } = useLocation()
  const name = state?.name || 'Customer'
  const reference = state?.reference || 'N/A'

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-16">
      <div className="bg-white border border-border rounded-3xl p-10 max-w-md w-full flex flex-col items-center text-center gap-6">

        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center">
          <CheckCircle size={48} className="text-green-500" />
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold font-heading text-dark">
            Order Confirmed! 🎉
          </h1>
          <p className="text-muted text-sm leading-relaxed">
            Thank you <span className="text-dark font-semibold">{name}</span>! Your order has been placed successfully. We'll reach out shortly with delivery details.
          </p>
        </div>

        {/* Reference */}
        <div className="w-full bg-surface rounded-2xl px-5 py-4 flex flex-col gap-1">
          <p className="text-xs text-muted">Payment Reference</p>
          <p className="text-sm font-bold text-gold tracking-wide">{reference}</p>
        </div>

        {/* Note */}
        <p className="text-xs text-muted">
          Keep your payment reference safe in case you need to follow up on your order.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <Link
            to="/shop"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors duration-200"
          >
            <ShoppingBag size={15} /> Shop More
          </Link>
          <Link
            to="/"
            className="flex-1 inline-flex items-center justify-center gap-2 border border-border hover:border-gold text-dark hover:text-gold text-sm font-semibold px-5 py-3 rounded-lg transition-colors duration-200"
          >
            <Home size={15} /> Go Home
          </Link>
        </div>

      </div>
    </div>
  )
}

export default OrderConfirmation
