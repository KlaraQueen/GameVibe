import styled from "styled-components";

export const Link = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.8rem;
  text-underline-offset: 0.2em;
`;
