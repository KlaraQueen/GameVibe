import styled from "styled-components";

export const Card = styled.li`
  min-width: 0;
  max-width: 32rem;
`;

export const CoverImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const PlayLabel = styled.span`
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.85rem;
  font-weight: 750;
`;

export const CardLink = styled.a`
  display: block;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.card};
  background: ${({ theme }) => theme.colors.surface};
  box-shadow: ${({ theme }) => theme.shadows.card};
  text-decoration: none;

  &:focus-visible {
    border-color: ${({ theme }) => theme.colors.accent};
  }

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme }) => theme.colors.accent};
      background: ${({ theme }) => theme.colors.surfaceRaised};
    }
  }

  @media (hover: hover) and (prefers-reduced-motion: no-preference) {
    transition:
      transform 160ms ease,
      border-color 160ms ease;

    ${CoverImage} {
      transition: transform 240ms ease;
    }

    &:hover {
      transform: translateY(-4px);
    }

    &:hover ${CoverImage} {
      transform: scale(1.045);
    }
  }
`;

export const Cover = styled.div`
  display: grid;
  place-items: center;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, #665043, #403941);
`;

export const FallbackIcon = styled.span`
  font-size: clamp(2.5rem, 9vw, 4.5rem);
  line-height: 1;
`;

export const Details = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
  padding: 0.75rem 0.9rem;
`;

export const Title = styled.h3`
  min-width: 0;
  margin: 0;
  font-size: clamp(1rem, 3vw, 1.2rem);
  line-height: 1.2;
  overflow-wrap: anywhere;
`;
