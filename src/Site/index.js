import AccountPage from "../AccountPage";
import Footer from "../components/Footer";
import games from "../data/games";
import GamePage from "../GamePage";
import Home from "../Home";
import Header from "../Home/Header";
import Sidebar from "../Home/Sidebar";
import RobotDefensePrivacy from "../RobotDefensePrivacy";
import { SiteBody, SiteContent, SiteLayout, SiteShell } from "./styled";

export default function Site() {
  const path = window.location.pathname.replace(/\/+$/, "");

  if (path === "/robot-defense/polityka-prywatnosci") {
    return <RobotDefensePrivacy />;
  }

  const game = games.find(({ id }) => path === `/${id}`);

  let content = <Home />;

  if (path === "/konto") {
    content = <AccountPage />;
  } else if (game) {
    content = <GamePage game={game} />;
  }

  return (
    <SiteLayout>
      <SiteShell>
        <Header />

        <SiteBody>
          <Sidebar />
          <SiteContent>{content}</SiteContent>
        </SiteBody>
      </SiteShell>

      <Footer />
    </SiteLayout>
  );
}
