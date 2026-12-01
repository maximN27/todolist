import { Todo } from "./todo.js";

class Project {
    constructor(name) {
        this.projectId = crypto.randomUUID();
        this.name = name ?? "ProjectName";
        this.createdDate = new Date(Date.now());
        this.todos = [new Todo("Todo Title", "Todo Description", Date.now(), "high", this.projectId)];
        this.todoCount = 1;
    }

    addTodo(todo) {
        this.todos.push(todo);
        this.todoCount++;
    }

    removeTodo(todoId) {
        this.todos = this.todos.filter((ele) => ele.todoId != todoId);
        this.todoCount--;
    }
}

export { Project };