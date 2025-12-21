import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";

// Utility function to group identical cart items
const getGroupedCart = (cart) => {
  return cart.reduce((acc, item) => {
    const existing = acc.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({ ...item, quantity: 1 });
    }
    return acc;
  }, []);
};

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  const groupedCart = getGroupedCart(cart);

  const updateCartQuantity = (itemToUpdate, newQuantity) => {
    const currentCount = cart.filter(
      (item) => item.id === itemToUpdate.id
    ).length;

    if (newQuantity > currentCount) {
      setCart((prev) => [...prev, itemToUpdate]);
    } else if (newQuantity < currentCount) {
      const indexToRemove = cart.findIndex(
        (item) => item.id === itemToUpdate.id
      );
      if (indexToRemove !== -1) {
        setCart((prev) => {
          const copy = [...prev];
          copy.splice(indexToRemove, 1);
          return copy;
        });
      }
    }
  };

  const removeItemCompletely = (itemId) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  // ✅ WHATSAPP ORDER HANDLER (NO IMAGE)
  const handlePlaceOrder = () => {
    const phoneNumber = "917999714038"; // your WhatsApp number

    let message = "🛒 *New Order*\n\n";

    groupedCart.forEach((item, index) => {
      message += `${index + 1}. ${item.name}\n`;
      message += `Qty: ${item.quantity}\n`;
      message += `Price: ₹${item.price * item.quantity}\n\n`;
    });

    message += "----------------------\n";
    message += `*Total Amount: ₹${getCartTotal()}*\n\n`;
    message += "Please confirm availability 🙏";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={() => navigate("/")}
            className="text-sm text-gray-700 hover:text-black hover:underline"
          >
            ← Continue Shopping
          </button>
          <h1 className="text-2xl font-extrabold">Shopping Cart</h1>
          <div className="w-32" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl shadow border">
            <ShoppingCart className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-3xl font-bold mb-2">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't made your choice yet.
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 bg-black text-white rounded-lg"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1 space-y-4">
              <h2 className="text-xl font-bold text-gray-700">
                My Items ({cart.length})
              </h2>

              {groupedCart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-xl shadow flex gap-5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      Color: {item.color}
                    </p>

                    <div className="flex items-center mt-3 border rounded w-max">
                      <button
                        onClick={() =>
                          updateCartQuantity(item, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        className="p-2"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-3">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateCartQuantity(item, item.quantity + 1)
                        }
                        className="p-2"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <p className="text-xl font-bold">
                      ₹{item.price * item.quantity}
                    </p>
                    <button
                      onClick={() => removeItemCompletely(item.id)}
                      className="text-red-500 flex items-center gap-1 text-sm"
                    >
                      <Trash2 size={16} /> REMOVE
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:w-96">
              <div className="bg-white p-6 rounded-xl shadow sticky top-24">
                <h2 className="text-xl font-bold mb-4 border-b pb-2">
                  Price Details
                </h2>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span>Total</span>
                    <span>₹{getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total Amount</span>
                    <span>₹{getCartTotal()}</span>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-green-500 text-white py-4 rounded-lg font-bold hover:bg-orange-600"
                >
                  PLACE ORDER ON WHATSAPP
                </button>

                <button
                  onClick={() => navigate("/")}
                  className="w-full border border-black py-3 mt-3 rounded-lg"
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
