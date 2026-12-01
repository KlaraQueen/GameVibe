import styled from "styled-components";

export const HeaderBar = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1fr) min(42%, 420px) minmax(0, 1fr);
  align-items: center;
  gap: 8px 12px;
  min-width: 0;
  padding: 0.7rem clamp(0.75rem, 2.5vw, 1.2rem);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.panel};

  > :first-child {
    justify-self: start;
  }

  > :nth-child(3) {
    justify-self: end;
    min-width: 0;
  }

  @media (max-width: 900px) {
    grid-template-columns: auto minmax(0, 1fr);

    > :nth-child(3) {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 480px) {
    gap: 8px;
    padding-inline: 8px;

    > :first-child {
      column-gap: 6px;
    }
  }
`;

export const Brand = styled.div`
  color: inherit;
  text-decoration: none;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 0.15rem 0.65rem;
  min-width: 0;
`;

export const BrandMark = styled.span`
  display: grid;
  grid-row: span 2;
  place-items: center;
  inline-size: clamp(2.1rem, 6vw, 2.6rem);
  aspect-ratio: 1;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.brandInk};

  &::before {
    content: "";
    margin-inline-start: 0.12rem;
    border-block: 0.35rem solid transparent;
    border-inline-start: 0.55rem solid currentColor;
  }
`;

export const BrandName = styled.h1`
  margin: 0;
  font-size: clamp(1.35rem, 4vw, 1.85rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.045em;
`;

export const BrandVibe = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`;

export const BrandTagline = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.78rem;
  line-height: 1.3;
`;
