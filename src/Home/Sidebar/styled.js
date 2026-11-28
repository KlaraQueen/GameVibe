import styled from "styled-components";

export const Menu = styled.details`
  min-width: 0;
  padding: 0.3rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.panel};

  @media (min-width: 48rem) {
    position: sticky;
    top: 1rem;
    width: 4.25rem;

    &[open] {
      width: 13rem;
    }
  }
`;

export const MenuToggle = styled.summary`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-height: 44px;
  padding: 0.4rem 0.65rem;
  border-radius: ${({ theme }) => theme.radii.button};
  list-style: none;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  & > span:first-child {
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1.15rem;
    line-height: 1;
  }

  &:hover,
  ${Menu}[open] & {
    background: ${({ theme }) => theme.colors.surfaceRaised};
  }

  @media (min-width: 48rem) {
    ${Menu}:not([open]) & {
      justify-content: center;
    }

    ${Menu}:not([open]) & > span:last-child {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  }
`;

export const MenuNav = styled.nav`
  display: grid;
  gap: 0.2rem;
  margin-top: 0.35rem;
`;

export const MenuLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 44px;
  padding: 0.45rem 0.7rem;
  border-radius: ${({ theme }) => theme.radii.button};
  font-size: 0.88rem;
  font-weight: 650;
  text-decoration: none;
  overflow-wrap: anywhere;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.surfaceRaised};
    color: ${({ theme }) => theme.colors.accent};
  }
`;
