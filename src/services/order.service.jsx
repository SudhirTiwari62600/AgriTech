import api from "../config/axios";

export const placeOrderService = () =>
  api.post("/orders/place");

export const myOrdersService = () =>
  api.get("/orders/my");

export const shipOrderService = (orderId) =>
  api.post(`/orders/${orderId}/ship`);

export const deliverOrderService = (orderId) =>
  api.post(`/orders/${orderId}/deliver`);
