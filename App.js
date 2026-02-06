import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Forgot from "./pages/Forgot";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import ProtectedRoute from "./components/ProtectedRoute";

import { Routes, Route } from "react-router-dom";

export default function App() {

  // AUTO LOGIN ON REFRESH
  useEffect(() => {
    const user = localStorage.getItem("user");
    const loggedIn = localStorage.getItem("loggedIn");

    // If account exists but session missing, restore session
    if (user && !loggedIn) {
      localStorage.setItem("loggedIn", "true");
    }
  }, []);

  return (
    <>
      <Navbar />

      <Routes>
        {/* PROTECTED ROUTES */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/category/:slug"
          element={
            <ProtectedRoute>
              <Product />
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

        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<Forgot />} />
      </Routes>
    </>
  );
}
