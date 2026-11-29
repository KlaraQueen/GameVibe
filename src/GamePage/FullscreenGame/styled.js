import styled from "styled-components";

export const GameFrame = styled.div`
  position: relative;
  min-width: 0;

  &:fullscreen {
    width: 100%;
    height: 100%;
    background: #20242c;
  }

  &:fullscreen > iframe {
    display: block;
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
  position: absolute;
  z-index: 1;
  top: 10px;
  right: 10px;
  display: none;
  max-width: calc(100% - 20px);
  flex-direction: column-reverse;
  align-items: flex-end;
  gap: 6px;

  @media (min-width: 768px) and (hover: hover) and (pointer: fine) {
    display: flex;
  }

  ${GameFrame}:fullscreen & {
    display: flex;
    top: max(12px, env(safe-area-inset-top));
    right: max(12px, env(safe-area-inset-right));
  }
`;

export const FullscreenButton = styled.button`
  min-height: 36px;
  padding: 6px 10px;
  border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 9px;
  background: rgb(32 36 44 / 90%);
  color: #fff;
  font: inherit;
  font-size: 0.8125rem;
  cursor: pointer;

  &:hover {
    background: #394352;
  }

  &:focus-visible {
    outline: 2px solid #edbf88;
    outline-offset: 3px;
  }
`;

export const Notice = styled.span`
  max-width: 240px;
  padding: 6px 9px;
  border-radius: 8px;
  background: #20242c;
  color: #fff;
  font-size: 0.8125rem;
`;
