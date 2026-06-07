// src/theme.ts
// Nimbly brand colors and typography constants

export const COLORS = {
  bg:      "#080808",
  bg1:     "#111111",
  bg2:     "#1A1A1A",
  bg3:     "#242424",
  red:     "#FF2D55",
  red2:    "#FF6B6B",
  ai:      "#A78BFA",
  ai2:     "#7C3AED",
  gold:    "#FFAA00",
  green:   "#4ADE80",
  white:   "#F0F0F0",
  muted:   "#888888",
  muted2:  "#444444",
};

export const FONTS = {
  display: "'Arial Black', 'Impact', sans-serif",
  body:    "'Arial', sans-serif",
  mono:    "'Courier New', monospace",
};

// Video spec
export const VIDEO_WIDTH  = 1920;
export const VIDEO_HEIGHT = 1080;
export const FPS          = 30;

// Total duration: ~90 seconds = 2700 frames at 30fps
// Each scene duration in FRAMES
export const SCENE_DURATIONS = {
  cover:       270,  //  9s
  problem:     330,  // 11s
  solution:    330,  // 11s
  aiAvatar:    300,  // 10s
  buyerIntel:  270,  //  9s
  socialFeed:  240,  //  8s
  market:      270,  //  9s
  traction:    270,  //  9s
  ask:         300,  // 10s
};

export const TOTAL_FRAMES = Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0);

// Helper: calculate the start frame for each scene
export function sceneStart(sceneName: keyof typeof SCENE_DURATIONS): number {
  const keys = Object.keys(SCENE_DURATIONS) as (keyof typeof SCENE_DURATIONS)[];
  let total = 0;
  for (const key of keys) {
    if (key === sceneName) return total;
    total += SCENE_DURATIONS[key];
  }
  return total;
}
