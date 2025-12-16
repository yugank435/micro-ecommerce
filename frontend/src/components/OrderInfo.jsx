const OrderInfo = ({ products }) => {
  return (
    <div className="mt-3 border-t pt-2 text-sm">
      {products.map((p, index) => (
        <div key={index} className="flex justify-between text-gray-700">
          <span>
            {p.productName} × {p.quantity}
          </span>
          <span>₹{p.price * p.quantity}</span>
        </div>
      ))}
    </div>
  );
};

export default OrderInfo;
