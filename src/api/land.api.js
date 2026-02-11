import api from "../config/axios";

export const getLands = () =>
  api.get("/lands");

export const addLand = (data) =>
  api.post("/lands", data);
