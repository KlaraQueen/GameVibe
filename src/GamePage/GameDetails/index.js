import GameName from "../../components/GameName";
import {
  Actions,
  Description,
  Details,
  GameTitle,
  StoreLink,
  Views,
  Year,
} from "./styled";

export default function GameDetails({ game, language, text, views }) {
  const { year, about, description, playStoreUrl } = game;
  const summary =
    about?.[language] ??
    description?.[language] ??
    about?.pl ??
    description?.pl;
  const locale = language === "en" ? "en-GB" : "pl-PL";

  return (
    <Details aria-labelledby="game-title">
      <GameTitle id="game-title">
        <GameName game={game} />
      </GameTitle>

      {year && (
        <Year>
          {text.year} {year}
        </Year>
      )}

      {summary && <Description>{summary}</Description>}

      <Views>
        {text.views}
        <strong>{views == null ? "—" : views.toLocaleString(locale)}</strong>
      </Views>

      {playStoreUrl && (
        <Actions>
          <StoreLink href={playStoreUrl}>
            <span aria-hidden="true">↓</span>
            {text.download}
          </StoreLink>
        </Actions>
      )}
    </Details>
  );
}
