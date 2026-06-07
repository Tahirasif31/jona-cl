// src/Root.tsx
// Remotion Root — defines video dimensions, fps, and duration

import React from "react";
import { Composition } from "remotion";
import { NimblyVideo } from "./NimblyVideo";
import { VIDEO_WIDTH, VIDEO_HEIGHT, FPS, TOTAL_FRAMES } from "./theme";

export const Root: React.FC = () => {
  return (
    <>
      {/*
        Main investor demo — ~90 seconds, 1920×1080, 30fps
        Render: npm run render
      */}
      <Composition
        id="NimblyDemo"
        component={NimblyVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
      />

      {/*
        Short version — cover + ask only (~20 seconds)
        Good for social media / teaser clip
        Uncomment and run: npx remotion render src/index.ts NimblyTeaser out/teaser.mp4
      */}
      {/*
      <Composition
        id="NimblyTeaser"
        component={NimblyTeaserVideo}
        durationInFrames={600}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      */}
    </>
  );
};
