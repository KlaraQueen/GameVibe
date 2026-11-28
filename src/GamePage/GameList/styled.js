import styled from "styled-components";

export const Panel = styled.aside`
  display: none;

  @media (min-width: 62rem) {
    display: block;
  }
`;

export const MobileMenu = styled.details`
  @media (min-width: 62rem) {
    display: none;
  }
`;

export const Toggle = styled.summary`
  min-height: 44px;
  padding: 0.65rem;
  cursor: pointer;
`;

export const Links = styled.nav`
  display: grid;
  gap: 0.25rem;
  padding: 0.4rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.button};
  background: ${({ theme }) => theme.colors.surface};
`;

export const GameLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0.4rem 0.65rem;
  border-radius: 8px;
  text-decoration: none;
  overflow-wrap: anywhere;

  &:hover,
  &[aria-current="page"] {
    background: ${({ theme }) => theme.colors.background};
  }
`;
