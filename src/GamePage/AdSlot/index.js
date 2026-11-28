import { useState } from "react";
import { useLanguage } from "../../Language";
import { CardLink, CardTitle, Details, LinkLabel, Photo } from "./styled";

const profileUrl = "https://www.fundacjaavalon.pl/nasi_beneficjenci/21138/";
const photoUrl = `${process.env.PUBLIC_URL}/images/avalon-21138.jpg`;

export default function AdSlot() {
  const { language } = useLanguage();
  const [photoFailed, setPhotoFailed] = useState(false);
  const isPolish = language === "pl";

  return (
    <CardLink
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      $hasPhoto={!photoFailed}
    >
      {!photoFailed && (
        <Photo
          src={photoUrl}
          alt=""
          loading="lazy"
          onError={() => setPhotoFailed(true)}
        />
      )}

      <Details>
        <CardTitle>
          {isPolish
            ? "Wesprzyj podopiecznych Fundacji Avalon"
            : "Support the Avalon Foundation’s beneficiaries"}
        </CardTitle>
        <LinkLabel>
          {isPolish ? "Zobacz, jak to zrobić ↗" : "Find out how to help ↗"}
        </LinkLabel>
      </Details>
    </CardLink>
  );
}
