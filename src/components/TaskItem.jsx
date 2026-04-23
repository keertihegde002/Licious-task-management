import styled from "styled-components";

export default function TaskItem({ task }) {
  return (
    <Card>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Priority: {task.priority}</p>
      <p>Due: {task.dueDate}</p>
      <p>Status: {task.status}</p>
    </Card>
  );
}

const Card = styled.div`
  border: 1px solid #eee;
  padding: 16px;
  margin: 10px;
  border-radius: 10px;
`;
