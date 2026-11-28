import { useState } from "react";
import { reload, sendEmailVerification } from "firebase/auth";
import { auth } from "../../../../firebase";
import { useLanguage } from "../../../../Language";
import { Actions, Note, Panel, TextButton } from "./styled";

const labels = {
  pl: {
    title: "Potwierdź adres e-mail",
    resend: "Wyślij ponownie",
    check: "Sprawdź potwierdzenie",
    sent: "Wiadomość wysłana. Sprawdź też spam.",
    pending: "Adres jeszcze nie jest potwierdzony. Otwórz link z wiadomości.",
    limited: "Spróbuj ponownie za chwilę.",
    error: "Nie udało się wykonać tej operacji. Spróbuj ponownie.",
  },
  en: {
    title: "Verify your email address",
    resend: "Resend email",
    check: "Check verification",
    sent: "Email sent. Check your spam folder too.",
    pending: "Your address is still unverified. Open the link in the email.",
    limited: "Try again in a moment.",
    error: "Something went wrong. Please try again.",
  },
};

export default function EmailVerification({ user }) {
  const { language } = useLanguage();
  const text = labels[language] ?? labels.pl;
  const [verified, setVerified] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  if (!user?.email || user.emailVerified || verified) {
    return null;
  }

  async function handleAction(resend) {
    if (busy) return;

    setBusy(true);
    setStatus("");

    try {
      await reload(user);

      if (user.emailVerified) {
        setVerified(true);
        return;
      }

      if (resend) {
        auth.languageCode = language === "en" ? "en" : "pl";
        await sendEmailVerification(user, { url: "https://gamevibe.pl/" });
        setStatus("sent");
      } else {
        setStatus("pending");
      }
    } catch (error) {
      setStatus(error.code === "auth/too-many-requests" ? "limited" : "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel>
      <Note>{text.title}</Note>

      <Actions>
        <TextButton
          type="button"
          disabled={busy}
          onClick={() => handleAction(true)}
        >
          {text.resend}
        </TextButton>

        <TextButton
          type="button"
          disabled={busy}
          onClick={() => handleAction(false)}
        >
          {text.check}
        </TextButton>
      </Actions>

      {status && <Note role="status">{text[status]}</Note>}
    </Panel>
  );
}
