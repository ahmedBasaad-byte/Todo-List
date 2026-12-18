import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

const project = createProject("Default");
console.log(project);
// { id: "uuid", name: "Default", todos: [] }

const t1 = createTodo("Buy milk", "2%", "2026-12-15", "medium");
project.todos.push(t1);
console.log(project.todos.length);   // 1

// restore case
const restored = createProject("Work", [t1], "abc-123");
console.log(restored.id);             // "abc-123"
console.log(restored.todos.length);   // 1