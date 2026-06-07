// src/components.tsx
// Reusable visual components used across all scenes

import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "./theme";
import { useFadeIn, useSlideUp, staggerDelay } from "./animations";
import { interpolate } from "remotion";

// ── NIMBLY LOGO ────────────────────────────────────────────────────────────────
export const NimblyLogo: React.FC<{
  size?: number;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ size = 80, delay = 0, style }) => {
  const opacity = useFadeIn(delay, 20);
  const translateY = useSlideUp(delay, 25);
  return (
    <div style={{
      fontFamily: FONTS.display,
      fontSize: size,
      letterSpacing: size * 0.04,
      opacity,
      transform: `translateY(${translateY}px)`,
      userSelect: "none",
      ...style,
    }}>
      <span style={{ color: COLORS.white }}>NIM</span>
      <span style={{ color: COLORS.red }}>BLY</span>
    </div>
  );
};

// ── SECTION LABEL ──────────────────────────────────────────────────────────────
export const SectionLabel: React.FC<{
  text: string;
  delay?: number;
  color?: string;
}> = ({ text, delay = 0, color = COLORS.red }) => {
  const opacity = useFadeIn(delay, 15);
  return (
    <div style={{
      fontFamily: FONTS.mono,
      fontSize: 18,
      letterSpacing: 6,
      color,
      opacity,
      textTransform: "uppercase",
      marginBottom: 16,
    }}>
      {text}
    </div>
  );
};

// ── BIG HEADLINE ───────────────────────────────────────────────────────────────
export const Headline: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ text, delay = 0, size = 88, color = COLORS.white, style }) => {
  const opacity = useFadeIn(delay, 20);
  const translateY = useSlideUp(delay, 25, 30);
  return (
    <div style={{
      fontFamily: FONTS.display,
      fontSize: size,
      color,
      lineHeight: 1.05,
      opacity,
      transform: `translateY(${translateY}px)`,
      ...style,
    }}>
      {text}
    </div>
  );
};

// ── LIVE BADGE ─────────────────────────────────────────────────────────────────
export const LiveBadge: React.FC<{ isAI?: boolean; delay?: number }> = ({ isAI = false, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = useFadeIn(delay, 15);
  const dotOpacity = Math.sin(frame * 0.15) * 0.5 + 0.5;
  return (
    <div style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: isAI ? "linear-gradient(135deg,#7C3AED,#A78BFA)" : COLORS.red,
      borderRadius: 6,
      padding: "8px 18px",
      opacity,
    }}>
      <div style={{
        width: 10, height: 10, borderRadius: "50%",
        background: "white", opacity: dotOpacity,
      }} />
      <span style={{
        fontFamily: FONTS.display,
        fontSize: 20,
        letterSpacing: 4,
        color: "white",
      }}>
        {isAI ? "AI LIVE" : "LIVE"}
      </span>
    </div>
  );
};

// ── STAT CARD ──────────────────────────────────────────────────────────────────
export const StatCard: React.FC<{
  value: string;
  label: string;
  color?: string;
  delay?: number;
  width?: number;
}> = ({ value, label, color = COLORS.red, delay = 0, width = 320 }) => {
  const opacity = useFadeIn(delay, 20);
  const translateY = useSlideUp(delay, 25);
  return (
    <div style={{
      background: COLORS.bg2,
      border: `1px solid ${COLORS.muted2}`,
      borderRadius: 18,
      padding: "32px 36px",
      width,
      opacity,
      transform: `translateY(${translateY}px)`,
    }}>
      <div style={{
        fontFamily: FONTS.display,
        fontSize: 56,
        color,
        lineHeight: 1,
        marginBottom: 10,
      }}>{value}</div>
      <div style={{
        fontFamily: FONTS.mono,
        fontSize: 15,
        color: COLORS.muted,
        letterSpacing: 2,
        textTransform: "uppercase",
      }}>{label}</div>
    </div>
  );
};

