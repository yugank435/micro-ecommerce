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
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <DashboardNavbar/>

      {/* Dashboard Content */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Profile"
          value={username}
          actionText="Edit Profile"
          onAction={() => navigate("/profile")}
        />

        <DashboardCard
          title="Check Orders"
          value={""}
          actionText="View Orders"
          onAction={() => navigate("/orders")}
        />

        <DashboardCard
          title="Quick Action"
          value="Create New Order"
          actionText="Create Order"
          onAction={() => navigate("/products")}
        />
      </div>
    </div>
  );
};

export default Dashboard;
