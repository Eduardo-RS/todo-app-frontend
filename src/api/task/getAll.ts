import { CONSTANTS } from "../../config/constants";

/**
 * 
 * @returns 
 */
export const getTasksRequest = async () => {
  try {
    const response = await fetch(`${CONSTANTS.API_URL}/tasks`);

    if (!response.ok) {
      throw new Error(`HTTP error! status : ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to create task:", error);
    throw error;
  }
};
