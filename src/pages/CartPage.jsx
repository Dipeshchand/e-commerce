// // import React from "react";
// // import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

// // // Utility function to group identical cart items
// // const getGroupedCart = (cart) => {
// //   return cart.reduce((acc, item) => {
// //     const existing = acc.find(i => i.id === item.id);
// //     if (existing) {
// //       existing.quantity += 1;
// //     } else {
// //       acc.push({ ...item, quantity: 1 });
// //     }
// //     return acc;
// //   }, []);
// // };

// // const CartPage = ({ cart, setCart, onBack }) => {
  
// //   const getCartTotal = () => {
// //     // Note: We use the raw cart array to calculate the total accurately (price * 1 for each item)
// //     return cart.reduce((sum, item) => sum + item.price, 0);
// //   };

// //   const groupedCart = getGroupedCart(cart);

// //   // Function to handle quantity updates (adding or removing a single instance)
// //   const updateCartQuantity = (itemToUpdate, newQuantity) => {
    
// //     // Find how many instances of this item are currently in the raw cart array
// //     const currentCount = cart.filter(item => item.id === itemToUpdate.id).length;

// //     if (newQuantity > currentCount) {
// //       // Add one item (increase quantity)
// //       setCart(prevCart => [...prevCart, itemToUpdate]);
// //     } else if (newQuantity < currentCount) {
// //       // Remove one item (decrease quantity)
// //       const indexToRemove = cart.findIndex(item => item.id === itemToUpdate.id);
// //       if (indexToRemove !== -1) {
// //         setCart(prevCart => {
// //           const newCart = [...prevCart];
// //           newCart.splice(indexToRemove, 1);
// //           return newCart;
// //         });
// //       }
// //     }
// //   };
  
// //   const removeItemCompletely = (itemId) => {
// //     setCart(prevCart => prevCart.filter(item => item.id !== itemId));
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50">
// //       {/* Header */}
// //       <div className="bg-white border-b sticky top-0 z-10">
// //         <div className="max-w-7xl mx-auto px-4 py-4">
// //           <div className="flex items-center justify-between">
// //             <button
// //               onClick={onBack}
// //               className="text-sm text-gray-700 hover:text-black hover:underline transition"
// //             >
// //               ← Continue Shopping
// //             </button>
// //             <h1 className="text-2xl font-extrabold text-black">Shopping Cart</h1>
// //             <div className="w-32"></div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="max-w-7xl mx-auto px-4 py-8">
// //         {cart.length === 0 ? (
// //           <div className="text-center py-20 bg-white rounded-xl shadow-lg border border-gray-100">
// //             <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
// //             <h2 className="text-3xl font-bold mb-2 text-gray-800">Your Cart is Empty</h2>
// //             <p className="text-gray-600 mb-6">Looks like you haven't made your choice yet.</p>
// //             <button
// //               onClick={onBack}
// //               className="px-8 py-3 bg-black text-white rounded-lg font-medium tracking-wide hover:bg-gray-800 transition shadow-md"
// //             >
// //               Start Shopping
// //             </button>
// //           </div>
// //         ) : (
// //           <div className="flex flex-col lg:flex-row gap-8">
// //             {/* Cart Items */}
// //             <div className="flex-1">
// //               <h2 className="text-xl font-bold mb-4 text-gray-700">
// //                 My Items ({cart.length})
// //               </h2>
              
// //               <div className="space-y-4">
// //                 {groupedCart.map((item) => (
// //                   <div
// //                     key={item.id}
// //                     className="bg-white rounded-xl p-5 flex gap-5 shadow-lg border border-gray-100"
// //                   >
// //                     <img
// //                       src={item.image}
// //                       alt={item.name}
// //                       className="w-28 h-28 object-cover rounded-lg flex-shrink-0"
// //                     />
                    
// //                     <div className="flex-1">
// //                       <h3 className="font-semibold text-lg mb-1 line-clamp-2">{item.name}</h3>
// //                       <p className="text-sm text-gray-500 mb-2">Color: {item.color}</p>
                      
// //                       {/* Quantity Selector */}
// //                       <div className="flex items-center gap-2 border border-gray-300 rounded-md w-max mt-3">
// //                         <button
// //                           onClick={() => updateCartQuantity(item, item.quantity - 1)}
// //                           className="p-2 hover:bg-gray-100 rounded-l-md transition disabled:opacity-50"
// //                           disabled={item.quantity <= 1}
// //                         >
// //                           <Minus className="w-4 h-4 text-gray-600" />
// //                         </button>
// //                         <span className="w-6 text-center font-medium text-gray-700">
// //                           {item.quantity}
// //                         </span>
// //                         <button
// //                           onClick={() => updateCartQuantity(item, item.quantity + 1)}
// //                           className="p-2 hover:bg-gray-100 rounded-r-md transition"
// //                         >
// //                           <Plus className="w-4 h-4 text-gray-600" />
// //                         </button>
// //                       </div>
// //                     </div>

