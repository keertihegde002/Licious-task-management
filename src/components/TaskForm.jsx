import { useState } from "react";
import { Form, Input, TextArea, Select, Button } from "./styles";

export default function TaskForm({ onAddTask }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: "",
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask(task);

    setTask({
      title: "",
      description: "",
      priority: "Low",
      dueDate: "",
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <h2>Create Task</h2>

      <Input
        name="title"
        placeholder="Title"
        value={task.title}
        onChange={handleChange}
        required
      />

      <TextArea
        name="description"
        placeholder="Description"
        value={task.description}
        onChange={handleChange}
      />

      <Select name="priority" value={task.priority} onChange={handleChange}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </Select>

      <Input
        type="date"
        name="dueDate"
        value={task.dueDate}
        onChange={handleChange}
      />

      <Button type="submit">Add Task</Button>
    </Form>
  );
}
