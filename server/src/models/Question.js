import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },
    text: {
      type: String,
      required: true,
      trim: true
    },
    normalizedText: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    category: {
      type: String,
      enum: ["Technical", "Aptitude", "HR", "Coding", "Project", "Other"],
      default: "Other"
    },
    count: {
      type: Number,
      default: 1
    },
    askedInRounds: [
      {
        type: String,
        trim: true
      }
    ]
  },
  { timestamps: true }
);

questionSchema.index({ company: 1, normalizedText: 1 }, { unique: true });

export const Question = mongoose.model("Question", questionSchema);
