import Button from "../../../components/Button";
import { useLanguage } from "../../../Language";
import { Card, Description, Title } from "./styled";

export default function GameCard({ game }) {
  const { language } = useLanguage();
  const { id, title, description } = game;

  return (
    <Card>
      <Title>{title}</Title>
      <Description>{description[language] ?? description.pl}</Description>

      <Button as="a" href={`/${id}/`}>
        {language === "pl" ? "Zagraj" : "Play"}
      </Button>
    </Card>
  );
}
