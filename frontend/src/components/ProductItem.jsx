import React from "react";
import useCartStore from "../store/useCartStore";

const ProductItem = React.memo(({ product }) => {
  const isOrdering = useCartStore((state) => state.isOrdering);
  const cartItems = useCartStore((state) => state.cartItems);
  const addItem = useCartStore((state) => state.addItem);

  const isAdded = !!cartItems[product.id];

  return (
    <div
      className={`border border-gray-200 rounded-xl p-5 shadow-sm bg-white transition-all duration-300 hover:shadow-lg hover:-translate-y-1
        ${isAdded ? "opacity-60 pointer-events-none border-green-300" : ""}`}
    >
      <h3 className="font-bold text-xl text-gray-800 mb-1">{product.name}</h3>
      <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full mb-2">
        {product.category}
      </span>
      <p className="text-gray-600 mb-4 text-sm leading-relaxed">{product.description}</p>

      <div className="flex justify-between items-center pt-4 border-t border-gray-100">
        <div>
          <p className="text-2xl font-bold text-gray-800">₹{product.price}</p>
          <p className="text-xs text-gray-500">per item</p>
        </div>

        {isOrdering && (
          <button
            onClick={() => addItem(product)}
            disabled={isAdded}
            className={`px-5 py-2 font-medium rounded-lg transition-all duration-300 transform hover:scale-105
              ${isAdded 
                ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
                : "bg-linear-to-r from-blue-500 to-blue-600 text-white shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700"
              }`}
          >
            {isAdded ? "Added" : "Add to Cart"}
          </button>
        )}
      </div>
    </div>
  );
});

export default ProductItem;