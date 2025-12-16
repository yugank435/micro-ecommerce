import { useEffect, useCallback, useState } from "react";
import useCartStore from "../store/useCartStore";
import ProductItem from "../components/ProductItem";
import { useNavigate } from "react-router-dom";
import productArray from "../ProductArray";
import DashboardNavbar from "../components/DashboardNavbar";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const Products = () => {
  const navigate = useNavigate();
  
  const {
    products,
    setProducts,
    isOrdering,
    startOrdering,
    cartItems,
    addItem,
  } = useCartStore();

  const fetchProducts = useCallback(async () => {
  try {
    const res = await fetch(`${API_BASE_URL}/order/products`);
    const data = await res.json();
    setProducts(data);
  } catch (err) {
    console.error("Failed to fetch products", err);
  }
}, [setProducts]);

useEffect(() => {
  fetchProducts();
}, [fetchProducts]);

  const hasItemsInCart = Object.keys(cartItems).length > 0;

  return (
    <>
    <DashboardNavbar/>
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Products</h2>

        <div className="flex gap-3">
          {!isOrdering && (
            <button
              className="px-4 py-2 bg-green-600 text-white rounded"
              onClick={startOrdering}
            >
              Create Order
            </button>
          )}

          <button
            disabled={!hasItemsInCart}
            onClick={() => navigate("/checkout")}
            className={`px-4 py-2 rounded text-white
              ${
                hasItemsInCart
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
          >
            Checkout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {
          products.map((product) => (
          <ProductItem
            key ={product.id}
            product={product}
          />
        ))
        }
        
      </div>
    </div>
    </>
  );
};

export default Products;


