import React from 'react'
import { Navigate } from 'react-router-dom'
import useAdminStore from '../store/adminStore'

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAdminStore(state => state.isAuthenticated)
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

export default ProtectedRoute
