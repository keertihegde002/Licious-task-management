import styled from "styled-components";
import TaskItem from "./TaskItem";

export default function TaskList({
  tasks,
  onDelete,
  onToggle,
  onUpdate,
  onEdit,
}) {
  if (tasks.length === 0) {
    return <Empty>No tasks yet</Empty>;
  }

  return (
    <ListContainer>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onEdit={onEdit}
        />
      ))}
    </ListContainer>
  );
}

const ListContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Empty = styled.p`
  text-align: center;
  color: #888;
`;
