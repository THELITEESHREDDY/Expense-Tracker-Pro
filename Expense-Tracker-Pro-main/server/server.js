import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";

import usersRouter from "./routes/users.js";
import categoriesRouter from "./routes/categories.js";
import transactionsRouter from "./routes/transactions.js";
import budgetsRouter from "./routes/budgets.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, "../client/dist");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/users", usersRouter);
app.use("/categories", categoriesRouter);
app.use("/transactions", transactionsRouter);
app.use("/budgets", budgetsRouter);

app.use(express.static(clientDistPath));

app.get("*", (req, res, next) => {
  if (
    req.path.startsWith("/users") ||
    req.path.startsWith("/categories") ||
    req.path.startsWith("/transactions") ||
    req.path.startsWith("/budgets")
  ) {
    return next();
  }
  res.sendFile(path.join(clientDistPath, "index.html"));
});

app.use((_req, res) => {
  res.status(404).json({ message: "Not found" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Expense Tracker Pro API listening on port ${PORT}`);
  });
});