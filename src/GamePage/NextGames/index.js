import GameName from "../../components/GameName";
import games from "../../data/games";
import {
  Cover,
  CoverPlaceholder,
  GameCard,
  GameName as CardTitle,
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
        {games.map((game) => {
          const { id, coverImage, emoji } = game;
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

                <CardTitle>
                  <GameName game={game} />
                </CardTitle>

                {isCurrent && <CardTitle>{text.current}</CardTitle>}
              </GameCard>
            </li>
          );
        })}
      </NextGamesGrid>
    </NextGamesSection>
  );
}
