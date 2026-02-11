import api from "../config/axios";

export const getDashboardStats = () =>
  api.get("/admin/dashboard");

export const getUsers = () =>
  api.get("/admin/users");

export const blockUser = (data) =>
  api.post("/admin/block-user", data);
