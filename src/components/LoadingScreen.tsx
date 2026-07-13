"use client";

import { useEffect, useState } from "react";
import styles from "./LoadingScreen.module.css";

const LETTERS = ["G", "L", "I", "N", "T"];

export default function LoadingScreen() {
  const [phase, setPhase] = useState<"hidden" | "rising" | "falling">("hidden");

  useEffect(() => {
    // Only show on the very first visit of this browser session
    const seen = sessionStorage.getItem("glint_intro_done");
    if (seen) return;

    function startSequence() {
      // Phase 1: letters rise
      setPhase("rising");

      // Phase 2: after letters are up + brief hold, fall them back down
      const fallTimer = setTimeout(() => {
        setPhase("falling");
      }, 2000); // rise (0.6s each stagger) + hold

      // Phase 3: hide after fall animation completes
      const hideTimer = setTimeout(() => {
        setPhase("hidden");
        sessionStorage.setItem("glint_intro_done", "1");
      }, 3400);

      return () => {
        clearTimeout(fallTimer);
        clearTimeout(hideTimer);
      };
    }

    return startSequence();
  }, []);

  if (phase === "hidden") return null;

  return (
    <div className={`${styles.curtain} ${phase === "falling" ? styles.falling : ""}`} aria-hidden="true">
      <div className={styles.wordRow}>
        {LETTERS.map((letter, i) => (
          <span
            key={letter}
            className={`${styles.letter} ${phase === "falling" ? styles.letterFall : ""}`}
            style={{
              animationDelay: phase === "falling"
                ? `${(LETTERS.length - 1 - i) * 0.07}s`  // reverse stagger when falling
                : `${i * 0.10}s`,
            }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  );
}
