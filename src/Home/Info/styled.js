import styled from "styled-components";

export const InfoSection = styled.section`
  padding-top: 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

export const InfoTitle = styled.h2`
  margin: 0 0 0.5rem;
`;

export const InfoDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
`;
