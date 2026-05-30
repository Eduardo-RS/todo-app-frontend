import { useTasks } from "../context/useTasks";
import type { Task } from "../interface/tasks.interface";
import { MdCheckCircle, MdDeleteOutline } from "react-icons/md";

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const { deleteTask, updateTask } = useTasks();
  return (
    <div
      key={task._id}
      className="bg-gray-900 p-2 my-2 flex justify-between hover:bg-gray-800 hover: cursor-pointer"
    >
      <div>
        <h1>{task.title}</h1>
        <p>{task.description}</p>
      </div>
      <div className="flex gap-x-2">
        <MdCheckCircle
          onClick={async () => {
            await updateTask(task._id!, { done: !task.done });
          }}
        />
        <MdDeleteOutline
          onClick={async () => {
            if (
              !window.confirm(
                "This action will delete the task. Are you sure you want to continue?"
              )
            )
              return;
            await deleteTask(task._id!);
          }}
        />
      </div>
    </div>
  );
};

export default TaskItem;
