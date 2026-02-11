import api from "../config/axios";

export const getAdminAnalytics = () =>
  api.get("/analytics/admin");
