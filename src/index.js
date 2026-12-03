import { format } from "date-fns";

import { Project } from "./project.js";
import { Todo } from "./todo.js";
import { storageAvailable, saveData, retirieveData, checkStorage } from "./localStorage.js";
import "./index.css";

class TodoApp {
  constructor() {
    this.projects = null;
    this.projectsCount = null;
    if (storageAvailable("localStorage")) {
      if (checkStorage()) {
        this.projects = this.loadLocalData(retirieveData());
      }
      else {
        this.projects = [new Project()];
      }
    }
    else {
      this.projects = [new Project()];
      this.projectsCount = 1;
    }
    this.projectsCount = this.projects.length;
    this.container = document.getElementById("projects");
    this.todoDialog = document.querySelector(".todo-dialog");
    this.projectDialog = document.querySelector(".project-dialog");
    this.todoForm = document.querySelector("#todo-form");
    this.projectForm = document.querySelector("#project-form");
    this.activeProjectId = this.projects[0].projectId;
    this.projectsList = document.querySelector(".project-list");

    document.getElementById("add-todo").addEventListener("click", (event) => {
      event.preventDefault();

      const title = document.getElementById("title").value;
      const description = document.getElementById("description").value;
      const dueDate = document.getElementById("due-date").value;
      const priority = document.getElementById("priority").value;

      app.addTodo(null, title, description, dueDate, priority, this.activeProjectId);
      this.todoDialog.close();
      this.todoForm.reset();
      app.render();
    });

    document.getElementById("new-project").addEventListener("click", () => {
      this.projectDialog.showModal();
    })

    document.getElementById("add-project").addEventListener("click", (event) => {
      event.preventDefault();

      const title = document.getElementById("name").value;
      app.createProject(new Project(null, title, null, null));
      this.projectDialog.close();
      this.projectForm.reset();
      app.render();
    });

    document.querySelector("#addTodo").addEventListener("click", (e) => {
      app.todoDialog.showModal();
      app.activeProjectId = this.activeProjectId;
    });

    document.querySelector("#delete-project").addEventListener("click", () => {
      app.activeProjectId = this.activeProjectId;
      app.deleteProject();
      app.render();
    });
  }

  createProject(project) {
    this.projects.push(project);
    this.projectsCount++;
  }

  deleteProject() {
    this.projects = this.projects.filter((ele) => this.activeProjectId != ele.projectId);
  }

  addTodo(todoId, title, description, dueDate, priority, projectId, createdDate, checklist) {
    let project = this.projects.find((ele) => { return ele.projectId === projectId });
    project.addTodo(new Todo(null, title, description, dueDate, priority, projectId, null, null));
  }

  deleteTodo(projectId, todoId) {
    let project = this.projects.find((ele) => { return ele.projectId === projectId });
    project.removeTodo(todoId);
  }

  toggleTodo(projectId, todoId) {
    let project = this.projects.find((ele) => projectId === ele.projectId);
    let todo = project.todos.find((ele) => ele.todoId === todoId);
    todo.toggleDone();
  }

  storeLocally() {
    let dataObject = {};
    let projects = [];
    let todos = [];
    
    this.projects.forEach((ele) => {
      projects.push({
        name: ele.name,
        projectId: ele.projectId,
        createdDate: ele.createdDate,
        todos: ele.todos.map((todo) => todo.todoId),
      });

      ele.todos.forEach((todo) => {
        todos.push({
          todoId: todo.todoId,
          title: todo.title,
          description: todo.description,
          projectId: todo.projectId,
          dueDate: todo.dueDate,
          createdDate: todo.createdDate,
          priority: todo.priority,
          checklist: todo.checklist
        });
      });
    });

    dataObject["projects"] = projects;
    dataObject["todos"] = todos;
    saveData(dataObject);
  }

  loadLocalData({projects, todos}) {
    let newProjects = [];
    projects.forEach((project) => {
      let projectTodos = [];
      let objects = todos.filter((ele) => project.projectId === ele.projectId);
      let newProject = new Project(project.projectId, project.name, project.createdDate, projectTodos);
      objects.forEach((todo) => {
        newProject.todos.push(new Todo(todo.todoId, todo.title, todo.description, todo.dueDate, todo.priority, todo.projectId, todo.createdDate, todo.checklist));
      });
      newProject.updateTodoCounts();
      newProjects.push(newProject);
    });

    return newProjects;
  }

  render() {
    this.container.innerHTML = "";
    this.projectsList.innerHTML = "";
    this.projects.forEach((ele) => {
      this.projectsList.appendChild(createSideProjectList(ele));
    });
    let activeProject = this.projects.find((ele) => this.activeProjectId === ele.projectId);
    document.getElementById("projectTitle").textContent = activeProject.name;
    this.container.appendChild(createProjectUI(activeProject));
    this.storeLocally();
    console.log(this.projects);
  }
}

function createSideProjectList(project) {
  let projectCard = document.createElement("div");
  projectCard.className = 'project-card';
  projectCard.dataset.id = project.projectId;
  projectCard.innerHTML = `
    <h4 id="project-name"></h4>
    <p id="projects-count"></p>
  `;

  projectCard.querySelector("#project-name").textContent = project.name;
  projectCard.addEventListener("click", () => {
    app.activeProjectId = project.projectId;
    app.render();
  });
  projectCard.querySelector("#projects-count").textContent = project.todoCount;

  return projectCard;
}

/**
 * 
 * @param {Object} project - project object
 * @returns {HTMLDivElement} - Project UI div
 */
function createProjectUI(project) {
  let projectCard = document.createElement("div");
  projectCard.className = "project";
  projectCard.dataset.id = project.projectId;

  projectCard.innerHTML = `
    <div>
      <div class="todos">
      </div>
    </div>
  `;

  project.todos.forEach(element => {
    projectCard.querySelector(".todos").appendChild(createTodoCard(element));
  });

  return projectCard;
}


/**
 * Creates a Todo UI Card and returns it
 *
 * @param {Object} todo - The todo item object
 * @returns {HTMLDivElement} The div of the Todo Card
 */
function createTodoCard(todo) {
  const card = document.createElement("div");
  card.className = "todoCard";
  card.dataset.todoId = todo.todoId;

  if (todo.checklist) {
    card.classList.add("done");
  }

  card.innerHTML = `
    <div>
      <h3 class="todo-title"></h3>
      <p class="todo-description"></p>
    </div>
    <div>
      <h3>Due on</h3>
      <p class="todo-due-date"></p>
    </div>
    <div class="buttons">
      <button type="button" class="done-btn"></button>
      <button type="button" class="delete-btn">Delete</button>
    </div>
  `;

  card.querySelector(".todo-title").textContent = todo.title;
  card.querySelector(".todo-description").textContent = todo.description;
  card.querySelector(".todo-due-date").textContent = format(todo.dueDate, "dd-MM-yyyy");
  card.querySelector(".done-btn").textContent = todo.checklist ? "Undo" : "Done";

  card.querySelector(".done-btn").addEventListener("click", (event) => {
    app.toggleTodo(todo.projectId, todo.todoId);
    app.render();
  });

  card.querySelector(".delete-btn").addEventListener("click", (event) => {
    app.deleteTodo(todo.projectId, todo.todoId);
    app.render();
  });

  return card;
}

const app = new TodoApp();
app.render();