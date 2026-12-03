import { format } from "date-fns";

import { Todo } from "./todo.js";

class Project {
    constructor(projectId, name, createdDate, todos) {
        this.projectId = projectId ?? crypto.randomUUID();
        this.name = name ?? "ProjectName";
        this.createdDate = createdDate ?? format(new Date(Date.now()), "dd-MM-yyyy");
        this.todos = todos ?? [new Todo(null, "Todo Title", "Todo Description", Date.now(), "high", this.projectId)];
        this.todoCount = this.todos.length;
    }

    addTodo(todo) {
        this.todos.push(todo);
        this.todoCount++;
    }

    removeTodo(todoId) {
        this.todos = this.todos.filter((ele) => ele.todoId != todoId);
        this.todoCount--;
    }

    updateTodoCounts() {
        this.todoCount = this.todos.length;
    }
}

export { Project };