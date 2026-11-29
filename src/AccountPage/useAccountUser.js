import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";

export default function useAccountUser() {
  const [session, setSession] = useState({ user: null, ready: false });

  useEffect(() => {
    return onAuthStateChanged(getAuth(), (user) => {
      setSession({ user, ready: true });
    });
  }, []);

  return session;
}
