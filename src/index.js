import  "./styles.css";
import { createTodo } from "./todo.js";
import { getDefaultProjectId, findProject, addTodoToProject, getProjects, addProject, updateTodoInProject, 
    removeToDoInProject, removeProject,
    editTodoInProject,
    editNameProject
} from "./app.js";
import { createProject } from "./project.js";

const defaultProjectId = getDefaultProjectId();
const defaultProject = findProject(defaultProjectId)
const activeProjectName = document.querySelector("#active-project-name")
activeProjectName.textContent = defaultProject.name

const projectList = document.querySelector("#project-list");
const projectPanelHeader = document.querySelector("#project-panel-header");

const todoList = document.querySelector("#todo-list");
const todoPanelHeader = document.querySelector("#todo-panel-header");

let activeProject = defaultProject;

let todoDialog;
let todoForm;
let todoFormMode ="add";
let todoBeingEdited = null;

let projectDialog;
let projectForm;
let projectFormMode ="add";
let projectBeingEdited = null;

function renderTodos(project) {
  todoList.textContent = "";

  project.todos.forEach((todo) => {
    const todoItem = document.createElement("article");
    todoItem.classList.add("todo-item");

    const title = document.createElement("h3");
    title.textContent = todo.title;

    const meta = document.createElement("p");
    meta.textContent = `Due: ${todo.dueDate} | Priority: ${todo.priority}`;

    const description = document.createElement("p");
    description.textContent = todo.description;

    const notes = document.createElement("p");
    notes.textContent = `Notes: ${todo.notes || "None"}`;

    const details = document.createElement("div");
    details.classList.add("todo-details");
    details.hidden = true;

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.classList.add("todo-toggle");
    detailsButton.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 10l4 4 4-4" />
      </svg>
    `;
    detailsButton.setAttribute("aria-label", "Show todo details");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete"

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit To Do";

    editButton.addEventListener("click", () => {
      openTodoDialog("edit", todo)
    })

    detailsButton.addEventListener("click", () => {
      details.hidden = !details.hidden;
      detailsButton.classList.toggle("is-open", !details.hidden);
      detailsButton.setAttribute(
        "aria-label",
        details.hidden ? "Show todo details" : "Hide todo details"
      );
    });

    checkbox.addEventListener("change", () => {
        updateTodoInProject(project.id, todo.id);
        renderTodos(project)
    })

    deleteButton.addEventListener("click", (event)=> {
        removeToDoInProject(project.id,todo.id);
        renderTodos(project);
    })

    details.append(description, notes, editButton, deleteButton);
    todoItem.append(checkbox, title, meta, detailsButton, details);
    todoList.append(todoItem);
  });
}

function renderTodoForm() {
  const addButton = document.createElement("button");
  addButton.type = "button";
  addButton.textContent = "Add To Do";

  todoDialog = document.createElement("dialog")

  todoForm = document.createElement("form");
  todoForm.method = "dialog";
  todoForm.id = "todo-form";
  todoForm.classList.add("todo-form");

  todoForm.innerHTML = `
    <h3 id = "todo-form-title">Add Todo</h3>
    <label>
      Title
      <input type="text" name="title" required>
    </label>
    <label>
      Description
      <textarea name="description"></textarea>
    </label>
    <label>
      Due date
      <input type="date" name="dueDate">
    </label>
    <label>
      Priority
      <select name="priority">
        <option value="low">Low</option>
        <option value="medium" selected>Medium</option>
        <option value="high">High</option>
      </select>
    </label>
    <label>
      Notes
      <textarea name="notes"></textarea>
    </label>
    <button type="submit" id = "todo-submit-button">Add Todo</button>
    <button type ="button" id="cancel-todo">Cancel </button>
  `;

  addButton.addEventListener("click", () =>{
    openTodoDialog("add");
  })

  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(todoForm);

    if(todoFormMode === "add"){
      const todo = createTodo(
        formData.get("title"),
        formData.get("description"),
        formData.get("dueDate"),
        formData.get("priority"),
        [],
        formData.get("notes"),
      )
      addTodoToProject(activeProject.id, todo);
    }

    if(todoFormMode == "edit"){
      editTodoInProject(activeProject.id, todoBeingEdited.id,{
        title: formData.get("title"),
        description: formData.get("description"),
        dueDate: formData.get("dueDate"),
        priority: formData.get("priority"),
        checklist: [],
        notes: formData.get("notes"),
      });
    }

    renderTodos(activeProject);
    todoForm.reset();
    todoDialog.close();
  });

  todoForm.querySelector("#cancel-todo").addEventListener("click", () =>{
        todoForm.reset();
        todoDialog.close();
    });

    todoDialog.append(todoForm);
    todoPanelHeader.append(addButton);
    document.body.append(todoDialog);
}


function renderProjects(){
    projectList.textContent = "";

    getProjects().forEach((project) => {
        const projectItem = document.createElement("div");
        projectItem.classList.add("project-item");

        const projectButton = document.createElement("button");
        projectButton.type = "button";
        projectButton.textContent = project.name;

        const menuButton = document.createElement("button");
        menuButton.type = "button";
        menuButton.textContent = "⋯";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        const menu = document.createElement("div");
        menu.classList.add("project-menu");
        menu.hidden = true;

        projectButton.addEventListener("click", () =>{
            activeProjectName.textContent = project.name;
            activeProject = project
            renderTodos(project)
        });

        menuButton.addEventListener("click", () => {
        menu.hidden = !menu.hidden;
        });
        
        editButton.addEventListener("click", () => {
          openProjectDialog("edit", project);
        });

        deleteButton.addEventListener("click", (event) => {
        if( project.id === defaultProject.id){
            return;
        }

        removeProject(project.id)

        if (activeProject.id === project.id){
          activeProject = defaultProject;
          activeProjectName.textContent = defaultProject.name;
          renderTodos(defaultProject);
        }

        renderProjects();
        });

        menu.append(editButton);
        if (project.id !== defaultProject.id) {
          menu.append(deleteButton);
        }
        projectItem.append(projectButton, menuButton, menu);
        projectList.append(projectItem);

      });
}

function renderProjectForm(){
    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.textContent = "Add Project";

    projectDialog = document.createElement("dialog");

    projectForm = document.createElement("form");
    projectForm.method = "dialog";

    projectForm.innerHTML = `
    <h3 id= "project-form-title"> Add project</h3>
    <label>
        Project name
        <input type="text" name="projectName" required>
      </label>
    <button type ="submit" id ="project-form-button">Create </button>
    <button type ="button" id="cancel-project">Cancel </button>
    `

    openButton.addEventListener("click", () => {
        openProjectDialog("add");
    });

    projectForm.addEventListener("submit", (event) =>{
        event.preventDefault();

      const formData = new FormData(projectForm);
      const projectName = formData.get("projectName");

      if (projectFormMode === "add"){
        const project = createProject(projectName);
        addProject(project);
        activeProject = project;
      }

      if (projectFormMode === "edit" && projectBeingEdited){
        editNameProject(projectBeingEdited.id, projectName);
        activeProject = projectBeingEdited;
      }

      activeProjectName.textContent = activeProject.name;
      renderProjects();
      renderTodos(activeProject);
      
      projectForm.reset();
      projectDialog.close();
    });

    projectForm.querySelector("#cancel-project").addEventListener("click", () =>{
        projectForm.reset();
        projectDialog.close();
    });

  projectDialog.append(projectForm);
  projectPanelHeader.append(openButton);
  document.body.append(projectDialog);
}

function openTodoDialog(mode, todo = null){
    todoFormMode = mode;
    todoBeingEdited = todo;

    const formTitle = todoForm.querySelector("#todo-form-title");
    const submitButton = todoForm.querySelector("#todo-submit-button");

    todoForm.reset();
    if (mode === "add") {
      formTitle.textContent = "Add To Do";
      submitButton.textContent = "Add To Do";
    }

    if (mode === "edit" && todo) {
      formTitle.textContent = "Edit To Do";
      submitButton.textContent = "Edit To Do";
      todoForm.elements.title.value = todo.title;
    }

    todoDialog.showModal();
}

function openProjectDialog(mode, project = null){
    projectFormMode = mode;
    projectBeingEdited = project;

    const formTitle = projectForm.querySelector("#project-form-title");
    const submitButton = projectForm.querySelector("#project-form-button");

    projectForm.reset();
    if (mode === "add") {
      formTitle.textContent = "Add Project";
      submitButton.textContent = "Create";
    }

    if (mode === "edit" && project) {
      formTitle.textContent = "Edit Project";
      submitButton.textContent = "Save";
      projectForm.elements.projectName.value = project.name;
    }

    projectDialog.showModal();
}



renderTodoForm();
renderTodos(defaultProject);
renderProjects();
renderProjectForm();
