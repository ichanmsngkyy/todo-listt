export function createProject(name){
    const id = crypto.randomUUID()
    return{
        name,
        todos: [],
        id
    }
}

export function addToDo(projectName, todo){
      projectName.todos.push(todo)
}

export function removeToDo(projectName, todoId){
    const todoIndex = projectName.todos.findIndex((todo) => todo.id === todoId);

    if (todoIndex !== -1){
        projectName.todos.splice(todoIndex, 1);
    }
}

export function findToDo(projectName, todoId){
      return projectName.todos.find((todo) => todo.id === todoId);
}

export function editProject(project, newName){
     project.name = newName;
}
