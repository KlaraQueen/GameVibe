import gamePageLabels from "../data/gamePageLabels";
import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import FullscreenGame from "./FullscreenGame";
import NextGames from "./NextGames";
import {
  BackLink,
  Board,
  DownloadBar,
  DownloadIcon,
  GameFrame,
  GameHeading,
  GameTitle,
  Page,
  PlayPanel,
  Sidebar,
  StoreLink,
} from "./styled";

export default function GamePage({ game }) {
  const { language } = useLanguage();
  const text = gamePageLabels[language] ?? gamePageLabels.pl;
  const { id, title, webUrl, playStoreUrl } = game;

  return (
    <Page>
      <Header />

      <Board>
        <PlayPanel aria-labelledby="game-title">
          <GameHeading>
            <BackLink href="/#gry">
              <span aria-hidden="true">←</span>
              {text.back}
            </BackLink>

            <GameTitle id="game-title">{title}</GameTitle>
          </GameHeading>

          <FullscreenGame language={language}>
            <GameFrame src={webUrl} title={title} allowFullScreen />
          </FullscreenGame>

          {playStoreUrl && (
            <DownloadBar>
              <StoreLink href={playStoreUrl}>
                <DownloadIcon aria-hidden="true">↓</DownloadIcon>
                {text.download}
              </StoreLink>
            </DownloadBar>
          )}
        </PlayPanel>

        <Sidebar>
          <AdSlot />
          <NextGames currentGameId={id} title={text.nextGames} />
        </Sidebar>
      </Board>
    </Page>
  );
}
