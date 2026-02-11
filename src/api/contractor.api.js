import api from "../config/axios";

export const searchContractors = (district, workType) =>
  api.get(`/contractors/search?district=${district}&workType=${workType}`);

export const verifyContractor = (id) =>
  api.post(`/contractors/admin/verify/${id}`);
