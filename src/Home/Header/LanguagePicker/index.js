import { useLanguage } from "../../../Language";
import { LanguageSelect } from "./styled";

export default function LanguagePicker() {
  const { language, setLanguage, text } = useLanguage();

  return (
    <LanguageSelect
      aria-label={text.language}
      value={language}
      onChange={(event) => setLanguage(event.target.value)}
    >
      <option value="pl" lang="pl">
        Polski
      </option>
      <option value="en" lang="en">
        English
      </option>
    </LanguageSelect>
  );
}
