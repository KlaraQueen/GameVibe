import { useEffect, useId, useRef, useState } from "react";
import loginLabels from "../../../data/loginLabels";
import { useLanguage } from "../../../Language";
import EmailLogin from "./EmailLogin";
import EmailVerification from "./EmailVerification";
import useGoogleLogin from "./GoogleLogin/useGoogleLogin";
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
  const text = loginLabels[language] ?? loginLabels.pl;

  useEffect(() => {
    if (user && dialogRef.current?.open) {
      dialogRef.current.close();
    }
  }, [user]);

  function openLogin() {
    setEmailSelected(false);
    dialogRef.current?.showModal();
  }

  const errorMessage =
    errorCode === "auth/popup-blocked" ? text.blocked : text.error;

  return (
    <Account>
      {user ? (
        <LoginButton as="a" href="/konto/">
          {text.account}
        </LoginButton>
      ) : (
        <LoginButton
          type="button"
          disabled={!ready || busy}
          aria-haspopup="dialog"
          aria-controls={dialogId}
          onClick={openLogin}
        >
          {!ready || busy ? text.loading : text.open}
        </LoginButton>
      )}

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
            onClick={() => dialogRef.current?.close()}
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
              {text.emailSignIn}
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
