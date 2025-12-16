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
    <div className="min-h-screen bg-gray-100">
      <DashboardNavbar />

      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">My Orders</h2>

        {orders.length === 0 && !loading && (
          <p className="text-gray-500">No orders found.</p>
        )}

        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>

        {hasMore && (
          <button
            onClick={fetchOrders}
            disabled={loading}
            className="mt-6 px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Order;
