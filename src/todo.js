export function createTodo(title,description , dueDate, priority, completed = false ,id = crypto.randomUUID()){
    const todoNew = {
        title,
        description,
        dueDate,
        priority,
        completed,
        id
    };
    // priority values: "low" | "medium" | "high"
    return todoNew;
 }