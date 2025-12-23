import { useEffect, useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import OrderCard from "../components/OrderCard";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `${API_BASE_URL}/order?page=${page}&limit=5`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) throw new Error("Failed to fetch orders");

      setOrders((prev) => [...prev, ...data.orders]);
      setHasMore(data.hasMore);
      setPage((prev) => prev + 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <DashboardNavbar />

      <div className="max-w-4xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">My Orders</h2>
          <p className="text-gray-600">View and manage your order history</p>
        </div>

        {orders.length === 0 && !loading && (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <p className="text-gray-500 text-lg">No orders found.</p>
            <p className="text-gray-400 mt-2">Start shopping to see your orders here!</p>
          </div>
        )}

        <div className="space-y-6">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} 
            onCancelSuccess={(updatedOrder) => {
              setOrders((prev) =>
                prev.map((o) =>
                o._id === updatedOrder._id ? updatedOrder : o
              )
            );
          }}/>
          ))}
        </div>

        {hasMore && (
          <div className="mt-8 text-center">
            <button
              onClick={fetchOrders}
              disabled={loading}
              className="px-8 py-3 bg-linear-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
            >
              {loading ? "Loading..." : "Load More Orders"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Order;