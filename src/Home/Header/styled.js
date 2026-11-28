import styled from "styled-components";

export const HeaderBar = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem 1rem;
  min-width: 0;
  padding-block: 0.75rem 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const Brand = styled.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: 0.65rem;
  row-gap: 0.35rem;
  min-width: 0;
`;

export const BrandMark = styled.span`
  display: grid;
  grid-row: span 2;
  place-items: center;
  inline-size: clamp(2.25rem, 7vw, 2.75rem);
  aspect-ratio: 1;
  border-radius: ${({ theme }) => theme.radii.button};
  background:
    linear-gradient(145deg, rgb(255 255 255 / 26%), transparent 52%),
    linear-gradient(
      165deg,
      ${({ theme }) => theme.colors.accent},
      ${({ theme }) => theme.colors.accentHover}
    );
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 45%),
    0 3px 8px rgb(25 27 31 / 18%);
  color: ${({ theme }) => theme.colors.accentText};

  &::before {
    content: "";
    inline-size: 0;
    block-size: 0;
    margin-inline-start: 0.15rem;
    border-block: 0.42rem solid transparent;
    border-inline-start: 0.65rem solid currentColor;
  }
`;

export const BrandName = styled.h1`
  margin: 0;
  font-size: clamp(1.6rem, 6vw, 2.4rem);
  font-weight: 850;
  line-height: 1.05;
  letter-spacing: -0.055em;
`;

export const BrandVibe = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`;

export const BrandTagline = styled.p`
  justify-self: start;
  margin: 0;
  color: ${({ theme }) => theme.colors.accent};
  font-size: clamp(0.95rem, 3.5vw, 1.2rem);
  font-weight: 750;
  font-style: italic;
  line-height: 1.25;
  overflow-wrap: anywhere;

  &::after {
    content: "";
    display: block;
    width: 2rem;
    height: 2px;
    margin-top: 0.35rem;
    border-radius: 999px;
    background: linear-gradient(90deg, #737b87, transparent);
  }
`;
