import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    rollNumber: {
      type: String,
      required: true,
      uppercase: true,
      trim: true
    },
    branch: {
      type: String,
      required: true,
      trim: true
    },
    graduationYear: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

studentSchema.index({ rollNumber: 1 }, { unique: true });

export const Student = mongoose.model("Student", studentSchema);
