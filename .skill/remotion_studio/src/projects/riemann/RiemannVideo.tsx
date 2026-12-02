import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timelineData from "./timeline.json";
import { SceneData } from "../../components/Shared";
import {
  Scene01MuskHook,
  Scene02Singularity,
  Scene03RiemannPrimes,
  Scene04Hilbert,
  Scene05LeanWaterfallStamp,
} from "./RiemannScenesA";
import {
  Scene06VerifyParadox,
  Scene07DebateTaoWang,
  Scene08CompilerSecret,
  Scene09RecapCtaDiscord,
} from "./RiemannScenesB";

const SCENE_COMPONENTS: React.FC<{ scene: SceneData }>[] = [
  Scene01MuskHook,
  Scene02Singularity,
  Scene03RiemannPrimes,
  Scene04Hilbert,
  Scene05LeanWaterfallStamp,
  Scene06VerifyParadox,
  Scene07DebateTaoWang,
  Scene08CompilerSecret,
  Scene09RecapCtaDiscord,
];

export const RiemannSingularityVideo: React.FC = () => {
  const scenes = timelineData.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "#EFE6CC" }}>
      {/* Primary Female Narration (vi-vn-tutor-8, 1.0x natural speed) */}
      <Audio src={staticFile("riemann/voice_only.mp3")} volume={1.0} />
      {/* 1-of-1 Signature v6.0 BGM: 96 BPM D-Dorian Felt-Piano + Kalimba + Swiss Clockwork */}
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
