export const normalizeCompanyName = (value) =>
  value.trim().replace(/\s+/g, " ").toLowerCase();

export const normalizeQuestionText = (value) =>
  value
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[?.!]+$/g, "")
    .toLowerCase();
