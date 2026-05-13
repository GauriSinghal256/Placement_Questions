import { Question } from "../models/Question.js";
import { normalizeQuestionText } from "./normalize.js";

export const upsertCompanyQuestions = async (companyId, questions) => {
  const savedQuestions = [];

  for (const item of questions) {
    const text = item.text?.trim();
    if (!text) continue;

    const normalizedText = normalizeQuestionText(text);
    const round = item.round?.trim();

    const question = await Question.findOneAndUpdate(
      { company: companyId, normalizedText },
      {
        $setOnInsert: {
          company: companyId,
          text,
          normalizedText,
          category: item.category || "Other"
        },
        $inc: { count: 1 },
        ...(round && { $addToSet: { askedInRounds: round } })
      },
      { new: true, upsert: true }
    );

    savedQuestions.push(question);
  }

  return savedQuestions;
};
