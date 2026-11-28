import { useLanguage } from "../../../Language";
import { Account, ErrorMessage, LoginButton } from "./styled";
import useGoogleLogin from "./useGoogleLogin";

const labels = {
  pl: {
    signIn: "Zaloguj się przez Google",
    signOut: "Wyloguj",
    loading: "Chwileczkę…",
    error: "Coś poszło nie tak. Spróbuj ponownie.",
    blocked: "Przeglądarka zablokowała okno logowania.",
  },
  en: {
    signIn: "Sign in with Google",
    signOut: "Sign out",
    loading: "Please wait…",
    error: "Something went wrong. Try again.",
    blocked: "Your browser blocked the sign-in window.",
  },
};

export default function GoogleLogin() {
  const { language } = useLanguage();
  const { user, ready, busy, errorCode, toggleLogin } = useGoogleLogin();
  const text = labels[language] ?? labels.pl;

  const buttonLabel =
    !ready || busy ? text.loading : user ? text.signOut : text.signIn;

  return (
    <Account>
      <LoginButton
        type="button"
        disabled={!ready || busy}
        onClick={toggleLogin}
      >
        {buttonLabel}
      </LoginButton>

      {errorCode && (
        <ErrorMessage role="status">
          {errorCode === "auth/popup-blocked" ? text.blocked : text.error}
        </ErrorMessage>
      )}
    </Account>
  );
}
