import mongoose from "mongoose";
import { idPlugin } from "./plugins.js";

const { Schema } = mongoose;

const categorySchema = new Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    color: { type: String, required: true },
type: { type: String, enum: ["income", "expense", "both"], required: true },  },
  { _id: false }
);

idPlugin(categorySchema);

export default mongoose.model("Category", categorySchema);
