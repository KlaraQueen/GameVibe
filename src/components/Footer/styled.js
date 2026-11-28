import styled from "styled-components";

export const FooterBar = styled.footer`
  flex-shrink: 0;
  width: min(calc(100% - 2rem), 70rem);
  margin-top: auto;
  margin-inline: auto;
  padding-block: 0.75rem 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;
