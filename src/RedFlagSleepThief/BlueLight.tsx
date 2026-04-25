import { interpolate, Easing } from "remotion";
import {
  COLORS,
  THIEF_CENTER_X,
  THIEF_CENTER_Y,
  THIEF_WALK_IN_START,
  BLUE_LIGHT_EXPAND_START,
  BLUE_LIGHT_EXPAND_END,
} from "./constants";

type BlueLightProps = {
  frame: number;
};

export const BlueLight: React.FC<BlueLightProps> = ({ frame }) => {
  const phoneGlowCx = THIEF_CENTER_X + 35;
  const phoneGlowCy = THIEF_CENTER_Y - 60;

  const expandProgress = interpolate(
    frame,
    [BLUE_LIGHT_EXPAND_START, BLUE_LIGHT_EXPAND_END],
    [0, 1],
    {
      easing: Easing.bezier(0.45, 0, 0.55, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const initialGlow = interpolate(
    frame,
    [THIEF_WALK_IN_START, 80],
    [0, 0.3],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const baseRadius = interpolate(initialGlow, [0, 0.3], [0, 60]);
  const expandedRadius = interpolate(expandProgress, [0, 1], [60, 500]);

  const currentRadius =
    expandProgress > 0
      ? interpolate(expandProgress, [0, 1], [baseRadius, expandedRadius])
      : baseRadius;

  const glowOpacity = interpolate(
    expandProgress,
    [0, 0.5, 1],
    [0.25, 0.35, 0.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  if (currentRadius <= 0) return null;

  return (
    <g>
      <defs>
        <radialGradient
          id="blue-light-grad"
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stopColor={COLORS.blueLightBright}
            stopOpacity={0.3 * glowOpacity}
          />
          <stop
            offset="30%"
            stopColor={COLORS.blueLight}
            stopOpacity={0.15 * glowOpacity}
          />
          <stop
            offset="100%"
            stopColor={COLORS.blueLight}
            stopOpacity={0}
          />
        </radialGradient>
      </defs>

      <circle
        cx={phoneGlowCx}
        cy={phoneGlowCy}
        r={currentRadius}
        fill="url(#blue-light-grad)"
      />
    </g>
  );
};
