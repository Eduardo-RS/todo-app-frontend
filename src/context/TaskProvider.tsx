import { TaskContext } from "./TaskContext";
import type { Props } from "../interface/props.interface";
import { useEffect, useState } from "react";
import {
  createTaskRequest,
  deleteTaskRequest,
  getTasksRequest,
  updateTaskRequest,
} from "../api/task";
import type {
  CreateTask,
  Task,
  UpdateTask,
} from "../interface/tasks.interface";

export const TaskProvider: React.FC<Props> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await getTasksRequest();
      console.log(response);
      setTasks(response);
    };
    fetchData();
  }, []);

  const createTask = async (task: CreateTask) => {
    const res = await createTaskRequest(task);
    console.log(res);
    setTasks([...tasks, res]);
  };

  const deleteTask = async (id: string) => {
    await deleteTaskRequest(id);
    setTasks(tasks.filter((task) => task._id !== id));
  };

  const updateTask = async (id: string, task: UpdateTask) => {
    const response = await updateTaskRequest(id, task);
    console.log('Update response: ',response);
    setTasks((prevTasks) =>
      prevTasks.map((t) => (t._id === id ? { ...t, ...response } : t))
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        createTask,
        deleteTask,
        updateTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
