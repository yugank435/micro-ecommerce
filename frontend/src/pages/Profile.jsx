import { useState } from "react";
import useUserStore from "../store/useUserStore";
import DashboardNavbar from "../components/DashboardNavbar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';


const Profile = () => {
  const { username, email, mongoUserId, address, updateField } = useUserStore();
  const [localAddress, setLocalAddress] = useState(address);

  const handleSave = () => {
    updateField("address", localAddress);
    alert("Address updated");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <DashboardNavbar />

      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">My Profile</h2>
          <p className="text-gray-600 mb-8">Manage your account information</p>

          {/* Username */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              disabled
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 focus:outline-none"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-50 text-gray-700 focus:outline-none"
            />
          </div>

          {/* Editable Address */}
          <div className="mb-8">
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Shipping Address
            </label>
            <textarea
              rows={4}
              value={localAddress}
              onChange={(e) => setLocalAddress(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none"
              placeholder="Enter your complete shipping address"
            />
          </div>

          <button
            onClick={handleSave}
            className="w-full bg-linear-to-r from-blue-500 to-blue-600 text-white font-medium py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Save Address
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;