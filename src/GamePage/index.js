import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import FullscreenGame from "./FullscreenGame";
import GameList from "./GameList";
import {
  BackLink,
  Board,
  DesktopGameList,
  DownloadBar,
  DownloadIcon,
  GameFrame,
  GameTitle,
  Page,
  PlayPanel,
  Sidebar,
  StoreLink,
} from "./styled";

export default function GamePage({ game }) {
  const { language } = useLanguage();
  const { id, title, webUrl, playStoreUrl } = game;
  const isEnglish = language === "en";

  return (
    <Page>
      <Header />

      <Board>
        <Sidebar>
          <BackLink href="/#gry">
            <span aria-hidden="true">←</span>
            {isEnglish ? "All games" : "Lista gier"}
          </BackLink>

          <DesktopGameList>
            <GameList currentGameId={id} />
          </DesktopGameList>
        </Sidebar>

        <PlayPanel aria-labelledby="game-title">
          <GameTitle id="game-title">{title}</GameTitle>

          <FullscreenGame language={language}>
            <GameFrame src={webUrl} title={title} allowFullScreen />
          </FullscreenGame>

          {playStoreUrl && (
            <DownloadBar>
              <StoreLink href={playStoreUrl}>
                <DownloadIcon aria-hidden="true">↓</DownloadIcon>
                {isEnglish ? "Get it on Google Play" : "Pobierz z Google Play"}
              </StoreLink>
            </DownloadBar>
          )}
        </PlayPanel>

        <AdSlot />
      </Board>
    </Page>
  );
}
