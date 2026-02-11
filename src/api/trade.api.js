import api from "../config/axios";

export const getAvailableCrops = () =>
  api.get("/trades/available");

export const buyCrop = (data) =>
  api.post("/trades/buy", data);

export const traderTrades = () =>
  api.get("/trades/trader");

export const farmerTrades = () =>
  api.get("/trades/farmer");
