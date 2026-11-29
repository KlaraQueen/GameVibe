import { useEffect, useState } from "react";
import { collection, getFirestore, onSnapshot } from "firebase/firestore";

export default function useMyGames(uid) {
  const [result, setResult] = useState({ status: "loading", saves: [] });

  useEffect(() => {
    const saves = collection(getFirestore(), "playerSaves", uid, "games");

    return onSnapshot(
      saves,
      (snapshot) =>
        setResult({
          status: "ready",
          saves: snapshot.docs.map((item) => ({ ...item.data(), id: item.id })),
        }),
      () => setResult({ status: "error", saves: [] }),
    );
  }, [uid]);

  return result;
}
