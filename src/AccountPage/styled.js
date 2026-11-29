import styled from "styled-components";

export const AccountShell = styled.div`
  width: min(100% - 32px, 1120px);
  margin: 0 auto;
`;

export const AccountMain = styled.main`
  display: grid;
  gap: 16px;
  width: min(100%, 580px);
  margin: clamp(24px, 5vw, 56px) auto;

  > h1,
  > p {
    margin: 0;
  }

  > a {
    justify-self: start;
    color: inherit;
    text-underline-offset: 4px;
  }
`;
