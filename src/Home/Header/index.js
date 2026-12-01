import { useLanguage } from "../../Language";
import GameSearch from "./GameSearch";
import {
  Brand,
  BrandMark,
  BrandName,
  BrandTagline,
  BrandVibe,
  HeaderBar,
} from "./styled";

export default function Header() {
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
    </HeaderBar>
  );
}
