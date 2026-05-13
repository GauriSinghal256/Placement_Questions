import { Company } from "../models/Company.js";
import { Experience } from "../models/Experience.js";
import { Question } from "../models/Question.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getCompanies = asyncHandler(async (_req, res) => {
  const companies = await Company.aggregate([
    {
      $lookup: {
        from: "questions",
        localField: "_id",
        foreignField: "company",
        as: "questions"
      }
    },
    {
      $project: {
        name: 1,
        questionCount: { $size: "$questions" },
        totalOccurrences: { $sum: "$questions.count" }
      }
    },
    { $sort: { name: 1 } }
  ]);

  res.json(companies);
});

export const getCompanyReport = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id);

  if (!company) {
    res.status(404).json({ message: "Company not found" });
    return;
  }

  const [questions, experiences] = await Promise.all([
    Question.find({ company: company._id }).sort({ count: -1, category: 1 }),
    Experience.find({ company: company._id })
      .populate("student", "name rollNumber branch graduationYear")
      .sort({ createdAt: -1 })
  ]);

  res.json({ company, questions, experiences });
});
