import { useLanguage } from "../../Language";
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

export default function Header() {
  const { text } = useLanguage();

  return (
    <HeaderBar>
      <Brand as="a" href="/" aria-label="GameVibe">
        <BrandMark aria-hidden="true" />
        <BrandName>
          Game<BrandVibe>Vibe</BrandVibe>
        </BrandName>
        <BrandTagline>{text.tagline}</BrandTagline>
      </Brand>

      <HeaderActions>
        <LanguagePicker />
        <Login />
      </HeaderActions>
    </HeaderBar>
  );
}
