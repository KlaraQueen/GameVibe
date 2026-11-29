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
  grid-template-columns: minmax(0, 1fr) clamp(250px, 22vw, 350px);
  align-items: start;
  gap: clamp(12px, 1.4vw, 24px);
  margin-top: 10px;

  @media (max-width: 960px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const PlayPanel = styled.section`
  min-width: 0;
`;

export const GameHeading = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 14px;
  margin-bottom: 8px;
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 38px;
  padding-inline: 11px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.surface};
  color: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;

  > span {
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1.15rem;
    line-height: 1;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }
`;

export const GameTitle = styled.h1`
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: clamp(1.15rem, 2.2vw, 1.75rem);
  line-height: 1.15;
  letter-spacing: -0.035em;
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

export const DownloadBar = styled.div`
  display: flex;
  justify-content: flex-start;
  padding-top: 4px;
`;

export const StoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 6px 14px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.brandInk};
  font-size: 0.875rem;
  font-weight: 800;
  text-decoration: none;

  &:hover {
    filter: brightness(1.07);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }
`;

export const DownloadIcon = styled.span`
  font-size: 1.125rem;
  line-height: 1;
`;
