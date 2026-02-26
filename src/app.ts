import express, { Request, Response } from "express";
import session from "express-session";
import path from "path";

import { login, logout } from "./controllers/authController";
import { showTodos, addItem, deleteItem } from "./controllers/todoController";
import { requireLogin } from "./middleware/requireLogin";

const app = express();
const PORT = 3000;

/** Step 1: Configure Express + EJS + Static files */
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(process.cwd(), "public")));

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "views"));

/** Step 2: Configure session middleware */
app.use(
  session({
    secret: "replace-with-a-strong-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    },
  })
);

/** Home Page */
app.get("/", (req: Request, res: Response) => {
  const query = req.query.q;

  let error = "";

  if (query === "invalid") {
    error = "Invalid username or password.";
  }

  if (query === "need-login") {
    error = "Please login first.";
  }

  res.render("index", { error });
});

/** Auth Routes */
app.post("/login", login);
app.post("/logout", requireLogin, logout);

/** Todo Routes (Protected) */
app.get("/todos", requireLogin, showTodos);
app.post("/add", requireLogin, addItem);
app.post("/delete", requireLogin, deleteItem);

/** Start Server */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
