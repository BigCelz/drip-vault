// import React from 'react'
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import Home from './client/pages/Home'
// import Shop from './client/pages/Shop'
// import Checkout from './client/pages/Checkout'
// import OrderConfirmaation from './client/pages/OrderConfirmaation'
// import About from './client/pages/About'
// import Navbar from './client/components/Navbar'
// import Footer from './client/components/Footer'
// import Cart from './client/pages/Cart'


// const App = () => {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen flex flex-col bg-background">
//         <Navbar />
//         <main className="flex-1">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/shop" element={<Shop />} />
//             <Route path="/checkout" element={<Checkout />} />
//             <Route path="/order-confirmation" element={<OrderConfirmaation />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/cart" element={<Cart />} />
//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </BrowserRouter>
//   )
// }

// export default App



import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Client
import Home from './client/pages/Home'
import Shop from './client/pages/Shop'
import Cart from './client/pages/Cart'
import Checkout from './client/pages/Checkout'
import OrderConfirmation from './client/pages/OrderConfirmaation'
import About from './client/pages/About'
import Navbar from './client/components/Navbar'
import Footer from './client/components/Footer'

// Admin
import AdminLogin from './admin/pages/AdminLogin'
import AdminLayout from './admin/components/AdminLayout'
import AdminDashboard from './admin/pages/AdminDashboard'
import AdminProducts from './admin/pages/AdminProducts'
import ProtectedRoute from './admin/components/ProtectedRoute'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ── Client Routes ── */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen flex flex-col bg-background">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order-confirmation" element={<OrderConfirmation />} />
                  <Route path="/about" element={<About />} />
                </Routes>
              </main>
              <Footer />
            </div>
          } 
        />

        {/* ── Admin Routes ── */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App





