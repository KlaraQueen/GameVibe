import styled from "styled-components";

export const Page = styled.main`
  --privacy-page: #333d49;
  --privacy-surface: #414d5b;
  --privacy-text: #f7f4ed;
  --privacy-border: #687485;
  --privacy-accent: #f2bf7f;

  box-sizing: border-box;
  min-height: 100vh;
  padding: clamp(16px, 5vw, 48px);
  background: var(--privacy-page);
  color: var(--privacy-text);
  line-height: 1.65;
`;

export const Content = styled.article`
  box-sizing: border-box;
  max-width: 52rem;
  margin-inline: auto;
  padding: clamp(20px, 5vw, 48px);
  border: 1px solid var(--privacy-border);
  border-radius: 20px;
  background: var(--privacy-surface);

  p {
    margin: 0.75rem 0 0;
  }

  a {
    color: var(--privacy-accent);
    text-underline-offset: 0.18em;
  }

  a:focus-visible {
    outline: 2px solid var(--privacy-accent);
    outline-offset: 4px;
  }

  a,
  code {
    overflow-wrap: anywhere;
  }
`;

export const Heading = styled.h1`
  margin: 0;
  font-size: clamp(1.9rem, 5vw, 2.85rem);
  line-height: 1.15;
`;

export const Section = styled.section`
  margin-top: 1.65rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--privacy-border);
`;

export const SectionHeading = styled.h2`
  margin: 0;
  font-size: clamp(1.15rem, 3vw, 1.4rem);
  line-height: 1.25;
`;

export const BackLink = styled.a`
  display: inline-block;
  margin-top: 2rem;
  font-weight: 700;
`;
