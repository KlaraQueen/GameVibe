import styled from "styled-components";

export const Details = styled.section`
  display: grid;
  gap: 10px;
  margin-top: 10px;
  padding: clamp(14px, 2.5vw, 24px);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.surface};
`;

export const GameTitle = styled.h1`
  margin: 0;
  overflow-wrap: anywhere;
  font-size: clamp(1.4rem, 2.2vw, 2rem);
  line-height: 1.15;
`;

export const Year = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.875rem;
`;

export const Description = styled.p`
  max-width: 68ch;
  margin: 0;
  line-height: 1.55;
`;

export const Views = styled.p`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 10px;
  margin: 2px 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.875rem;

  > strong {
    color: ${({ theme }) => theme.colors.accent};
    font-variant-numeric: tabular-nums;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
`;

export const StoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 6px 12px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.brandInk};
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    filter: brightness(1.07);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }
`;
