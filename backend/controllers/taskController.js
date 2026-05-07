import Task from "../models/Task.js";
import { analyzeTask } from "../services/aiService.js";

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    // AI Analysis
    const aiResult = await analyzeTask(description);

    const task = await Task.create({
      title,
      description,
      difficulty: aiResult.difficulty,
      category: aiResult.category,
    });

    res.status(201).json(task);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({
      createdAt: -1,
    });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};