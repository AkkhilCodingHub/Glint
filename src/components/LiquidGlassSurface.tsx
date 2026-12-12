"use client";

import React, { useEffect, useState, CSSProperties, ReactNode, RefObject } from "react";
import LiquidGlass from "liquid-glass-react";
import styles from "./LiquidGlassSurface.module.css";

export interface LiquidGlassSurfaceProps {
  children: ReactNode;
  className?: string;
  padding?: string;
  cornerRadius?: number;
  displacementScale?: number;
  blurAmount?: number;
  saturation?: number;
  aberrationIntensity?: number;
  elasticity?: number;
  overLight?: boolean;
  mode?: "standard" | "polar" | "prominent" | "shader";
  mouseContainer?: RefObject<HTMLElement | null> | null;
  fullWidth?: boolean;
  style?: CSSProperties;
  onClick?: () => void;
}

/**
 * SSR-safe wrapper around `liquid-glass-react` that integrates cleanly
 * into flex/grid layouts without absolute-centering side effects.
 */
export default function LiquidGlassSurface({
  children,
  className = "",
  padding = "12px 24px",
  cornerRadius = 999,
  displacementScale = 55,
  blurAmount = 0.08,
  saturation = 140,
  aberrationIntensity = 2,
  elasticity = 0.15,
  overLight = false,
  mode = "standard",
  mouseContainer = null,
  fullWidth = false,
  style,
  onClick,
}: LiquidGlassSurfaceProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ""} ${className}`}
        style={style}
        onClick={onClick}
      >
        <div
          className={styles.fallback}
          style={{
            padding,
            borderRadius: `${cornerRadius}px`,
          }}
        >
          <div className={styles.innerContent}>{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ""} ${className}`}
      style={style}
    >
      {/* Invisible sizer keeps natural flow dimensions in flex/grid parents */}
      <div
        className={styles.sizer}
        style={{ padding }}
        aria-hidden="true"
        ref={(el) => {
          if (el) el.inert = true;
        }}
      >
        <div className={styles.innerContent}>{children}</div>
      </div>

      <LiquidGlass
        displacementScale={displacementScale}
        blurAmount={blurAmount}
        saturation={saturation}
        aberrationIntensity={aberrationIntensity}
        elasticity={elasticity}
        cornerRadius={cornerRadius}
        overLight={overLight}
        mode={mode}
        mouseContainer={mouseContainer}
        padding={padding}
        onClick={onClick}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          zIndex: 1,
        }}
      >
        <div className={styles.innerContent}>{children}</div>
      </LiquidGlass>
    </div>
  );
}
