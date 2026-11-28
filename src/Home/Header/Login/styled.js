import styled from "styled-components";
import Button from "../../../components/Button";

export const Account = styled.div`
  display: grid;
  justify-items: end;
  min-width: 0;
`;

export const LoginButton = styled(Button)`
  min-height: 44px;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  font-size: 0.85rem;
  line-height: 1.2;
`;

export const Dialog = styled.dialog`
  position: fixed;
  inset: 0;
  width: min(25rem, calc(100% - 2rem));
  height: fit-content;
  max-height: calc(100% - 2rem);
  margin: auto;
  padding: clamp(1.125rem, 5vw, 1.75rem);
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 24px;
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  box-shadow: 0 24px 80px rgb(25 27 31 / 24%);

  &::backdrop {
    background: rgb(19 22 28 / 52%);
    backdrop-filter: blur(3px);
  }
`;

export const DialogHeader = styled.div`
  margin-bottom: 1.25rem;
  padding-top: 0.25rem;
`;

export const DialogTitle = styled.h2`
  max-width: 18rem;
  margin: 0 auto;
  padding-inline: 1.5rem;
  font-size: clamp(1.2rem, 5vw, 1.55rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.04em;
  text-align: center;
  text-wrap: balance;
`;

export const CloseButton = styled.button`
  position: absolute;
  inset-block-start: 0.4rem;
  inset-inline-end: 0.4rem;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
  }

  &:focus-visible {
    outline-offset: -3px;
  }
`;

export const Methods = styled.div`
  display: grid;
  gap: 0.6rem;
`;

export const ProviderButton = styled(Button)`
  width: 100%;
  min-height: 48px;
  padding: 0.65rem 0.9rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.muted};
    background: ${({ theme }) => theme.colors.surface};
  }
`;

export const ErrorMessage = styled.p`
  margin: 0.75rem 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.8rem;
  line-height: 1.4;
  text-align: center;
`;
