import { useLanguage } from "../../Language";
import { AdArea } from "./styled";

export default function AdSlot() {
  const { language } = useLanguage();

  return (
    <AdArea>
      {language === "pl" ? "Miejsce na reklamę" : "Advertisement space"}
    </AdArea>
  );
}
