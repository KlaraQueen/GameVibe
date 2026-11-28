import { useLanguage } from "../../../Language";
import {
  Card,
  CardLink,
  Cover,
  CoverImage,
  Details,
  FallbackIcon,
  PlayLabel,
  Title,
} from "./styled";

export default function GameCard({ game }) {
  const { language } = useLanguage();
  const { id, title, emoji, coverImage } = game;

  return (
    <Card>
      <CardLink href={`/${id}/`}>
        <Cover>
          {coverImage ? (
            <CoverImage src={coverImage} alt="" />
          ) : (
            <FallbackIcon aria-hidden="true">{emoji}</FallbackIcon>
          )}
        </Cover>

        <Details>
          <Title>{title}</Title>
          <PlayLabel>{language === "pl" ? "Zagraj →" : "Play →"}</PlayLabel>
        </Details>
      </CardLink>
    </Card>
  );
}
