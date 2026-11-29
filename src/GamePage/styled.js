import styled from "styled-components";

export const Page = styled.div`
  width: min(calc(100% - 32px), 1760px);
  margin-inline: auto;
  padding-block: 10px 24px;

  @media (max-width: 600px) {
    width: calc(100% - 20px);
    padding-block-start: 8px;
  }
`;

export const Board = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(240px, 20vw, 320px);
  align-items: start;
  gap: clamp(12px, 1.4vw, 22px);
  margin-top: 8px;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const PlayPanel = styled.section`
  min-width: 0;
`;

export const GameFrame = styled.iframe`
  display: block;
  width: 100%;
  height: clamp(580px, calc(100svh - 175px), 850px);
  border: 0;
  border-radius: 14px;

  @media (max-width: 600px) {
    height: clamp(620px, 96svh, 800px);
    border-radius: 12px;
  }
`;

export const Sidebar = styled.aside`
  display: grid;
  gap: 18px;
  min-width: 0;

  > * {
    min-width: 0;
  }
`;
