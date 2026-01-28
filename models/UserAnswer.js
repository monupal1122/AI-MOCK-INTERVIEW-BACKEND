import mongoose from "mongoose";

const userAnswerSchema = new mongoose.Schema(
    {
        mockIdRef: { type: String, required: true },
        question: { type: String, required: true },
        correct_ans: { type: String },
        user_ans: { type: String },
        feedback: { type: String },
        rating: { type: Number },
        userId: { type: String, required: true },
    },
    { timestamps: true }
);

export default mongoose.model("UserAnswer", userAnswerSchema);
