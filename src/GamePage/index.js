import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import GameList from "./GameList";
import {
  BackLink,
  Board,
  GameFrame,
  GameTitle,
  Page,
  PlayPanel,
  StoreLink,
  Toolbar,
} from "./styled";

export default function GamePage({ game }) {
  const { language } = useLanguage();
  const { id, title, webUrl, playStoreUrl } = game;
  const isPolish = language === "pl";

  return (
    <Page>
      <Header />

      <Toolbar>
        <BackLink href="/#gry">{isPolish ? "← Gry" : "← Games"}</BackLink>
        <GameTitle>{title}</GameTitle>
      </Toolbar>

      <Board>
        <GameList currentGameId={id} />

        <PlayPanel>
          <GameFrame src={webUrl} title={title} allowFullScreen />

          {playStoreUrl && (
            <StoreLink as="a" href={playStoreUrl}>
              {isPolish ? "Pobierz z Google Play" : "Get it on Google Play"}
            </StoreLink>
          )}
        </PlayPanel>

        <AdSlot />
      </Board>
    </Page>
  );
}
