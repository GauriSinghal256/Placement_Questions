import { http } from "./http.js";

export const createExperience = async (payload) => {
  const { data } = await http.post("/experiences", payload);
  return data;
};

export const getExperiences = async () => {
  const { data } = await http.get("/experiences");
  return data;
};
