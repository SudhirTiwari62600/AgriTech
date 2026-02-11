import api from "../config/axios";

export const loginService = async (data) => {
  const res = await api.post("/auth/login", data);
  return res.data;
};

export const registerService = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

export const logoutService = () => {
  localStorage.clear();
};
