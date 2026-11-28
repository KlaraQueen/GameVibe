import Button from "../../../components/Button";
import { useLanguage } from "../../../Language";
import { Card, Description, Icon, Title } from "./styled";

export default function GameCard({ game }) {
  const { language, text } = useLanguage();
  const { title, description, emoji, playStoreUrl } = game;

  return (
    <Card>
      <Icon aria-hidden="true">{emoji}</Icon>
      <Title>{title}</Title>
      <Description>{description[language] ?? description.pl}</Description>

      {playStoreUrl && (
        <Button as="a" href={playStoreUrl}>
          {text.googlePlay}
        </Button>
      )}
    </Card>
  );
}
