import { useState } from "react";
import styled from "styled-components";

export default function TaskItem({ task, onDelete, onToggle, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  const handleChange = (e) => {
    setEditedTask({
      ...editedTask,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    onUpdate(editedTask);
    setIsEditing(false);
  };

  return (
    <Card completed={task.status === "Completed"}>
      {isEditing ? (
        <>
          <input
            name="title"
            value={editedTask.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            value={editedTask.description}
            onChange={handleChange}
          />

          <select
            name="priority"
            value={editedTask.priority}
            onChange={handleChange}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            type="date"
            name="dueDate"
            value={editedTask.dueDate}
            onChange={handleChange}
          />

          <ButtonGroup>
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </ButtonGroup>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
          <p>Priority: {task.priority}</p>
          <p>
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </p>
          <p>Status: {task.status}</p>

          <ButtonGroup>
            <button onClick={() => onToggle(task.id)}>
              {task.status === "Pending" ? "Complete" : "Undo"}
            </button>

            <button onClick={() => setIsEditing(true)}>Edit</button>

            <button onClick={() => onDelete(task.id)}>Delete</button>
          </ButtonGroup>
        </>
      )}
    </Card>
  );
}

const Card = styled.div`
  border: 1px solid #eee;
  padding: 16px;
  margin: 10px;
  border-radius: 10px;

  opacity: ${(props) => (props.completed ? 0.6 : 1)};
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;

  button {
    padding: 6px 10px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
  }
`;
