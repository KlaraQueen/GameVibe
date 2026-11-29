import { useCallback, useEffect, useRef, useState } from "react";
import {
  doc,
  getFirestore,
  increment,
  onSnapshot,
  updateDoc,
} from "firebase/firestore";

export default function useGameViews(gameId) {
  const [result, setResult] = useState(null);
  const countedInPage = useRef(new Set());

  useEffect(() => {
    const counter = doc(getFirestore(), "gameViews", gameId);

    return onSnapshot(
      counter,
      (snapshot) => {
        const count = snapshot.data()?.count;

        setResult({
          gameId,
          count: Number.isSafeInteger(count) && count >= 0 ? count : null,
        });
      },
      (error) => {
        console.warn("Odczyt wyświetleń gry:", error.code);
        setResult({ gameId, count: null });
      },
    );
  }, [gameId]);

  const recordView = useCallback(async () => {
    const storageKey = `gamevibe.game-view.${gameId}`;

    if (countedInPage.current.has(gameId)) return;

    try {
      if (window.sessionStorage.getItem(storageKey) === "1") return;
    } catch {
      // Gdy pamięć karty jest niedostępna, używamy pamięci bieżącej strony.
    }

    countedInPage.current.add(gameId);

    try {
      const counter = doc(getFirestore(), "gameViews", gameId);
      await updateDoc(counter, { count: increment(1) });
    } catch (error) {
      countedInPage.current.delete(gameId);
      console.warn("Zapis wyświetlenia gry:", error.code);
      return;
    }

    try {
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // Bieżąca strona nadal pamięta, że wyświetlenie zostało naliczone.
    }
  }, [gameId]);

  return {
    views: result?.gameId === gameId ? result.count : null,
    recordView,
  };
}