// //                     <div className="flex flex-col items-end justify-between">
// //                       <p className="font-extrabold text-xl text-black">
// //                         ₹{item.price * item.quantity}
// //                       </p>
// //                       <p className="text-sm text-gray-500">
// //                         (₹{item.price} each)
// //                       </p>
                      
// //                       <button
// //                         onClick={() => removeItemCompletely(item.id)}
// //                         className="text-red-500 hover:text-red-700 mt-4 flex items-center gap-1 text-sm font-medium transition"
// //                       >
// //                         <Trash2 className="w-4 h-4" /> REMOVE
// //                       </button>
// //                     </div>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* Order Summary */}
// //             <div className="lg:w-96 flex-shrink-0">
// //               <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 sticky top-24">
// //                 <h2 className="text-xl font-bold mb-4 border-b pb-3">Price Details ({cart.length} Items)</h2>
                
// //                 <div className="space-y-3 mb-4">
// //                   <div className="flex justify-between">
// //                     <span className="text-gray-600">Total MRP</span>
// //                     <span className="font-medium">₹{getCartTotal()}</span>
// //                   </div>
// //                   <div className="flex justify-between">
// //                     <span className="text-gray-600">Discount</span>
// //                     <span className="text-green-600 font-medium">- ₹0</span> 
// //                   </div>
// //                   <div className="flex justify-between">
// //                     <span className="text-gray-600">Delivery Charges</span>
// //                     <span className="text-green-600 font-medium">FREE</span>
// //                   </div>
                  
// //                   <div className="border-t border-dashed border-gray-300 pt-4 flex justify-between font-extrabold text-2xl text-black">
// //                     <span>Total Amount</span>
// //                     <span>₹{getCartTotal()}</span>
// //                   </div>
// //                 </div>

// //                 <p className="text-green-600 text-sm font-medium mb-4">
// //                   You are saving ₹0 on this order!
// //                 </p>

// //                 <button className="w-full bg-orange-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition shadow-lg">
// //                   PLACE ORDER
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default CartPage;

// import React from "react";
// import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

// // Utility function to group identical cart items
// const getGroupedCart = (cart) => {
//   return cart.reduce((acc, item) => {
//     const existing = acc.find(i => i.id === item.id);
//     if (existing) {
//       existing.quantity += 1;
//     } else {
//       // Ensure the item object doesn't carry mutable state from the accumulator
//       acc.push({ ...item, quantity: 1 }); 
//     }
//     return acc;
//   }, []);
// };

// const CartPage = ({ cart, setCart, onBack }) => {
  
//   // NOTE: Assuming 'onBack' is passed as a function (e.g., navigate("/")) from the parent component (App.jsx)

//   const getCartTotal = () => {
//     return cart.reduce((sum, item) => sum + item.price, 0);
//   };

//   const groupedCart = getGroupedCart(cart);

//   // Function to handle quantity updates (adding or removing a single instance)
//   const updateCartQuantity = (itemToUpdate, newQuantity) => {
//     const currentCount = cart.filter(item => item.id === itemToUpdate.id).length;

//     if (newQuantity > currentCount) {
//       // Add one item (increase quantity)
//       setCart(prevCart => [...prevCart, itemToUpdate]);
//     } else if (newQuantity < currentCount) {
//       // Remove one item (decrease quantity)
//       const indexToRemove = cart.findIndex(item => item.id === itemToUpdate.id);
//       if (indexToRemove !== -1) {
//         setCart(prevCart => {
//           const newCart = [...prevCart];
//           newCart.splice(indexToRemove, 1);
//           return newCart;
//         });
//       }
//     }
//     // No explicit action needed if newQuantity === currentCount
//   };
  
//   const removeItemCompletely = (itemId) => {
//     // Filter out all instances of the item with the given ID
//     setCart(prevCart => prevCart.filter(item => item.id !== itemId));
//   };
  
//   // Check after state update: If cart is empty, navigate back to the shop
//   // This must be done inside a useEffect or after a state update, 
//   // but for simplicity in this functional component, we will rely on the render path.
//   // The 'removeItemCompletely' function *might* cause the cart to empty, 
//   // but the component will re-render and hit the empty state check below.
  
//   /*
//   The Header Consistency Challenge:
//   Since the full header (with cart/fav counts and shop links) is complex and defined in ShoeStore, 
//   it's best to manage the header structure in a layout component wrapping App.jsx, 
//   or move the Header component out of ShoeStore. 
//   For this file, we can create a simplified consistent Header pattern, 
//   or rely on the `onBack` prop for navigation.
//   */

