import api from "../config/axios";

export const addProduct = (data) =>
  api.post("/store/product", data);

export const getStoreProducts = () =>
  api.get("/store/product");

export const getActiveProducts = () =>
  api.get("/store/products");

export const getStoreOrders = () =>
  api.get("/orders/store");