// ── FEATURE CARD ───────────────────────────────────────────────────────────────
export const FeatureCard: React.FC<{
  icon: string;
  title: string;
  desc: string;
  color?: string;
  delay?: number;
  width?: number;
}> = ({ icon, title, desc, color = COLORS.red, delay = 0, width = 380 }) => {
  const opacity = useFadeIn(delay, 20);
  const translateY = useSlideUp(delay, 25);
  return (
    <div style={{
      background: COLORS.bg2,
      border: `1px solid ${COLORS.muted2}`,
      borderRadius: 18,
      padding: "30px 32px",
      width,
      opacity,
      transform: `translateY(${translateY}px)`,
    }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>{icon}</div>
      <div style={{
        fontFamily: FONTS.display,
        fontSize: 26,
        color: COLORS.white,
        marginBottom: 12,
        letterSpacing: 1,
      }}>{title}</div>
      <div style={{
        fontFamily: FONTS.body,
        fontSize: 18,
        color: COLORS.muted,
        lineHeight: 1.5,
      }}>{desc}</div>
      <div style={{
        marginTop: 20,
        height: 3,
        width: 48,
        background: color,
        borderRadius: 2,
      }} />
    </div>
  );
};

// ── PILL BADGE ─────────────────────────────────────────────────────────────────
export const Pill: React.FC<{
  text: string;
  color?: string;
  delay?: number;
}> = ({ text, color = COLORS.red, delay = 0 }) => {
  const opacity = useFadeIn(delay, 15);
  return (
    <div style={{
      display: "inline-block",
      background: color + "22",
      border: `1px solid ${color}55`,
      borderRadius: 40,
      padding: "8px 22px",
      fontFamily: FONTS.mono,
      fontSize: 16,
      color,
      letterSpacing: 2,
      opacity,
    }}>
      {text}
    </div>
  );
};

// ── PROGRESS BAR ───────────────────────────────────────────────────────────────
export const ProgressBar: React.FC<{
  pct: number;
  color?: string;
  delay?: number;
  height?: number;
  width?: number;
}> = ({ pct, color = COLORS.red, delay = 0, height = 8, width = 400 }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 60], [0, pct], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div style={{
      width, height, background: COLORS.muted2,
      borderRadius: height / 2, overflow: "hidden",
    }}>
      <div style={{
        width: `${progress}%`, height: "100%",
        background: `linear-gradient(90deg, ${color}, ${color}99)`,
        borderRadius: height / 2,
        transition: "none",
      }} />
    </div>
  );
};

// ── FULL-SCREEN BACKGROUND ─────────────────────────────────────────────────────
export const SceneBg: React.FC<{
  children: React.ReactNode;
  gradient?: string;
  style?: React.CSSProperties;
}> = ({ children, gradient, style }) => (
  <div style={{
    width: "100%",
    height: "100%",
    background: gradient || COLORS.bg,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    position: "relative",
    ...style,
  }}>
    {children}
  </div>
);

// ── SCENE TRANSITION FADE ──────────────────────────────────────────────────────
// Fades entire scene in at start and out at end
export const SceneFade: React.FC<{
  children: React.ReactNode;
  totalFrames: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({ children, totalFrames, fadeInFrames = 15, fadeOutFrames = 20 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, fadeInFrames, totalFrames - fadeOutFrames, totalFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  return (
    <div style={{ width: "100%", height: "100%", opacity }}>
      {children}
    </div>
  );
};

// ── GLOWING CIRCLE ─────────────────────────────────────────────────────────────
export const GlowCircle: React.FC<{
  size: number;
  color: string;
  x: number;
  y: number;
  opacity?: number;
  delay?: number;
}> = ({ size, color, x, y, opacity = 0.15, delay = 0 }) => {
  const fadeOpacity = useFadeIn(delay, 30);
  return (
    <div style={{
      position: "absolute",
      left: x - size / 2,
      top: y - size / 2,
      width: size,
      height: size,
      borderRadius: "50%",
      background: `radial-gradient(circle, ${color}${Math.round(opacity * 255).toString(16).padStart(2,"0")}, transparent 70%)`,
      filter: `blur(${size * 0.2}px)`,
      pointerEvents: "none",
      opacity: fadeOpacity,
    }} />
  );
};
