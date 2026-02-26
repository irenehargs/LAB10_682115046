import { Request, Response } from "express";
import { seedUsers } from "../data/seed";

export function login(req: Request, res: Response) {
  const { username, password } = req.body;

  const user = seedUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.redirect("/?q=invalid");
  }

  req.session.userId = user.id;
  req.session.username = user.username;

  res.redirect("/todos");
}

export function logout(req: Request, res: Response) {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send("Error logging out.");
    }
    res.redirect("/");
  });
}
