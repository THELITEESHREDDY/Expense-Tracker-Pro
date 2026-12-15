import { Router } from "express";
import { v4 as uuid } from "uuid";
import User from "../models/User.js";

const router = Router();

// GET /users            -> all users
// GET /users?email=...  -> users matching email (array, same as json-server)
router.get("/", async (req, res) => {
  try {
    const { email } = req.query;
    const filter = email ? { email: String(email).toLowerCase() } : {};
    const users = await User.find(filter);
    res.json(users.map((u) => u.toJSON()));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user.toJSON());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const user = await User.create({
      _id: uuid(),
      ...req.body,
      email: String(req.body.email || "").toLowerCase(),
    });
    res.status(201).json(user.toJSON());
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id: _ignoredId, ...updates } = req.body;
    if (updates.email) updates.email = String(updates.email).toLowerCase();
    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user.toJSON());
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
