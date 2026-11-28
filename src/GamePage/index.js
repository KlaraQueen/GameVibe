import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import GameList from "./GameList";
import {
  BackLink,
  Board,
  DesktopGameList,
  GameFrame,
  GameTitle,
  Page,
  PlayPanel,
  StoreLink,
} from "./styled";

export default function GamePage({ game }) {
  const { language } = useLanguage();
  const { id, title, webUrl, playStoreUrl } = game;
  const isPolish = language === "pl";

  return (
    <Page>
      <Header />

      <Board>
        <DesktopGameList>
          <GameList currentGameId={id} />
        </DesktopGameList>

        <PlayPanel aria-labelledby="game-title">
          <BackLink href="/#gry">
            {isPolish ? "← Wróć do listy gier" : "← Back to games"}
          </BackLink>

          <GameTitle id="game-title">{title}</GameTitle>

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
