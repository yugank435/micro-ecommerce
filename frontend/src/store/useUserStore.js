import { create } from "zustand";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const useUserStore = create((set) => ({
  username: "",
  email: "",
  password: "",
  address: "",
  mongoUserId: "",
  orders: {
    list: [],          // cached orders
    page: 1,           // current page
    hasMore: true,     // pagination control
    loading: false,    // UI state
  },

  setUserInfo: (data) =>
    set({
      username: data.username,
      email: data.email,
      password: data.password,
    }),

   syncBackend: async (field, value) => {
    try {
      const res = await fetch(`${API_BASE_URL}/user`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ [field]: value }),
      });

      if (!res.ok) {
        throw new Error("Update failed");
      }
      set((state) => ({ ...state, [field]: value, }))

      } catch (err) {
      console.error(err);

     }
  },
  
  fetchUser: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/user`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch user");

      const user = await res.json();
      set({
        username: user.name,
        email: user.email,
        address: user.address,
        mongoUserId: user._id,
      });
    } catch (err) {
      console.error(err);
    }
  },
  updateField: (field, value) => set((state) => ({ ...state, [field]: value, })),

  resetUser: () =>
    set({
      username: "",
      email: "",
      password: "",
      address: "",
      mongoUserId: "",
      orderCount:"",
    }),
}));

export default useUserStore;
