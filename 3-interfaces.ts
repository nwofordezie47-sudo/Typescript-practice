interface Todo {
    title: string;
    completed: boolean;
    dueDate?: Date;
}

const myTask: Todo = {
    title: "Learn TypeScript",
    completed: false
};

const anotherTask: Todo = {
    title: "Finish project",
    completed: true,
    dueDate: new Date("2026-06-01")
};
export {}
