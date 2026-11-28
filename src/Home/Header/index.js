import { useLanguage } from "../../Language";
import GoogleLogin from "./GoogleLogin";
import HeaderActions from "./HeaderActions";
import LanguagePicker from "./LanguagePicker";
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
      <Brand>
        <BrandMark aria-hidden="true" />

        <BrandName>
          Game<BrandVibe>Vibe</BrandVibe>
        </BrandName>

        <BrandTagline>{text.tagline}</BrandTagline>
      </Brand>

      <HeaderActions>
        <LanguagePicker />
        <GoogleLogin />
      </HeaderActions>
    </HeaderBar>
  );
}
