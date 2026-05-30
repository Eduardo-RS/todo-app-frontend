import { CONSTANTS } from "../../config/constants";
import type { UpdateTask } from "../../interface/tasks.interface";

export const updateTaskRequest = async (id: string, task: UpdateTask) => {
  try {
    const response = await fetch(`${CONSTANTS.API_URL}/tasks/${id}`, {
        method: "PATCH",
        body: JSON.stringify(task),
        headers: {
            "Content-Type": "application/json"
        }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to create task: ", error);
    throw error;
  }
};
