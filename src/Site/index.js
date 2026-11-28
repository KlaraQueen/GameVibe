import GamePage from "../GamePage";
import Home from "../Home";
import games from "../data/games";

export default function Site() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const game = games.find(({ id }) => path === `/${id}`);

  return game ? <GamePage game={game} /> : <Home />;
}
