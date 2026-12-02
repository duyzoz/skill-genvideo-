import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timeline from "./timeline.json";
import { SceneData } from "../../components/Shared";
import {
  Scene01RustSlamHook,
  Scene02GreatMigration,
  Scene04WhiteHouseONCD,
  Scene06GoogleAndroidCharts,
  Scene11DevToolsExplosion,
  Scene12OutroDebate,
} from "./Style1Scenes";
import {
  Scene03Memory70Percent,
  Scene05MicrosoftWindows,
  Scene07RustForLinux,
  Scene08BorrowChecker,
  Scene09DiscordLatency,
  Scene10CloudflarePingora,
} from "./Style2Scenes";

const SCENE_MAP: Record<number, React.FC<{ scene: SceneData }>> = {
  1: Scene01RustSlamHook,
  2: Scene02GreatMigration,
  3: Scene03Memory70Percent,
  4: Scene04WhiteHouseONCD,
  5: Scene05MicrosoftWindows,
  6: Scene06GoogleAndroidCharts,
  7: Scene07RustForLinux,
  8: Scene08BorrowChecker,
  9: Scene09DiscordLatency,
  10: Scene10CloudflarePingora,
  11: Scene11DevToolsExplosion,
  12: Scene12OutroDebate,
};

export const WhyRustVideo: React.FC = () => {
  const scenes = timeline.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "#F4F4F5" }}>
      <Audio src={staticFile("whyrust/voice_only.mp3")} volume={1.0} />
      {scenes.map((sc) => {
        const Comp = SCENE_MAP[sc.id];
        if (!Comp) return null;
        return (
          <Sequence
            key={sc.id}
            from={sc.startFrame}
            durationInFrames={sc.durationInFrames}
            name={`WhyRust-Scene-${sc.id}`}
          >
            <Comp scene={sc} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
