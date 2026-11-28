import games from "../../data/games";
import { useLanguage } from "../../Language";
import { GameLink, Links, MobileMenu, Panel, Toggle } from "./styled";

export default function GameList({ currentGameId }) {
  const { language } = useLanguage();
  const label = language === "pl" ? "Gry GameVibe" : "GameVibe games";

  const links = (
    <Links aria-label={label}>
      {games.map(({ id, title }) => (
        <GameLink
          key={id}
          href={`/${id}/`}
          aria-current={id === currentGameId ? "page" : undefined}
        >
          {title}
        </GameLink>
      ))}
    </Links>
  );

  return (
    <>
      <Panel>{links}</Panel>

      <MobileMenu>
        <Toggle>{label}</Toggle>
        {links}
      </MobileMenu>
    </>
  );
}
