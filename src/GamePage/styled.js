import styled from "styled-components";

export const Page = styled.div`
  width: min(calc(100% - 32px), 1440px);
  margin: 0 auto;
  padding-block: 12px 24px;

  @media (max-width: 600px) {
    width: calc(100% - 20px);
    padding-block-start: 8px;
  }
`;

export const Board = styled.div`
  display: grid;
  grid-template-columns:
    minmax(145px, 0.85fr)
    minmax(0, 4fr)
    minmax(180px, 1fr);
  align-items: start;
  gap: clamp(12px, 1.4vw, 20px);
  margin-top: 12px;

  @media (max-width: 1000px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
`;

export const Sidebar = styled.div`
  display: grid;
  justify-items: stretch;
  gap: 10px;
  min-width: 0;
`;

export const DesktopGameList = styled.div`
  min-width: 0;

  @media (max-width: 1000px) {
    display: none;
  }
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 8px;
  min-height: 42px;
  padding: 6px 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.surface};
  color: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  text-decoration: none;

  > span {
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1.1rem;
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

export const PlayPanel = styled.section`
  min-width: 0;
`;

export const GameTitle = styled.h1`
  margin: 0 0 8px;
  font-size: clamp(1.25rem, 2.7vw, 2rem);
  line-height: 1.15;
  letter-spacing: -0.035em;
  text-align: center;
`;

export const GameFrame = styled.iframe`
  display: block;
  width: 100%;
  height: clamp(480px, calc(100svh - 205px), 760px);
  border: 0;
  border-radius: 14px;

  @media (max-width: 600px) {
    height: clamp(580px, 95svh, 740px);
    border-radius: 12px;
  }
`;

export const DownloadBar = styled.div`
  display: flex;
  justify-content: center;
  padding-top: 6px;
`;

export const StoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 6px 14px;
  border-radius: 12px;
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
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border: 1px solid currentColor;
  border-radius: 6px;
  font-size: 1rem;
  line-height: 1;
`;
