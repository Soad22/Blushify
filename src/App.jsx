import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Stores from "./pages/Stores";
import Shop from "./pages/Shop";
import Blog from "./pages/Blog";
import ProductDetails from "./pages/Home/ProductDetails";
import Header from "./components/Headear/Header";
import Footer from "./components/Footer/Footer";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ShoppingCartProvider from "./context/ShoppingCartContext";
import MyFavoriteProvider from "./context/MyFavoriteContext";
function App() {
  return (
    <BrowserRouter>
      <ShoppingCartProvider>
        <MyFavoriteProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
          <Footer />
        </MyFavoriteProvider>
      </ShoppingCartProvider>
    </BrowserRouter>
  );
}

export default App;
