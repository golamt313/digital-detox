import { interpolate, Easing } from "remotion";
import {
  COLORS,
  PERSON_CENTER_X,
  PERSON_CENTER_Y,
  VIBRATION_START,
  VIBRATION_DURATION,
  VIBRATION_ARCS,
  VIBRATION_STAGGER,
} from "./constants";

type VibrationLinesProps = {
  frame: number;
};

export const VibrationLines: React.FC<VibrationLinesProps> = ({ frame }) => {
  const pocketCx = PERSON_CENTER_X + 8;
  const pocketCy = PERSON_CENTER_Y + 160;

  return (
    <g>
      {Array.from({ length: VIBRATION_ARCS }).map((_, i) => {
        const arcStart = VIBRATION_START + i * VIBRATION_STAGGER;
        const arcEnd = arcStart + VIBRATION_DURATION;

        const cycleProgress = interpolate(frame, [arcStart, arcEnd], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        if (cycleProgress <= 0) return null;

        const isOddCycle = Math.floor(cycleProgress * 2) % 2 === 1;
        const localP = isOddCycle
          ? 1 - (cycleProgress * 2 - Math.floor(cycleProgress * 2))
          : cycleProgress * 2 - Math.floor(cycleProgress * 2);

        const radius = interpolate(localP, [0, 1], [8, 60]);
        const opacity = interpolate(localP, [0, 0.3, 1], [0.8, 0.6, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const scale = interpolate(
          localP,
          [0, 1],
          [0.8, 1.2],
          {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );

        return (
          <ellipse
            key={`vib-${i}`}
            cx={pocketCx}
            cy={pocketCy}
            rx={radius * scale}
            ry={radius * 0.6 * scale}
            fill="none"
            stroke={COLORS.phantomGlow}
            strokeWidth={2.5}
            opacity={opacity}
          />
        );
      })}
    </g>
  );
};
