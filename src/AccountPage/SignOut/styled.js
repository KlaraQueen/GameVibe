import styled from "styled-components";

export const SignOutButton = styled.button`
  min-height: 44px;
  padding: 8px 16px;
  border: 1px solid #788391;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }
`;
