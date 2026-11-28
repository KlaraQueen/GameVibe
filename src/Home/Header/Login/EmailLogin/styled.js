import styled from "styled-components";
import Button from "../../../../components/Button";

export const EmailForm = styled.form`
  display: grid;
  gap: 0.5rem;
  min-width: 0;
`;

export const TextButton = styled.button`
  justify-self: start;
  min-height: 40px;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.muted};
  font: inherit;
  font-size: 0.8rem;
  font-weight: 650;
  text-align: left;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text};
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

export const SectionTitle = styled.h3`
  margin: 0 0 0.25rem;
  font-size: 1rem;
`;

export const EmailField = styled.label`
  font-size: 0.8rem;
  font-weight: 700;
`;

export const EmailInput = styled.input`
  width: 100%;
  min-width: 0;
  min-height: 44px;
  margin-bottom: 0.25rem;
  padding: 0.55rem 0.75rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  font-size: 1rem;
`;

export const SubmitButton = styled(Button)`
  width: 100%;
  margin-top: 0.25rem;
  font-size: 0.9rem;
`;

export const FormLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  column-gap: 0.75rem;
`;

export const Message = styled.p`
  margin: 0.25rem 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.8rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
`;
