import React from 'react'
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";

const DashboardNavbar = () => {
   const { user, logout } = useAuthStore();
   const navigate = useNavigate();
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between">
      <h1 className="text-lg font-semibold">Micro eCommerce</h1>
      <div className="flex gap-4 items-center">
        <span className="text-sm text-gray-600">{user?.name}</span>
        <button
          onClick={() => {
            localStorage.removeItem("token"); 
            navigate("/", { replace: true });
          }}
          className="text-sm text-red-500"
        >
          Logout
        </button>
        <button
          onClick={() => {
            navigate("/dashboard");
          }}
          className="text-sm text-blue-500 "
        >
          Dashboard
        </button>
      </div>
    </div>
  )
}

export default DashboardNavbar