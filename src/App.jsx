import { useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (newTask) => {
    const taskWithMeta = {
      ...newTask,
      id: Date.now(),
      status: "Pending",
    };

    setTasks((prev) => [...prev, taskWithMeta]);
  };

  return (
    <div>
      <Header />
      <TaskForm onAddTask={addTask} />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;
