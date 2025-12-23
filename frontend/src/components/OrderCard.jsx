import OrderInfo from "./OrderInfo";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const OrderCard = ({ order, onCancelSuccess }) => {
  
  const totalAmount = order.products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );
  const handleCancelOrder  = async () =>{
    const orderId = order._id;
    console.log("orderId ", orderId)
    try {
      const res = await fetch(
        `${API_BASE_URL}/order/${orderId}/cancel`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Failed to cancel order");
      }

      const updatedOrder = await res.json();

      onCancelSuccess(updatedOrder);

    } catch (err) {
      console.error(err);
      alert("Could not cancel order");
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-lg font-bold text-gray-800">Order #{order._id?.slice(-8)}</p>
          <p className="text-sm text-gray-500 mt-1">
            {new Date(order.orderCreatedAt).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {order.status !== "CANCELLED" &&
          <button 
            className="text-sm font-medium text-red-500 hover:text-red-700 hover:underline transition-colors duration-200 px-3 py-1 border border-red-200 rounded-lg hover:bg-red-50"
            onClick={handleCancelOrder}
          >
            Cancel Order
          </button>
          }
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              order.status === "CANCELLED"
                ? "bg-red-100 text-red-700 border border-red-200"
                : order.status === "PLACED"
                ? "bg-yellow-100 text-yellow-700 border border-yellow-200"
                : "bg-green-100 text-green-700 border border-green-200"
            }`}
          >
            {order.status}
          </span>
        </div>
      </div>

      <OrderInfo products={order.products} />

      <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
        <p className="text-gray-600">Total Items: {order.products.reduce((sum, p) => sum + p.quantity, 0)}</p>
        <div className="text-right">
          <p className="text-sm text-gray-500">Total Amount</p>
          <p className="text-2xl font-bold text-gray-800">₹{totalAmount}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;