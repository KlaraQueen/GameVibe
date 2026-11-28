import { useLanguage } from "../../Language";
import { InfoDescription, InfoSection, InfoTitle } from "./styled";

export default function Info() {
  const { text } = useLanguage();

  return (
    <InfoSection aria-labelledby="info-title">
      <InfoTitle id="info-title">{text.about}</InfoTitle>
      <InfoDescription>{text.aboutText}</InfoDescription>
    </InfoSection>
  );
}
