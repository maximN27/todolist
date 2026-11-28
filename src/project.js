import { Todo } from "./todo.js";

class Project {
    constructor(name) {
        this.projectID = crypto.randomUUID();
        this.name = name ?? "ProjectName";
        this.createdDate = new Date(Date.now());
        this.todos = [new Todo("Todo Title", "Todo Description", Date.now(), this.projectID)];
        this.count = 1;
    }

    addTodo(todo) {
        this.todos.append(todo);
        this.count++;
    }

    removeTodo(todo) {
        this.todos.filter((val) => {
            return todo.todoID != val.todoID;
        });
        this.count--;
    }
}

export { Project };