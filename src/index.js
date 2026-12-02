import { format } from "date-fns";

import { Project } from "./project.js";
import { Todo } from "./todo.js";
import "./index.css";

class TodoApp {
  constructor() {
    this.projects = [new Project()];
    this.projectsCount = 1;
    this.container = document.getElementById("projects");
    this.todoDialog = document.querySelector(".todo-dialog");
    this.projectDialog = document.querySelector(".project-dialog");
    this.todoForm = document.querySelector("#todo-form");
    this.projectForm = document.querySelector("#project-form");
    this.activeProjectId = null;
    this.projectsList = document.querySelector(".project-list");

    document.getElementById("add-todo").addEventListener("click", (event) => {
      event.preventDefault();

      const title = document.getElementById("title").value;
      const description = document.getElementById("description").value;
      const dueDate = document.getElementById("due-date").value;
      const priority = document.getElementById("priority").value;

      app.addTodo(title, description, dueDate, priority, this.activeProjectId);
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
      app.createProject(new Project(title));
      this.projectDialog.close();
      this.projectForm.reset();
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

  addTodo(title, description, dueDate, priority, projectId) {
    let project = this.projects.find((ele) => { return ele.projectId === projectId });
    project.addTodo(new Todo(title, description, dueDate, priority, projectId));
  }

  deleteTodo(projectId, todoId) {
    let project = this.projects.find((ele) => { return ele.projectId === projectId });
    project.removeTodo(todoId);
  }

  toggleTodo(projectId, todoId) {
    console.log(projectId);
    console.log(todoId);
  }

  render() {
    this.container.innerHTML = "";
    this.projectsList.innerHTML = "";
    this.projects.forEach((ele) => {
      this.container.appendChild(createProjectUI(ele));
      this.projectsList.appendChild(createSideProjectList(ele));
    });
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
      <div class="projectTitle">
        <h2 id="projectTitle"></h2>
        <p id="todoCount"></p>
        <button id="addTodo">+New</button>
        <button id="delete-project"><svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="15" height="15" viewBox="0 0 50 50">
<path d="M 21 2 C 19.354545 2 18 3.3545455 18 5 L 18 7 L 10.154297 7 A 1.0001 1.0001 0 0 0 9.984375 6.9863281 A 1.0001 1.0001 0 0 0 9.8398438 7 L 8 7 A 1.0001 1.0001 0 1 0 8 9 L 9 9 L 9 45 C 9 46.645455 10.354545 48 12 48 L 38 48 C 39.645455 48 41 46.645455 41 45 L 41 9 L 42 9 A 1.0001 1.0001 0 1 0 42 7 L 40.167969 7 A 1.0001 1.0001 0 0 0 39.841797 7 L 32 7 L 32 5 C 32 3.3545455 30.645455 2 29 2 L 21 2 z M 21 4 L 29 4 C 29.554545 4 30 4.4454545 30 5 L 30 7 L 20 7 L 20 5 C 20 4.4454545 20.445455 4 21 4 z M 11 9 L 18.832031 9 A 1.0001 1.0001 0 0 0 19.158203 9 L 30.832031 9 A 1.0001 1.0001 0 0 0 31.158203 9 L 39 9 L 39 45 C 39 45.554545 38.554545 46 38 46 L 12 46 C 11.445455 46 11 45.554545 11 45 L 11 9 z M 18.984375 13.986328 A 1.0001 1.0001 0 0 0 18 15 L 18 40 A 1.0001 1.0001 0 1 0 20 40 L 20 15 A 1.0001 1.0001 0 0 0 18.984375 13.986328 z M 24.984375 13.986328 A 1.0001 1.0001 0 0 0 24 15 L 24 40 A 1.0001 1.0001 0 1 0 26 40 L 26 15 A 1.0001 1.0001 0 0 0 24.984375 13.986328 z M 30.984375 13.986328 A 1.0001 1.0001 0 0 0 30 15 L 30 40 A 1.0001 1.0001 0 1 0 32 40 L 32 15 A 1.0001 1.0001 0 0 0 30.984375 13.986328 z"></path>
</svg> Project</button>
      </div>
      <div class="todos">
      </div>
    </div>
  `;

  projectCard.querySelector("#projectTitle").textContent = project.name;
  projectCard.querySelector("#todoCount").textContent = `Todo count: ${project.todoCount}`;
  project.todos.forEach(element => {
    projectCard.querySelector(".todos").appendChild(createTodoCard(element));
  });

  projectCard.querySelector("#addTodo").addEventListener("click", (e) => {
    app.todoDialog.showModal();
    app.activeProjectId = project.projectId;
  });

  projectCard.querySelector("#delete-project").addEventListener("click", () => {
    app.activeProjectId = project.projectId;
    app.deleteProject();
    app.render();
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
  card.querySelector(".done-btn").textContent = todo.checkList ? "Undo" : "Done";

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