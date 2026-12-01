import styled, { createGlobalStyle, css } from "styled-components";

export const ScrollLock = createGlobalStyle`
  body {
    overflow: hidden;
  }
`;

const expandedFrame = css`
  width: 100%;
  height: 100%;
  background: #20242c;

  > iframe {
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

export const GameFrame = styled.div`
  position: relative;
  min-width: 0;

  &:fullscreen {
    ${expandedFrame}
  }

  ${({ $viewportFullscreen }) =>
    $viewportFullscreen &&
    css`
      position: fixed;
      inset: 0;
      z-index: 1000;
      ${expandedFrame}
    `}
`;

export const FullscreenButton = styled.button`
  position: absolute;
  z-index: 1;
  right: max(10px, env(safe-area-inset-right));
  bottom: max(10px, env(safe-area-inset-bottom));
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 10px;
  background: rgb(32 36 44 / 90%);
  color: #fff;
  cursor: pointer;

  &::before {
    content: "";
    width: 18px;
    height: 18px;
    background: currentColor;
    clip-path: ${({ $expanded }) =>
      $expanded
        ? `polygon(
            0 5px, 5px 5px, 5px 0, 7px 0, 7px 7px, 0 7px,
            0 11px, 7px 11px, 7px 18px, 5px 18px, 5px 13px, 0 13px,
            0 18px, 18px 18px, 18px 13px, 13px 13px, 13px 18px,
            11px 18px, 11px 11px, 18px 11px, 18px 7px, 11px 7px,
            11px 0, 13px 0, 13px 5px, 18px 5px, 18px 0, 0 0
          )`
        : `polygon(
            0 0, 7px 0, 7px 2px, 2px 2px, 2px 7px, 0 7px,
            0 11px, 2px 11px, 2px 16px, 7px 16px, 7px 18px,
            11px 18px, 11px 16px, 16px 16px, 16px 11px, 18px 11px,
            18px 7px, 16px 7px, 16px 2px, 11px 2px, 11px 0
          )`};
  }

  @media (hover: hover) {
    &:hover {
      background: #394352;
    }
  }

  &:focus-visible {
    outline: 2px solid #edbf88;
    outline-offset: 3px;
  }
`;
