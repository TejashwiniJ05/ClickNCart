import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* Context */
import { CartProvider } from "./context/CartContext";

/* Components */
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import Footer from "./components/Footer";

/* Pages */
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Invoice from "./pages/Invoice";
import OrderSuccess from "./pages/OrderSuccess";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import UserDashboard from "./pages/UserDashboard";
import EditProfile from "./pages/EditProfile";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddProduct from "./pages/AddProduct";

/* Service Pages */
import RaiseService from "./pages/Service/RaiseService";
import MyServices from "./pages/Service/MyServices";
import ManageServices from "./pages/Service/ManageServices";

/* ---------------- PROTECTED ROUTE ---------------- */
const ProtectedRoute = ({ children, role }) => {
  const userRole = localStorage.getItem("role");

  if (!userRole) {
    // User not logged in
    return <Navigate to="/login/user" replace />;
  }

  if (role && userRole !== role) {
    // Role mismatch
    return (
      <Navigate
        to={userRole === "admin" ? "/dashboard/admin" : "/dashboard/user"}
        replace
      />
    );
  }

  return children;
};

/* ---------------- APP COMPONENT ---------------- */
function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* NAVBAR */}
        <Navbar />

        {/* MAIN CONTENT */}
        <div style={{ minHeight: "calc(100vh - 160px)" }}>
          <Routes>
            {/* HOME */}
            <Route path="/" element={<Home />} />

            {/* DEFAULT REDIRECTS */}
            <Route path="/rent" element={<Navigate to="/rent/laptop" replace />} />
            <Route path="/sale" element={<Navigate to="/sale/laptop" replace />} />

            {/* PRODUCTS */}
            <Route path="/:type/:category" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />

            {/* CART */}
            <Route path="/cart" element={<Cart />} />

            {/* CHECKOUT */}
            <Route
              path="/checkout"
              element={
                <ProtectedRoute role="customer">
                  <Checkout />
                </ProtectedRoute>
              }
            />

            {/* INVOICE */}
            <Route
              path="/invoice"
              element={
                <ProtectedRoute role="customer">
                  <Invoice />
                </ProtectedRoute>
              }
            />

            {/* SERVICES */}
            <Route
              path="/raise-service"
              element={
                <ProtectedRoute role="customer">
                  <RaiseService />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/my-services"
              element={
                <ProtectedRoute role="customer">
                  <MyServices />
                </ProtectedRoute>
              }
            />
            <Route
              path="/manage-services"
              element={
                <ProtectedRoute role="admin">
                  <ManageServices />
                </ProtectedRoute>
              }
            />

            {/* AUTH */}
            <Route path="/login/user" element={<Login userType="user" />} />
            <Route path="/login/admin" element={<AdminLogin />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* DASHBOARDS */}
            <Route
              path="/dashboard/user"
              element={
                <ProtectedRoute role="customer">
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/edit-profile"
              element={
                <ProtectedRoute role="customer">
                  <EditProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/admin"
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-product"
              element={
                <ProtectedRoute role="admin">
                  <AddProduct />
                </ProtectedRoute>
              }
            />

            {/* ORDER SUCCESS */}
            <Route path="/order-success" element={<OrderSuccess />} />

            {/* STATIC PAGES */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />

            {/* FALLBACK */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* FOOTER - render only on selected pages */}
        {![
          "/login/user",
          "/login/admin",
          "/register",
          "/forgot-password",
          "/checkout",
          "/invoice"
        ].includes(window.location.pathname) && <Footer />}

        {/* BOTTOM NAV */}
        <BottomNav />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;