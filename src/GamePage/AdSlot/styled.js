import styled from "styled-components";

export const AdArea = styled.aside`
  display: grid;
  place-items: center;
  min-width: 0;
  min-height: 5rem;
  padding: 0.75rem;
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.button};
  color: ${({ theme }) => theme.colors.muted};
  text-align: center;

  @media (min-width: 62rem) {
    min-height: 15rem;
  }
`;
