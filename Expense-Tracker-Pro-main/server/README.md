# Expense Tracker Pro — Server

Node.js + Express + MongoDB Atlas (Mongoose) API. It's a drop-in replacement
for the original JSON Server mock backend: same routes, same request/response
shapes (documents still come back with an `id` string field instead of Mongo's
`_id`), so the React app in `../client` needed **zero logic changes** — only
its API base URL changed.

## Routes

| Method | Path                 | Matches original `services/api.js` call |
|--------|----------------------|-------------------------------------------|
| GET    | `/transactions`      | `getTransactions()`                       |
| GET    | `/transactions/:id`  | `getTransactionById(id)`                  |
| POST   | `/transactions`      | `createTransaction(data)`                 |
| PUT    | `/transactions/:id`  | `updateTransaction(id, data)`             |
| DELETE | `/transactions/:id`  | `deleteTransaction(id)`                   |
| GET    | `/categories`        | `getCategories()`                         |
| GET    | `/budgets`           | `getBudgets()`                            |
| POST   | `/budgets`           | `createBudget(data)`                      |
| PUT    | `/budgets/:id`       | `updateBudget(id, data)`                  |
| GET    | `/users`             | `getUsers()`                              |
| GET    | `/users?email=...`   | `getUserByEmail(email)`                   |
| POST   | `/users`             | `createUser(data)`                        |
| PUT    | `/users/:id`         | `updateUser(id, data)`                    |

Filtering by `userId` (so each account only ever sees its own transactions
and budgets) still happens **client-side** in `ExpenseContext.jsx`, exactly
as it did before — the API just returns the full collection, same as JSON
Server did.

## 1. Create a MongoDB Atlas cluster

1. Go to https://www.mongodb.com/cloud/atlas and sign up / log in.
2. Create a new **free (M0) cluster**.
3. Under **Database Access**, create a database user with a username/password.
4. Under **Network Access**, add your IP (or `0.0.0.0/0` for quick local testing).
5. Click **Connect → Drivers**, copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@<cluster-url>/?retryWrites=true&w=majority
   ```
6. Add a database name to the path, e.g. `.../expense-tracker-pro?retryWrites=true&w=majority`.

## 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` and paste your connection string into `MONGODB_URI`.

## 3. Install dependencies

```bash
npm install
```

## 4. Seed the database

This loads the original demo data (10 users, 14 categories, ~225
transactions, 33 budgets) into your Atlas cluster, preserving the exact same
ids the frontend already expects:

```bash
npm run seed
```

Re-running it wipes and reloads the four collections, so it's safe to run
again any time you want to reset to the demo state.

## 5. Run the server

```bash
npm run dev     # auto-restarts on file changes (Node's built-in --watch)
# or
npm start
```

The API listens on `http://localhost:5000` by default (override with `PORT`
in `.env`).

## Notes on preserved behavior

- **Login/registration logic is unchanged.** The frontend still fetches a
  user by email and compares the password client-side, exactly like before.
  Passwords are stored as-is in MongoDB, matching the original app's
  behavior. If you ever take this to real production, swap this for
  server-side password hashing (e.g. bcrypt) and a proper `/login` endpoint —
  that's a deliberate scope boundary here, not an oversight, since the ask
  was to keep functionality identical.
- **Ids are strings**, generated with `uuid` on create, so they behave just
  like the ids `json-server` produced.
