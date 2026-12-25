import * as appLogic from "./appLogic.js";


function renderProjectList(projects, activeId) {
    const container1 = document.createElement("div");
    container1.classList.add("projects-panel");
    const heading = document.createElement("h2");
    heading.textContent = "Projects";
    container1.appendChild(heading);

    projects.forEach(project => {
        const div = document.createElement("div");
        div.classList.add("project-item");
        div.textContent = project.name;
        if (project.id === activeId) {
            div.classList.add("active");
        }
        container1.appendChild(div);
    });

    return container1;
}

function renderTodos(project) {
    const container2 = document.createElement("div");
    container2.classList.add("todos-panel");
    const heading = document.createElement("h2");
    heading.textContent = project.name;
    container2.appendChild(heading);

    if (project.todos.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "No todos yet";
    container2.appendChild(empty);
    return container2;
    }
    
    project.todos.forEach(todo => {
        const div = document.createElement("div");
        const h3 = document.createElement("h3");
        h3.textContent = todo.title;
        div.appendChild(h3);
        const p = document.createElement("p");
        p.textContent = todo.description;
        const dueDate = document.createElement("p");
        dueDate.textContent = `Due: ${todo.dueDate}`;
        const priority = document.createElement("p");
        priority.textContent = `Priority: ${todo.priority}`;
        div.appendChild(priority);
        div.appendChild(dueDate);
        div.appendChild(p);
        div.classList.add("todo-item");
        container2.appendChild(div);
    })
    return container2;
}

export function renderAll() {
    const content = document.querySelector("#content");
    content.textContent = "";
    const projects = appLogic.getProjects();
    const active = appLogic.getActiveProject();
    content.appendChild(renderProjectList(projects, active.id));
    content.appendChild(renderTodos(active));
}