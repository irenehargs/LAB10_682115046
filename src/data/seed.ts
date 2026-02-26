import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "todos.json");

export const seedUsers = [
  { id: 1, username: "user1", password: "password1" },
  { id: 2, username: "user2", password: "password2" },
];

export function getTodosFromFile() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function addTodo(name: string) {
  const todos = getTodosFromFile();
  const newTodo = { id: Date.now(), name };
  todos.push(newTodo);
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}

export function deleteTodo(id: number) {
  const todos = getTodosFromFile().filter((t: any) => t.id !== id);
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2));
}
