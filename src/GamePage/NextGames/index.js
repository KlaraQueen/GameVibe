import games from "../../data/games";
import {
  Cover,
  CoverPlaceholder,
  GameCard,
  GameName,
  NextGamesGrid,
  NextGamesSection,
  NextGamesTitle,
} from "./styled";

export default function NextGames({ currentGameId, text }) {
  if (games.length === 0) return null;

  return (
    <NextGamesSection aria-labelledby="game-list-title">
      <NextGamesTitle id="game-list-title">{text.games}</NextGamesTitle>

      <NextGamesGrid>
        {games.map(({ id, title, coverImage, emoji }) => {
          const isCurrent = id === currentGameId;

          return (
            <li key={id}>
              <GameCard
                as={isCurrent ? "div" : "a"}
                href={isCurrent ? undefined : `/${id}/`}
                aria-current={isCurrent ? "page" : undefined}
              >
                {coverImage ? (
                  <Cover src={coverImage} alt="" loading="lazy" />
                ) : (
                  <CoverPlaceholder aria-hidden="true">
                    {emoji ?? "🎮"}
                  </CoverPlaceholder>
                )}

                <GameName>{title}</GameName>
                {isCurrent && <GameName>{text.current}</GameName>}
              </GameCard>
            </li>
          );
        })}
      </NextGamesGrid>
    </NextGamesSection>
  );
}
