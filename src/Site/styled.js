import styled from "styled-components";

export const SiteLayout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
`;

export const SiteShell = styled.div`
  width: min(calc(100% - 32px), 1760px);
  margin-inline: auto;
  padding-block: 10px 24px;

  @media (max-width: 600px) {
    width: calc(100% - 20px);
    padding-block-start: 8px;
  }
`;

export const SiteBody = styled.div`
  display: grid;
  grid-template-columns: 152px minmax(0, 1fr);
  align-items: start;
  gap: clamp(10px, 1.25vw, 20px);
  margin-top: 10px;

  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const SiteContent = styled.div`
  min-width: 0;
`;
