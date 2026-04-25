import { interpolate, Easing } from "remotion";
import {
  COLORS,
  PERSON_CENTER_X,
  PERSON_CENTER_Y,
  EYE_DART_START,
  EYE_DART_END,
  SHOULDER_DROP_START,
  SHOULDER_DROP_END,
  PHONE_RISE_START,
} from "./constants";

type PersonInElevatorProps = {
  frame: number;
};

export const PersonInElevator: React.FC<PersonInElevatorProps> = ({ frame }) => {
  const cx = PERSON_CENTER_X;
  const cy = PERSON_CENTER_Y;

  const eyeDartCycle = Math.max(0, frame - EYE_DART_START);
  const eyeDartActive = frame >= EYE_DART_START && frame <= EYE_DART_END;

  const eyeOffsetX = eyeDartActive
    ? Math.sin(eyeDartCycle * 0.4) * 4
    : 0;
  const eyeOffsetY = eyeDartActive
    ? Math.cos(eyeDartCycle * 0.3) * 2
    : 0;

  const phoneUp = frame >= PHONE_RISE_START;
  const eyeCentered = phoneUp ? 1 : 0;

  const finalEyeX = eyeCentered * 0 + (1 - eyeCentered) * eyeOffsetX;
  const finalEyeY = eyeCentered * 0 + (1 - eyeCentered) * eyeOffsetY;

  const shoulderDrop = interpolate(
    frame,
    [SHOULDER_DROP_START, SHOULDER_DROP_END],
    [0, 12],
    {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const hunchAmount = phoneUp ? 0 : 6;

  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy + 370}
        rx={55}
        ry={8}
        fill="#000"
        opacity={0.15}
      />

      <g transform={`translate(0, ${shoulderDrop + hunchAmount})`}>
        <rect
          x={cx - 40}
          y={cy + 30}
          width={80}
          height={200}
          rx={8}
          fill={COLORS.shirt}
        />

        <rect
          x={cx - 48}
          y={cy + 30}
          width={22}
          height={110}
          rx={10}
          fill={COLORS.shirt}
        />
        <rect
          x={cx + 26}
          y={cy + 30}
          width={22}
          height={110}
          rx={10}
          fill={COLORS.shirt}
        />

        <rect
          x={cx - 30}
          y={cy + 230}
          width={28}
          height={140}
          rx={6}
          fill={COLORS.hair}
        />
        <rect
          x={cx + 2}
          y={cy + 230}
          width={28}
          height={140}
          rx={6}
          fill={COLORS.hair}
        />
      </g>

      <g>
        <ellipse
          cx={cx}
          cy={cy - 10}
          rx={44}
          ry={52}
          fill={COLORS.skin}
        />

        <ellipse
          cx={cx}
          cy={cy - 66}
          rx={46}
          ry={32}
          fill={COLORS.hair}
        />

        <ellipse
          cx={cx - 14}
          cy={cy - 18}
          rx={7}
          ry={8}
          fill={COLORS.hair}
        />
        <ellipse
          cx={cx + 14}
          cy={cy - 18}
          rx={7}
          ry={8}
          fill={COLORS.hair}
        />

        <ellipse
          cx={cx - 14 + finalEyeX}
          cy={cy - 16 + finalEyeY}
          rx={3}
          ry={3}
          fill="#fff"
        />
        <ellipse
          cx={cx + 14 + finalEyeX}
          cy={cy - 16 + finalEyeY}
          rx={3}
          ry={3}
          fill="#fff"
        />

        <line
          x1={cx - 8}
          y1={cy + 4}
          x2={cx + 8}
          y2={cy + 4}
          stroke={COLORS.hair}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};
