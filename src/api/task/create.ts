import { CONSTANTS } from "../../config/constants";
import type { CreateTask } from "../../interface/tasks.interface";

/**
 *
 * @param task
 * @returns
 */
export const createTaskRequest = async (task: CreateTask) => {
  try {
    const response = await fetch(`${CONSTANTS.API_URL}/tasks`, {
      method: "POST",
      body: JSON.stringify(task),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to create task:", error);
    throw error;
  }
};

/*
export const createTaskRequest = (task: Task) => {
  return fetch(`${CONSTANTS.API_URL}/tasks`, {
    method: "POST",
    body: JSON.stringify(task),
    headers: {
      "Content-Type": "application/json",
    },
  });
};
*/
