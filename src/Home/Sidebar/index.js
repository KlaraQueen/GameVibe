import GameName from "../../components/GameName";
import games from "../../data/games";
import sidebarLabels from "../../data/sidebarLabels";
import { useLanguage } from "../../Language";
import LanguagePicker from "../Header/LanguagePicker";
import Login from "../Header/Login";
import {
  AccountRow,
  CatalogLink,
  LanguageRow,
  Menu,
  MenuChevron,
  MenuIcon,
  MenuLink,
  MenuLinks,
  MenuToggle,
} from "./styled";

export default function Sidebar() {
  const { language } = useLanguage();
  const text = sidebarLabels[language] ?? sidebarLabels.pl;

  return (
    <Menu>
      <MenuToggle>
        <MenuIcon aria-hidden="true">☰</MenuIcon>
        {text.menu}
        <MenuChevron aria-hidden="true" />
      </MenuToggle>

      <MenuLinks aria-label={text.navigation}>
        <CatalogLink href="/#gry">{text.games}</CatalogLink>
        {games.map((game) => (
          <MenuLink key={game.id} href={`/${game.id}/`}>
            <GameName game={game} />
          </MenuLink>
        ))}
      </MenuLinks>

      <AccountRow>
        <Login />
      </AccountRow>

      <LanguageRow>
        <LanguagePicker compact />
      </LanguageRow>
    </Menu>
  );
}
