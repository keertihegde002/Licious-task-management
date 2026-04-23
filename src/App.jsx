import { useState } from "react";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <TaskForm />
      <TaskList />
    </>
  );
}

export default App;
