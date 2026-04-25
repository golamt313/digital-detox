import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { RedFlagTitle } from "../RedFlagTitle";
import { PersonFigure } from "./PersonFigure";
import { PhoneOnTable } from "./PhoneOnTable";
import { VibrationLines } from "./VibrationLines";
import {
  COLORS,
  SCENE_START,
  RIGHT_REVEAL_START,
  FADE_OUT_START,
  FADE_OUT_END,
  PHANTOM_GLOW_START,
  PHANTOM_GLOW_END,
  PERSON_CENTER_X,
  PERSON_CENTER_Y,
} from "./constants";

export const RedFlagPhantomVibe: React.FC = () => {
  const frame = useCurrentFrame();

  const fadeOut = interpolate(
    frame,
    [FADE_OUT_START, FADE_OUT_END],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const leftClipX = interpolate(
    frame,
    [SCENE_START, SCENE_START + 20],
    [0, 960],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const rightClipX = interpolate(
    frame,
    [RIGHT_REVEAL_START, RIGHT_REVEAL_START + 20],
    [1920, 960],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const phantomGlow = interpolate(
    frame,
    [PHANTOM_GLOW_START, PHANTOM_GLOW_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const phantomPulse =
    phantomGlow > 0
      ? 0.5 +
        0.5 *
          Math.sin(
            (frame - PHANTOM_GLOW_START) * 0.15,
          )
      : 0;

  const pocketCx = PERSON_CENTER_X + 8;
  const pocketCy = PERSON_CENTER_Y + 160;

  return (
    <AbsoluteFill style={{ backgroundColor: "transparent" }}>
      <RedFlagTitle
        title="THE PHANTOM VIBE"
        frame={frame}
        color={COLORS.phantomGlow}
        fadeOutStart={FADE_OUT_START}
        fadeOutEnd={FADE_OUT_END}
      />
      <Sequence from={SCENE_START}>
        <Audio src="https://remotion.media/whoosh.wav" volume={0.8} />
      </Sequence>

      {frame >= SCENE_START && (
        <AbsoluteFill style={{ opacity: fadeOut }}>
          <svg
            viewBox="0 0 1920 1080"
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
            }}
          >
            <defs>
              <clipPath id="left-clip">
                <rect x={0} y={0} width={leftClipX} height={1080} />
              </clipPath>
              <clipPath id="right-clip">
                <rect x={rightClipX} y={0} width={1920 - rightClipX} height={1080} />
              </clipPath>
              <radialGradient id="phantom-glow-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={COLORS.phantomGlow} stopOpacity={0.6} />
                <stop offset="100%" stopColor={COLORS.phantomGlow} stopOpacity={0} />
              </radialGradient>
            </defs>

            <g clipPath="url(#left-clip)">
              <PersonFigure frame={frame} />
              <VibrationLines frame={frame} />

              {phantomGlow > 0 && (
                <circle
                  cx={pocketCx}
                  cy={pocketCy}
                  r={80 * phantomGlow}
                  fill="url(#phantom-glow-grad)"
                  opacity={phantomPulse * phantomGlow}
                />
              )}
            </g>

            <g clipPath="url(#right-clip)">
              <PhoneOnTable frame={frame} />
            </g>
          </svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
