import { useEffect, useId, useRef, useState } from "react";
import { useLanguage } from "../../../Language";
import EmailLogin from "./EmailLogin";
import useGoogleLogin from "./GoogleLogin/useGoogleLogin";
import EmailVerification from "./EmailVerification";
import labels from "./labels";
import {
  Account,
  CloseButton,
  Dialog,
  DialogHeader,
  DialogTitle,
  ErrorMessage,
  LoginButton,
  Methods,
  ProviderButton,
} from "./styled";

export default function Login() {
  const { language } = useLanguage();
  const { user, ready, busy, errorCode, toggleLogin } = useGoogleLogin();
  const [emailSelected, setEmailSelected] = useState(false);
  const dialogRef = useRef(null);
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const text = labels[language] ?? labels.pl;
  const isPolish = language === "pl";

  useEffect(() => {
    if (user && dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [user]);

  function handleAccountClick() {
    if (user) {
      void toggleLogin();
      return;
    }

    setEmailSelected(false);
    dialogRef.current.showModal();
  }

  const errorMessage =
    errorCode === "auth/popup-blocked" ? text.blocked : text.error;
  const accountLabel = user ? text.signOut : text.open;

  return (
    <Account>
      <LoginButton
        type="button"
        disabled={!ready || busy}
        aria-haspopup={user ? undefined : "dialog"}
        aria-controls={user ? undefined : dialogId}
        onClick={handleAccountClick}
      >
        {!ready || busy ? text.loading : accountLabel}
      </LoginButton>
      {user && <EmailVerification key={user.uid} user={user} />}

      {user && errorCode && (
        <ErrorMessage role="status">{errorMessage}</ErrorMessage>
      )}

      <Dialog
        id={dialogId}
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setEmailSelected(false)}
      >
        <DialogHeader>
          <DialogTitle id={titleId}>{text.title}</DialogTitle>
          <CloseButton
            type="button"
            aria-label={text.close}
            onClick={() => dialogRef.current.close()}
          >
            ×
          </CloseButton>
        </DialogHeader>

        {emailSelected ? (
          <EmailLogin onBack={() => setEmailSelected(false)} />
        ) : (
          <Methods>
            <ProviderButton type="button" disabled={busy} onClick={toggleLogin}>
              {busy ? text.loading : text.google}
            </ProviderButton>

            <ProviderButton
              type="button"
              disabled={busy}
              onClick={() => setEmailSelected(true)}
            >
              {isPolish ? "Zaloguj się e-mailem" : "Sign in with email"}
            </ProviderButton>

            {!user && errorCode && (
              <ErrorMessage role="status">{errorMessage}</ErrorMessage>
            )}
          </Methods>
        )}
      </Dialog>
    </Account>
  );
}
