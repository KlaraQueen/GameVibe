import styled from "styled-components";
import Button from "../../../components/Button";

export const Account = styled.div`
  display: grid;
  justify-items: start;
  gap: 0.25rem;
  min-width: 0;
`;

export const LoginButton = styled(Button)`
  max-width: 100%;
  padding: 0.3rem 0.65rem;
  border-color: ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.8rem;
  line-height: 1.25;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;

export const ErrorMessage = styled.p`
  max-width: 14rem;
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.75rem;
  line-height: 1.35;
`;
