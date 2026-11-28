import styled from "styled-components";

export const Card = styled.li`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  padding: clamp(1rem, 4vw, 1.4rem);
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: 0 3px 10px rgb(25 27 31 / 5%);

  & > a {
    margin-top: auto;
  }

  @media (max-width: 360px) {
    & > a {
      width: 100%;
    }
  }
`;

export const Icon = styled.span`
  display: grid;
  place-items: center;
  inline-size: 48px;
  block-size: 48px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: linear-gradient(
    145deg,
    ${({ theme }) => theme.colors.surface},
    ${({ theme }) => theme.colors.background}
  );
  font-size: 1.5rem;
  line-height: 1;
`;

export const Title = styled.h3`
  margin: 0.85rem 0 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.2rem;
  line-height: 1.25;
  letter-spacing: -0.025em;
  overflow-wrap: anywhere;
`;

export const Description = styled.p`
  margin: 0.4rem 0 1rem;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.95rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;
