import { useEffect, useRef, useState } from "react";

export default function useFullscreen() {
  const frameRef = useRef(null);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [viewportFullscreen, setViewportFullscreen] = useState(false);

  useEffect(() => {
    function syncFullscreen() {
      setNativeFullscreen(document.fullscreenElement === frameRef.current);
    }

    document.addEventListener("fullscreenchange", syncFullscreen);

    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
    };
  }, []);

  useEffect(() => {
    if (!viewportFullscreen) return undefined;

    function handleEscape(event) {
      if (event.key === "Escape") setViewportFullscreen(false);
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [viewportFullscreen]);

  async function toggleFullscreen() {
    const frame = frameRef.current;

    if (!frame) return;

    if (viewportFullscreen) {
      setViewportFullscreen(false);
      return;
    }

    if (document.fullscreenElement === frame) {
      await document.exitFullscreen();
      return;
    }

    if (document.fullscreenEnabled && frame.requestFullscreen) {
      try {
        await frame.requestFullscreen();
        return;
      } catch {
        // Fall back to the available browser viewport.
      }
    }

    setViewportFullscreen(true);
  }

  return {
    frameRef,
    viewportFullscreen,
    isExpanded: nativeFullscreen || viewportFullscreen,
    toggleFullscreen,
  };
}
