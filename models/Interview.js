import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
    {
        jsonMockResp: { type: String, required: true },
        jobPosition: { type: String, required: true },
        jobDesc: { type: String, required: true },
        jobExperience: { type: String, required: true },
        techStack: { type: String },
        createdBy: { type: String, required: true }, // Storing userId string for now
        mockId: { type: String, required: true, unique: true }, // Custom ID from frontend or generated
    },
    { timestamps: true }
);

export default mongoose.model("Interview", interviewSchema);
