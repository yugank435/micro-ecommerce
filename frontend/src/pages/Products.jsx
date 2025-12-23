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
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Products</h2>
            <p className="text-gray-600 mt-2">Browse and add items to your cart</p>
          </div>

          <div className="flex gap-4">
            {!isOrdering && (
              <button
                className="px-6 py-3 bg-linear-to-r from-green-500 to-emerald-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:-translate-y-0.5"
                onClick={startOrdering}
              >
                Create Order
              </button>
            )}

            <button
              disabled={!hasItemsInCart}
              onClick={() => navigate("/checkout")}
              className={`px-6 py-3 rounded-lg font-medium shadow-md transition-all duration-300 transform hover:-translate-y-0.5
                ${
                  hasItemsInCart
                    ? "bg-linear-to-r from-blue-500 to-blue-600 text-white hover:shadow-lg hover:from-blue-600 hover:to-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed shadow-sm"
                }`}
            >
              Checkout ({Object.keys(cartItems).length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
    </div>
    </>
  );
};

export default Products;