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
    width: 20px;
    height: 20px;
    background:
      linear-gradient(currentColor 0 0) 0 var(--top-bar) / 7px 2px,
      linear-gradient(currentColor 0 0) 100% var(--top-bar) / 7px 2px,
      linear-gradient(currentColor 0 0) 0 var(--bottom-bar) / 7px 2px,
      linear-gradient(currentColor 0 0) 100% var(--bottom-bar) / 7px 2px,
      linear-gradient(currentColor 0 0) var(--left-bar) 0 / 2px 7px,
      linear-gradient(currentColor 0 0) var(--right-bar) 0 / 2px 7px,
      linear-gradient(currentColor 0 0) var(--left-bar) 100% / 2px 7px,
      linear-gradient(currentColor 0 0) var(--right-bar) 100% / 2px 7px;
    background-repeat: no-repeat;

    --top-bar: ${({ $expanded }) => ($expanded ? "5px" : "0")};
    --bottom-bar: ${({ $expanded }) => ($expanded ? "13px" : "18px")};
    --left-bar: ${({ $expanded }) => ($expanded ? "5px" : "0")};
    --right-bar: ${({ $expanded }) => ($expanded ? "13px" : "18px")};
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
