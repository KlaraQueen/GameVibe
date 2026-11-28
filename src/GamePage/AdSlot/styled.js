import styled from "styled-components";

export const CardLink = styled.a`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.button};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  box-shadow: 0 2px 10px rgb(25 27 31 / 6%);

  &:hover {
    border-color: ${({ theme }) => theme.colors.muted};
  }

  @media (max-width: 61.99rem) {
    grid-template-columns: ${({ $hasPhoto }) =>
      $hasPhoto ? "clamp(5rem, 26vw, 9rem) minmax(0, 1fr)" : "minmax(0, 1fr)"};
  }
`;

export const Photo = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: center 35%;

  @media (max-width: 61.99rem) {
    height: 100%;
    min-height: 0;
    aspect-ratio: auto;
  }
`;

export const Details = styled.div`
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 0.4rem;
  min-width: 0;
  padding: clamp(0.65rem, 2vw, 0.95rem);
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: clamp(0.9rem, 2.5vw, 1.05rem);
  font-weight: 750;
  line-height: 1.25;
  overflow-wrap: anywhere;
`;

export const LinkLabel = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 0.2em;
`;
