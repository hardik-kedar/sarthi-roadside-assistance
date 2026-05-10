import { create } from "zustand";

export const useToastStore = create((set) => ({
  message: "",
  type: "info",

  showToast: (
    message,
    type = "info"
  ) => {
    set({
      message,
      type,
    });
  },

  clearToast: () => {
    set({
      message: "",
      type: "info",
    });
  },
}));