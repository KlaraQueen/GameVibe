import { useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth } from "../../../firebase";

const googleProvider = new GoogleAuthProvider();

export default function useGoogleLogin() {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorCode, setErrorCode] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setReady(true);
    });
  }, []);

  async function toggleLogin() {
    if (!ready || busy) {
      return;
    }

    setBusy(true);
    setErrorCode("");

    try {
      if (user) {
        await signOut(auth);
      } else {
        await signInWithPopup(auth, googleProvider);
      }
    } catch (error) {
      if (error.code !== "auth/popup-closed-by-user") {
        console.error("GameVibe authentication:", error.code);
        setErrorCode(error.code ?? "unknown");
      }
    } finally {
      setBusy(false);
    }
  }

  return { user, ready, busy, errorCode, toggleLogin };
}
