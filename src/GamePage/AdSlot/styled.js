import styled from "styled-components";

export const CardLink = styled.a`
  display: block;
  min-width: 0;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.button};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  box-shadow: 0 3px 12px rgb(25 27 31 / 6%);

  &:hover {
    border-color: ${({ theme }) => theme.colors.muted};
  }

  @media (min-width: 36rem) and (max-width: 61.99rem) {
    max-width: 24rem;
  }
`;

export const Photo = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: center 35%;
  background: ${({ theme }) => theme.colors.background};
`;

export const Details = styled.div`
  display: grid;
  justify-items: start;
  gap: 0.35rem;
  padding: 0.85rem;
`;

export const SupportLabel = styled.span`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.75rem;
`;

export const CardTitle = styled.h3`
  margin: 0;
  font-size: 1.05rem;
  line-height: 1.2;
`;

export const LinkLabel = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  margin-top: 0.25rem;
  padding: 0.3rem 0.65rem;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.accentText};
  font-size: 0.8rem;
  font-weight: 700;

  ${CardLink}:hover & {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;
