import express from "express";
import UserAnswer from "../models/UserAnswer.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// Save User Answer
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { mockIdRef, question, correct_ans, user_ans, feedback, rating } = req.body;

        // Check if already answered
        const existingAnswer = await UserAnswer.findOne({
            mockIdRef,
            question,
            userId: req.user.userId
        });

        if (existingAnswer) {
            return res.status(400).json({ error: "Already answered" });
        }

        const userAnswer = new UserAnswer({
            mockIdRef,
            question,
            correct_ans,
            user_ans,
            feedback,
            rating,
            userId: req.user.userId,
        });

        await userAnswer.save();

        res.status(201).json(userAnswer);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

// Get User Answers for a Mock Interview
router.get("/:mockId", authMiddleware, async (req, res) => {
    try {
        const answers = await UserAnswer.find({
            mockIdRef: req.params.mockId,
            userId: req.user.userId
        });
        res.json(answers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
