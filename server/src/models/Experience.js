import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    result: {
      type: String,
      enum: ["Selected", "Rejected", "Waiting", "Not disclosed"],
      default: "Not disclosed"
    },
    interviewDate: {
      type: Date
    },
    rounds: [
      {
        name: {
          type: String,
          required: true,
          trim: true
        },
        description: {
          type: String,
          required: true,
          trim: true
        }
      }
    ],
    advice: {
      type: String,
      trim: true
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium"
    }
  },
  { timestamps: true }
);

export const Experience = mongoose.model("Experience", experienceSchema);
