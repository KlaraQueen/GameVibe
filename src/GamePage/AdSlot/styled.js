import styled from "styled-components";

export const Card = styled.aside`
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  padding: 0.85rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.button};
  background: ${({ theme }) => theme.colors.surface};
`;

export const Title = styled.h3`
  margin: 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.8rem;
  font-weight: 650;
`;

export const FoundationName = styled.p`
  margin: 0;
  font-size: 1rem;
  font-weight: 750;
`;

export const ProfileLink = styled.a`
  display: flex;
  align-items: center;
  justify-self: start;
  min-height: 44px;
  font-size: 0.85rem;
  font-weight: 700;
  text-underline-offset: 0.2em;
  overflow-wrap: anywhere;
`;
