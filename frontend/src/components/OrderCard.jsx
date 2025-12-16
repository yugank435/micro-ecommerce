import OrderInfo from "./OrderInfo";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

const OrderCard = ({ order }) => {
  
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
    } catch (err) {
      console.error(err);
      alert("Could not cancel order");
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium">Order Details</p>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(order.orderCreatedAt).toDateString()}
          </p>
        </div>
        {order.status !== "CANCELLED" &&
        <button className="text-sm text-red-500" onClick={handleCancelOrder}>Cancel Order</button>
        }
        <span
          className={`text-xs font-semibold ${
            order.status === "CANCELLED"
              ? "text-red-500"
              : order.status === "PLACED"
              ? "text-yellow-500"
              : "text-green-600"
          }`}
        >
          {order.status}
        </span>
      </div>

      <OrderInfo products={order.products} />

      <div className="text-right font-semibold mt-3">
        Total: ₹{totalAmount}
      </div>
    </div>
  );
};

export default OrderCard;

