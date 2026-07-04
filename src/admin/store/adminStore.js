import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAdminStore = create(
  persist(
    (set) => ({
      isAuthenticated: false,

      login: (username, password) => {
        // Swap these for real API call when backend is ready
        const ADMIN_USER = import.meta.env.VITE_ADMIN_USERNAME || 'admin'
        const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || 'dripvault2024'

        if (username === ADMIN_USER && password === ADMIN_PASS) {
          set({ isAuthenticated: true })
          return true
        }
        return false
      },

      logout: () => set({ isAuthenticated: false }),
    }),
    {
      name: 'admin-auth',
    }
  )
)

export default useAdminStore