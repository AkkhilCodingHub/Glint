"use client";

import { useEffect, useState } from "react";
import styles from "./LoadingScreen.module.css";

const LETTERS = ["G", "L", "I", "N", "T"];

export default function LoadingScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show on the very first visit of this browser session
    const seen = sessionStorage.getItem("glint_intro_done");
    if (seen) return;

    function init() {
      setVisible(true);
    }
    init();

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("glint_intro_done", "1");
    }, 3800); // 3.8s total duration including curtain lift

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className={styles.curtain} aria-hidden="true">
      <div className={styles.wordRow}>
        {LETTERS.map((letter, i) => (
          <span
            key={letter}
            className={styles.letter}
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            {letter}
          </span>
        ))}
      </div>
      <div className={styles.progressWrap}>
        <div className={styles.progressBar} />
      </div>
    </div>
  );
}

