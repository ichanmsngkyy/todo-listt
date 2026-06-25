export function createTodo(title,description, dueDate,priority,checklist,notes){

    const createdAt = new Date().toISOString()
    const id = crypto.randomUUID()
    const completed = false;
    return {
        title,
        description,
        dueDate,
        priority,
        checklist,
        notes,
        createdAt,
        id,
        completed
    }
}

export function updateTodo(todo){

   todo.completed = !todo.completed;
}

export function editTodo(todo, updateFields){
    todo.title = updateFields.title;
    todo.description = updateFields.description;
    todo.dueDate = updateFields.dueDate;
    todo.priority = updateFields.priority;
    todo.checklist = updateFields.checklist;
    todo.notes = updateFields.notes
}
