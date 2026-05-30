import { CONSTANTS } from "../../config/constants";

/**
 *
 * @param id
 * @returns
 */
export const deleteTaskRequest = async (id: string) => {
  try {
    const response = await fetch(`${CONSTANTS.API_URL}/tasks/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
