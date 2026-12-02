import React from "react";
import { Composition } from "remotion";
import mainTimeline from "./timeline.json";
import { MainVideo } from "./MainVideo";
import swTimeline from "./projects/smailwolf/timeline.json";
import { SmailWolfVideo } from "./projects/smailwolf/SmailWolfVideo";
import wrTimeline from "./projects/whyrust/timeline.json";
import { WhyRustVideo } from "./projects/whyrust/WhyRustVideo";
import v3Timeline from "./projects/v3demo/timeline.json";
import { V3ShowcaseDemo } from "./projects/v3demo/V3ShowcaseDemo";
import v4Timeline from "./projects/v4demo/timeline.json";
import { V4PeakDemo } from "./projects/v4demo/V4PeakDemo";
import l30Timeline from "./projects/last30days/timeline.json";
import { Last30DaysVideo } from "./projects/last30days/Last30DaysVideo";
import reaTimeline from "./projects/reavideo/timeline.json";
import { ReaVideoVideo } from "./projects/reavideo/ReaVideoVideo";
import v5Timeline from "./projects/v5demo/timeline.json";
import { V5PeakDemo } from "./projects/v5demo/V5DemoVideo";
import riemannTimeline from "./projects/riemann/timeline.json";
import { RiemannSingularityVideo } from "./projects/riemann/RiemannVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RiemannSingularityVideo"
        component={RiemannSingularityVideo}
        durationInFrames={riemannTimeline.totalFrames}
        fps={riemannTimeline.fps}
        width={riemannTimeline.width}
        height={riemannTimeline.height}
      />
      <Composition
        id="V5PeakDemo"
        component={V5PeakDemo}
        durationInFrames={v5Timeline.totalFrames}
        fps={v5Timeline.fps}
        width={v5Timeline.width}
        height={v5Timeline.height}
      />
      <Composition
        id="ReaVideoVideo"
        component={ReaVideoVideo}
        durationInFrames={reaTimeline.totalFrames}
        fps={reaTimeline.fps}
        width={reaTimeline.width}
        height={reaTimeline.height}
      />
      <Composition
        id="Last30DaysVideo"
        component={Last30DaysVideo}
        durationInFrames={l30Timeline.totalFrames}
        fps={l30Timeline.fps}
        width={l30Timeline.width}
        height={l30Timeline.height}
      />
      <Composition
        id="V4PeakDemo"
        component={V4PeakDemo}
        durationInFrames={v4Timeline.totalFrames}
        fps={v4Timeline.fps}
        width={v4Timeline.width}
        height={v4Timeline.height}
      />
      <Composition
        id="V3ShowcaseDemo"
        component={V3ShowcaseDemo}
        durationInFrames={v3Timeline.totalFrames}
        fps={v3Timeline.fps}
        width={v3Timeline.width}
        height={v3Timeline.height}
      />
      <Composition
        id="WhyRustVideo"
        component={WhyRustVideo}
        durationInFrames={wrTimeline.totalFrames}
        fps={wrTimeline.fps}
        width={wrTimeline.width}
        height={wrTimeline.height}
      />
      <Composition
        id="SmailWolfVideo"
        component={SmailWolfVideo}
        durationInFrames={swTimeline.totalFrames}
        fps={swTimeline.fps}
        width={swTimeline.width}
        height={swTimeline.height}
      />
      <Composition
        id="MainVideo"
        component={MainVideo}
        durationInFrames={mainTimeline.totalFrames}
        fps={mainTimeline.fps}
        width={mainTimeline.width}
        height={mainTimeline.height}
      />
    </>
  );
};
