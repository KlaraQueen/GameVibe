import gamePageLabels from "../data/gamePageLabels";
import Header from "../Home/Header";
import { useLanguage } from "../Language";
import AdSlot from "./AdSlot";
import FullscreenGame from "./FullscreenGame";
import GameDetails from "./GameDetails";
import useGameViews from "./GameViews/useGameViews";
import NextGames from "./NextGames";
import { Board, GameFrame, Page, PlayPanel, Sidebar } from "./styled";

export default function GamePage({ game }) {
  const { language } = useLanguage();
  const text = gamePageLabels[language] ?? gamePageLabels.pl;
  const { views, recordView } = useGameViews(game.id);

  return (
    <Page>
      <Header />

      <Board>
        <PlayPanel aria-labelledby="game-title">
          <FullscreenGame language={language}>
            <GameFrame
              key={game.id}
              src={game.webUrl}
              title={game.title}
              allowFullScreen
              onLoad={recordView}
            />
          </FullscreenGame>

          <GameDetails
            game={game}
            language={language}
            text={text}
            views={views}
          />
        </PlayPanel>

        <Sidebar>
          <AdSlot />
          <NextGames currentGameId={game.id} text={text} />
        </Sidebar>
      </Board>
    </Page>
  );
}
