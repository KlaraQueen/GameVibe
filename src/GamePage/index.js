import Button from "../components/Button";
import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import GameList from "./GameList";
import { Board, GameFrame, GameTitle, Page, Toolbar } from "./styled";

export default function GamePage({ game }) {
  const { language } = useLanguage();
  const { id, title, webUrl, playStoreUrl } = game;
  const isPolish = language === "pl";

  return (
    <Page>
      <Header />

      <Toolbar>
        <Button as="a" href="/#gry">
          {isPolish ? "← Wszystkie gry" : "← All games"}
        </Button>

        <GameTitle>{title}</GameTitle>

        {playStoreUrl && (
          <Button as="a" href={playStoreUrl}>
            {isPolish ? "Pobierz z Google Play" : "Get it on Google Play"}
          </Button>
        )}
      </Toolbar>

      <Board>
        <GameList currentGameId={id} />
        <GameFrame src={webUrl} title={title} allowFullScreen />
        <AdSlot />
      </Board>
    </Page>
  );
}
