import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { TaskProvider } from "./context/TaskProvider";

const App = () => {
  return (
    <div className="bg-gradient-to-r from-slate-900 to-slate-700 h-screen text-white flex items-center justify-center">
      <div className="bg-grey-950 p-4 w-2/5">
        <h1 className="text-3xl font-bold text-center block my-2">ToDo App</h1>
        <TaskProvider>
          <TaskForm />
          <TaskList />
        </TaskProvider>
      </div>
    </div>
  );
};

export default App;
