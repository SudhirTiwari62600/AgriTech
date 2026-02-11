import api from "../config/axios";

export const getFarmerProfile = () =>
  api.get("/farmers/profile");

export const updateFarmerProfile = (data) =>
  api.put("/farmers/profile", data);
