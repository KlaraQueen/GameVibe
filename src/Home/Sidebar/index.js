import games from "../../data/games";
import { useLanguage } from "../../Language";
import { Menu, MenuLink, MenuNav, MenuToggle } from "./styled";

export default function Sidebar() {
  const { language, text } = useLanguage();
  const menuLabel = language === "pl" ? "Menu" : "Menu";

  function closeMenu(event) {
    const menu = event.currentTarget.closest("details");

    if (menu) {
      menu.open = false;
    }
  }

  return (
    <Menu>
      <MenuToggle>
        <span aria-hidden="true">☰</span>
        <span>{menuLabel}</span>
      </MenuToggle>

      <MenuNav aria-label={language === "pl" ? "Nawigacja" : "Navigation"}>
        <MenuLink href="#gry" onClick={closeMenu}>
          {text.games}
        </MenuLink>

        {games.map(({ id, title }) => (
          <MenuLink key={id} href={`/${id}/`}>
            {title}
          </MenuLink>
        ))}

        <MenuLink href="#info-title" onClick={closeMenu}>
          {text.about}
        </MenuLink>
      </MenuNav>
    </Menu>
  );
}
