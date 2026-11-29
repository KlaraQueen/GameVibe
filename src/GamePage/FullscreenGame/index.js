import { useEffect, useRef, useState } from "react";
import { Controls, FullscreenButton, GameFrame, Notice } from "./styled";

export default function FullscreenGame({ children, language = "pl" }) {
  const frameRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const isEnglish = language === "en";

  useEffect(() => {
    function syncFullscreen() {
      setIsFullscreen(document.fullscreenElement === frameRef.current);
    }

    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  async function toggleFullscreen() {
    setHasError(false);

    try {
      if (document.fullscreenElement === frameRef.current) {
        await document.exitFullscreen();
      } else {
        await frameRef.current.requestFullscreen();
      }
    } catch {
      setHasError(true);
    }
  }

  const buttonLabel = isFullscreen
    ? isEnglish
      ? "Exit fullscreen"
      : "Zakończ pełny ekran"
    : isEnglish
      ? "Fullscreen"
      : "Pełny ekran";

  return (
    <GameFrame ref={frameRef}>
      {children}

      {document.fullscreenEnabled && (
        <Controls>
          {hasError && (
            <Notice role="status">
              {isEnglish
                ? "Could not change fullscreen mode."
                : "Nie udało się zmienić trybu pełnoekranowego."}
            </Notice>
          )}

          <FullscreenButton type="button" onClick={toggleFullscreen}>
            {buttonLabel}
          </FullscreenButton>
        </Controls>
      )}
    </GameFrame>
  );
}
