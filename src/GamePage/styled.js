import styled from "styled-components";

export const Page = styled.main`
  width: min(calc(100% - 1rem), 90rem);
  margin-inline: auto;
  padding-bottom: 2rem;
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-block: 1rem;
`;

export const GameTitle = styled.h2`
  flex: 1 1 12rem;
  min-width: 0;
  margin: 0;
  overflow-wrap: anywhere;
`;

export const Board = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 0.75rem;

  @media (min-width: 62rem) {
    grid-template-columns: minmax(10rem, 1fr) minmax(0, 4fr) minmax(10rem, 1fr);
  }
`;

export const GameFrame = styled.iframe`
  display: block;
  width: 100%;
  height: 75vh;
  height: 75svh;
  min-height: 26rem;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.button};
  background: #082b30;
`;
