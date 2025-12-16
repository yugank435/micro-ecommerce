import { Routes, Route, BrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Order from "./pages/Order";
import Products from "./pages/Products";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/products" element={<Products />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </BrowserRouter>
  );
}


function showPopup(message, redirect = false) {
  const popup = document.createElement("div");
  popup.textContent = message;
  popup.className =
    "fixed top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white text-lg font-medium px-5 py-2 rounded-xl shadow-lg opacity-0 transition-opacity duration-300 z-50";

  document.body.appendChild(popup);

  requestAnimationFrame(() => {
    popup.classList.remove("opacity-0");
    popup.classList.add("opacity-100");
  });

  setTimeout(() => {
    popup.classList.remove("opacity-100");
    popup.classList.add("opacity-0");

    setTimeout(() => {
      popup.remove();
      window.location.href = "/dashboard";
    }, 300);
  }, 1000);
}
