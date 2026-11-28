import { useLanguage } from "../../Language";
import { Link } from "./styled";

export default function PrivacyLink() {
  const { language } = useLanguage();

  return (
    <Link href="/polityka-prywatnosci/index.html" hrefLang="pl">
      {language === "en" ? "Privacy policy (Polish)" : "Polityka prywatności"}
    </Link>
  );
}
