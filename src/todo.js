import { format } from "date-fns";

class Todo {
    constructor(title, description, dueDate, project) {
        this.title = title;
        this.description = description;
        this.project = project ?? "Sample Project";
        this.dueDate = new Date(dueDate);
        this.createdDate = new Date(Date.now());
        this.priority = 1;
        this.checklist = false;
    }
}

export { Todo };