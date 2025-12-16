import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Search,
  Menu,
  X,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";

import whiteSneakers from "../assets/whitesneakers.webp"; // Assuming this path is correct

// --- Product Data (Keeping it in ShoeStore for now) ---
const PRODUCTS = [
  { id: 1, name: "Classic White Sneakers", price: 3999, category: "sneakers", image: whiteSneakers, color: "White" },
  { id: 2, name: "Black Leather Boots", price: 7999, category: "boots", image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=500&h=500&fit=crop", color: "Black" },
  { id: 3, name: "Navy Pool Sliders", price: 1499, category: "sliders", image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500&h=500&fit=crop", color: "Navy" },
  { id: 4, name: "Brown Leather Loafers", price: 5999, category: "loafers", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&h=500&fit=crop", color: "Brown" },
  { id: 5, name: "Grey Running Shoes", price: 4499, category: "sneakers", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", color: "Grey" },
  { id: 6, name: "Beige Suede Sneakers", price: 4999, category: "sneakers", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&h=500&fit=crop", color: "Beige" },
  { id: 7, name: "Dark Brown Boots", price: 7999, category: "boots", image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&h=500&fit=crop", color: "Brown" },
  { id: 8, name: "White Pool Sliders", price: 1699, category: "sliders", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop", color: "White" },
  { id: 9, name: "Black Premium Loafers", price: 5999, category: "loafers", image: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=500&h=500&fit=crop", color: "Black" },
  { id: 10, name: "Blue Athletic Shoes", price: 3999, category: "sneakers", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop", color: "Blue" },
  { id: 11, name: "Tan Chelsea Boots", price: 6999, category: "boots", image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500&h=500&fit=crop", color: "Tan" },
  { id: 12, name: "Black Logo Sliders", price: 1399, category: "sliders", image: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=500&h=500&fit=crop", color: "Black" },
];


const ShoeStore = ({ cart, favorites, addToCart, toggleFavorite }) => {
  const navigate = useNavigate(); // Hook for navigation

  // Shop specific state (not global)
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const products = PRODUCTS;

  // --- Filtering and Sorting Logic ---
  const categories = [
    { id: "all", name: "All Products" },
    { id: "sneakers", name: "Sneakers" },
    { id: "boots", name: "Boots" },
    { id: "sliders", name: "Pool Sliders" },
    { id: "loafers", name: "Loafers" },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name":
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });


  return (
    <div className="min-h-screen bg-white">
      {/* Top Banner */}
      <div className="bg-black text-white text-center py-2 text-sm">
        UP TO 50% OFF* Because weekdays deserve wins too ➡️{" "}
        <span className="underline cursor-pointer">Shop Now</span>
      </div>

      {/* Header (Remains persistent for navigation) */}
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Navigates to home (/) */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
              <div className="text-2xl">👟</div>
              <h1 className="text-xl font-bold">bad_monkey</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6 text-sm">
              {/* You can use <Link to="..."> here for better SPA behavior */}
              <a href="#" className="hover:underline">ALL PRODUCTS</a>
              <a href="#" className="hover:underline">NEW IN</a>
              <a href="#" className="hover:underline">FOOTWEAR</a>
              <a href="#" className="hover:underline">SALE</a>
            </nav>

            <div className="flex items-center space-x-4">
              <Search className="w-5 h-5 cursor-pointer hidden md:block" />

              {/* Favorites Navigation */}
              <button className="relative" onClick={() => navigate("/favorites")}>
                <Heart className="w-5 h-5" />
                {favorites.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>

              {/* Cart Navigation */}
              <button className="relative" onClick={() => navigate("/cart")}>
                <ShoppingCart className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>

              <button
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="lg:hidden mt-4 pb-4 space-y-3 text-sm border-t pt-4">
              <a href="#" className="block">ALL PRODUCTS</a>
              <a href="#" className="block">NEW IN</a>
              <a href="#" className="block">FOOTWEAR</a>
              <a href="#" className="block">SALE</a>
            </nav>
          )}
        </div>
      </header>

      {/* Main Shop Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
          {/* ... (Existing category banners, breadcrumbs, filters, and product grid code) ... */}

          {/* Products Grid */}
          <div className="flex-1">
            <p className="text-sm text-gray-600 mb-4">
              ({sortedProducts.length} products)
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedProducts.map((product) => (
                <div key={product.id} className="group cursor-pointer">
                  <div className="relative bg-gray-100 aspect-square mb-3 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(product.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition z-10"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.includes(product.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>

                    <div
                      className="
                        absolute inset-x-0 bottom-0
                        bg-white bg-opacity-80
                        flex items-center justify-center
                        py-3
                        transition-all duration-300
                        translate-y-0
                        md:translate-y-full
                        md:group-hover:translate-y-0
                      "
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="
                          px-6 py-2
                          bg-black
                          text-white
                          font-medium
                          rounded-full
                          hover:bg-gray-700
                          transition
                        "
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-sm mb-1 line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold">
                        ₹{product.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* ... (rest of the shop page content) ... */}
          </div>
      </div>
      
      {/* Footer */}
      <footer className="bg-black text-white py-12 mt-16">
          {/* ... (Footer content) ... */}
      </footer>
    </div>
  );
};

export default ShoeStore;