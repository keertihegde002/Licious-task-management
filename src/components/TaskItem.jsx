import styled from "styled-components";

export default function TaskItem({ task, onDelete, onToggle, onEdit }) {
  return (
    <Card completed={task.status === "Completed"}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <p>
        Priority: <Priority level={task.priority}>{task.priority}</Priority>
      </p>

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

        <button onClick={() => onEdit(task)}>Edit</button>

        <button onClick={() => onDelete(task.id)}>Delete</button>
      </ButtonGroup>
    </Card>
  );
}

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;

  button {
    padding: 6px 12px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    background: #6c5ce7;
    color: white;
    font-size: 13px;

    &:hover {
      background: #5a4bd6;
    }
  }

  button:last-child {
    background: #d63031;

    &:hover {
      background: #b71c1c;
    }
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);

  opacity: ${(props) => (props.completed ? 0.6 : 1)};
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};

  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;
const Priority = styled.span`
  font-weight: 600;
  color: ${(props) => {
    if (props.level === "High") return "red";
    if (props.level === "Medium") return "orange";
    return "green";
  }};
`;
