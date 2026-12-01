import { FullscreenButton, GameFrame, ScrollLock } from "./styled";
import useFullscreen from "./useFullscreen";

export default function FullscreenGame({ children, language = "pl" }) {
  const { frameRef, viewportFullscreen, isExpanded, toggleFullscreen } =
    useFullscreen();

  const labels =
    language === "en"
      ? { open: "Fullscreen", close: "Exit fullscreen" }
      : { open: "Pełny ekran", close: "Zakończ pełny ekran" };

  return (
    <GameFrame ref={frameRef} $viewportFullscreen={viewportFullscreen}>
      {viewportFullscreen && <ScrollLock />}
      {children}

      <FullscreenButton
        type="button"
        $expanded={isExpanded}
        aria-label={isExpanded ? labels.close : labels.open}
        onClick={toggleFullscreen}
      />
    </GameFrame>
  );
}
