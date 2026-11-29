import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import FullscreenGame from "./FullscreenGame";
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
  Toolbar,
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
          <Toolbar>
            <BackLink href="/#gry">
              {isPolish ? "← Lista gier" : "← All games"}
            </BackLink>

            {playStoreUrl && (
              <StoreLink as="a" href={playStoreUrl}>
                {isPolish ? "Pobierz z Google Play" : "Get it on Google Play"}
              </StoreLink>
            )}
          </Toolbar>

          <GameTitle id="game-title">{title}</GameTitle>

          <FullscreenGame language={language}>
            <GameFrame src={webUrl} title={title} allowFullScreen />
          </FullscreenGame>
        </PlayPanel>

        <AdSlot />
      </Board>
    </Page>
  );
}
