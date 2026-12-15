import mongoose from "mongoose";
import { idPlugin } from "./plugins.js";

const { Schema } = mongoose;

// _id is a plain string (uuid) rather than an ObjectId so it behaves just
// like the string ids the frontend already works with (json-server also
// used string ids).
const userSchema = new Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    // NOTE: kept as plain text to preserve the original app's exact
    // login/register logic (the frontend compares password in the
    // response body). See server/README.md for a production hardening note.
    password: { type: String, required: true },
    phone: { type: String, default: "" },
    gender: { type: String, default: "" },
    dob: { type: String, default: "" },
    profilePhoto: { type: String, default: "" },
    joinedOn: { type: String, default: "" },
  },
  { _id: false }
);

idPlugin(userSchema);

export default mongoose.model("User", userSchema);
