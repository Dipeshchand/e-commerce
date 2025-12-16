// import React, { useState } from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import ShoeStore from "./pages/ShoeStore";
// import CartPage from "./pages/CartPage";
// import FavoritesPage from "./pages/FavoritesPage";

// const App = () => {
//   // Global State is managed here (State Lifting)
//   const [cart, setCart] = useState([]);
//   const [favorites, setFavorites] = useState([]);
  
//   // NOTE: You'll need the PRODUCTS array here or import it from a utility file
//   // For simplicity, let's keep the product data in ShoeStore for now.

//   // We define the product update functions here and pass them down
//   const addToCart = (product) => {
//     setCart((prevCart) => [...prevCart, product]);
//   };

//   const toggleFavorite = (productId) => {
//     setFavorites((prev) =>
//       prev.includes(productId)
//         ? prev.filter((id) => id !== productId)
//         : [...prev, productId]
//     );
//   };

//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <ShoeStore
//               // Pass state and setters for shop logic
//               cart={cart}
//               favorites={favorites}
//               // Pass the functions to update state
//               addToCart={addToCart}
//               toggleFavorite={toggleFavorite}
//             />
//           }
//         />
//         <Route
//           path="/cart"
//           element={
//             <CartPage 
//               cart={cart} 
//               setCart={setCart} // CartPage needs setter to manage quantity/removal
//             />
//           }
//         />
//         <Route
//           path="/favorites"
//           element={
//             <FavoritesPage 
//               favorites={favorites} 
//               toggleFavorite={toggleFavorite} // FavoritesPage needs setter to remove item
//               addToCart={addToCart} // FavoritesPage needs setter to move item to cart
//             />
//           }
//         />
//       </Routes>
//     </BrowserRouter>
//   );
// };

// export default App;


// File: App.jsx

import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ShoeStore from "./pages/ShoeStore";
import CartPage from "./pages/CartPage";
import FavoritesPage from "./pages/FavoritesPage";

// 1. Define the full PRODUCTS list here, or import it if you moved it.
// I'm using placeholder image paths as the actual image files need to be available.
const PRODUCTS = [
    { id: 1, name: "Classic White Sneakers", price: 3999, category: "sneakers", image: "/assets/whitesneakers.webp", color: "White" },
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


const App = () => {
    const [cart, setCart] = useState([]);
    const [favorites, setFavorites] = useState([]);
    
    const addToCart = (product) => {
        setCart((prevCart) => [...prevCart, product]);
    };

    const toggleFavorite = (productId) => {
        setFavorites((prev) =>
            prev.includes(productId)
                ? prev.filter((id) => id !== productId)
                : [...prev, productId]
        );
    };

    return (
        <BrowserRouter>
            {/* You would typically put your Header component here, outside the Routes */}
            <Routes>
                <Route
                    path="/"
                    element={
                        <ShoeStore
                            // Pass the full PRODUCTS list
                            products={PRODUCTS} 
                            cart={cart}
                            favorites={favorites}
                            addToCart={addToCart}
                            toggleFavorite={toggleFavorite}
                        />
                    }
                />
                <Route
                    path="/cart"
                    element={
                        <CartPage 
                            cart={cart} 
                            setCart={setCart} 
                        />
                    }
                />
                <Route
                    path="/favorites"
                    element={
                        <FavoritesPage 
                            // 2. PASS THE PRODUCTS LIST TO FAVORITESPAGE
                            products={PRODUCTS} 
                            favorites={favorites} 
                            toggleFavorite={toggleFavorite}
                            addToCart={addToCart}
                        />
                    }
                />
            </Routes>
        </BrowserRouter>
    );
};

export default App;