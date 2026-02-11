import api from "../config/axios";

// Get all crops of logged-in farmer
export const getFarmerCrops = () =>
  api.get("/crops/farmer");

// Add new crop
export const addCrop = (data) =>
  api.post("/crops", data);

// Harvest crop (send harvest data)
export const harvestCrop = (cropId, data) =>
  api.post(`/crops/${cropId}/harvest`, data);
