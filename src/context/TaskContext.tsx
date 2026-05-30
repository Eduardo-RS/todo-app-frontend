import { createContext } from "react";
import type { TaskContextValue } from "../interface/tasksContext.interface";

export const TaskContext = createContext<TaskContextValue>({
  tasks: [],
  createTask: async() => {},
  deleteTask: async() => {}, 
  updateTask: async() => {},
});
