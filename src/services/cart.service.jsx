import api from "../config/axios";

export const getCartService = () =>
  api.get("/cart");

export const addToCartService = (data) =>
  api.post("/cart/add", data);

export const removeFromCartService = (data) =>
  api.delete("/cart/remove", { data });

export const updateCartService = (data) =>
  api.put("/cart/update", data);
