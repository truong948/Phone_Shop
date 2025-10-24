import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Admin from './pages/Admin'
import ProtectedRoute from './components/ProtectedRoute'
import ForceLogout from './components/ForceLogout'

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <ForceLogout />
                <div className="App">
                    <Navbar />
                    <main className="min-vh-100">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/products" element={<Products />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/admin" element={
                                <ProtectedRoute>
                                    <Admin />
                                </ProtectedRoute>
                            } />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </CartProvider>
        </AuthProvider>
    )
}

export default App

