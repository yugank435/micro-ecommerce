import useCartStore from "../store/useCartStore";
import useAuthStore from "../store/useAuthStore"
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const showPopup = (message, durationMs = 1500, onDone) => {
  const popup = document.createElement("div");
  popup.textContent = message;
  popup.className =
    "fixed top-6 left-1/2 -translate-x-1/2 bg-linear-to-r from-green-500 to-emerald-600 text-white text-lg font-medium px-6 py-3 rounded-xl shadow-lg opacity-0 transition-all duration-300 z-50 animate-bounce";

  document.body.appendChild(popup);

  requestAnimationFrame(() => {
    popup.classList.remove("opacity-0");
    popup.classList.add("opacity-100");
  });

  const fadeOutMs = 300;

  setTimeout(() => {
    popup.classList.remove("opacity-100");
    popup.classList.add("opacity-0");

    setTimeout(() => {
      popup.remove();
      onDone?.();
    }, fadeOutMs);
  }, durationMs);
};

const Checkout = () => {
  const {
    cartItems,
    updateQuantity,
    resetCart,
  } = useCartStore();

  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const items = Object.values(cartItems);

  const handleCheckout = async () => {
    const orderPayload = items.map((item) => ({
      productName: item.name,
      quantity: item.quantity,
      price : item.price
    }));

    try {
      const res = await fetch(`${API_BASE_URL}/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ products: orderPayload }),
      });

      if (!res.ok) {
        throw new Error("Order creation failed");
      }

      showPopup("Order created successfully", 1500, () => {
        resetCart();
        navigate("/products", { replace: true });
      });
    } catch (err) {
      showPopup("Failed to create order", 1500);
      console.error(err);
    }
  };


  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
        <DashboardNavbar/>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h3>
            <p className="text-gray-600 mb-6">Add some items to your cart before checking out</p>
            <button
              onClick={() => navigate("/products")}
              className="px-6 py-3 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
    <DashboardNavbar/>
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Checkout</h2>
          <p className="text-gray-600 mb-8">Review your order and complete purchase</p>

          <div className="mb-8">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b border-gray-200 py-4 hover:bg-gray-50 px-4 rounded-lg transition-colors duration-200"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-800 text-lg">{item.name}</p>
                  <p className="text-gray-500">₹{item.price} each</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-700 font-medium">Quantity:</span>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQuantity(item.id, Number(e.target.value))
                      }
                      className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-800">
                      ₹{item.price * item.quantity}
                    </p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} × ₹{item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-gray-800">
                  {items.reduce((sum, item) => sum + item.quantity, 0)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-600">Total Amount</p>
                <p className="text-3xl font-bold text-gray-800">
                  ₹{items.reduce((sum, item) => sum + (item.price * item.quantity), 0)}
                </p>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-linear-to-r from-green-500 to-emerald-600 text-white font-medium py-4 rounded-lg text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Complete Order
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Checkout;