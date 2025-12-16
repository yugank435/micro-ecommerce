import React from "react";
import useCartStore from "../store/useCartStore";

const ProductItem = React.memo(({ product }) => {
  const isOrdering = useCartStore((state) => state.isOrdering);
  const cartItems = useCartStore((state) => state.cartItems);
  const addItem = useCartStore((state) => state.addItem);

  const isAdded = !!cartItems[product.id];

  return (
    <div
      className={`border rounded p-4 shadow-sm bg-white transition
        ${isAdded ? "opacity-50 pointer-events-none" : ""}`}
    >
      <h3 className="font-medium text-lg">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2">{product.category}</p>
      <p className="text-sm mb-3">{product.description}</p>

      <div className="flex justify-between items-center">
        <span className="font-semibold">₹{product.price}</span>

        {isOrdering && (
          <button
            onClick={() => addItem(product)}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded"
          >
            Add Item
          </button>
        )}
      </div>
    </div>
  );
});

export default ProductItem;
