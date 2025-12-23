const OrderInfo = ({ products }) => {
  return (
    <div className="mt-4 pt-4 border-t border-gray-100">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">Order Items</h4>
      <div className="space-y-2">
        {products.map((p, index) => (
          <div 
            key={index} 
            className="flex justify-between items-center bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors duration-200"
          >
            <div>
              <span className="font-medium text-gray-800">{p.productName}</span>
              <span className="text-gray-500 ml-2">× {p.quantity}</span>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-800">₹{p.price * p.quantity}</p>
              <p className="text-xs text-gray-500">₹{p.price} each</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderInfo;