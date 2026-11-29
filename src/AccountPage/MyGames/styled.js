import styled from "styled-components";

export const GamesPanel = styled.section`
  display: grid;
  gap: 12px;
  padding: clamp(16px, 4vw, 28px);
  border: 1px solid currentColor;
  border-radius: 20px;
`;

export const GamesTitle = styled.h2`
  margin: 0;
`;

export const StatusMessage = styled.p`
  margin: 0;
`;

export const SavedGamesList = styled.ul`
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const GameItem = styled.li`
  display: grid;
  gap: 4px;
`;

export const GameName = styled.strong`
  font-weight: 700;
`;

export const GameDetails = styled.span`
  font-size: 0.9rem;
`;

export const ResumeLink = styled.a`
  justify-self: start;
  color: inherit;
  text-underline-offset: 4px;
`;
