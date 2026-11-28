import Footer from "../components/Footer";
import games from "../data/games";
import GamePage from "../GamePage";
import Home from "../Home";
import { SiteLayout } from "./styled";

export default function Site() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const game = games.find(({ id }) => path === `/${id}`);

  return (
    <SiteLayout>
      {game ? <GamePage game={game} /> : <Home />}
      <Footer />
    </SiteLayout>
  );
}
