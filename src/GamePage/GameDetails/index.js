import {
  Actions,
  BackLink,
  Description,
  Details,
  GameTitle,
  StoreLink,
  Year,
} from "./styled";

export default function GameDetails({ game, language, text }) {
  const { title, year, about, description, playStoreUrl } = game;
  const summary =
    about?.[language] ??
    description?.[language] ??
    about?.pl ??
    description?.pl;

  return (
    <Details aria-labelledby="game-title">
      <GameTitle id="game-title">{title}</GameTitle>

      {year && (
        <Year>
          {text.year} {year}
        </Year>
      )}

      {summary && <Description>{summary}</Description>}

      <Actions>
        {playStoreUrl && (
          <StoreLink href={playStoreUrl}>
            <span aria-hidden="true">↓</span>
            {text.download}
          </StoreLink>
        )}

        <BackLink href="/#gry">
          <span aria-hidden="true">←</span>
          {text.back}
        </BackLink>
      </Actions>
    </Details>
  );
}
