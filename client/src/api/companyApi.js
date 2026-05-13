import { http } from "./http.js";

export const getCompanies = async () => {
  const { data } = await http.get("/companies");
  return data;
};

export const getCompanyReport = async (companyId) => {
  const { data } = await http.get(`/companies/${companyId}/report`);
  return data;
};
