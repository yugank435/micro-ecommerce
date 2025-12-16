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
        "fixed top-6 left-1/2 -translate-x-1/2 bg-green-500 text-white text-lg font-medium px-5 py-2 rounded-xl shadow-lg opacity-0 transition-opacity duration-300 z-50";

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
        await fetchUser();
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
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white p-6 rounded-lg shadow"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">
          {isSignUp ? "Create Account" : "Sign In"}
        </h2>

        {isSignUp && (
          <div className="mb-3">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => updateField("username", e.target.value)}
              required
              className="w-full border rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        )}

        <div className="mb-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => updateField("email", e.target.value)}
            required
            className="w-full border rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => updateField("password", e.target.value)}
            required
            className="w-full border rounded px-3 py-2 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {isSignUp ? "Create Account" : "Sign In"}
        </button>

        <p className="text-sm text-center mt-4">
          {isSignUp ? "Already have an account?" : "New user?"}{" "}
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-blue-600 hover:underline"
          >
            {isSignUp ? "Sign In" : "Create Account"}
          </button>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