//   return (
//     <div className="min-h-screen bg-gray-50">
      
//       {/* This is a minimal header for the Cart Page. 
//         If you want the SAME header as ShoeStore, you must move that Header into a separate component
//         and render it in both ShoeStore and CartPage, passing the necessary props (cart, favorites, navigate).
//       */}
//       <div className="bg-white border-b sticky top-0 z-10">
//         <div className="max-w-7xl mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             <button
//               onClick={onBack} // Uses the prop passed from App.jsx (should be navigate("/"))
//               className="text-sm text-gray-700 hover:text-black hover:underline transition"
//             >
//               ← Continue Shopping
//             </button>
//             <h1 className="text-2xl font-extrabold text-black">Shopping Cart</h1>
//             {/* Keeping the space for visual balance */}
//             <div className="w-32"></div> 
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {cart.length === 0 ? (
//           <div className="text-center py-20 bg-white rounded-xl shadow-lg border border-gray-100">
//             <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
//             <h2 className="text-3xl font-bold mb-2 text-gray-800">Your Cart is Empty</h2>
//             <p className="text-gray-600 mb-6">Looks like you haven't made your choice yet.</p>
//             <button
//               onClick={onBack} // *** FIX: Directs to the Shop Page via the passed 'onBack' prop ***
//               className="px-8 py-3 bg-black text-white rounded-lg font-medium tracking-wide hover:bg-gray-800 transition shadow-md"
//             >
//               Start Shopping
//             </button>
//           </div>
//         ) : (
//           <div className="flex flex-col lg:flex-row gap-8">
//             {/* Cart Items */}
//             <div className="flex-1">
//               <h2 className="text-xl font-bold mb-4 text-gray-700">
//                 My Items ({cart.length})
//               </h2>
              
//               <div className="space-y-4">
//                 {groupedCart.map((item) => (
//                   <div
//                     key={item.id}
//                     className="bg-white rounded-xl p-5 flex gap-5 shadow-lg border border-gray-100"
//                   >
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="w-28 h-28 object-cover rounded-lg flex-shrink-0"
//                     />
                    
//                     <div className="flex-1">
//                       <h3 className="font-semibold text-lg mb-1 line-clamp-2">{item.name}</h3>
//                       <p className="text-sm text-gray-500 mb-2">Color: {item.color}</p>
                      
//                       {/* Quantity Selector */}
//                       <div className="flex items-center gap-2 border border-gray-300 rounded-md w-max mt-3">
//                         <button
//                           onClick={() => updateCartQuantity(item, item.quantity - 1)}
//                           className="p-2 hover:bg-gray-100 rounded-l-md transition disabled:opacity-50"
//                           disabled={item.quantity <= 1}
//                         >
//                           <Minus className="w-4 h-4 text-gray-600" />
//                         </button>
//                         <span className="w-6 text-center font-medium text-gray-700">
//                           {item.quantity}
//                         </span>
//                         <button
//                           onClick={() => updateCartQuantity(item, item.quantity + 1)}
//                           className="p-2 hover:bg-gray-100 rounded-r-md transition"
//                         >
//                           <Plus className="w-4 h-4 text-gray-600" />
//                         </button>
//                       </div>
//                     </div>

//                     <div className="flex flex-col items-end justify-between">
//                       <p className="font-extrabold text-xl text-black">
//                         ₹{item.price * item.quantity}
//                       </p>
//                       <p className="text-sm text-gray-500">
//                         (₹{item.price} each)
//                       </p>
                      
//                       <button
//                         onClick={() => removeItemCompletely(item.id)}
//                         className="text-red-500 hover:text-red-700 mt-4 flex items-center gap-1 text-sm font-medium transition"
//                       >
//                         <Trash2 className="w-4 h-4" /> REMOVE
//                       </button>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Order Summary */}
//             <div className="lg:w-96 flex-shrink-0">
//               <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 sticky top-24">
//                 <h2 className="text-xl font-bold mb-4 border-b pb-3">Price Details ({cart.length} Items)</h2>
                
//                 <div className="space-y-3 mb-4">
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Total MRP</span>
//                     <span className="font-medium">₹{getCartTotal()}</span>
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Discount</span>
//                     <span className="text-green-600 font-medium">- ₹0</span> 
//                   </div>
//                   <div className="flex justify-between">
//                     <span className="text-gray-600">Delivery Charges</span>
//                     <span className="text-green-600 font-medium">FREE</span>
//                   </div>
                  
//                   <div className="border-t border-dashed border-gray-300 pt-4 flex justify-between font-extrabold text-2xl text-black">
//                     <span>Total Amount</span>
//                     <span>₹{getCartTotal()}</span>
//                   </div>
//                 </div>

//                 <p className="text-green-600 text-sm font-medium mb-4">
//                   You are saving ₹0 on this order!
//                 </p>

//                 <button className="w-full bg-orange-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition shadow-lg">
//                   PLACE ORDER
//                 </button>
                
//                 <button
//                    onClick={onBack} // Uses the prop passed from App.jsx (should be navigate("/"))
//                    className="w-full border border-black py-3 mt-3 rounded-lg hover:bg-gray-50"
//                  >
//                    Continue Shopping
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CartPage;

import React from "react";
import { useNavigate } from "react-router-dom"; // 1. IMPORT useNavigate
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

// Utility function to group identical cart items
const getGroupedCart = (cart) => {
  return cart.reduce((acc, item) => {
    const existing = acc.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      // Ensure the item object doesn't carry mutable state from the accumulator
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);
};

// 2. REMOVE 'onBack' from props since we use React Router
const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate(); // 3. INITIALIZE useNavigate

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  const groupedCart = getGroupedCart(cart);

  // Function to handle quantity updates (adding or removing a single instance)
  const updateCartQuantity = (itemToUpdate, newQuantity) => {
    const currentCount = cart.filter(item => item.id === itemToUpdate.id).length;

    if (newQuantity > currentCount) {
      // Add one item (increase quantity)
      setCart(prevCart => [...prevCart, itemToUpdate]);
    } else if (newQuantity < currentCount) {
      // Remove one item (decrease quantity)
      const indexToRemove = cart.findIndex(item => item.id === itemToUpdate.id);
      if (indexToRemove !== -1) {
        setCart(prevCart => {
          const newCart = [...prevCart];
          newCart.splice(indexToRemove, 1);
          return newCart;
        });
      }
    }
  };

  const removeItemCompletely = (itemId) => {
    // Filter out all instances of the item with the given ID
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* This header is duplicated, but here is the navigation fix: */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")} // 4. FIX: Use navigate('/')
              className="text-sm text-gray-700 hover:text-black hover:underline transition"
            >
              ← Continue Shopping
            </button>
            <h1 className="text-2xl font-extrabold text-black">Shopping Cart</h1>
            <div className="w-32"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow-lg border border-gray-100">
            <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-3xl font-bold mb-2 text-gray-800">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't made your choice yet.</p>
            <button
              onClick={() => navigate("/")} // 5. FIX: Use navigate('/') here too
              className="px-8 py-3 bg-black text-white rounded-lg font-medium tracking-wide hover:bg-gray-800 transition shadow-md"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1">
              <h2 className="text-xl font-bold mb-4 text-gray-700">
                My Items ({cart.length})
              </h2>

              <div className="space-y-4">
                {groupedCart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-5 flex gap-5 shadow-lg border border-gray-100"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-28 h-28 object-cover rounded-lg flex-shrink-0"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1 line-clamp-2">{item.name}</h3>
                      <p className="text-sm text-gray-500 mb-2">Color: {item.color}</p>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 border border-gray-300 rounded-md w-max mt-3">
                        <button
                          onClick={() => updateCartQuantity(item, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 rounded-l-md transition disabled:opacity-50"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4 text-gray-600" />
                        </button>
                        <span className="w-6 text-center font-medium text-gray-700">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 rounded-r-md transition"
                        >
                          <Plus className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <p className="font-extrabold text-xl text-black">
                        ₹{item.price * item.quantity}
                      </p>
                      <p className="text-sm text-gray-500">
                        (₹{item.price} each)
                      </p>

                      <button
                        onClick={() => removeItemCompletely(item.id)}
                        className="text-red-500 hover:text-red-700 mt-4 flex items-center gap-1 text-sm font-medium transition"
                      >
                        <Trash2 className="w-4 h-4" /> REMOVE
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 sticky top-24">
                <h2 className="text-xl font-bold mb-4 border-b pb-3">Price Details ({cart.length} Items)</h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total MRP</span>
                    <span className="font-medium">₹{getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount</span>
                    <span className="text-green-600 font-medium">- ₹0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Charges</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>

                  <div className="border-t border-dashed border-gray-300 pt-4 flex justify-between font-extrabold text-2xl text-black">
                    <span>Total Amount</span>
                    <span>₹{getCartTotal()}</span>
                  </div>
                </div>

                <p className="text-green-600 text-sm font-medium mb-4">
                  You are saving ₹0 on this order!
                </p>

                <button className="w-full bg-orange-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition shadow-lg">
                  PLACE ORDER
                </button>

                <button
                   onClick={() => navigate("/")} // 6. FIX: Use navigate('/')
                   className="w-full border border-black py-3 mt-3 rounded-lg hover:bg-gray-50"
                 >
                   Continue Shopping
                 </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;