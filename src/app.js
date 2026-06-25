import { createProject, addToDo, findToDo, removeToDo, editProject } from "./project.js";
import { updateTodo, editTodo } from "./todo.js";
import { saveProjects, loadProjects } from "./storage.js";

const savedProjects = loadProjects();
const projects = savedProjects || [];

let defaultProject = projects.find((project) => project.name === "Default");

if (!defaultProject){
    defaultProject = createProject("Default")
    projects.push(defaultProject);
    saveProjects(projects)
}

export function getDefaultProjectId(){
    return defaultProject.id
}

export function getProjects(){
    return [...projects];
}

export function findProject(projectId){
   return projects.find((project) => project.id === projectId);
}

export function addProject(project){
    projects.push(project);
    saveProjects(projects)
}

export function addTodoToProject(projectId, todo){
  const foundProject = findProject(projectId);

  if (foundProject){
      addToDo(foundProject, todo);
      saveProjects(projects)
  }

}

export function removeProject(projectId) {
    if (projectId !== defaultProject.id){
        const projectIndex = projects.findIndex((project) => project.id === projectId);

        if (projectIndex !== -1){   
            projects.splice(projectIndex, 1);
            saveProjects(projects)
        }
    }
}

export function updateTodoInProject(projectId, todoId){
    const project = findProject(projectId);

    if (project){
        const todo = findToDo(project, todoId);

        if (todo){
            updateTodo(todo)
            saveProjects(projects)
        }
    }
}

export function removeToDoInProject(projectId, todoId){
    const project = findProject(projectId);

    if(project){
        const todo = findToDo(project, todoId);

        if(todo){
            removeToDo(project, todoId)
            saveProjects(projects)
        }
    }
}

export function editTodoInProject(projectId, todoId, updateFields){
     const project = findProject(projectId);

    if(project){
        const todo = findToDo(project, todoId);

        if(todo){
            editTodo(todo, updateFields)
            saveProjects(projects)
        }
    }
}

export function editNameProject(projectId, newName){
    const project = findProject(projectId);
    if (project){
        editProject(project, newName)
        saveProjects(projects)
    }
}

