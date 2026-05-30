import type { CreateTask, Task, UpdateTask } from "./tasks.interface";

export interface TaskContextValue {
  tasks: Task[];
  createTask: (task: CreateTask) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTask: (id: string, task:UpdateTask) => Promise<void>;
}
