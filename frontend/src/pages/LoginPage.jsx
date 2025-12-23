import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import useUserStore from "../store/useUserStore";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const LoginPage = () => {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  // Already logged in popup
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    function showPopup(message, durationMs = 1500) {
      const popup = document.createElement("div");
      popup.textContent = message;
      popup.className =
        "fixed top-6 left-1/2 -translate-x-1/2 bg-linear-to-r from-green-500 to-emerald-600 text-white text-lg font-medium px-6 py-3 rounded-xl shadow-lg opacity-0 transition-all duration-300 z-50 animate-bounce";

      document.body.appendChild(popup);

      requestAnimationFrame(() => {
        popup.classList.remove("opacity-0");
        popup.classList.add("opacity-100");
      });

      const stay = durationMs;
      const fadeOutMs = 300;
      const total = stay + fadeOutMs;

      const timeout = setTimeout(() => {
        popup.classList.remove("opacity-100");
        popup.classList.add("opacity-0");

        setTimeout(() => {
          popup.remove();
          navigate("/dashboard", { replace: true });
        }, fadeOutMs);
      }, stay);

      return () => {
        clearTimeout(timeout);
        try {
          popup.remove();
        } catch {}
      };
    }

    const cleanup = showPopup("Already logged in", 1500);
    return cleanup;
  }, [navigate]);

  const {
    username,
    email,
    password,
    updateField,
    resetUser,
  } = useUserStore();

  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const endpoint = isSignUp ? "user/signup" : "user/signin";
    const body = isSignUp
      ? { name: username, email, password }
      : { email, password };

    try {
      const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        login(data.token, data.user || { email });
        resetUser();
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Micro eCommerce</h1>
          <p className="text-gray-600">Welcome back! Please sign in to continue.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => updateField("username", e.target.value)}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              />
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => updateField("email", e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="text"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => updateField("password", e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-linear-to-r from-blue-500 to-blue-600 text-white font-medium py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            {isSignUp ? "Create Account" : "Sign In"}
          </button>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              {isSignUp ? "Already have an account?" : "New user?"}{" "}
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-blue-600 font-medium hover:text-blue-800 hover:underline transition-colors duration-200"
              >
                {isSignUp ? "Sign In" : "Create Account"}
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;