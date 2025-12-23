import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/useAuthStore";
import DashboardCard from "../components/DashboardCard";
import DashboardNavbar from "../components/DashboardNavbar";
import useUserStore from "../store/useUserStore";
import { useEffect } from "react";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';


const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { username, fetchUser } = useUserStore();
  

  useEffect(() => {
    if(!localStorage.getItem("token"))
      navigate("/", { replace: true });

    if (!username && localStorage.getItem("token")) {
      fetchUser();
    }
  }, [username, fetchUser]);

  console.log(username);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      {/* Navbar */}
      <DashboardNavbar/>

      {/* Dashboard Content */}
      <div className="p-8 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Welcome back, {username}!</h1>
          <p className="text-gray-600">Manage your account, orders, and start shopping</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DashboardCard
            title="Your Profile"
            value={username}
            actionText="Edit Profile"
            onAction={() => navigate("/profile")}
          />

          <DashboardCard
            title="Order History"
            value="View Orders"
            actionText="See All Orders"
            onAction={() => navigate("/orders")}
          />

          <DashboardCard
            title="Quick Actions"
            value="Start Shopping"
            actionText="Create Order"
            onAction={() => navigate("/products")}
          />
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-xl font-medium text-gray-700 mb-2">Ready to get started?</h3>
            <p className="text-gray-500 mb-6">Create your first order or explore your profile</p>
            <button
              onClick={() => navigate("/products")}
              className="px-8 py-3 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;