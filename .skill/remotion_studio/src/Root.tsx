import React from "react";
import { Composition } from "remotion";
import mainTimeline from "./timeline.json";
import { MainVideo } from "./MainVideo";
import v5Timeline from "./projects/v5demo/timeline.json";
import { V5PeakDemo } from "./projects/v5demo/V5DemoVideo";
import riemannTimeline from "./projects/riemann/timeline.json";
import { RiemannSingularityVideo } from "./projects/riemann/RiemannVideo";

/**
 * v6.0 studio root — only v6.0-clean compositions remain.
 * The pre-v6 archived demos (v3demo, v4demo, reavideo, smailwolf, whyrust,
 * last30days) were removed in the v6.0 cleanup: every one of them was built
 * around the banned mascot / desktop components. They are preserved in git
 * history (commit 80def2b) and can be restored from there if ever needed.
 */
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
