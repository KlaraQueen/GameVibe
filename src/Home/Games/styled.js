import styled from "styled-components";

export const GamesSection = styled.section`
  min-width: 0;
`;

export const GamesTitle = styled.h2`
  margin: 0 0 1rem;
`;

export const GameGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 23rem));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;
