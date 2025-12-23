import React from 'react'
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

const DashboardNavbar = () => {
   const { user, logout } = useAuthStore();
   const navigate = useNavigate();
  return (
    <div className="bg-linear-to-r from-gray-800 to-gray-900 shadow-xl px-8 py-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="bg-blue-500 w-8 h-8 rounded-lg"></div>
        <h1 className="text-xl font-bold text-white">Micro eCommerce</h1>
      </div>
      <div className="flex gap-6 items-center">
        <span className="text-sm text-gray-300 bg-gray-700 px-3 py-1 rounded-full">
          {user?.name || "User"}
        </span>
        <button
          onClick={() => {
            navigate("/dashboard");
          }}
          className="text-sm text-white hover:text-blue-300 hover:underline transition-colors duration-200"
        >
          Dashboard
        </button>
        <button
          onClick={() => {
            localStorage.removeItem("token"); 
            navigate("/", { replace: true });
          }}
          className="text-sm bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 shadow hover:shadow-md"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default DashboardNavbar