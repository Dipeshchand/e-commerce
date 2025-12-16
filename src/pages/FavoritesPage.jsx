import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, X, ShoppingCart } from "lucide-react"; 

// NOTE: Ensure 'products' prop is passed from App.jsx!

const FavoritesPage = ({ favorites, toggleFavorite, addToCart, products }) => {
  const navigate = useNavigate();
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* --- Header (kept minimal for clarity) --- */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")} 
              className="text-base font-semibold text-gray-700 hover:text-black hover:underline transition"
            >
              ← Continue Shopping
            </button>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              YOUR WISHLIST
            </h1>
            <div className="w-40"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {favoriteProducts.length === 0 ? (
          /* --- Empty State (remains the same) --- */
          <div className="text-center py-20 bg-white rounded-xl shadow-2xl border border-red-100 max-w-2xl mx-auto">
            <Heart className="w-20 h-20 mx-auto text-red-500 mb-6 opacity-80" fill="currentColor" />
            <h2 className="text-3xl font-extrabold mb-3 text-gray-800">
              Your Wishlist is Empty!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Looks like you need some retail therapy. Start adding items you love.
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-10 py-3 bg-black text-white text-lg font-bold rounded-lg tracking-wider hover:bg-gray-800 transition shadow-lg transform hover:scale-[1.03]"
            >
              Start Exploring Products
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-8 text-gray-800 border-b pb-2">
              My Favorites ({favoriteProducts.length} Items)
            </h2>

            {/* --- Product Grid with Perfected Button Spacing --- */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {favoriteProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="bg-white rounded-xl overflow-hidden shadow-xl border border-gray-100 transition duration-300 hover:shadow-2xl transform hover:-translate-y-1"
                >
                  <div className="relative aspect-square bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-opacity duration-300 hover:opacity-90"
                    />
                    
                    {/* Remove Button */}
                    <button
                      onClick={() => toggleFavorite(product.id)}
                      className="absolute top-3 right-3 p-2 bg-red-500 rounded-full shadow-lg border border-white text-white hover:bg-red-700 transition"
                      title="Remove from Wishlist"
                    >
                      <X className="w-4 h-4" /> 
                    </button>
                  </div>

                  {/* 1. Adjusted the padding and layout for perfect button fit */}
                  <div className="p-4 flex flex-col justify-between">
                    
                    {/* Product Details Area */}
                    <div className="mb-3"> 
                      <h3 className="font-extrabold text-base mb-1 line-clamp-2 text-gray-900">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500">{product.color} | {product.category}</p>
                    </div>
                    
                    {/* Price and Button Area */}
                    <div className="mt-auto"> 
                      <p className="font-extrabold text-xl text-black mb-3">₹{product.price}</p>
                      
                      {/* 2. Button with reduced vertical padding (py-2 instead of py-2.5) 
                             to ensure it fits easily without vertical overflow. */}
                      <button
                        onClick={() => {
                          addToCart(product);
                          toggleFavorite(product.id);
                        }}
                        className="
                          w-full 
                          bg-green-600 
                          text-white 
                          py-2 
                          rounded-lg 
                          hover:bg-green-700 
                          text-sm 
                          font-bold 
                          transition 
                          shadow-md 
                          flex 
                          items-center 
                          justify-center 
                          gap-2
                        "
                      >
                        <ShoppingCart className="w-4 h-4" /> MOVE TO CART
                      </button>
                      
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;