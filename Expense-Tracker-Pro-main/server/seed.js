// Loads the original demo data (users, categories, budgets, transactions)
// into your MongoDB Atlas cluster, keeping the exact same ids so all
// relationships (transaction.userId -> user.id, etc.) keep working.
//
// Usage:
//   1. Set MONGODB_URI in server/.env (see .env.example)
//   2. npm run seed

import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";

import User from "./models/User.js";
import Category from "./models/Category.js";
import Transaction from "./models/Transaction.js";
import Budget from "./models/Budget.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function seed() {
  await connectDB();

  const raw = fs.readFileSync(path.join(__dirname, "data.seed.json"), "utf-8");
  const data = JSON.parse(raw);

  console.log("Clearing existing collections...");
  await Promise.all([
    User.deleteMany({}),
    Category.deleteMany({}),
    Transaction.deleteMany({}),
    Budget.deleteMany({}),
  ]);

  console.log("Inserting users...");
  await User.insertMany(
    data.users.map((u) => ({ ...u, _id: u.id, email: u.email.toLowerCase() }))
  );

  console.log("Inserting categories...");
  await Category.insertMany(data.categories.map((c) => ({ ...c, _id: c.id })));

  console.log("Inserting transactions...");
  await Transaction.insertMany(data.transactions.map((t) => ({ ...t, _id: t.id })));

  console.log("Inserting budgets...");
  await Budget.insertMany(data.budgets.map((b) => ({ ...b, _id: b.id })));

  console.log("Seed complete:");
  console.log(`  users: ${data.users.length}`);
  console.log(`  categories: ${data.categories.length}`);
  console.log(`  transactions: ${data.transactions.length}`);
  console.log(`  budgets: ${data.budgets.length}`);

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
