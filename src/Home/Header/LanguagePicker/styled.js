import styled from "styled-components";

export const LanguageSwitch = styled.div`
  display: inline-flex;
  max-width: 100%;
  gap: 3px;
  padding: 3px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: rgb(0 0 0 / 10%);
`;

export const LanguageButton = styled.button`
  min-width: 36px;
  min-height: 32px;
  padding: 4px 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: rgb(255 255 255 / 8%);
  }

  &[aria-pressed="true"] {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.brandInk};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export const LanguageSelect = styled.select`
  min-height: 42px;
  padding: 6px 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.surface};
  color: inherit;
  font: inherit;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;
