import { Experience } from "../models/Experience.js";
import { Student } from "../models/Student.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { findOrCreateCompany } from "../services/companyService.js";
import { upsertCompanyQuestions } from "../services/questionService.js";

export const createExperience = asyncHandler(async (req, res) => {
  const { student, companyName, role, result, interviewDate, rounds, questions, advice, difficulty } = req.body;

  if (!student?.name || !student?.email || !student?.rollNumber || !student?.branch || !student?.graduationYear) {
    throw new ApiError(400, "Student details are required");
  }

  if (!companyName || !role || !Array.isArray(rounds) || !rounds.length || !Array.isArray(questions)) {
    throw new ApiError(400, "Company, role, rounds and questions are required");
  }

  const savedStudent = await Student.findOneAndUpdate(
    { rollNumber: student.rollNumber.trim().toUpperCase() },
    { $set: student },
    { new: true, upsert: true, runValidators: true }
  );

  const company = await findOrCreateCompany(companyName);
  await upsertCompanyQuestions(company._id, questions);

  const experience = await Experience.create({
    student: savedStudent._id,
    company: company._id,
    role,
    result,
    interviewDate,
    rounds,
    advice,
    difficulty
  });

  const populatedExperience = await experience.populate(["student", "company"]);

  res.status(201).json({
    message: "Experience submitted successfully",
    experience: populatedExperience
  });
});

export const getExperiences = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.company) {
    filter.company = req.query.company;
  }

  const experiences = await Experience.find(filter)
    .populate("student", "name rollNumber branch graduationYear")
    .populate("company", "name")
    .sort({ createdAt: -1 });

  res.json(experiences);
});
