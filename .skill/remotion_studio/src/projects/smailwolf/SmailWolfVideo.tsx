import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timeline from "./timeline.json";
import { SceneData } from "../../components/Shared";
import {
  Scene01VendorPain,
  Scene02RepoReveal,
  Scene07LiquidGlassLanding,
  Scene09SkinVault67,
  Scene12OutroCTA,
} from "./Style1Scenes";
import {
  Scene03FootprintDiff,
  Scene04WebHIDProtocol,
  Scene05RealDriverTour,
  Scene06BatteryPhysics,
  Scene08XRayAnatomy,
  Scene10BenchMacro,
  Scene11TestsAndReleases,
} from "./Style2Scenes";

const SCENE_MAP: Record<number, React.FC<{ scene: SceneData }>> = {
  1: Scene01VendorPain,
  2: Scene02RepoReveal,
  3: Scene03FootprintDiff,
  4: Scene04WebHIDProtocol,
  5: Scene05RealDriverTour,
  6: Scene06BatteryPhysics,
  7: Scene07LiquidGlassLanding,
  8: Scene08XRayAnatomy,
  9: Scene09SkinVault67,
  10: Scene10BenchMacro,
  11: Scene11TestsAndReleases,
  12: Scene12OutroCTA,
};

export const SmailWolfVideo: React.FC = () => {
  const scenes = timeline.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "#F4F4F5" }}>
      <Audio src={staticFile("smailwolf/voice_only.mp3")} volume={1.0} />
      {scenes.map((sc) => {
        const Comp = SCENE_MAP[sc.id];
        if (!Comp) return null;
        return (
          <Sequence
            key={sc.id}
            from={sc.startFrame}
            durationInFrames={sc.durationInFrames}
            name={`SmailWolf-Scene-${sc.id}`}
          >
            <Comp scene={sc} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
