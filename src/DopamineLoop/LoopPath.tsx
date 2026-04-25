import { interpolate } from "remotion";
import {
  CENTER_X,
  CENTER_Y,
  LOOP_RADIUS,
  CIRCUMFERENCE,
  COLORS,
  CYCLE_1_START,
  CYCLE_1_END,
  CYCLE_2_START,
  CYCLE_2_END,
} from "./constants";

type LoopPathProps = {
  frame: number;
};

export const LoopPath: React.FC<LoopPathProps> = ({ frame }) => {
  const pathOpacity = interpolate(frame, [0, CYCLE_1_START], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cycle1Reveal = interpolate(
    frame,
    [CYCLE_1_START, CYCLE_1_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cycle2Reveal = interpolate(
    frame,
    [CYCLE_2_START, CYCLE_2_END],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <g opacity={pathOpacity}>
      <circle
        cx={CENTER_X}
        cy={CENTER_Y}
        r={LOOP_RADIUS}
        fill="none"
        stroke={COLORS.pathInactive}
        strokeWidth={2.5}
        strokeDasharray="12 8"
      />

      <circle
        cx={CENTER_X}
        cy={CENTER_Y}
        r={LOOP_RADIUS}
        fill="none"
        stroke={COLORS.pathLit1}
        strokeWidth={2.5}
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - cycle1Reveal)}
        transform={`rotate(-90, ${CENTER_X}, ${CENTER_Y})`}
        opacity={0.6}
      />

      <circle
        cx={CENTER_X}
        cy={CENTER_Y}
        r={LOOP_RADIUS}
        fill="none"
        stroke={COLORS.pathLit2}
        strokeWidth={3.5}
        strokeDasharray={CIRCUMFERENCE}
        strokeDashoffset={CIRCUMFERENCE * (1 - cycle2Reveal)}
        transform={`rotate(-90, ${CENTER_X}, ${CENTER_Y})`}
        opacity={0.7}
      />
    </g>
  );
};
