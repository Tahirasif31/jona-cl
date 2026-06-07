// src/animations.ts
// Reusable easing + interpolation helpers for Remotion

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export type EasingFn = (t: number) => number;

// Easing curves
export const ease = {
  out:      (t: number) => 1 - Math.pow(1 - t, 3),
  in:       (t: number) => t * t * t,
  inOut:    (t: number) => t < 0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2,
  elastic:  (t: number) => t === 0 ? 0 : t === 1 ? 1
              : Math.pow(2, -10*t) * Math.sin((t*10-0.75)*(2*Math.PI)/3) + 1,
};

// Fade in: opacity 0→1 over `duration` frames starting at `delay`
export function useFadeIn(delay = 0, duration = 20): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

// Slide up: translateY from `from` to 0 over `duration` frames
export function useSlideUp(delay = 0, duration = 25, from = 40): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + duration], [from, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
}

// Scale in: scale 0.85→1 over `duration` frames
export function useScaleIn(delay = 0, duration = 20): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [delay, delay + duration], [0.85, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
}

// Spring-based entrance
export function useSpring(frame: number, delay = 0, config = { damping: 12, stiffness: 120 }) {
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - delay,
    fps,
    config,
    durationInFrames: 40,
  });
}

// Count up number animation
export function useCountUp(target: number, delay = 0, duration = 60, frame: number): number {
  const progress = interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease.out,
  });
  return Math.round(target * progress);
}

// Typewriter effect — returns visible slice of string
export function useTypewriter(text: string, delay = 0, charsPerFrame = 1, frame: number): string {
  const charsVisible = Math.floor(Math.max(0, (frame - delay) * charsPerFrame));
  return text.slice(0, charsVisible);
}

// Stagger: given index i and stagger gap, return the delay
export function staggerDelay(i: number, gap = 8): number {
  return i * gap;
}

