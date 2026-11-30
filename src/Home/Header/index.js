import { useLanguage } from "../../Language";
import GameSearch from "./GameSearch";
import HeaderActions from "./HeaderActions";
import LanguagePicker from "./LanguagePicker";
import Login from "./Login";
import {
  Brand,
  BrandMark,
  BrandName,
  BrandTagline,
  BrandVibe,
  HeaderBar,
} from "./styled";

export default function Header({ showActions = true }) {
  const { language, text } = useLanguage();

  return (
    <HeaderBar>
      <Brand as="a" href="/" aria-label="GameVibe">
        <BrandMark aria-hidden="true" />

        <BrandName>
          Game<BrandVibe>Vibe</BrandVibe>
        </BrandName>

        <BrandTagline>{text.tagline}</BrandTagline>
      </Brand>

      <GameSearch language={language} />

      {showActions && (
        <HeaderActions>
          <LanguagePicker />
          <Login />
        </HeaderActions>
      )}
    </HeaderBar>
  );
}
