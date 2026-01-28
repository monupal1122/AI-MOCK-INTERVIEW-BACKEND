import express from "express";
import Interview from "../models/Interview.js";
import UserAnswer from "../models/UserAnswer.js";
import authMiddleware from "../middleware/auth.js";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// Create Interview
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { jsonMockResp, jobPosition, jobDesc, jobExperience, techStack } = req.body;

        const interview = new Interview({
            jsonMockResp,
            jobPosition,
            jobDesc,
            jobExperience,
            techStack,
            createdBy: req.user.userId, // From middleware
            mockId: uuidv4(),
        });

        await interview.save();

        res.status(201).json({ mockId: interview.mockId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

// Get Interviews by User
router.get("/", authMiddleware, async (req, res) => {
    try {
        const interviews = await Interview.find({ createdBy: req.user.userId }).sort({ createdAt: -1 });
        res.json(interviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

// Get Single Interview by MockId
router.get("/:mockId", async (req, res) => {
    try {
        const interview = await Interview.findOne({ mockId: req.params.mockId });
        if (!interview) {
            return res.status(404).json({ error: "Interview not found" });
        }
        res.json(interview);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

// Update Interview
router.put("/:mockId", authMiddleware, async (req, res) => {
    try {
        const { jobPosition, jobDesc, jobExperience, techStack, jsonMockResp } = req.body;
        const interview = await Interview.findOneAndUpdate(
            { mockId: req.params.mockId, createdBy: req.user.userId },
            {
                jobPosition,
                jobDesc,
                jobExperience,
                techStack,
                ...(jsonMockResp && { jsonMockResp })
            },
            { new: true }
        );

        if (!interview) {
            return res.status(404).json({ error: "Interview not found" });
        }
        res.json(interview);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

// Delete Interview
router.delete("/:mockId", authMiddleware, async (req, res) => {
    try {
        const interview = await Interview.findOneAndDelete({
            mockId: req.params.mockId,
            createdBy: req.user.userId
        });

        if (!interview) {
            return res.status(404).json({ error: "Interview not found" });
        }

        // Also delete associated answers
        await UserAnswer.deleteMany({ mockIdRef: req.params.mockId });

        res.json({ message: "Interview and associated answers deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
