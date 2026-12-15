import { Router } from "express";
import { v4 as uuid } from "uuid";
import Transaction from "../models/Transaction.js";

const router = Router();

// The frontend fetches the full collection and filters by userId on the
// client (see ExpenseContext.jsx), so this returns everything, unfiltered,
// exactly like the original json-server backend did.
router.get("/", async (_req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions.map((t) => t.toJSON()));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction.toJSON());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const transaction = await Transaction.create({ _id: uuid(), ...req.body });
    res.status(201).json(transaction.toJSON());
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id: _ignoredId, ...updates } = req.body;
    const transaction = await Transaction.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json(transaction.toJSON());
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction) return res.status(404).json({ message: "Transaction not found" });
    res.json({ id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
