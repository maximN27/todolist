import { format } from "date-fns";

class Todo {
    constructor(todoId, title, description, dueDate, priority, projectId, createdDate, checklist) {
        this.todoId = todoId ?? crypto.randomUUID();
        this.title = title;
        this.description = description;
        this.projectId = projectId;
        this.dueDate = new Date(dueDate);
        this.createdDate = createdDate ?? format(new Date(Date.now()), "dd-MM-yyyy");
        this.priority = priority;
        this.checklist = checklist ?? false;
    }

    toggleDone() {
        this.checklist = this.checklist ? false : true;
    }

    setDudeDate(date) {
        this.dueDate = date;
    }
}

export { Todo };