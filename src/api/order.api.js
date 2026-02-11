import api from "../config/axios";

export const placeOrder = () =>
  api.post("/orders/place");

export const myOrders = () =>
  api.get("/orders/my");

export const shipOrder = (orderId) =>
  api.post(`/orders/${orderId}/ship`);

export const deliverOrder = (orderId) =>
  api.post(`/orders/${orderId}/deliver`);
