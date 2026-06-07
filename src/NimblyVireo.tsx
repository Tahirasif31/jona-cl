// src/NimblyVideo.tsx
// Master composition — stitches all 9 scenes together sequentially

import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { SCENE_DURATIONS, FPS } from "./theme";
import {
  SceneCover,
  SceneProblem,
  SceneSolution,
  SceneAIAvatar,
  SceneBuyerIntel,
  SceneSocialFeed,
  SceneMarket,
  SceneTraction,
  SceneAsk,
} from "./scenes";

// Uncomment to add background music:
// import { Audio } from "remotion";

export const NimblyVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>

      {/*
        OPTIONAL: Uncomment to add background music
        Place your track at public/background.mp3
        Adjust volume to taste (0.0 – 1.0)

        <Audio src={staticFile("background.mp3")} volume={0.18} />
      */}

      {/*
        OPTIONAL: Uncomment to add voiceover
        Record yourself reading Nimbly_Demo_Script.md
        Place at public/voiceover.mp3

        <Audio src={staticFile("voiceover.mp3")} volume={1.0} />
      */}

      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.cover}>
          <SceneCover />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.problem}>
          <SceneProblem />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.solution}>
          <SceneSolution />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.aiAvatar}>
          <SceneAIAvatar />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.buyerIntel}>
          <SceneBuyerIntel />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.socialFeed}>
          <SceneSocialFeed />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.market}>
          <SceneMarket />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.traction}>
          <SceneTraction />
        </Series.Sequence>

        <Series.Sequence durationInFrames={SCENE_DURATIONS.ask}>
          <SceneAsk />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};

