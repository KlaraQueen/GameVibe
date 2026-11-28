import styled from "styled-components";
import Button from "../components/Button";
import {
  BrandMark,
  BrandName,
  BrandTagline,
  HeaderBar,
} from "../Home/Header/styled";

export const Page = styled.main`
  width: min(calc(100% - 1.25rem), 90rem);
  margin-inline: auto;
  padding-bottom: 1.5rem;

  @media (max-width: 600px) {
    & > ${HeaderBar} {
      gap: 0.35rem 0.65rem;
      padding-block: 0.35rem;
    }

    ${BrandMark} {
      inline-size: 1.75rem;
    }

    ${BrandName} {
      font-size: 1.2rem;
    }

    ${BrandTagline} {
      font-size: 0.72rem;
    }

    ${BrandTagline}::after {
      display: none;
    }

    & > ${HeaderBar} select {
      padding: 0.2rem 0.4rem;
      font-size: 0.8rem;
    }
  }
`;

export const Board = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 0.75rem;
  margin-top: 0.35rem;

  @media (min-width: 62rem) {
    grid-template-columns: minmax(9rem, 1fr) minmax(0, 4fr) minmax(12rem, 1.2fr);
    gap: 1rem;
    margin-top: 1rem;
  }
`;

export const DesktopGameList = styled.div`
  display: none;
  min-width: 0;

  @media (min-width: 62rem) {
    display: block;
  }
`;

export const PlayPanel = styled.section`
  display: grid;
  gap: 0.4rem;
  min-width: 0;
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  column-gap: 0.75rem;
  row-gap: 0.15rem;
`;

export const BackLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.8rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 0.2em;
  }
`;

export const StoreLink = styled(Button)`
  max-width: 100%;
  padding: 0.25rem 0.65rem;
  border-color: ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.8rem;
  line-height: 1.2;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;

export const GameTitle = styled.h2`
  margin: 0 0 0.25rem;
  font-size: clamp(1.25rem, 4.5vw, 2rem);
  line-height: 1.15;
  letter-spacing: -0.035em;
  text-align: center;
  overflow-wrap: anywhere;
`;

export const GameFrame = styled.iframe`
  display: block;
  width: 100%;
  height: clamp(30rem, 78vh, 54rem);
  height: clamp(30rem, 78svh, 54rem);
  border: 0;
  border-radius: ${({ theme }) => theme.radii.button};
  background: #082b30;
`;
