import useCartStore from "../store/useCartStore";
import useAuthStore from "../store/useAuthStore"
import { useNavigate } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const showPopup = (message, durationMs = 1500, onDone) => {
  const popup = document.createElement("div");
  popup.textContent = message;
  popup.className =
    "fixed top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white text-lg font-medium px-5 py-2 rounded-xl shadow-lg opacity-0 transition-opacity duration-300 z-50";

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
        useNavigate("/products", { replace: true });
      });
    } catch (err) {
      showPopup("Failed to create order", 1500);
      console.error(err);
    }
  };


  if (items.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        Your cart is empty
      </div>
    );
  }

  return (
    <>
    <DashboardNavbar/>
    <div className="p-6 max-w-3xl mx-auto">
      
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>

      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-3"
        >
          <div>
            <p className="font-medium">{item.name}</p>
            <p className="text-sm text-gray-500">₹{item.price}</p>
          </div>

          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(item.id, Number(e.target.value))
            }
            className="w-20 border rounded px-2 py-1"
          />
        </div>
      ))}

      <button
        onClick={handleCheckout}
        className="mt-6 w-full bg-green-600 text-white py-2 rounded"
      >
        Checkout
      </button>
    </div>
    </>
  );
};

export default Checkout;

