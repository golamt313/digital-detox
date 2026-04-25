import { interpolate, Easing } from "remotion";
import {
  COLORS,
  PERSON_CENTER_X,
  PERSON_CENTER_Y,
  HEAD_TILT_START,
  HEAD_TILT_END,
} from "./constants";

type PersonFigureProps = {
  frame: number;
};

export const PersonFigure: React.FC<PersonFigureProps> = ({ frame }) => {
  const headTilt = interpolate(
    frame,
    [HEAD_TILT_START, HEAD_TILT_END],
    [0, 8],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const blinkOpacity = interpolate(
    frame % 90,
    [0, 3, 6],
    [1, 0.1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cx = PERSON_CENTER_X;
  const cy = PERSON_CENTER_Y;

  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy + 220}
        rx={70}
        ry={12}
        fill="#000"
        opacity={0.15}
      />

      <rect
        x={cx - 35}
        y={cy + 60}
        width={70}
        height={160}
        rx={8}
        fill={COLORS.shirt}
      />

      <rect
        x={cx - 30}
        y={cy + 60}
        width={28}
        height={160}
        rx={4}
        fill={COLORS.pocket}
      />

      <rect
        x={cx + 2}
        y={cy + 60}
        width={28}
        height={160}
        rx={4}
        fill={COLORS.pocket}
      />

      <rect x={cx - 3} y={cy + 60} width={6} height={160} fill={COLORS.shirt} />

      <rect
        x={cx - 38}
        y={cy + 60}
        width={18}
        height={90}
        rx={8}
        fill={COLORS.shirt}
      />
      <rect
        x={cx + 20}
        y={cy + 60}
        width={18}
        height={90}
        rx={8}
        fill={COLORS.shirt}
      />

      <g transform={`rotate(${headTilt}, ${cx}, ${cy - 20})`}>
        <ellipse
          cx={cx}
          cy={cy - 20}
          rx={42}
          ry={50}
          fill={COLORS.skin}
        />

        <ellipse
          cx={cx}
          cy={cy - 70}
          rx={45}
          ry={30}
          fill={COLORS.hair}
        />

        <ellipse
          cx={cx - 14}
          cy={cy - 25}
          rx={6}
          ry={7}
          fill={COLORS.hair}
          opacity={blinkOpacity}
        />
        <ellipse
          cx={cx + 14}
          cy={cy - 25}
          rx={6}
          ry={7}
          fill={COLORS.hair}
          opacity={blinkOpacity}
        />

        <ellipse
          cx={cx - 14}
          cy={cy - 24}
          rx={2.5}
          ry={2.5}
          fill="#fff"
        />
        <ellipse
          cx={cx + 14}
          cy={cy - 24}
          rx={2.5}
          ry={2.5}
          fill="#fff"
        />

        <path
          d={`M ${cx - 8} ${cy - 5} Q ${cx} ${cy + 2} ${cx + 8} ${cy - 5}`}
          fill="none"
          stroke={COLORS.hair}
          strokeWidth={2}
          strokeLinecap="round"
        />

        <ellipse
          cx={cx}
          cy={cy - 18}
          rx={4}
          ry={2.5}
          fill="rgba(239,68,68,0.15)"
        />
      </g>

      <rect
        x={cx - 4}
        y={cy + 68}
        width={26}
        height={38}
        rx={5}
        fill={COLORS.phone}
        opacity={0.6}
      />
    </g>
  );
};
