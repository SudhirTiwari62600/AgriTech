import api from "../config/axios";

export const getSchemes = () =>
  api.get("/schemes");

export const syncScheme = (data) =>
  api.post("/schemes/sync", data);
