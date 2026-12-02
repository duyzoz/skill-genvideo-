import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timelineData from "./timeline.json";
import { SceneData } from "../../components/Shared";
import {
  Scene01StarHero,
  Scene02AuthorOverview,
  Scene03LiveVsAiProof,
  Scene04SevenVideoTypes,
  Scene05AudioSubtitles,
  Scene06MagicReveal,
  Scene07DualVideoMd,
  Scene08ApacheInstall,
  Scene09RecapOutro,
} from "./ReaVideoScenes";

const SCENE_COMPONENTS: React.FC<{ scene: SceneData }>[] = [
  Scene01StarHero,
  Scene02AuthorOverview,
  Scene03LiveVsAiProof,
  Scene04SevenVideoTypes,
  Scene05AudioSubtitles,
  Scene06MagicReveal,
  Scene07DualVideoMd,
  Scene08ApacheInstall,
  Scene09RecapOutro,
];

export const ReaVideoVideo: React.FC = () => {
  const scenes = timelineData.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "#F7F3EA" }}>
      <Audio src={staticFile("reavideo/voice_only.mp3")} volume={1.0} />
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
