import { useState } from "react";
import { getAuth, signOut } from "firebase/auth";
import { SignOutButton } from "./styled";

export default function SignOut({ text }) {
  const [busy, setBusy] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleSignOut() {
    setBusy(true);
    setHasError(false);

    try {
      await signOut(getAuth());
      window.location.assign("/");
    } catch {
      setHasError(true);
      setBusy(false);
    }
  }

  return (
    <div>
      <SignOutButton type="button" disabled={busy} onClick={handleSignOut}>
        {busy ? text.signingOut : text.signOut}
      </SignOutButton>

      {hasError && <p role="alert">{text.signOutError}</p>}
    </div>
  );
}
