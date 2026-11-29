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

export default function NextGames({ currentGameId, title }) {
  const recommendations = games
    .filter(({ id }) => id !== currentGameId)
    .slice(0, 6);

  if (recommendations.length === 0) return null;

  return (
    <NextGamesSection aria-labelledby="next-games-title">
      <NextGamesTitle id="next-games-title">{title}</NextGamesTitle>

      <NextGamesGrid>
        {recommendations.map(({ id, title: gameTitle, coverImage, emoji }) => (
          <li key={id}>
            <GameCard href={`/${id}/`}>
              {coverImage ? (
                <Cover src={coverImage} alt="" loading="lazy" />
              ) : (
                <CoverPlaceholder aria-hidden="true">
                  {emoji ?? "🎮"}
                </CoverPlaceholder>
              )}

              <GameName>{gameTitle}</GameName>
            </GameCard>
          </li>
        ))}
      </NextGamesGrid>
    </NextGamesSection>
  );
}
