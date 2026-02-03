import { BrowserRouter, Routes, Route } from "react-router-dom";
import Category from "./pages/Category";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Category />} />

        {/* Category list */}
        <Route path="/categories" element={<Category />} />

        {/* Products by category */}
        <Route path="/category/:slug" element={<Product />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
