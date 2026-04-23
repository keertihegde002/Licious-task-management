import { useState } from "react";
import { Form, Input, TextArea, Select, Button, Field, Label } from "./styles";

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

      <Field>
        <Label>Title</Label>
        <Input
          name="title"
          placeholder="Enter task title"
          value={task.title}
          onChange={handleChange}
          required
        />
      </Field>

      <Field>
        <Label>Description</Label>
        <TextArea
          name="description"
          placeholder="Enter description"
          value={task.description}
          onChange={handleChange}
        />
      </Field>

      <Field>
        <Label>Priority</Label>
        <Select name="priority" value={task.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </Select>
      </Field>

      <Field>
        <Label>Due Date</Label>
        <Input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
        />
      </Field>

      <Button type="submit">Add Task</Button>
    </Form>
  );
}
