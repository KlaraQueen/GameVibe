import { useId } from "react";
import { useLanguage } from "../../../../Language";
import {
  EmailField,
  EmailForm,
  EmailInput,
  FormLinks,
  Message,
  SectionTitle,
  SubmitButton,
  TextButton,
} from "./styled";
import useEmailLogin from "./useEmailLogin";

const labels = {
  pl: {
    back: "← Wstecz",
    signIn: "Zaloguj się",
    register: "Załóż konto",
    reset: "Wyślij link do resetu",
    resetTitle: "Resetowanie hasła",
    forgot: "Nie pamiętam hasła",
    email: "Adres e-mail",
    password: "Hasło",
    newPassword: "Utwórz hasło",
    loading: "Chwileczkę…",
    invalidCredentials: "Nieprawidłowy adres e-mail lub hasło.",
    weakPassword: "Wybierz silniejsze hasło.",
    tryLater: "Zbyt wiele prób. Spróbuj ponownie później.",
    resetSent:
      "Jeśli dla tego adresu istnieje konto, otrzymasz wiadomość z linkiem do resetu hasła.",
    error: "Nie udało się wykonać tej operacji. Spróbuj ponownie.",
  },
  en: {
    back: "← Back",
    signIn: "Sign in",
    register: "Create an account",
    reset: "Send reset link",
    resetTitle: "Reset your password",
    forgot: "Forgot your password?",
    email: "Email address",
    password: "Password",
    newPassword: "Create a password",
    loading: "Please wait…",
    invalidCredentials: "Incorrect email address or password.",
    weakPassword: "Choose a stronger password.",
    tryLater: "Too many attempts. Please try again later.",
    resetSent:
      "If an account exists for that address, you’ll receive a password reset link.",
    error: "Something went wrong. Please try again.",
  },
};

export default function EmailLogin({ onBack }) {
  const { language } = useLanguage();
  const text = labels[language] ?? labels.pl;
  const emailId = useId();
  const passwordId = useId();
  const {
    mode,
    changeMode,
    email,
    setEmail,
    password,
    setPassword,
    busy,
    status,
    submit,
  } = useEmailLogin();

  const registering = mode === "register";
  const resetting = mode === "reset";

  return (
    <EmailForm onSubmit={submit}>
      <TextButton
        type="button"
        disabled={busy}
        onClick={mode === "signIn" ? onBack : () => changeMode("signIn")}
      >
        {text.back}
      </TextButton>

      {registering && <SectionTitle>{text.register}</SectionTitle>}
      {resetting && <SectionTitle>{text.resetTitle}</SectionTitle>}

      <EmailField htmlFor={emailId}>{text.email}</EmailField>
      <EmailInput
        id={emailId}
        type="email"
        autoComplete={resetting ? "email" : "username"}
        required
        value={email}
        disabled={busy}
        onChange={(event) => setEmail(event.target.value)}
      />

      {!resetting && (
        <>
          <EmailField htmlFor={passwordId}>
            {registering ? text.newPassword : text.password}
          </EmailField>
          <EmailInput
            id={passwordId}
            type="password"
            autoComplete={registering ? "new-password" : "current-password"}
            required
            value={password}
            disabled={busy}
            onChange={(event) => setPassword(event.target.value)}
          />
        </>
      )}

      <SubmitButton type="submit" disabled={busy}>
        {busy ? text.loading : text[mode]}
      </SubmitButton>

      {status && <Message role="status">{text[status]}</Message>}

      {mode === "signIn" && (
        <FormLinks>
          <TextButton
            type="button"
            disabled={busy}
            onClick={() => changeMode("register")}
          >
            {text.register}
          </TextButton>
          <TextButton
            type="button"
            disabled={busy}
            onClick={() => changeMode("reset")}
          >
            {text.forgot}
          </TextButton>
        </FormLinks>
      )}
    </EmailForm>
  );
}
