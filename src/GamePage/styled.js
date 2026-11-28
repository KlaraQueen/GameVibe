import styled from "styled-components";
import Button from "../components/Button";
import {
  BrandMark,
  BrandName,
  BrandTagline,
  HeaderBar,
} from "../Home/Header/styled";

export const Page = styled.main`
  width: min(calc(100% - 1rem), 90rem);
  margin-inline: auto;
  padding-bottom: 1.5rem;

  @media (max-width: 600px) {
    & > ${HeaderBar} {
      gap: 0.4rem 0.65rem;
      padding-block: 0.35rem;
    }

    ${BrandMark} {
      inline-size: 1.8rem;
    }

    ${BrandName} {
      font-size: 1.25rem;
    }

    ${BrandTagline} {
      font-size: 0.75rem;
    }

    ${BrandTagline}::after {
      display: none;
    }

    & > ${HeaderBar} select {
      padding-block: 0.2rem;
      padding-inline: 0.45rem;
      font-size: 0.8rem;
    }
  }
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-block: 0.35rem 0.5rem;
`;

export const BackLink = styled.a`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  min-height: 44px;
  padding-inline: 0.35rem;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.85rem;
  font-weight: 700;
  text-underline-offset: 0.2em;
`;

export const GameTitle = styled.h2`
  min-width: 0;
  margin: 0;
  font-size: clamp(1rem, 3.8vw, 1.6rem);
  line-height: 1.2;
  overflow-wrap: anywhere;
`;

export const Board = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 0.5rem;

  @media (min-width: 62rem) {
    grid-template-columns: minmax(9rem, 1fr) minmax(0, 4fr) minmax(11rem, 1fr);
    gap: 0.85rem;
  }
`;

export const PlayPanel = styled.div`
  display: grid;
  justify-items: start;
  gap: 0.4rem;
  min-width: 0;
`;

export const GameFrame = styled.iframe`
  display: block;
  width: 100%;
  height: clamp(26rem, 76vh, 54rem);
  height: clamp(26rem, 76svh, 54rem);
  border: 0;
  border-radius: ${({ theme }) => theme.radii.button};
  background: #082b30;
`;

export const StoreLink = styled(Button)`
  padding: 0.35rem 0.7rem;
  border-color: ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.82rem;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;
