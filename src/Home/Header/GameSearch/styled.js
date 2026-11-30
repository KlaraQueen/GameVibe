import styled from "styled-components";

export const SearchWrap = styled.div`
  position: relative;
  flex: 0 1 420px;
  width: 100%;
  min-width: 0;

  @media (max-width: 540px) {
    flex-basis: 100%;
  }
`;

export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-inline: 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const SearchIcon = styled.span`
  position: relative;
  flex: 0 0 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-radius: 50%;
  color: ${({ theme }) => theme.colors.accent};

  &::after {
    position: absolute;
    right: -5px;
    bottom: -3px;
    width: 6px;
    height: 2px;
    border-radius: 1px;
    background: currentColor;
    transform: rotate(45deg);
    content: "";
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 7px 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
  }
`;

export const Results = styled.div`
  position: absolute;
  z-index: 5;
  top: calc(100% + 6px);
  inset-inline: 0;
  display: grid;
  padding: 5px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.panel};
`;

export const ResultLink = styled.a`
  padding: 9px 12px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.brandInk};
  }
`;

export const EmptyMessage = styled.p`
  margin: 0;
  padding: 9px 12px;
`;
