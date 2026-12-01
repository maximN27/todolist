import { format } from "date-fns";

class Todo {
    constructor(title, description, dueDate, priority, project) {
        this.todoId = crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.project = project ?? "Sample Project";
        this.dueDate = new Date(dueDate);
        this.createdDate = new Date(Date.now());
        this.priority = priority;
        this.checklist = false;
    }

    toggleDone() {
        this.checklist = this.checklist ? false : true;
    }

    setDudeDate(date) {
        this.dueDate = date;
    }
}

export { Todo };