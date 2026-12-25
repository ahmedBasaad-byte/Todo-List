import { createTodo } from "./todo.js";
import { createProject } from "./project.js";
import { save, load } from "./storage.js";
import * as display from "./display.js";
let projects = load();
let activeProjectId= null

if (projects.length === 0){
    const defaultProject = addProject("Default Project"); 
    activeProjectId = defaultProject.id;
}
 
else{
   activeProjectId = projects[0].id;
}

/*  if no projects on first load, create a default
and set activeProjectId to its id */

export function getProjects() {
    return projects;
}

export function getActiveProject() { 
    return projects.find(p => p.id === activeProjectId);
 }

export function setActiveProject(id) { 
    activeProjectId = id;
}

export function addProject(name) {
   const project = createProject(name);
   projects.push(project);
   save(projects);
   return project;
}

export function addTodo(title, description, dueDate, priority) {
    const project =getActiveProject()
    if (!project) return;
   const todo = createTodo(title, description, dueDate, priority);
    project.todos.push(todo);
    save(projects);
    display.renderAll();
}