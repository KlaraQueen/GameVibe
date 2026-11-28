import { useRef, useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../../../firebase";

export default function useEmailLogin() {
  const [mode, setMode] = useState("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const submitting = useRef(false);

  function changeMode(nextMode) {
    setMode(nextMode);
    setPassword("");
    setStatus("");
  }

  async function submit(event) {
    event.preventDefault();

    if (submitting.current) return;

    submitting.current = true;
    setBusy(true);
    setStatus("");

    const address = email.trim();
    auth.languageCode = document.documentElement.lang === "en" ? "en" : "pl";

    try {
      if (mode === "reset") {
        await sendPasswordResetEmail(auth, address);
        setStatus("resetSent");
      } else if (mode === "register") {
        const { user } = await createUserWithEmailAndPassword(
          auth,
          address,
          password,
        );

        try {
          await sendEmailVerification(user, { url: "https://gamevibe.pl/" });
        } catch (error) {
          // Konto już istnieje. Gracz może ponowić wysyłkę z nagłówka.
          console.warn("GameVibe email verification:", error.code);
        }
      } else {
        await signInWithEmailAndPassword(auth, address, password);
      }
    } catch (error) {
      switch (error.code) {
        case "auth/user-not-found":
          setStatus(mode === "reset" ? "resetSent" : "invalidCredentials");
          break;
        case "auth/invalid-credential":
        case "auth/wrong-password":
          setStatus("invalidCredentials");
          break;
        case "auth/weak-password":
        case "auth/password-does-not-meet-requirements":
          setStatus("weakPassword");
          break;
        case "auth/too-many-requests":
          setStatus("tryLater");
          break;
        default:
          setStatus("error");
      }
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return {
    mode,
    changeMode,
    email,
    setEmail,
    password,
    setPassword,
    busy,
    status,
    submit,
  };
}
