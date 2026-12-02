import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timelineData from "./timeline.json";
import { SceneData } from "../../components/Shared";
import { Scene01MuskHookTactile, Scene02LeanWaterfallStamp } from "./V5DemoScenes";

const SCENE_COMPONENTS: React.FC<{ scene: SceneData }>[] = [
  Scene01MuskHookTactile,
  Scene02LeanWaterfallStamp,
];

export const V5PeakDemo: React.FC = () => {
  const scenes = timelineData.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "#EFE6CC" }}>
      {/* Primary Female Narration (vi-vn-tutor-8, 1.0x natural speed) */}
      <Audio src={staticFile("v5demo/voice_only.mp3")} volume={1.0} />
      {/* 1-of-1 Signature BGM: 96 BPM D-Dorian Felt-Piano + Kalimba + Swiss Clockwork (-26.5 dB vocal pocket!) */}
      <Audio src={staticFile("sfx/bgm_forensic_clockwork.wav")} volume={0.14} loop />
      {scenes.map((scene, idx) => {
        const Comp = SCENE_COMPONENTS[idx];
        if (!Comp) return null;
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames}>
            <Comp scene={scene} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
