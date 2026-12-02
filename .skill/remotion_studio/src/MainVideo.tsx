import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timeline from "./timeline.json";
import { SceneData } from "./components/Shared";
import {
  Scene01PainPoint,
  Scene02GitHubProof,
  Scene03RebuildRustQt,
  Scene11CrossPlatform,
  Scene12OutroCTA,
} from "./scenes/Style1Scenes";
import {
  Scene04NativeGPU,
  Scene05ElectronVsNative,
  Scene06ProtocolArch,
  Scene07NodeGraph,
  Scene08DesktopUI,
  Scene09SteamDeckHUD,
  Scene10BuildCLI,
} from "./scenes/Style2Scenes";

const SCENE_COMPONENTS: Record<number, React.FC<{ scene: SceneData }>> = {
  1: Scene01PainPoint,
  2: Scene02GitHubProof,
  3: Scene03RebuildRustQt,
  4: Scene04NativeGPU,
  5: Scene05ElectronVsNative,
  6: Scene06ProtocolArch,
  7: Scene07NodeGraph,
  8: Scene08DesktopUI,
  9: Scene09SteamDeckHUD,
  10: Scene10BuildCLI,
  11: Scene11CrossPlatform,
  12: Scene12OutroCTA,
};

export const MainVideo: React.FC = () => {
  const scenes = timeline.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "#F4F4F5" }}>
      <Audio src={staticFile("opennow/voice_only.mp3")} volume={1.0} />
      {scenes.map((sc) => {
        const Comp = SCENE_COMPONENTS[sc.id];
        if (!Comp) return null;
        return (
          <Sequence
            key={sc.id}
            from={sc.startFrame}
            durationInFrames={sc.durationInFrames}
            name={`Scene-${sc.id}`}
          >
            <Comp scene={sc} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
