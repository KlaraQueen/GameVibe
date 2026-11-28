import styled from "styled-components";

export const HomeLayout = styled.div`
  width: min(calc(100% - 1.5rem), 96rem);
  margin-inline: auto;
  padding-block: clamp(0.75rem, 2vw, 1.5rem) 2rem;
`;

export const HomePanel = styled.main`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 1rem;
  margin-top: 1rem;

  @media (min-width: 48rem) {
    grid-template-columns: auto minmax(0, 1fr);
    gap: 1.25rem;
  }
`;

export const Content = styled.div`
  display: grid;
  gap: clamp(1.5rem, 4vw, 2.5rem);
  min-width: 0;
`;
