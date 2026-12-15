import { Router } from "express";
import { v4 as uuid } from "uuid";
import Budget from "../models/Budget.js";

const router = Router();

// Same client-side-filter approach as transactions: return everything,
// ExpenseContext filters by userId.
router.get("/", async (_req, res) => {
  try {
    const budgets = await Budget.find();
    res.json(budgets.map((b) => b.toJSON()));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const budget = await Budget.create({ _id: uuid(), ...req.body });
    res.status(201).json(budget.toJSON());
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id: _ignoredId, ...updates } = req.body;
    const budget = await Budget.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!budget) return res.status(404).json({ message: "Budget not found" });
    res.json(budget.toJSON());
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
