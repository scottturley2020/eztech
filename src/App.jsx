import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./Auth/AuthContext";
import ProtectedRoute from "./Auth/ProtectedRoute";

import { CartProvider } from "./context/CartContext";

import NavBar from "./components/NavBar";
import Subscriptions from "./components/Subscriptions";
import Cart from "./components/Cart";

import Login from "./pages/Login";
import CreditCard from "./pages/CreditCard";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        {/* NavBar hides itself on /login and when not authenticated */}
        <NavBar />

        <Routes>
          {/* PUBLIC ROUTE */}
          <Route path="/login" element={<Login />} />

          {/* PROTECTED ROUTES (Main Application) */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Subscriptions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/credit-card"
            element={
              <ProtectedRoute>
                <CreditCard />
              </ProtectedRoute>
            }
          />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

