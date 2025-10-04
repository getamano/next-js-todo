export interface Todo {
  id: number;
  name: string;
  completed: boolean;
}

export const todos: Todo[] = [
  { id: 1, name: "Buy groceries", completed: false },
  { id: 2, name: "Finish project report", completed: true },
  { id: 3, name: "Call the plumber", completed: false },
  { id: 4, name: "Schedule team meeting", completed: true },
  { id: 5, name: "Go for a run", completed: false },
  { id: 6, name: "Pay electricity bill", completed: true },
  { id: 7, name: "Read a book", completed: false },
  { id: 8, name: "Clean the kitchen", completed: true },
  { id: 9, name: "Update resume", completed: false },
  { id: 10, name: "Plan weekend trip", completed: false },
];
