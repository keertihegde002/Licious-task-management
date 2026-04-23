import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onDelete, onToggle, onUpdate }) {
  if (tasks.length === 0) {
    return <p style={{ textAlign: "center" }}>No tasks yet</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}
