import styled from "styled-components";

export const GameFrame = styled.div`
  min-width: 0;

  &:fullscreen {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    background: #20242c;
  }

  &:fullscreen > iframe {
    display: block;
    flex: 1 1 0;
    width: 100%;
    height: 100%;
    min-height: 0;
    max-height: none;
    border: 0;
    border-radius: 0;
    aspect-ratio: auto;
  }
`;

export const Controls = styled.div`
  display: none;

  @media (min-width: 768px) and (hover: hover) and (pointer: fine) {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 8px 0;
  }

  ${GameFrame}:fullscreen & {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 8px 12px;
    color: #fff;
  }
`;

export const FullscreenButton = styled.button`
  min-height: 36px;
  padding: 6px 12px;
  border: 1px solid #667181;
  border-radius: 10px;
  background: #394352;
  color: #fff;
  font: inherit;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    background: #4b586a;
  }

  &:focus-visible {
    outline: 2px solid #edbf88;
    outline-offset: 3px;
  }
`;

export const Notice = styled.span`
  font-size: 0.875rem;
`;
