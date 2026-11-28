import { format } from "date-fns";

import { Project } from "./project.js";
import "./index.css";

let Projects = [new Project()];

let projectDiv = document.getElementById("projects");
let projectTitle = document.getElementById("projectTitle");
projectTitle.textContent = Projects[0].name;
let todoCount = document.getElementById("todoCount");
todoCount.textContent = Projects[0].count;

let todoDiv = document.createElement("div");
todoDiv.setAttribute("id", "todos");
todoDiv.appendChild(createTodoCard(Projects[0].todos[0]));
projectDiv.appendChild(todoDiv);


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

  return card;
}
