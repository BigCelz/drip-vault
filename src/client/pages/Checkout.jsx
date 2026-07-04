import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react'
import { usePaystackPayment } from 'react-paystack'
import useCartStore from '../store/cartStore'

const Checkout = () => {
  const navigate = useNavigate()
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore()

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Full name is required'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!form.address.trim()) newErrors.address = 'Delivery address is required'
    return newErrors
  }

  const config = {
    reference: `DV-${new Date().getTime()}`,
    email: form.email,
    amount: getTotalPrice() * 100,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxx',
    metadata: {
      custom_fields: [
        { display_name: 'Customer Name', variable_name: 'name', value: form.name },
        { display_name: 'Phone', variable_name: 'phone', value: form.phone },
        { display_name: 'Address', variable_name: 'address', value: form.address },
      ],
    },
  }

  const onSuccess = (reference) => {
    // Uncomment when backend is ready:
    // const API = import.meta.env.VITE_API_BASE_URL
    // await fetch(`${API}/orders`, { method: 'POST', body: JSON.stringify({ ...form, items, reference }) })
    clearCart()
    navigate('/order-confirmation', {
      state: { reference: reference.reference, name: form.name },
    })
  }

  const onClose = () => console.log('Payment closed')

  const PayButton = () => {
    const initializePayment = usePaystackPayment(config)
    return (
      <button
        onClick={() => {
          const newErrors = validate()
          if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
          }
          initializePayment({ onSuccess, onClose })
        }}
        className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer duration-200"
      >
        Pay ₦{getTotalPrice().toLocaleString()} with Paystack
      </button>
    )
  }

  // Empty cart
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-5 text-center px-4">
        <ShoppingBag size={52} className="text-border" />
        <h2 className="text-xl font-bold font-heading text-dark">Your cart is empty</h2>
        <p className="text-muted text-sm">Add some items from the shop first.</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors duration-200"
        >
          <ArrowLeft size={16} /> Back to Shop
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-4"
          >
            <ArrowLeft size={15} /> Back to Cart
          </Link>
          <h1 className="text-3xl font-bold font-heading text-dark">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* ── Left — Delivery Form ── */}
          <div className="bg-white border border-border rounded-2xl p-6 flex flex-col gap-5">
            <h2 className="text-base font-bold font-heading text-dark">Delivery Information</h2>

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors ${
                  errors.name ? 'border-red-400' : 'border-border'
                }`}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark">Email Address</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors ${
                  errors.email ? 'border-red-400' : 'border-border'
                }`}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark">Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="+234 800 000 0000"
                className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors ${
                  errors.phone ? 'border-red-400' : 'border-border'
                }`}
              />
              {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark">Delivery Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="123 Street, City, State"
                rows={3}
                className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors resize-none ${
                  errors.address ? 'border-red-400' : 'border-border'
                }`}
              />
              {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
            </div>
          </div>

          {/* ── Right — Order Summary ── */}
          <div className="flex flex-col gap-6">
            <div className="bg-white border border-border rounded-2xl p-6 flex flex-col gap-5 sticky top-24">
              <h2 className="text-base font-bold font-heading text-dark">Order Summary</h2>

              {/* Items */}
              <div className="flex flex-col gap-4 max-h-64 overflow-y-auto pr-1">
                {items.map(item => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover border border-border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-dark truncate">{item.name}</p>
                      <p className="text-xs text-muted">₦{item.price.toLocaleString()}</p>
                      {/* Qty Controls */}
                      <div className="flex items-center gap-2 mt-1.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity === 1}
                          className="w-6 h-6 rounded-full border cursor-pointer border-border flex items-center justify-center hover:border-gold hover:text-gold disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="text-xs font-bold text-dark w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full border border-border cursor-pointer flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <p className="text-sm font-bold text-gold">
                        ₦{(item.price * item.quantity).toLocaleString()}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-border pt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-semibold text-dark">₦{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Delivery</span>
                  <span className="font-semibold text-green-500">Free</span>
                </div>
                <div className="flex items-center justify-between text-base font-bold mt-1">
                  <span className="text-dark">Total</span>
                  <span className="text-gold">₦{getTotalPrice().toLocaleString()}</span>
                </div>
              </div>

              {/* Pay Button */}
              <PayButton />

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

export default Checkout
