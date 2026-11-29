import styled from "styled-components";

export const NextGamesSection = styled.section`
  min-width: 0;
`;

export const NextGamesTitle = styled.h2`
  margin: 0 0 10px;
  font-size: 1.05rem;
  line-height: 1.25;
`;

export const NextGamesGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin: 0;
  padding: 0;
  list-style: none;

  > li {
    min-width: 0;
  }
`;

export const GameCard = styled.a`
  display: block;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.surface};
  color: inherit;
  text-decoration: none;

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme }) => theme.colors.accent};
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }
`;

export const Cover = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
`;

export const CoverPlaceholder = styled.span`
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 10;
  font-size: 1.75rem;
`;

export const GameName = styled.span`
  display: block;
  padding: 7px 9px;
  overflow-wrap: anywhere;
  font-size: 0.82rem;
  font-weight: 700;
`;
