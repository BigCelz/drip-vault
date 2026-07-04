import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, User, AlertCircle } from 'lucide-react'
import useAdminStore from '../store/adminStore'

const AdminLogin = () => {
  const navigate = useNavigate()
  const login = useAdminStore(state => state.login)
  const isAuthenticated = useAdminStore(state => state.isAuthenticated)

  const [form, setForm] = useState({ username: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) navigate('/admin')
  }, [isAuthenticated, navigate])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter your username and password.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      const success = login(form.username, form.password)
      if (success) {
        navigate('/admin')
      } else {
        setError('Invalid username or password.')
      }
      setLoading(false)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold font-heading text-dark tracking-tight">
            DRIP<span className="text-gold">VAULT</span>
          </h1>
          <p className="text-muted text-sm mt-1">Admin Panel</p>
        </div>

        {/* Card */}
        <div className="bg-white border border-border rounded-2xl p-8 flex flex-col gap-5 shadow-sm">
          <div>
            <h2 className="text-lg font-bold font-heading text-dark">Welcome back</h2>
            <p className="text-xs text-muted mt-1">Sign in to manage your store</p>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 text-xs px-4 py-3 rounded-xl">
              <AlertCircle size={14} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark">Username</label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="admin"
                  className="w-full border border-border rounded-xl pl-9 pr-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-dark">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full border border-border rounded-xl pl-9 pr-10 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-gold transition-colors"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold hover:bg-gold-dark disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg cursor-pointer transition-colors duration-200 mt-1"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>
        </div>

        {/* Back to store */}
        <p className="text-center text-xs text-muted mt-6">
          <a href="/" className="hover:text-gold transition-colors">
            ← Back to Store
          </a>
        </p>

      </div>
    </div>
  )
}

export default AdminLogin
