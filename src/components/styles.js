import styled from "styled-components";
export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  max-width: 400px;
  margin: auto;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

export const Input = styled.input`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

export const TextArea = styled.textarea`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
`;

export const Select = styled.select`
  padding: 10px;
  border-radius: 8px;
`;

export const Button = styled.button`
  padding: 10px;
  border: none;
  border-radius: 8px;
  background-color: #6c5ce7;
  color: white;
  cursor: pointer;

  &:hover {
    background-color: #5a4bd6;
  }
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
`;
