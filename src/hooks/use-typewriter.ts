"use client";

import { useEffect, useState } from "react";

/**
 * Reveals `text` character-by-character. Resets and restarts whenever
 * `text` changes (keyed by the caller, typically via a dependency like an id).
 */
export function useTypewriter(text: string, speedMs = 14, disabled = false) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    if (disabled) return;

    // Resetting to start a fresh timer-driven reveal — not mirroring props into state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOutput("");
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speedMs);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, disabled]);

  return disabled ? text : output;
}
