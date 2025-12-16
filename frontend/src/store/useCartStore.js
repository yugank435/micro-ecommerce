import { create } from "zustand";

const useCartStore = create((set) => ({
  products: [],
  isOrdering: false,
  cartItems: {},

  setProducts: (products) => set({ products }),

  startOrdering: () => set({ isOrdering: true }),

  addItem: (product) =>
    set((state) => {
      const existing = state.cartItems[product.id];

      return {
        cartItems: {
          ...state.cartItems,
          [product.id]: {
            ...product,
            quantity: existing ? existing.quantity + 1 : 1,
          },
        },
      };
    }),

   updateQuantity: (productId, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        const updated = { ...state.cartItems };
        delete updated[productId];
        return { cartItems: updated };
      }

      return {
        cartItems: {
          ...state.cartItems,
          [productId]: {
            ...state.cartItems[productId],
            quantity,
          },
        },
      };
    }),

  removeItem: (productId) =>
    set((state) => {
      const updated = { ...state.cartItems };
      delete updated[productId];
      return { cartItems: updated };
    }),

  resetCart: () =>
    set({
      cartItems: {},
      isOrdering: false,
    }),
}));

export default useCartStore;
