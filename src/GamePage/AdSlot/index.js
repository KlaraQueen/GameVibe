import { useLanguage } from "../../Language";
import { Card, FoundationName, ProfileLink, Title } from "./styled";

const profileUrl = "https://www.fundacjaavalon.pl/nasi_beneficjenci/21138/";

export default function AdSlot() {
  const { language } = useLanguage();
  const isPolish = language === "pl";

  return (
    <Card aria-labelledby="charity-title">
      <Title id="charity-title">
        {isPolish ? "Wsparcie charytatywne" : "Charity support"}
      </Title>
      <FoundationName>Fundacja Avalon</FoundationName>
      <ProfileLink href={profileUrl} target="_blank" rel="noopener noreferrer">
        {isPolish
          ? "Zobacz profil podopiecznego ↗"
          : "View beneficiary profile ↗"}
      </ProfileLink>
    </Card>
  );
}
