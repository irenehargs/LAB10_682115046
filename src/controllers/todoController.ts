import { Request, Response } from "express";
import { getTodosFromFile, addTodo, deleteTodo } from "../data/seed";

export function showTodos(req: Request, res: Response) {
  const todos = getTodosFromFile();

  res.render("list", {
    listTitle: "Today",
    items: todos,
    username: req.session.username,
  });
}

export function addItem(req: Request, res: Response) {
  const name = (req.body.newItem ?? "").toString().trim();

  if (name) {
    addTodo(name);
  }

  res.redirect("/todos");
}

export function deleteItem(req: Request, res: Response) {
  const id = Number(req.body.checkbox);

  if (!Number.isNaN(id)) {
    deleteTodo(id);
  }

  res.redirect("/todos");
}
