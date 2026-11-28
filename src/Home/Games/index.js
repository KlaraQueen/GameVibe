import games from "../../data/games";
import { useLanguage } from "../../Language";
import GameCard from "./GameCard";
import { GameGrid, GamesSection, GamesTitle } from "./styled";

export default function Games() {
  const { text } = useLanguage();

  return (
    <GamesSection id="gry" aria-labelledby="games-title">
      <GamesTitle id="games-title">{text.games}</GamesTitle>

      <GameGrid>
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </GameGrid>
    </GamesSection>
  );
}
