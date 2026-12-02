import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export type SfxName =
  | "pop_bubble"
  | "pop_c5"
  | "pop_d5"
  | "pop_e5"
  | "pop_g5"
  | "pop_a5"
  | "pop_c6"
  | "pop_d6"
  | "whoosh_clean"
  | "whoosh_zoom"
  | "card_pop"
  | "card_pop_heavy"
  | "card_slide"
  | "card_dismiss"
  | "mouse_click"
  | "tab_switch"
  | "key_tick_1"
  | "key_tick_2"
  | "key_tick_3"
  | "enter_clack"
  | "alert_double"
  | "lock_clack"
  | "slash_strike"
  | "brush_stroke"
  | "meter_rev"
  | "counter_tick"
  | "wire_pulse"
  | "impact_pill"
  | "success_chime"
  | "sparkle_ding"
  | "heart_pop"
  | "outro_chord"
  | "suck_in"
  | "suck_out"
  | "dock_hop"
  | "pen_tap"
  | "stamp_thud"
  | "odometer_click"
  | "shatter_hit"
  | "cinematic_boom"
  | "paper_rip"
  | "washi_tape"
  | "red_pen_circle"
  | "pin_tack"
  | "page_peel"
  | "scissor_snip"
  | "dot_matrix_print"
  | "clockwork_tick"
  | "ink_scratch_short"
  | "brass_bell_ping"
  | "reel_rewind"
  | "sub_ink_drop";

export const SfxCue: React.FC<{
  name: SfxName;
  from: number;
  volume?: number;
  durationInFrames?: number;
}> = ({ name, from, volume = 0.42, durationInFrames = 36 }) => {
  const safeFrom = Math.max(0, Math.round(from));
  return (
    <Sequence from={safeFrom} durationInFrames={durationInFrames} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );
};

// Ascending musical glass-marimba pops for multi-icon / multi-node cascades
const CASCADE_NOTES: SfxName[] = [
  "pop_c5",
  "pop_d5",
  "pop_e5",
  "pop_g5",
  "pop_a5",
  "pop_c6",
  "pop_d6",
];

export const CascadePopSfx: React.FC<{
  frames: number[];
  volume?: number;
  startIndex?: number;
}> = ({ frames, volume = 0.38, startIndex = 0 }) => (
  <>
    {frames.map((f, idx) => (
      <SfxCue
        key={`${f}-${idx}`}
        name={CASCADE_NOTES[(startIndex + idx) % CASCADE_NOTES.length]}
        from={f}
        volume={volume}
        durationInFrames={18}
      />
    ))}
  </>
);

// Realistic organic lubed mechanical keyboard burst + optional Enter clack
const KEY_SOUNDS: SfxName[] = ["key_tick_1", "key_tick_2", "key_tick_3"];

export const TypingSfx: React.FC<{
  startFrame: number;
  charCount: number;
  charsPerFrame?: number;
  tickEveryFrames?: number;
  volume?: number;
  endEnter?: boolean;
}> = ({
  startFrame,
  charCount,
  charsPerFrame = 2.2,
  tickEveryFrames = 3,
  volume = 0.27,
  endEnter = true,
}) => {
  const typingFrames = Math.max(4, Math.ceil(charCount / charsPerFrame));
  const ticks: number[] = [];
  for (let d = 0; d < typingFrames; d += tickEveryFrames) {
    ticks.push(startFrame + d);
  }
  return (
    <>
      {ticks.map((f, idx) => (
        <SfxCue
          key={`k-${f}-${idx}`}
          name={KEY_SOUNDS[(idx * 7 + f) % KEY_SOUNDS.length]}
          from={f}
          volume={volume * (0.85 + ((idx * 13) % 4) * 0.08)}
          durationInFrames={8}
        />
      ))}
      {endEnter && (
        <SfxCue
          name="enter_clack"
          from={startFrame + typingFrames + 1}
          volume={volume * 1.45}
          durationInFrames={12}
        />
      )}
    </>
  );
};

// Crisp metallic odometer counter ticks while numbers roll up
export const CounterTicksSfx: React.FC<{
  startFrame: number;
  endFrame: number;
  step?: number;
  volume?: number;
  finishDing?: boolean;
}> = ({ startFrame, endFrame, step = 5, volume = 0.22, finishDing = true }) => {
  const ticks: number[] = [];
  for (let f = startFrame; f < endFrame; f += step) {
    ticks.push(f);
  }
  return (
    <>
      {ticks.map((f, idx) => (
        <SfxCue
          key={`ct-${f}-${idx}`}
          name="counter_tick"
          from={f}
          volume={volume}
          durationInFrames={6}
        />
      ))}
      {finishDing && <SfxCue name="sparkle_ding" from={endFrame} volume={0.44} durationInFrames={30} />}
    </>
  );
};
