import styled from "styled-components";

export const Panel = styled.section`
  display: grid;
  gap: 18px;
  padding: clamp(16px, 4vw, 28px);
  border: 1px solid rgb(255 255 255 / 18%);
  border-radius: 20px;
  background: rgb(127 127 127 / 10%);
  box-shadow: 0 12px 28px rgb(0 0 0 / 12%);

  > h2,
  > p {
    margin: 0;
  }
`;

export const Email = styled.p`
  display: grid;
  gap: 4px;
  overflow-wrap: anywhere;

  > span:first-child {
    font-size: 0.875rem;
  }
`;

export const ProfileForm = styled.form`
  display: grid;
  gap: 16px;

  > [role="status"]:empty {
    display: none;
  }
`;

export const Field = styled.label`
  display: grid;
  gap: 6px;

  > input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #788391;
    border-radius: 10px;
    background: #fff;
    color: #20242c;
    font: inherit;
  }
`;

export const SaveButton = styled.button`
  justify-self: start;
  min-height: 44px;
  padding: 8px 16px;
  border: 0;
  border-radius: 10px;
  background: #edbf88;
  color: #222;
  font: inherit;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }
`;
