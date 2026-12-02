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

/**
 * v6.0: narration audio comes from the timeline config (`audio` field, a path
 * relative to `public/`, e.g. `"opennow/voice_only.mp3"`).
 * The generic template timeline sets `"audio": null`, so NO wrong-project
 * audio is ever played by default. `build_voice_timeline.py` writes the real
 * `audio` value when it generates a project timeline.
 */
const TIMELINE_AUDIO = (timeline as { audio?: string | null }).audio ?? null;

export const MainVideo: React.FC = () => {
  const scenes = timeline.scenes as SceneData[];

  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3EBD3 0%, #E6DAC0 100%)" }}>
      {TIMELINE_AUDIO ? <Audio src={staticFile(TIMELINE_AUDIO)} volume={1.0} /> : null}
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
