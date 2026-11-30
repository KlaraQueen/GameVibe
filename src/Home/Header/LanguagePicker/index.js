import { useLanguage } from "../../../Language";
import { LanguageButton, LanguageSelect, LanguageSwitch } from "./styled";

const languages = [
  { code: "pl", short: "PL", name: "Polski" },
  { code: "en", short: "EN", name: "English" },
];

export default function LanguagePicker({ compact = false }) {
  const { language, setLanguage } = useLanguage();
  const label = language === "en" ? "Site language" : "Język strony";

  if (compact) {
    return (
      <LanguageSwitch role="group" aria-label={label}>
        {languages.map(({ code, short, name }) => (
          <LanguageButton
            key={code}
            type="button"
            lang={code}
            aria-label={name}
            aria-pressed={language === code}
            onClick={() => setLanguage(code)}
          >
            {short}
          </LanguageButton>
        ))}
      </LanguageSwitch>
    );
  }

  return (
    <LanguageSelect
      aria-label={label}
      value={language}
      onChange={(event) => setLanguage(event.target.value)}
    >
      {languages.map(({ code, name }) => (
        <option key={code} value={code} lang={code}>
          {name}
        </option>
      ))}
    </LanguageSelect>
  );
}
