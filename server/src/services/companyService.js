import { Company } from "../models/Company.js";
import { normalizeCompanyName } from "./normalize.js";

export const findOrCreateCompany = async (name) => {
  const normalizedName = normalizeCompanyName(name);

  return Company.findOneAndUpdate(
    { normalizedName },
    { $setOnInsert: { name: name.trim(), normalizedName } },
    { new: true, upsert: true }
  );
};
