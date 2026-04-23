import { useState } from "react";
import styled from "styled-components";

export default function EditModal({ task, onClose, onSave }) {
  const [editedTask, setEditedTask] = useState(task);

  const handleChange = (e) => {
    setEditedTask({
      ...editedTask,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    onSave(editedTask);
    onClose();
  };

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(e) => e.stopPropagation()}>
        <h2>Edit Task</h2>

        <Field>
          <Label>Title</Label>
          <Input
            name="title"
            value={editedTask.title}
            onChange={handleChange}
          />
        </Field>

        <Field>
          <Label>Description</Label>
          <TextArea
            name="description"
            value={editedTask.description}
            onChange={handleChange}
          />
        </Field>

        <Field>
          <Label>Priority</Label>
          <Select
            name="priority"
            value={editedTask.priority}
            onChange={handleChange}
          >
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
            value={editedTask.dueDate}
            onChange={handleChange}
          />
        </Field>

        <ButtonGroup>
          <SaveButton onClick={handleSubmit}>Save</SaveButton>
          <CancelButton onClick={onClose}>Cancel</CancelButton>
        </ButtonGroup>
      </Modal>
    </Overlay>
  );
}
const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);

  display: flex;
  justify-content: center;
  align-items: center;
`;

const Modal = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  width: 400px;

  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

const Select = styled.select`
  padding: 10px;
  border-radius: 8px;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 10px;
`;

const SaveButton = styled.button`
  background: #6c5ce7;
  color: white;
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #5a4bd6;
  }
`;

const CancelButton = styled.button`
  background: #dfe6e9;
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background: #b2bec3;
  }
`;
