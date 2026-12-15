import mongoose from "mongoose";
import { idPlugin } from "./plugins.js";

const { Schema } = mongoose;

const transactionSchema = new Schema(
  {
    _id: { type: String },
    userId: { type: String, required: true, index: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    amount: { type: Number, required: true },
    date: { type: String, required: true },
    notes: { type: String, default: "" },
    paymentMethod: { type: String, default: "" },
  },
  { _id: false }
);

idPlugin(transactionSchema);

export default mongoose.model("Transaction", transactionSchema);
