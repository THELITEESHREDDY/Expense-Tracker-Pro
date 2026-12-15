import mongoose from "mongoose";
import { idPlugin } from "./plugins.js";

const { Schema } = mongoose;

const budgetSchema = new Schema(
  {
    _id: { type: String },
    userId: { type: String, required: true, index: true },
    month: { type: String, required: true }, // e.g. "2026-07"
    amount: { type: Number, required: true },
  },
  { _id: false }
);

idPlugin(budgetSchema);

export default mongoose.model("Budget", budgetSchema);
