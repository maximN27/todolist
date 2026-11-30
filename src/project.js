import { Todo } from "./todo.js";

class Project {
    constructor(name) {
        this.projectId = crypto.randomUUID();
        this.name = name ?? "ProjectName";
        this.createdDate = new Date(Date.now());
        this.todos = [new Todo("Todo Title", "Todo Description", Date.now(), this.projectID)];
        this.todoCount = 1;
    }

    addTodo(todo) {
        this.todos.append(todo);
        this.todoCount++;
    }

    removeTodo(todo) {
        this.todos.filter((val) => {
            return todo.todoID != val.todoID;
        });
        this.todoCount--;
    }
}

export { Project };