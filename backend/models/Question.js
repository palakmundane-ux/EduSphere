import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    subject: { type: String, required: true },
    topic: { type: String, default: "" },
    type: {
      type: String,
      enum: ["mcq", "true_false", "short_answer", "long_answer", "coding"],
      default: "mcq",
    },
    questionText: { type: String, required: true },
    options: [{ type: String }],
    correctAnswer: { type: String, required: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium" },
    marks: { type: Number, default: 1 },
    negativeMarks: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Question", questionSchema);
