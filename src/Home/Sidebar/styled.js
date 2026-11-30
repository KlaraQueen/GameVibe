import styled from "styled-components";

export const Menu = styled.details`
  align-self: start;
  min-width: 0;
  padding: 6px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.panel};
`;

export const MenuToggle = styled.summary`
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  padding: 8px 10px;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 750;
  list-style: none;
  cursor: pointer;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover,
  ${Menu}[open] > & {
    background: rgb(255 255 255 / 6%);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: -2px;
  }
`;

export const MenuIcon = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 1.1rem;
  line-height: 1;
`;

export const MenuChevron = styled.span`
  width: 7px;
  height: 7px;
  margin-inline-start: auto;
  margin-inline-end: 3px;
  border-right: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  color: ${({ theme }) => theme.colors.muted};
  transform: rotate(45deg);

  ${Menu}[open] & {
    transform: rotate(225deg);
  }
`;

export const MenuLinks = styled.nav`
  display: grid;
  gap: 3px;
  margin-top: 6px;
`;

export const MenuLink = styled.a`
  display: block;
  padding: 9px 10px;
  border-radius: 8px;
  color: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  overflow-wrap: anywhere;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    background: rgb(255 255 255 / 8%);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: -2px;
  }
`;

export const CatalogLink = styled(MenuLink)`
  background: rgb(255 255 255 / 5%);
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 750;
`;

export const AccountRow = styled.div`
  padding: 10px 8px 8px;
`;

export const LanguageRow = styled.div`
  display: flex;
  justify-content: flex-start;
  margin: 0 5px;
  padding: 8px 3px 3px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  select {
    width: auto;
    min-width: 64px;
    min-height: 40px;
    padding: 4px 8px;
    border-radius: 8px;
    font-size: 0.8rem;
    font-weight: 700;
  }
`;
