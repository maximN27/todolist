import { format } from "date-fns";

import { Project } from "./project.js";
import { Todo } from "./todo.js";
import "./index.css";

class TodoApp {
  constructor() {
    this.projects = [new Project()];
    this.container = document.getElementById("projects");
    this.todoDialog = document.querySelector(".todo-dialog");
    this.projectDialog = document.querySelector(".project-dialog");
    this.todoForm = document.querySelector("#todo-form");
    this.activeProjectId = null;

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
  }

  createProject(project) {
    // TODO: add the project to projects
  }

  deleteProject(projectId) {
    // TODO: find the project and delete it
  }

  addTodo(title, description, dueDate, priority, projectId) {
    let project = this.projects.find((ele) => {return ele.projectId === projectId});
    project.addTodo(new Todo(title, description, dueDate, priority, projectId));  
  }

  deleteTodo(projectId, todoId) {
    let project = this.projects.find((ele) => {return ele.projectId === projectId});
    project.removeTodo(todoId);
  }

  toggleTodo(projectId, todoId) {
    console.log(projectId);
    console.log(todoId);
  }

  render() {
    this.container.innerHTML = "";
    this.projects.forEach((ele) => {
      this.container.appendChild(createProjectUI(ele));
    });
  }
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