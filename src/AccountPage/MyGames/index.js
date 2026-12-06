import games from "../../data/games";
import {
  GameDetails,
  GameItem,
  GameName,
  GamesPanel,
  GamesTitle,
  ResumeLink,
  SavedGamesList,
  StatusMessage,
} from "./styled";
import useMyGames from "./useMyGames";

export default function MyGames({ uid, text }) {
  const { status, saves } = useMyGames(uid);
  const english = document.documentElement.lang === "en";
  const lastScoreLabel =
    text.lastScore ?? (english ? "Last score" : "Ostatni wynik");
  const nextWaveLabel = english ? "Next wave" : "Następna fala";

  const entries = games.flatMap((game) => {
    const save = saves.find((item) => item.id === game.id);
    return save ? [{ game, save }] : [];
  });

  return (
    <GamesPanel aria-labelledby="my-games-title">
      <GamesTitle id="my-games-title">{text.title}</GamesTitle>

      {status === "loading" && (
        <StatusMessage role="status">{text.loading}</StatusMessage>
      )}

      {status === "error" && (
        <StatusMessage role="alert">{text.error}</StatusMessage>
      )}

      {status === "ready" && entries.length === 0 && (
        <StatusMessage>{text.empty}</StatusMessage>
      )}

      {entries.length > 0 && (
        <SavedGamesList>
          {entries.map(({ game, save }) => {
            const isRobotDefense = game.id === "robot-defense";
            const resumeUrl = isRobotDefense
              ? `${game.webUrl}?continue=1`
              : `/${game.id}/`;

            return (
              <GameItem key={game.id}>
                <GameName>{game.title}</GameName>

                <GameDetails>
                  {isRobotDefense ? nextWaveLabel : text.level} {save.round}
                  {" · "}
                  {text.record} {save.bestScore}
                  {isRobotDefense && (
                    <>
                      {" · "}
                      {lastScoreLabel} {save.score}
                    </>
                  )}
                </GameDetails>

                <ResumeLink href={resumeUrl}>{text.resume}</ResumeLink>
              </GameItem>
            );
          })}
        </SavedGamesList>
      )}
    </GamesPanel>
  );
}
