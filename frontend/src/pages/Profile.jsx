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
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />

      <div className="max-w-xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-6">My Profile</h2>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Username</label>
          <input
            type="text"
            value={username}
            disabled
            className="w-full border rounded px-3 py-2 bg-gray-100 text-gray-700"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Email</label>
          <input
            type="email"
            value={email}
            disabled
            className="w-full border rounded px-3 py-2 bg-gray-100 text-gray-700"
          />
        </div>

        {/* User ID */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">User ID</label>
          <input
            type="text"
            value={mongoUserId}
            disabled
            className="w-full border rounded px-3 py-2 bg-gray-100 text-gray-700"
          />
        </div>

        {/* Editable Address */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-1">Address</label>
          <textarea
            rows={3}
            value={localAddress}
            onChange={(e) => setLocalAddress(e.target.value)}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="Enter your address"
          />
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Address
        </button>
      </div>
    </div>
  );
};

export default Profile;
