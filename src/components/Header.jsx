import styled from "styled-components";
export default function Header({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  totalTasks,
  completedTasks,
  pendingTasks,
}) {
  return (
    <HeaderContainer>
      <h2>Task Dashboard</h2>

      <p>
        Total: {totalTasks} | Pending: {pendingTasks} | Completed:{" "}
        {completedTasks}
      </p>

      <input
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FilterGroup>
        <div>
          <Label>Status</Label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending Tasks</option>
            <option value="Completed">Completed Tasks</option>
          </select>
        </div>

        <div>
          <Label>Priority</Label>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </FilterGroup>
    </HeaderContainer>
  );
}

const FilterGroup = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 10px;

  div {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
`;

const HeaderContainer = styled.div`
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);

  display: flex;
  flex-direction: column;
  gap: 12px;
`;
