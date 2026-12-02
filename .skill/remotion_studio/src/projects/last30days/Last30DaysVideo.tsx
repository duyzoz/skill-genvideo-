import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import timelineData from "./timeline.json";
import { EDITORIAL_COLORS, SceneData } from "../../components/Shared";
import {
  Scene01StarHero,
  Scene02RevealAuthor,
  Scene03WalledGardens,
  Scene04ParallelSources,
  Scene05RustCoreScoring,
  Scene06StarHistoryProof,
  Scene07OneCommandInstall,
  Scene08MitLicenseFree,
  Scene09RecapOutro,
} from "./Last30DaysScenes";

const SCENES = timelineData.scenes as SceneData[];

export const Last30DaysVideo: React.FC = () => {
  const s = (idx: number) => SCENES[idx];
  return (
    <div style={{ width: 1080, height: 1920, position: "relative", background: EDITORIAL_COLORS.creamTop }}>
      {/* Clean Natural 1.0x Voiceover Track (-17 dBFS headroom -> mastered to -14 LUFS) */}
      <Audio src={staticFile("last30days/voice_only.mp3")} volume={1} />

      <Sequence from={s(0).startFrame} durationInFrames={s(0).durationInFrames}>
        <Scene01StarHero scene={s(0)} />
      </Sequence>
      <Sequence from={s(1).startFrame} durationInFrames={s(1).durationInFrames}>
        <Scene02RevealAuthor scene={s(1)} />
      </Sequence>
      <Sequence from={s(2).startFrame} durationInFrames={s(2).durationInFrames}>
        <Scene03WalledGardens scene={s(2)} />
      </Sequence>
      <Sequence from={s(3).startFrame} durationInFrames={s(3).durationInFrames}>
        <Scene04ParallelSources scene={s(3)} />
      </Sequence>
      <Sequence from={s(4).startFrame} durationInFrames={s(4).durationInFrames}>
        <Scene05RustCoreScoring scene={s(4)} />
      </Sequence>
      <Sequence from={s(5).startFrame} durationInFrames={s(5).durationInFrames}>
        <Scene06StarHistoryProof scene={s(5)} />
      </Sequence>
      <Sequence from={s(6).startFrame} durationInFrames={s(6).durationInFrames}>
        <Scene07OneCommandInstall scene={s(6)} />
      </Sequence>
      <Sequence from={s(7).startFrame} durationInFrames={s(7).durationInFrames}>
        <Scene08MitLicenseFree scene={s(7)} />
      </Sequence>
      <Sequence from={s(8).startFrame} durationInFrames={s(8).durationInFrames}>
        <Scene09RecapOutro scene={s(8)} />
      </Sequence>
    </div>
  );
};
